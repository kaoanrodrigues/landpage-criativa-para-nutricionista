import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { buildWhatsAppUrl } from '../config/contact';

interface SectionModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  whatsappMessage: string;
  darkSurface?: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * Bottom Sheet (mobile) / Modal centralizado (desktop) com transição suave,
 * fechamento via X, backdrop ou tecla Escape, e CTA fixo do WhatsApp no rodapé.
 */
export const SectionModal: React.FC<SectionModalProps> = ({
  open,
  title,
  subtitle,
  whatsappMessage,
  darkSurface = false,
  onClose,
  children,
}) => {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="section-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm transition-opacity"
      />

      {/* Container do Bottom Sheet / Modal */}
      <div
        className={`relative z-10 flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-[28px] shadow-[0_28px_80px_-20px_rgba(7,43,97,0.45)] sm:max-h-[86vh] sm:max-w-4xl sm:rounded-3xl ${
          darkSurface
            ? 'border border-white/15 bg-[#0B3F8A] text-white'
            : 'border border-slate-200/80 bg-[#F8FAFC] text-slate-900'
        }`}
      >
        {/* Handle discreto no mobile */}
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span
            className={`h-1.5 w-11 rounded-full ${
              darkSurface ? 'bg-white/25' : 'bg-slate-300'
            }`}
          />
        </div>

        {/* Header fixo do modal */}
        <div
          className={`flex items-center justify-between gap-4 border-b px-5 py-4 sm:px-7 ${
            darkSurface
              ? 'border-white/15 bg-[#0B3F8A]'
              : 'border-slate-200/80 bg-white'
          }`}
        >
          <div className="min-w-0">
            <h2
              id="section-modal-title"
              className={`truncate font-display text-lg font-extrabold sm:text-xl ${
                darkSurface ? 'text-white' : 'text-[#0B3F8A]'
              }`}
            >
              {title}
            </h2>
            {subtitle && (
              <p
                className={`mt-0.5 truncate text-xs font-medium ${
                  darkSurface ? 'text-blue-100/80' : 'text-slate-500'
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F] ${
              darkSurface
                ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Conteúdo rolável */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {children}
        </div>

        {/* Rodapé fixo com CTA direto para o WhatsApp */}
        <div
          className={`border-t px-5 py-3.5 sm:px-7 sm:py-4 ${
            darkSurface
              ? 'border-white/15 bg-[#072B61]/95'
              : 'border-slate-200/80 bg-white/95'
          }`}
        >
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={`tactile-btn inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F] focus-visible:ring-offset-2 sm:text-base ${
              darkSurface
                ? 'bg-white text-[#0B3F8A] hover:bg-[#E9F6D6]'
                : 'bg-[#0B3F8A] text-white hover:bg-[#1557B0]'
            }`}
          >
            <WhatsAppIcon
              className={`h-4 w-4 sm:h-5 sm:w-5 ${
                darkSurface ? 'text-[#0B3F8A]' : 'text-[#8CC63F]'
              }`}
            />
            <span>Quero agendar pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
