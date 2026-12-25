import React from 'react';
import { Sparkles, Compass, Layers, Crown, ArrowRight } from 'lucide-react';
import { BrandWatermark } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/contact';

interface JourneyTier {
  id: string;
  name: string;
  badge: string;
  concept: string;
  highlight?: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

/**
 * REGRA CRÍTICA:
 * - Zero preços, valores ou condições de pagamento.
 * - Zero detalhamento técnico interno dos entregáveis dos planos.
 * - Apresentação puramente conceitual e aspiracional para despertar interesse
 *   e conduzir o paciente ao WhatsApp para descobrir o formato ideal.
 */
const JOURNEY_TIERS: JourneyTier[] = [
  {
    id: 'avulso',
    name: 'Consulta Avulsa',
    badge: 'Pontual',
    concept:
      'Para quem deseja um direcionamento completo, clareza estratégica e um ponto de partida personalizado sem acompanhamento prolongado.',
    icon: Compass,
  },
  {
    id: 'lite',
    name: 'Acompanhamento Lite',
    badge: 'Essencial',
    concept:
      'Para quem busca evoluir com segurança, contando com ajustes estratégicos pensados para consolidar os primeiros resultados.',
    icon: Sparkles,
  },
  {
    id: 'avancado',
    name: 'Acompanhamento Avançado',
    badge: 'Estruturado',
    concept:
      'Desenhado para quem quer consistência sólida, acompanhamento mais próximo e refinamento contínuo ao longo do processo.',
    icon: Layers,
  },
  {
    id: 'premium',
    name: 'Acompanhamento Premium',
    badge: 'Intensivo & Alta Adesão',
    concept:
      'A jornada mais próxima e exclusiva: estratégia personalizada em cada fase para máxima adesão e transformação duradoura.',
    highlight: true,
    icon: Crown,
  },
];

export const JourneySection: React.FC<{ inModal?: boolean }> = ({
  inModal = false,
}) => {
  return (
    <section
      id="acompanhamento"
      aria-labelledby="journey-heading"
      className={`relative overflow-hidden bg-[#0B3F8A] text-white ${
        inModal ? 'py-6 sm:py-8' : 'py-20 sm:py-28'
      }`}
    >
      {/* Marca d'água vetorial oficial (laranja + folha) no estilo da capa do PDF */}
      <BrandWatermark
        className="gsap-parallax-mark absolute -right-24 -top-16 h-[420px] w-[420px] text-white/[0.045] sm:h-[560px] sm:w-[560px]"
        color="currentColor"
      />
      <BrandWatermark
        className="absolute -bottom-28 -left-24 h-[360px] w-[360px] rotate-12 text-white/[0.035]"
        color="currentColor"
      />

      <div
        className={`relative z-10 ${
          inModal ? 'px-5 sm:px-7' : 'mx-auto max-w-6xl px-5 sm:px-6 lg:px-8'
        }`}
      >
        <div className="gsap-reveal max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E9F6D6] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8CC63F]" />
            Jornada de Acompanhamento
          </p>
          <h2
            id="journey-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Formatos sob medida para o nível de suporte que você precisa hoje.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-blue-100/85">
            Cada paciente tem um momento, uma meta e um ritmo. Por isso, o atendimento vai
            desde a consulta pontual até jornadas estruturadas de longo prazo — tudo
            definido juntos na nossa conversa inicial.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {JOURNEY_TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <a
                key={tier.id}
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.plan(tier.name))}
                target="_blank"
                rel="noopener noreferrer"
                className={`gsap-journey-card editorial-card group relative flex flex-col justify-between rounded-2xl border p-3.5 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B3F8A] sm:rounded-3xl sm:p-6 ${
                  tier.highlight
                    ? 'border-[#8CC63F]/65 bg-white/[0.13] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)]'
                    : 'border-white/15 bg-white/[0.06] hover:border-white/35 hover:bg-white/[0.10]'
                }`}
              >
                <div>
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl sm:h-10 sm:w-10 sm:rounded-2xl ${
                        tier.highlight
                          ? 'bg-[#8CC63F] text-[#072B61]'
                          : 'bg-white/12 text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold tracking-wide sm:px-3 sm:py-1 sm:text-[11px] ${
                        tier.highlight
                          ? 'bg-[#8CC63F] text-[#072B61]'
                          : 'bg-white/10 text-blue-100'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[14px] font-bold leading-snug text-white sm:mt-5 sm:text-lg">
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-blue-100/80 sm:mt-2.5 sm:text-sm">
                    {tier.concept}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3 text-[11px] font-semibold text-[#E9F6D6] transition-colors group-hover:text-white sm:mt-6 sm:pt-4 sm:text-xs">
                  <span>Consultar formato</span>
                  <ArrowRight
                    className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1 sm:h-3.5 sm:w-3.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </div>

        {/* CTA central da jornada */}
        <div className="gsap-reveal mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/15 bg-[#072B61]/70 p-6 sm:mt-12 sm:flex-row sm:items-center sm:p-8 backdrop-blur-md">
          <div className="max-w-xl">
            <p className="font-display text-lg font-bold text-white sm:text-xl">
              Não sabe qual formato faz mais sentido para o seu momento?
            </p>
            <p className="mt-1 text-sm text-blue-100/80">
              Me chame no WhatsApp, conte rapidamente seu objetivo e eu te explico qual
              caminho se encaixa melhor na sua rotina.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.journey)}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-white px-6 py-4 text-sm font-bold text-[#0B3F8A] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] hover:bg-[#E9F6D6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#072B61] sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#0B3F8A]" />
            <span>Quero saber qual é o ideal para mim</span>
          </a>
        </div>
      </div>
    </section>
  );
};
