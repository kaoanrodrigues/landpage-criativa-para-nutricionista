import React, { useRef, useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface HeroPortrait3DProps {
  imageSrc: string;
  alt: string;
}

/**
 * Retrato Cutout Integrado (sem bordas, sem moldura de card, sem badges sobre o rosto):
 * - Foto recortada com fundo transparente fundindo-se diretamente ao fundo branco da página
 * - Transição suave na base via mask-image (82% -> 100% transparente)
 * - Forma geométrica orgânica minimalista atrás com parallax 3D sutil em camadas
 * - Linha limpa de credenciais logo abaixo da foto
 */
export const HeroPortrait3D: React.FC<HeroPortrait3DProps> = ({ imageSrc, alt }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setOffset({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex w-full max-w-[520px] flex-col items-center select-none md:max-w-[560px]"
    >
      {/* Palco aberto sem bordas nem caixa — o recorte se funde direto ao fundo branco */}
      <div className="relative flex w-full items-end justify-center overflow-visible pt-1">
        {/* Corte geométrico orgânico/minimalista bem leve por trás (camada de profundidade) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 bottom-2 top-5 transition-transform duration-500 ease-out will-change-transform sm:inset-x-4"
          style={{
            transform: `translate3d(${(-offset.x * 8).toFixed(1)}px, ${(-offset.y * 6).toFixed(1)}px, 0)`,
          }}
        >
          <svg
            viewBox="0 0 420 460"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            preserveAspectRatio="xMidYMax meet"
          >
            {/* Arco orgânico minimalista em azul-gelo muito suave */}
            <path
              d="M42 440C20 340 24 210 72 122C120 34 238 8 326 62C402 108 416 232 388 344C372 406 336 446 270 452C186 460 66 458 42 440Z"
              fill="#F1F5F9"
            />
            {/* Faixa curva secundária quase imperceptível no tom institucional */}
            <path
              d="M78 446C62 356 76 230 128 150C178 72 282 54 348 112C396 154 402 256 374 352C356 412 316 446 244 452C168 458 92 456 78 446Z"
              fill="#0B3F8A"
              fillOpacity="0.045"
            />
          </svg>
        </div>

        {/* Foto recortada (Cutout PNG transparente) com parallax 3D sutil e fade na base */}
        <div
          className="relative z-10 w-full max-w-[460px] transition-transform duration-300 ease-out will-change-transform md:max-w-[500px]"
          style={{
            transform: `perspective(1100px) translate3d(${(offset.x * 5).toFixed(1)}px, ${(offset.y * 3).toFixed(1)}px, 0) rotateX(${(-offset.y * 2.2).toFixed(2)}deg) rotateY(${(offset.x * 2.8).toFixed(2)}deg)`,
          }}
        >
          <img
            src={imageSrc}
            alt={alt}
            loading="eager"
            decoding="async"
            className="mx-auto max-h-[54vh] w-full object-contain object-bottom sm:max-h-[64vh] md:max-h-[70vh]"
            style={{
              maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, black 82%, transparent 100%)',
            }}
          />
        </div>
      </div>

      {/* Legenda limpa e centralizada abaixo da foto */}
      <div className="relative z-20 -mt-1 flex w-full items-center justify-center border-t border-slate-200/80 px-1 pt-2.5 text-center text-[9.5px] font-semibold leading-snug text-slate-700 sm:pt-4 sm:text-[13px]">
        <span className="flex items-center justify-center gap-1 text-balance sm:gap-2">
          <GraduationCap
            className="h-3 w-3 shrink-0 text-[#0B3F8A] sm:h-4 sm:w-4"
            aria-hidden="true"
          />
          <span>Pós-graduação em Nutrição e Fisiologia</span>
        </span>
      </div>
    </div>
  );
};
