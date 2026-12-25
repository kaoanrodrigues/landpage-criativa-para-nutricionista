import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Instagram,
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  CalendarClock,
  Dumbbell,
  Layers,
  MessageSquareQuote,
  UserCheck,
  ChevronRight,
} from 'lucide-react';
import { BrandLogo, BrandWatermark } from './components/BrandLogo';
import { HeroPortrait3D } from './components/HeroPortrait3D';
import { AreasSection } from './components/AreasSection';
import { JourneySection } from './components/JourneySection';
import { InstagramBento } from './components/InstagramBento';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SectionModal } from './components/SectionModal';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import {
  buildWhatsAppUrl,
  SOCIAL_LINKS,
  WHATSAPP_MESSAGES,
} from './config/contact';

type HubSectionId = 'areas' | 'acompanhamento' | 'depoimentos' | 'sobre';

const HUB_ITEMS: {
  id: HubSectionId;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'areas',
    title: 'Especialidades',
    subtitle: 'Hipertrofia, emagrecimento e rotina',
    icon: Dumbbell,
  },
  {
    id: 'acompanhamento',
    title: 'Acompanhamentos',
    subtitle: 'Formatos sob medida para você',
    icon: Layers,
  },
  {
    id: 'depoimentos',
    title: 'Depoimentos',
    subtitle: 'Quem já acompanha no Instagram',
    icon: MessageSquareQuote,
  },
  {
    id: 'sobre',
    title: 'Sobre & Conteúdo',
    subtitle: 'Trajetória, missão e vitrine',
    icon: UserCheck,
  },
];

const MODAL_META: Record<
  HubSectionId,
  {
    title: string;
    subtitle: string;
    whatsappMessage: string;
    darkSurface?: boolean;
  }
> = {
  areas: {
    title: 'Especialidades',
    subtitle: 'Nutrição Clínica e Esportiva aplicada à sua rotina',
    whatsappMessage: WHATSAPP_MESSAGES.hero,
  },
  acompanhamento: {
    title: 'Jornada de Acompanhamento',
    subtitle: 'Formatos sob medida para cada objetivo e momento',
    whatsappMessage: WHATSAPP_MESSAGES.journey,
    darkSurface: true,
  },
  depoimentos: {
    title: 'O que dizem sobre o trabalho',
    subtitle: 'Reconhecimento real de atletas, parceiros e seguidores',
    whatsappMessage: WHATSAPP_MESSAGES.finalCta,
  },
  sobre: {
    title: 'Sobre Júnior Cordeiro & Conteúdo',
    subtitle: '10 anos de prática real · Pós-graduado em Nutrição e Fisiologia',
    whatsappMessage: WHATSAPP_MESSAGES.header,
  },
};

