import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  Instagram,
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  CalendarClock,
} from 'lucide-react';
import { BrandLogo, BrandWatermark } from './components/BrandLogo';
import { HeroPortrait3D } from './components/HeroPortrait3D';
import { AreasSection } from './components/AreasSection';
import { JourneySection } from './components/JourneySection';
import { InstagramBento } from './components/InstagramBento';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import {
  buildWhatsAppUrl,
  SOCIAL_LINKS,
  WHATSAPP_MESSAGES,
} from './config/contact';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Entrada coreografada do Hero (imediata e fluida)
      gsap.from('.gsap-hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.gsap-hero-visual', {
        y: 28,
        scale: 0.96,
        opacity: 0,
        duration: 0.95,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Revelação editorial de cabeçalhos e blocos
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Stagger nos cards de Áreas de Atuação
      gsap.from('.gsap-area-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#areas',
          start: 'top 78%',
          once: true,
        },
      });

      // Stagger nos cards da Jornada de Acompanhamento
      gsap.from('.gsap-journey-card', {
        y: 30,
        opacity: 0,
        duration: 0.68,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#acompanhamento',
          start: 'top 76%',
          once: true,
        },
      });

      // Stagger no Bento Grid do Instagram
      gsap.from('.gsap-bento-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#vitrine',
          start: 'top 78%',
          once: true,
        },
      });

      // Stagger nos cards de Comentários / Prova Social do Instagram
      gsap.from('.gsap-testimonial-card', {
        y: 22,
        opacity: 0,
        duration: 0.62,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#depoimentos',
          start: 'top 80%',
          once: true,
        },
      });

      // Parallax sutil na marca d'água da logo
      gsap.to('.gsap-parallax-mark', {
        y: -48,
        rotation: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#acompanhamento',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-slate-900">
      {/* 1. HEADER FIXO MINIMALISTA (SEM BOTÃO DUPLICADO) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[74px] sm:px-6 lg:px-8">
          <a
            href="#inicio"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Voltar ao início — Júnior Cordeiro Nutricionista"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A]"
          >
            <BrandLogo variant="dark" compact />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex"
          >
            <a href="#sobre" className="transition-colors hover:text-[#0B3F8A]">
              Sobre
            </a>
            <a href="#areas" className="transition-colors hover:text-[#0B3F8A]">
              Especialidades
            </a>
            <a
              href="#acompanhamento"
              className="transition-colors hover:text-[#0B3F8A]"
            >
              Acompanhamento
            </a>
            <a href="#vitrine" className="transition-colors hover:text-[#0B3F8A]">
              Conteúdo
            </a>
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

        {/* Dropdown mobile elegante com transição suave */}
        <div
          id="mobile-nav-drawer"
          className={`overflow-hidden border-t border-slate-200/75 bg-white/98 backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
            mobileMenuOpen
              ? 'max-h-60 opacity-100 shadow-[0_14px_30px_-14px_rgba(11,63,138,0.16)]'
              : 'pointer-events-none max-h-0 border-t-transparent opacity-0'
          }`}
        >
          <nav
            aria-label="Navegação mobile"
            className="mx-auto flex max-w-6xl flex-col px-5 py-3"
          >
            <a
              href="#areas"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#EEF4FC] hover:text-[#0B3F8A]"
            >
              Especialidades
            </a>
            <a
              href="#acompanhamento"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#EEF4FC] hover:text-[#0B3F8A]"
            >
              Acompanhamentos
            </a>
            <a
              href="#vitrine"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#EEF4FC] hover:text-[#0B3F8A]"
            >
              Conteúdo
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* 2. HERO SECTION — 2 COLUNAS EQUILIBRADAS + RECORTE INTEGRADO */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-white pb-12 pt-8 sm:pb-16 sm:pt-10 md:pb-16 md:pt-12 lg:py-16"
        >
          {/* Marca d'água editorial sutil no fundo branco */}
          <BrandWatermark
            className="pointer-events-none absolute -left-24 top-10 h-[340px] w-[340px] text-[#0B3F8A]/[0.025] sm:h-[460px] sm:w-[460px]"
            color="currentColor"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 items-center gap-2.5 sm:gap-6 md:gap-8 lg:gap-12">
              {/* Coluna Esquerda: Headline, Subheadline e CTA Principal */}
              <div className="min-w-0">
                <h1 className="gsap-hero-stagger font-display text-[1.2rem] font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-3xl md:text-4xl lg:text-[3.3rem]">
                  Nutrição Clínica e Esportiva com{' '}
                  <span className="text-[#0B3F8A]">10 anos de prática real.</span>
                </h1>

                <p className="gsap-hero-stagger mt-2.5 max-w-xl text-[11px] leading-[1.45] text-slate-600 sm:mt-4 sm:text-base md:mt-5 md:text-lg">
                  <strong className="font-semibold text-slate-800">
                    Hipertrofia, Emagrecimento e Reeducação Alimentar
                  </strong>{' '}
                  sem dietas genéricas. Um plano construído com ciência, ética e
                  personalização para gerar resultados sustentáveis no seu estilo de vida.
                </p>

                {/* CTAs */}
                <div className="gsap-hero-stagger mt-3.5 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:items-center md:mt-7 md:gap-3">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0B3F8A] px-2.5 py-2.5 text-[10px] font-bold whitespace-nowrap text-white shadow-[0_14px_28px_-10px_rgba(11,63,138,0.5)] hover:bg-[#1557B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A] focus-visible:ring-offset-2 sm:w-auto sm:gap-2.5 sm:rounded-2xl sm:px-6 sm:py-3.5 sm:text-sm md:px-7 md:py-4 md:text-base"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#8CC63F] sm:h-5 sm:w-5" />
                    <span>Agendar Minha Consulta</span>
                  </a>

                  <a
                    href="#acompanhamento"
                    className="tactile-btn inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-[11px] font-bold text-slate-700 hover:border-[#0B3F8A]/35 hover:text-[#0B3F8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A] sm:w-auto sm:gap-2 sm:rounded-2xl sm:px-5 sm:py-3.5 sm:text-sm md:px-6 md:py-4"
                  >
                    <span>Ver formatos</span>
                    <ArrowDownRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Coluna Direita: Foto Recortada Integrada ao Fundo Branco */}
              <div className="gsap-hero-visual min-w-0">
                <HeroPortrait3D
                  imageSrc="/imagens/junior-cordeiro-cutout.png"
                  alt="Júnior Cordeiro — Nutricionista Clínico e Esportivo"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. QUEM É JÚNIOR CORDEIRO (AUTORIDADE, HISTÓRIA & MISSÃO) */}
        <section
          id="sobre"
          aria-labelledby="sobre-heading"
          className="relative border-y border-slate-200/75 bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Storytelling */}
              <div className="gsap-reveal lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1557B0]">
                  <span className="h-2 w-2 rounded-full bg-[#8CC63F]" />
                  Quem é Júnior Cordeiro
                </p>
                <h2
                  id="sobre-heading"
                  className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
                >
                  Uma década dedicada a transformar sua relação com a alimentação.
                </h2>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                  <p>
                    Sou <strong className="font-semibold text-slate-900">Júnior Cordeiro</strong>,
                    nutricionista pós-graduado em Nutrição e Fisiologia, com{' '}
                    <strong className="font-semibold text-slate-900">
                      10 anos de experiência
                    </strong>{' '}
                    na área.
                  </p>
                  <p>
                    Iniciei minha trajetória trabalhando diretamente com suplementação e,
                    motivado pelo compromisso de oferecer orientações técnicas, éticas e
                    realmente seguras, me formei em Nutrição e me especializei na área
                    clínica e esportiva.
                  </p>
                  <p>
                    Hoje, ajudo pessoas comuns e praticantes de atividade física a
                    alcançarem resultados consistentes — sempre com foco em saúde,
                    equilíbrio e estratégias totalmente personalizadas.
                  </p>
                </div>

                {/* Métricas de Autoridade */}
                <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
                  <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                    <p className="font-display text-2xl font-extrabold text-[#0B3F8A] sm:text-3xl">
                      10 anos
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      de vivência prática
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                    <p className="font-display text-2xl font-extrabold text-[#0B3F8A] sm:text-3xl">
                      +6.4k
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      seguidores no Instagram
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                    <p className="font-display text-2xl font-extrabold text-[#0B3F8A] sm:text-3xl">
                      +210
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      conteúdos publicados
                    </p>
                  </div>
                </div>
              </div>

              {/* Bloco Editorial da Missão */}
              <div className="gsap-reveal flex flex-col justify-center lg:col-span-5">
                <div className="relative overflow-hidden rounded-3xl border border-[#0B3F8A]/12 bg-[#EEF4FC]/70 p-7 sm:p-9">
                  <div
                    className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#0B3F8A] via-[#1557B0] to-[#8CC63F]"
                    aria-hidden="true"
                  />

                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B3F8A] text-white">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold text-[#0B3F8A]">
                    Minha Missão
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-700">
                    “Com ética e transparência, minha missão é oferecer o melhor para meus
                    pacientes, proporcionando orientação e suporte personalizados. Busco
                    ajudar cada pessoa a alcançar seus objetivos de forma saudável,
                    sustentável e alinhada ao seu estilo de vida.”
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0B3F8A] shadow-2xs">
                      <Sparkles className="h-3.5 w-3.5 text-[#8CC63F]" aria-hidden="true" />
                      Ética & Transparência
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0B3F8A] shadow-2xs">
                      <CalendarClock
                        className="h-3.5 w-3.5 text-[#1557B0]"
                        aria-hidden="true"
                      />
                      Suporte Personalizado
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ÁREAS DE ATUAÇÃO */}
        <AreasSection />

        {/* 5. JORNADA DE ACOMPANHAMENTO (SEM PREÇOS / SEM DETALHAR ENTREGÁVEIS) */}
        <JourneySection />

        {/* 6. BENTO GRID / VITRINE VISUAL DO INSTAGRAM */}
        <InstagramBento />

        {/* 7. COMENTÁRIOS E PROVA SOCIAL DO INSTAGRAM */}
        <TestimonialsSection />

        {/* 8. CTA FINAL DE ALTA CONVERSÃO */}
        <section aria-labelledby="cta-final-heading" className="pb-20 pt-4 sm:pb-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="gsap-reveal relative overflow-hidden rounded-[32px] bg-[#0B3F8A] px-6 py-12 text-center text-white shadow-[0_28px_60px_-22px_rgba(11,63,138,0.45)] sm:px-12 sm:py-16">
              <BrandWatermark
                className="absolute -right-16 -top-16 h-72 w-72 text-white/[0.05]"
                color="currentColor"
              />
              <BrandWatermark
                className="absolute -bottom-20 -left-16 h-64 w-64 -rotate-12 text-white/[0.04]"
                color="currentColor"
              />

              <div className="relative z-10 mx-auto max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#E9F6D6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8CC63F]" />
                  Agenda aberta · Seg a Sex
                </span>

                <h2
                  id="cta-final-heading"
                  className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
                >
                  Dê o primeiro passo para uma rotina alimentar que realmente funciona para
                  você.
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-blue-100/85">
                  Clique abaixo para falar diretamente pelo WhatsApp, tirar suas dúvidas e
                  descobrir o formato de acompanhamento ideal para o seu objetivo.
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.finalCta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-pulse tactile-btn relative inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 text-base font-extrabold text-[#0B3F8A] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.4)] hover:bg-[#E9F6D6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3F8A] sm:w-auto"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#0B3F8A]" />
                    <span>Agendar Minha Consulta pelo WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER PROFISSIONAL */}
      <footer className="border-t border-white/10 bg-[#072B61] text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <BrandLogo variant="light" />
              <p className="mt-3 max-w-sm text-sm text-blue-100/75">
                Nutrição Clínica e Esportiva · Pós-graduado em Nutrição e Fisiologia.
                Atendimento de segunda a sexta-feira.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-xs font-bold text-white hover:border-white/35 hover:bg-white/15"
              >
                <Instagram className="h-4 w-4 text-[#8CC63F]" aria-hidden="true" />
                <span>{SOCIAL_LINKS.instagramHandle}</span>
              </a>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.header)}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-xs font-bold text-white hover:border-white/35 hover:bg-white/15"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#8CC63F]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-blue-100/60 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Júnior Cordeiro · Nutricionista. Todos os direitos reservados.</p>
            <p>Hipertrofia · Emagrecimento · Reeducação Alimentar</p>
          </div>
        </div>
      </footer>

      {/* 8. BOTÃO FLUTUANTE DE WHATSAPP */}
      <WhatsAppFloat />
    </div>
  );
}

export default App;
