import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Lightweight IP rate limiter for /api routes
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 120;
const ipHits = new Map<string, { count: number; resetAt: number }>();

const metrics = {
  startedAt: new Date().toISOString(),
  totalRequests: 0,
  apiRequests: 0,
  status4xx: 0,
  status5xx: 0,
  rateLimited: 0,
  totalLatencyMs: 0,
};

function pruneExpiredRateEntries(now: number): void {
  if (ipHits.size < 1000) return;
  for (const [key, entry] of ipHits.entries()) {
    if (now >= entry.resetAt) {
      ipHits.delete(key);
    }
  }
}

function apiRateLimiter(req: Request, res: Response, next: NextFunction): void {
  const now = Date.now();
  pruneExpiredRateEntries(now);
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  let entry = ipHits.get(ip);

  if (!entry || now >= entry.resetAt) {
    entry = { count: 1, resetAt: now + RATE_WINDOW_MS };
    ipHits.set(ip, entry);
  } else {
    entry.count += 1;
  }

  const remaining = Math.max(0, RATE_LIMIT_MAX - entry.count);
  res.setHeader('X-RateLimit-Limit', String(RATE_LIMIT_MAX));
  res.setHeader('X-RateLimit-Remaining', String(remaining));
  res.setHeader('X-RateLimit-Reset', String(Math.ceil(entry.resetAt / 1000)));

  if (entry.count > RATE_LIMIT_MAX) {
    metrics.rateLimited += 1;
    res.status(429).json({ error: 'Too many requests' });
    return;
  }

  next();
}

function applySecurityAndMonitoring(req: Request, res: Response, next: NextFunction): void {
  const startNs = process.hrtime.bigint();
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

  const originalEnd = res.end.bind(res);
  res.end = ((...args: Parameters<Response['end']>) => {
    const durationMs = Number(process.hrtime.bigint() - startNs) / 1_000_000;
    metrics.totalRequests += 1;
    metrics.totalLatencyMs += durationMs;
    if (req.path.startsWith('/api')) {
      metrics.apiRequests += 1;
    }
    if (res.statusCode >= 500) {
      metrics.status5xx += 1;
    } else if (res.statusCode >= 400) {
      metrics.status4xx += 1;
    }
    if (!res.headersSent) {
      res.setHeader('X-Response-Time', `${durationMs.toFixed(2)}ms`);
    }
    return originalEnd(...args);
  }) as Response['end'];

  next();
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(applySecurityAndMonitoring);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', apiRateLimiter, (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      status: 'ok',
      service: 'world-gases-and-ovens-showroom',
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/metrics', apiRateLimiter, (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const avgLatencyMs =
      metrics.totalRequests > 0
        ? Number((metrics.totalLatencyMs / metrics.totalRequests).toFixed(2))
        : 0;
    res.json({
      service: 'world-gases-and-ovens-showroom',
      startedAt: metrics.startedAt,
      uptimeSeconds: Math.round(process.uptime()),
      totalRequests: metrics.totalRequests,
      apiRequests: metrics.apiRequests,
      status4xx: metrics.status4xx,
      status5xx: metrics.status5xx,
      rateLimited: metrics.rateLimited,
      avgLatencyMs,
      activeRateLimitKeys: ipHits.size,
      memoryRssMb: Math.round(process.memoryUsage().rss / (1024 * 1024)),
    });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');

    // Long-term immutable CDN & browser cache for hashed JS/CSS bundles
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '365d',
        immutable: true,
        setHeaders: (res) => {
          res.setHeader('CDN-Cache-Control', 'public, max-age=31536000, immutable');
          res.setHeader('Surrogate-Control', 'max-age=31536000');
        },
      })
    );

    // CDN + browser caching with stale-while-revalidate for curated catalog & brand imagery
    app.use(
      '/images',
      express.static(path.join(distDir, 'images'), {
        maxAge: '30d',
        setHeaders: (res) => {
          res.setHeader(
            'Cache-Control',
            'public, max-age=2592000, stale-while-revalidate=86400'
          );
          res.setHeader(
            'CDN-Cache-Control',
            'public, max-age=2592000, stale-while-revalidate=86400'
          );
        },
      })
    );

    app.use(
      express.static(distDir, {
        maxAge: '1h',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
          } else {
            res.setHeader(
              'Cache-Control',
              'public, max-age=3600, stale-while-revalidate=86400'
            );
          }
        },
      })
    );

    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        res.setHeader('CDN-Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Server listening on http://0.0.0.0:${PORT} (${IS_PRODUCTION ? 'production' : 'development'})`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
