import React from 'react';
import {
  Instagram,
  ExternalLink,
  Heart,
  BadgeCheck,
  Sparkles,
  Calendar,
  BookOpen,
  Compass,
  Trophy,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../config/contact';

const HIGHLIGHTS = [
  { label: 'Lifestyle', icon: Sparkles },
  { label: 'Eventos', icon: Trophy },
  { label: 'Nutrição', icon: BookOpen },
  { label: 'Congresso', icon: Calendar },
  { label: 'Viagens', icon: Compass },
];

const FEATURED_POSTS = [
  {
    id: 'carbo',
    category: 'Mito vs. Ciência',
    title: 'Comer carboidratos à noite engorda?',
    excerpt:
      'O problema não está no horário, mas no contexto, na quantidade e na organização estratégica da sua rotina.',
    metric: '1.8k+ visualizações',
    url: 'https://www.instagram.com/p/DgvhTg5ybtv/',
    accent: 'bg-[#EEF4FC] text-[#0B3F8A]',
  },
  {
    id: 'corrida',
    category: 'Esporte & Eventos',
    title: 'Corrida das Férias e incentivo ao esporte',
    excerpt:
      'Presença constante em eventos esportivos promovendo saúde, qualidade de vida, movimento e boas conexões.',
    metric: '2.0k+ visualizações',
    url: 'https://www.instagram.com/p/DhDo_nbzbuu/',
    accent: 'bg-[#E9F6D6] text-[#0B3F8A]',
  },
  {
    id: 'disciplina',
    category: 'Lifestyle & Mentalidade',
    title: 'Vida com sentido é disciplina e equilíbrio',
    excerpt:
      'Trabalho, qualidade de vida, treino e descanso caminhando juntos. Seja o guia da sua própria saúde.',
    metric: '2.5k+ visualizações',
    url: 'https://www.instagram.com/p/DUYYstIDix4/',
    accent: 'bg-[#EEF4FC] text-[#0B3F8A]',
  },
  {
    id: 'proteina',
    category: 'Nutrição na Prática',
    title: 'Tudo virou proteico — você realmente precisa?',
    excerpt:
      'Descomplicando rótulos e escolhas reais no supermercado para você investir no que realmente gera resultado.',
    metric: 'Alta interação',
    url: 'https://www.instagram.com/p/DgdeKDgofxA/',
    accent: 'bg-[#E9F6D6] text-[#0B3F8A]',
  },
];

export const InstagramBento: React.FC<{ inModal?: boolean }> = ({
  inModal = false,
}) => {
  return (
    <section
      id="vitrine"
      aria-labelledby="vitrine-heading"
      className={inModal ? 'relative py-6 sm:py-8' : 'relative py-20 sm:py-28'}
    >
      <div className={inModal ? 'px-5 sm:px-7' : 'mx-auto max-w-6xl px-5 sm:px-6 lg:px-8'}>
        {/* Cabeçalho estilo perfil verificado */}
        <div className="gsap-reveal flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1557B0]">
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              Conteúdo & Bastidores
            </p>
            <h2
              id="vitrine-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
            >
              Acompanhe a rotina clínica, esportiva e conteúdos diários.
            </h2>
          </div>

          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center justify-center gap-2 self-start rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#0B3F8A] shadow-sm hover:border-[#0B3F8A]/40 hover:bg-[#EEF4FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A] sm:self-auto"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>Seguir {SOCIAL_LINKS.instagramHandle}</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          </a>
        </div>

        {/* Barra de Destaques do Instagram */}
        <div className="gsap-reveal mt-8 flex items-center gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-[#0B3F8A]/40 hover:text-[#0B3F8A]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EEF4FC] text-[#0B3F8A]">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Bento Grid Responsivo */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {/* Card Principal Fotográfico (Consultório + Perfil) */}
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="gsap-bento-card editorial-card group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-[#0B3F8A] p-6 text-white md:col-span-5 md:row-span-2"
          >
            <img
              src="/imagens/junior-cordeiro-studio.jpg"
              alt="Nutricionista Júnior Cordeiro"
              loading="lazy"
              className="gsap-bento-img absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#072B61]/95 via-[#072B61]/35 to-[#072B61]/25"
              aria-hidden="true"
            />

            {/* Header do perfil no topo da foto */}
            <div className="relative z-10 flex items-center gap-3">
              <img
                src="/imagens/perfil-webdiet.jpg"
                alt="Avatar Júnior Cordeiro"
                loading="lazy"
                className="h-11 w-11 rounded-full border-2 border-white/90 object-cover shadow-md"
              />
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-sm font-bold text-white">
                  <span className="truncate">nutri_juniorcordeiro</span>
                  <BadgeCheck
                    className="h-4 w-4 shrink-0 text-[#8CC63F]"
                    aria-hidden="true"
                  />
                </p>
                <p className="text-xs text-blue-100/90">
                  +6.400 seguidores · +210 publicações
                </p>
              </div>
            </div>

            {/* Rodapé do card fotográfico */}
            <div className="relative z-10 mt-auto pt-24">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-[#E9F6D6] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8CC63F]" />
                Atendimento de Seg a Sex
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white">
                Ciência aplicada à vida real, sem terrorismo nutricional.
              </h3>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-blue-100 group-hover:text-white">
                <span>Explorar perfil completo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
            </div>
          </a>

          {/* 4 Cards Editoriais de Conteúdos Reais do Instagram */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-7 md:gap-5">
            {FEATURED_POSTS.map((post) => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="gsap-bento-card editorial-card group flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-white p-6 shadow-[0_10px_28px_-16px_rgba(11,63,138,0.08)] hover:border-[#1557B0]/40 hover:shadow-[0_20px_40px_-18px_rgba(11,63,138,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A] focus-visible:ring-offset-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold ${post.accent}`}
                    >
                      {post.category}
                    </span>
                    <ExternalLink
                      className="h-4 w-4 text-slate-400 transition-colors group-hover:text-[#0B3F8A]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0B3F8A]">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 text-[#1557B0]" aria-hidden="true" />
                    {post.metric}
                  </span>
                  <span className="font-semibold text-[#0B3F8A]">Ver post</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
