import React, { useState } from 'react';
import {
  Dumbbell,
  Flame,
  Salad,
  Activity,
  ArrowUpRight,
} from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/contact';

interface AreaItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const AREAS: AreaItem[] = [
  {
    id: 'hipertrofia',
    title: 'Hipertrofia',
    tag: 'Performance & Massa Magra',
    description:
      'Estratégia nutricional calculada para potencializar seus treinos, otimizar recuperação muscular e construir massa magra com consistência.',
    icon: Dumbbell,
  },
  {
    id: 'emagrecimento',
    title: 'Emagrecimento',
    tag: 'Déficit Inteligente',
    description:
      'Redução de gordura corporal sem extremismos ou dietas restritivas impossíveis de manter — preservando sua energia e massa muscular.',
    icon: Flame,
  },
  {
    id: 'reeducacao',
    title: 'Reeducação Alimentar',
    tag: 'Hábitos Sustentáveis',
    description:
      'Construção de autonomia e paz com a comida, adaptando a alimentação à sua rotina real, vida social e preferências pessoais.',
    icon: Salad,
  },
  {
    id: 'clinica-esportiva',
    title: 'Nutrição Clínica e Esportiva',
    tag: 'Saúde & Fisiologia',
    description:
      'Olhar integrado entre exames, fisiologia, suplementação baseada em evidências e longevidade para quem busca saúde em alta performance.',
    icon: Activity,
  },
];

const TiltAreaCard: React.FC<{ item: AreaItem }> = ({ item }) => {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg)');
  const Icon = item.icon;

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`);
  };

  const handleLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg)');
  };

  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.area(item.title))}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ transform, transformStyle: 'preserve-3d' }}
      className="gsap-area-card editorial-card group relative flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-3.5 shadow-[0_10px_30px_-15px_rgba(11,63,138,0.08)] hover:border-[#1557B0]/35 hover:shadow-[0_22px_45px_-18px_rgba(11,63,138,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3F8A] focus-visible:ring-offset-2 sm:rounded-3xl sm:p-7"
    >
      <div>
        <div className="mb-3 flex flex-col items-start gap-2 sm:mb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FC] text-[#0B3F8A] transition-colors duration-300 group-hover:bg-[#0B3F8A] group-hover:text-white sm:h-12 sm:w-12 sm:rounded-2xl">
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[9.5px] font-semibold tracking-wide text-slate-600 transition-colors group-hover:bg-[#E9F6D6] group-hover:text-[#0B3F8A] sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8CC63F]" />
            {item.tag}
          </span>
        </div>

        <h3 className="font-display text-[15px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0B3F8A] sm:text-xl">
          {item.title}
        </h3>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-600 sm:mt-2.5 sm:text-sm">
          {item.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-[#0B3F8A] sm:mt-6 sm:pt-4 sm:text-xs">
        <span>Quero esse foco</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EEF4FC] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#0B3F8A] group-hover:text-white sm:h-7 sm:w-7">
          <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
};

export const AreasSection: React.FC<{ inModal?: boolean }> = ({
  inModal = false,
}) => {
  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className={inModal ? 'relative py-6 sm:py-8' : 'relative py-20 sm:py-28'}
    >
      <div className={inModal ? 'px-5 sm:px-7' : 'mx-auto max-w-6xl px-5 sm:px-6 lg:px-8'}>
        <div className="gsap-reveal max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#1557B0]">
            <span className="h-2 w-2 rounded-full bg-[#8CC63F]" />
            Especialidades
          </p>
          <h2
            id="areas-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl"
          >
            Estratégias pensadas para o seu objetivo e a sua rotina.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-600">
            Nada de protocolos engessados. Cada plano respeita sua fisiologia, seus exames,
            seu ritmo de treino e o estilo de vida que você consegue sustentar.
          </p>
        </div>

        <div
          className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6"
          style={{ perspective: '1000px' }}
        >
          {AREAS.map((item) => (
            <TiltAreaCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
