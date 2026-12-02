import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../utils/catalogLogic';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingWhatsApp() {
  const { lang, t } = useLanguage();
  const href = buildWhatsAppUrl(undefined, lang);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.contact.whatsappBtn}
      className="fixed bottom-5 end-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#111111] text-[#BFA882] border border-[#BFA882]/40 shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#BFA882] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BFA882]"
    >
      <WhatsAppIcon className="h-5 w-5" />
    </a>
  );
}
