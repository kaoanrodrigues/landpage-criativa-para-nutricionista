import React from 'react';
import { Instagram, ExternalLink, Quote } from 'lucide-react';
import { SOCIAL_LINKS } from '../config/contact';

interface TestimonialItem {
  id: string;
  author: string;
  handle: string;
  context: string;
  quote: string;
  postUrl: string;
  initials: string;
}

/**
 * Comentários e reconhecimentos reais coletados do Instagram @nutri_juniorcordeiro.
 */
const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'henrique',
    author: 'Henrique Oliveira',
    handle: '@rickoliveiraa._',
    context: 'Atleta · Jogos da Juventude 2026',
    quote:
      'Um agradecimento especial a vocês que são fundamentais no meu extra-tapete, que me guiam com excelência no mental, alimentação e resistência física.',
    postUrl: 'https://www.instagram.com/p/DfI9yO1lktq/',
    initials: 'HO',
  },
  {
    id: 'aldir',
    author: 'Aldir',
    handle: '@du.aldir',
    context: 'Comentário no Instagram',
    quote: 'Esse sabe fazer, profissional top!',
    postUrl: 'https://www.instagram.com/p/CZ2d5JkhVss/',
    initials: 'AD',
  },
  {
    id: 'mayara',
    author: 'Mayara Medeiros',
    handle: '@psimayaramedeiros',
    context: 'Comentário no Instagram',
    quote: 'Excelente! Vou começar a pensar dessa forma.',
    postUrl: 'https://www.instagram.com/p/CZ2d5JkhVss/',
    initials: 'MM',
  },
  {
    id: 'corrida',
    author: 'Corrida das Férias',
    handle: '@corridadasferias',
    context: 'Parceiro Esportivo · 16ª Edição',
    quote:
      'Nosso muito obrigado ao Júnior Cordeiro pela parceria, confiança e por acreditar na força do esporte como instrumento de saúde, integração e transformação social.',
    postUrl: 'https://www.instagram.com/p/DfAzOk5ybTv/',
    initials: 'CF',
  },
  {
    id: 'tmelo',
    author: 'T. Melo',
    handle: '@ti4go_mel0',
    context: '2º Lugar · 5º Choque Running',
    quote:
      '5º Choque Running — 2º lugar entre os militares do batalhão. Reconhecimento marcado junto ao acompanhamento com @nutri_juniorcordeiro.',
    postUrl: 'https://www.instagram.com/p/DffGzRFIQUZ/',
    initials: 'TM',
  },
  {
    id: '50tei',
    author: 'Seguidor verificado',
    handle: '@50tei_bem_demais',
    context: 'Comentário no Instagram',
    quote: 'O Melhor!',
    postUrl: 'https://www.instagram.com/p/CZ2d5JkhVss/',
    initials: '50',
  },
];

export const TestimonialsSection: React.FC<{ inModal?: boolean }> = ({
  inModal = false,
}) => {
  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-heading"
      className={`relative bg-[#F8FAFC] ${
        inModal ? 'py-6 sm:py-8' : 'border-t border-slate-200/75 py-20 sm:py-24'
      }`}
    >
      <div className={inModal ? 'px-5 sm:px-7' : 'mx-auto max-w-6xl px-5 sm:px-6 lg:px-8'}>
        <div className="gsap-reveal flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1557B0]">
              <span className="h-2 w-2 rounded-full bg-[#8CC63F]" />
              Prova Social Real
            </p>
            <h2
              id="depoimentos-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
            >
              O que dizem sobre o trabalho
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Comentários e reconhecimentos públicos de atletas, parceiros e seguidores no
              Instagram.
            </p>
          </div>

          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start text-xs font-bold text-[#0B3F8A] transition-colors hover:text-[#1557B0] sm:self-auto"
          >
            <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ver no {SOCIAL_LINKS.instagramHandle}</span>
            <ExternalLink className="h-3 w-3 opacity-65" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile: carrossel horizontal snap fluido | Desktop: grid editorial 3 colunas */}
        <div className="mt-10 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="gsap-testimonial-card editorial-card flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_6px_22px_-14px_rgba(11,63,138,0.10)] hover:border-[#1557B0]/35 md:w-auto md:max-w-none md:shrink"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FC] font-display text-xs font-extrabold text-[#0B3F8A]">
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-slate-900">
                        {item.author}
                      </p>
                      <p className="truncate text-xs font-medium text-[#1557B0]">
                        {item.handle}
                      </p>
                    </div>
                  </div>
                  <Quote
                    className="h-4 w-4 shrink-0 text-[#0B3F8A]/25"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-[11px] font-medium text-slate-500">
                <span className="truncate">{item.context}</span>
                <a
                  href={item.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver publicação original de ${item.author} no Instagram`}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0B3F8A] hover:underline"
                >
                  <span>Instagram</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