export function App() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<HubSectionId | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gsap-hero-visual', {
        y: 22,
        scale: 0.97,
        opacity: 0,
        duration: 0.85,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gsap-hub-item', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        delay: 0.22,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const openSection = (section: HubSectionId) => {
    setMobileMenuOpen(false);
    setActiveSection(section);
  };

  return (
    <div
      ref={pageRef}
      className="flex min-h-dvh flex-col overflow-x-clip bg-[#F8FAFC] text-slate-900"
    >
      {/* 1. HEADER FIXO MINIMALISTA */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
          <a
            href="#inicio"
            onClick={() => {
              setMobileMenuOpen(false);
              setActiveSection(null);
            }}
            aria-label="Voltar ao início — Júnior Cordeiro Nutricionista"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A]"
          >
            <BrandLogo variant="dark" compact />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex"
          >
            <button
              type="button"
              onClick={() => openSection('areas')}
              className="cursor-pointer transition-colors hover:text-[#0B3F8A]"
            >
              Especialidades
            </button>
            <button
              type="button"
              onClick={() => openSection('acompanhamento')}
              className="cursor-pointer transition-colors hover:text-[#0B3F8A]"
            >
              Acompanhamentos
            </button>
            <button
              type="button"
              onClick={() => openSection('depoimentos')}
              className="cursor-pointer transition-colors hover:text-[#0B3F8A]"
            >
              Depoimentos
            </button>
            <button
              type="button"
              onClick={() => openSection('sobre')}
              className="cursor-pointer transition-colors hover:text-[#0B3F8A]"
            >
              Sobre & Conteúdo
            </button>
          </nav>

          {/* Botão hambúrguer minimalista apenas no mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#0B3F8A] transition-colors hover:bg-[#EEF4FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Dropdown mobile elegante */}
        <div
          id="mobile-nav-drawer"
          className={`overflow-hidden border-t border-slate-200/75 bg-white/98 backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
            mobileMenuOpen
              ? 'max-h-72 opacity-100 shadow-[0_14px_30px_-14px_rgba(11,63,138,0.16)]'
              : 'pointer-events-none max-h-0 border-t-transparent opacity-0'
          }`}
        >
          <nav
            aria-label="Navegação mobile"
            className="mx-auto flex max-w-6xl flex-col px-5 py-3"
          >
            {HUB_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openSection(item.id)}
                className="rounded-xl px-3 py-3 text-left text-sm font-semibold text-slate-700 transition-colors hover:bg-[#EEF4FC] hover:text-[#0B3F8A]"
              >
                {item.title}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. HERO SECTION — PROPORÇÃO 42%/58% (FOTO MAIOR E TEXTO COMPACTO) */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-white pb-6 pt-4 sm:pb-10 sm:pt-7 md:pb-10 md:pt-8"
        >
          <BrandWatermark
            className="pointer-events-none absolute -left-24 top-8 h-[300px] w-[300px] text-[#0B3F8A]/[0.025] sm:h-[420px] sm:w-[420px]"
            color="currentColor"
          />

          <div className="relative z-10 mx-auto max-w-5xl px-3.5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-[42%_58%] items-center gap-2 sm:grid-cols-[44%_56%] sm:gap-5 md:grid-cols-[43%_57%] md:gap-8">
              {/* Coluna Esquerda: Texto mais compacto + CTA direto */}
              <div className="min-w-0">
                <h1 className="gsap-hero-stagger font-display text-[1.06rem] font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-2xl md:text-[2.15rem] lg:text-[2.65rem]">
                  Nutrição Clínica e Esportiva com{' '}
                  <span className="text-[#0B3F8A]">10 anos de prática real.</span>
                </h1>

                <p className="gsap-hero-stagger mt-2 max-w-md text-[10.5px] leading-[1.45] text-slate-600 sm:mt-3.5 sm:text-sm md:mt-4 md:text-base">
                  <strong className="font-semibold text-slate-800">
                    Hipertrofia, Emagrecimento e Reeducação Alimentar
                  </strong>{' '}
                  sem dietas genéricas. Ciência, ética e personalização para a sua rotina.
                </p>

                <div className="gsap-hero-stagger mt-3.5 sm:mt-5 md:mt-6">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0B3F8A] px-2.5 py-2.5 text-[10px] font-bold whitespace-nowrap text-white shadow-[0_14px_28px_-10px_rgba(11,63,138,0.5)] hover:bg-[#1557B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A] focus-visible:ring-offset-2 sm:w-auto sm:gap-2 sm:rounded-2xl sm:px-5 sm:py-3 sm:text-sm md:px-6 md:py-3.5"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#8CC63F] sm:h-4 sm:w-4" />
                    <span>Agendar Consulta</span>
                  </a>
                </div>
              </div>

              {/* Coluna Direita: Foto Recortada Maior e Mais Imponente */}
              <div className="gsap-hero-visual min-w-0">
                <HeroPortrait3D
                  imageSrc="/imagens/junior-cordeiro-cutout.png"
                  alt="Júnior Cordeiro — Nutricionista Clínico e Esportivo"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. HUB INTERATIVO ESTILO LINK DA BIO PREMIUM (TUDO A 1 TOQUE) */}
        <section
          aria-label="Acesso rápido — Link da Bio"
          className="relative border-t border-slate-200/75 bg-[#F8FAFC] py-7 sm:py-10"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            {/* Botão Principal de Conversão Direta */}
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.finalCta)}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-hub-item whatsapp-pulse tactile-btn relative flex w-full items-center justify-between gap-3 rounded-2xl bg-[#0B3F8A] px-5 py-4 text-white shadow-[0_18px_38px_-14px_rgba(11,63,138,0.55)] hover:bg-[#1557B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F] focus-visible:ring-offset-2 sm:px-6 sm:py-4.5"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#8CC63F]">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 text-left">
                  <p className="font-display text-sm font-extrabold leading-tight text-white sm:text-base">
                    Agendar Consulta no WhatsApp
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-blue-100/85 sm:text-xs">
                    Atendimento de segunda a sexta · Fale direto comigo
                  </p>
                </div>
              </div>
              <ChevronRight
                className="h-5 w-5 shrink-0 text-[#8CC63F]"
                aria-hidden="true"
              />
            </a>

            {/* Grade 2x2 Compacta de Seções Interativas */}
            <div className="mt-3.5 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-3.5">
              {HUB_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openSection(item.id)}
                    className="gsap-hub-item editorial-card group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 text-left shadow-[0_8px_24px_-14px_rgba(11,63,138,0.10)] hover:border-[#0B3F8A]/40 hover:shadow-[0_16px_32px_-16px_rgba(11,63,138,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A] focus-visible:ring-offset-2 sm:p-5"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FC] text-[#0B3F8A] transition-colors duration-200 group-hover:bg-[#0B3F8A] group-hover:text-white sm:h-10 sm:w-10">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      </span>
                      <ChevronRight
                        className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#0B3F8A]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-3">
                      <h2 className="font-display text-sm font-bold text-slate-900 transition-colors group-hover:text-[#0B3F8A] sm:text-base">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-500 sm:text-xs">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER COMPACTO E PROFISSIONAL */}
      <footer className="border-t border-white/10 bg-[#072B61] text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 px-5 py-7 sm:flex-row sm:px-6 lg:px-8">
          <BrandLogo variant="light" compact />

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-bold text-white hover:border-white/35 hover:bg-white/15"
            >
              <Instagram className="h-3.5 w-3.5 text-[#8CC63F]" aria-hidden="true" />
              <span>{SOCIAL_LINKS.instagramHandle}</span>
            </a>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.header)}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-bold text-white hover:border-white/35 hover:bg-white/15"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#8CC63F]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </footer>

      {/* MODAL / BOTTOM SHEET DINÂMICO PARA TODAS AS SEÇÕES */}
      {activeSection && (
        <SectionModal
          open={Boolean(activeSection)}
          title={MODAL_META[activeSection].title}
          subtitle={MODAL_META[activeSection].subtitle}
          whatsappMessage={MODAL_META[activeSection].whatsappMessage}
          darkSurface={MODAL_META[activeSection].darkSurface}
          onClose={() => setActiveSection(null)}
        >
          {activeSection === 'areas' && <AreasSection inModal />}

          {activeSection === 'acompanhamento' && <JourneySection inModal />}

          {activeSection === 'depoimentos' && <TestimonialsSection inModal />}

          {activeSection === 'sobre' && (
            <div className="divide-y divide-slate-200/80">
              {/* Quem é Júnior Cordeiro + Minha Missão */}
              <section className="bg-white px-5 py-6 sm:px-7 sm:py-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-7">
                    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1557B0]">
                      <span className="h-2 w-2 rounded-full bg-[#8CC63F]" />
                      Quem é Júnior Cordeiro
                    </p>
                    <h3 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                      Uma década dedicada a transformar sua relação com a alimentação.
                    </h3>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      <p>
                        Sou{' '}
                        <strong className="font-semibold text-slate-900">
                          Júnior Cordeiro
                        </strong>
                        , nutricionista pós-graduado em Nutrição e Fisiologia, com{' '}
                        <strong className="font-semibold text-slate-900">
                          10 anos de experiência
                        </strong>{' '}
                        na área.
                      </p>
                      <p>
                        Iniciei minha trajetória trabalhando diretamente com suplementação
                        e, motivado pelo compromisso de oferecer orientações técnicas,
                        éticas e realmente seguras, me formei em Nutrição e me
                        especializei na área clínica e esportiva.
                      </p>
                      <p>
                        Hoje, ajudo pessoas comuns e praticantes de atividade física a
                        alcançarem resultados consistentes — sempre com foco em saúde,
                        equilíbrio e estratégias totalmente personalizadas.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center lg:col-span-5">
                    <div className="relative overflow-hidden rounded-2xl border border-[#0B3F8A]/12 bg-[#EEF4FC]/70 p-5 sm:p-6">
                      <div
                        className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#0B3F8A] via-[#1557B0] to-[#8CC63F]"
                        aria-hidden="true"
                      />
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B3F8A] text-white">
                        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h4 className="mt-4 font-display text-xl font-extrabold text-[#0B3F8A]">
                        Minha Missão
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        “Com ética e transparência, minha missão é oferecer o melhor para
                        meus pacientes, proporcionando orientação e suporte
                        personalizados. Busco ajudar cada pessoa a alcançar seus objetivos
                        de forma saudável, sustentável e alinhada ao seu estilo de vida.”
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0B3F8A]">
                          <Sparkles
                            className="h-3 w-3 text-[#8CC63F]"
                            aria-hidden="true"
                          />
                          Ética & Transparência
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0B3F8A]">
                          <CalendarClock
                            className="h-3 w-3 text-[#1557B0]"
                            aria-hidden="true"
                          />
                          Suporte Personalizado
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Bento Grid / Vitrine do Instagram */}
              <InstagramBento inModal />
            </div>
          )}
        </SectionModal>
      )}
    </div>
  );
}

export default App;
