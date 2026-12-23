import React, { useEffect, useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/contact';

export const WhatsAppFloat: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 220);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.floating)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp com Júnior Cordeiro"
      className={`whatsapp-pulse tactile-btn fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#0B3F8A] px-4 py-3.5 text-sm font-bold text-white shadow-[0_16px_38px_-10px_rgba(11,63,138,0.55)] ring-1 ring-white/25 transition-all duration-300 hover:bg-[#1557B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-5 w-5 text-[#8CC63F]" />
      <span className="hidden sm:inline">Agendar consulta</span>
      <span className="sr-only sm:hidden">Agendar consulta no WhatsApp</span>
    </a>
  );
};
