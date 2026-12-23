import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

/**
 * Reconstrução vetorial fiel da logo oficial do PDF "JÚNIOR CORDEIRO":
 * - Tipografia geométrica bold "JÚNIOR" + ícone de meia-laranja segmentada + folha curva
 * - Segunda linha "CORDEIRO"
 * - Subtítulo espaçado "NUTRIÇÃO CLÍNICA E ESPORTIVA"
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const primaryFill = variant === 'light' ? '#FFFFFF' : '#0B3F8A';
  const leafFill = variant === 'light' ? '#FFFFFF' : '#0B3F8A';
  const accentLeaf = '#8CC63F';
  const subFill = variant === 'light' ? 'rgba(255,255,255,0.88)' : '#1557B0';

  return (
    <div
      className={`inline-flex items-center select-none ${className}`}
      aria-label="Júnior Cordeiro — Nutrição Clínica e Esportiva"
    >
      <svg
        viewBox={compact ? '0 0 260 66' : '0 0 280 86'}
        className={compact ? 'h-9 w-auto sm:h-10' : 'h-12 w-auto sm:h-14'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        {/* Linha 1: JÚNIOR */}
        <text
          x="2"
          y="31"
          fill={primaryFill}
          fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="34"
          letterSpacing="1.6"
        >
          JÚNIOR
        </text>

        {/* Ícone Laranja Cítrica + Folha (posicionado exatamente ao lado de JÚNIOR como no PDF) */}
        <g transform="translate(152, 0)">
          {/* Anel externo da meia laranja (arco aberto à direita) */}
          <path
            d="M 27 8.5 A 16.5 16.5 0 1 0 27 33.5"
            stroke={primaryFill}
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Gomos internos da laranja */}
          <path
            d="M 19.5 21 L 9 14.5 M 19.5 21 L 7 21 M 19.5 21 L 9.5 27.5 M 19.5 21 L 16.5 10 M 19.5 21 L 17 32 M 19.5 21 L 25 13"
            stroke={primaryFill}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="21" r="2.1" fill={primaryFill} />

          {/* Folha elegante curvada para cima à direita */}
          <path
            d="M 26.5 34.5 C 24 21 31.5 7 50 2 C 50.5 18 44 31 30.5 34.5 C 33 25 38 17 44 11 C 36 16 30 24 26.5 34.5 Z"
            fill={leafFill}
          />
          {/* Micro detalhe cítrico sutil na nervura da folha */}
          <path
            d="M 29.2 31.5 C 32.5 22 37.5 15 43.5 10.5"
            stroke={accentLeaf}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity={variant === 'light' ? '0.95' : '0.85'}
          />
        </g>

        {/* Linha 2: CORDEIRO */}
        <text
          x="2"
          y="62"
          fill={primaryFill}
          fontFamily="'Outfit', 'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="32.5"
          letterSpacing="2.2"
        >
          CORDEIRO
        </text>

        {/* Subtítulo: NUTRIÇÃO CLÍNICA E ESPORTIVA */}
        {!compact && (
          <text
            x="3"
            y="80"
            fill={subFill}
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="600"
            fontSize="9.6"
            letterSpacing="3.35"
          >
            NUTRIÇÃO CLÍNICA E ESPORTIVA
          </text>
        )}
      </svg>
    </div>
  );
};

/**
 * Marca d'água vetorial do símbolo (laranja + folha) usada como plano de fundo
 * sutil nas páginas do PDF oficial.
 */
export const BrandWatermark: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = '', color = 'currentColor' }) => (
  <svg
    viewBox="0 0 200 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M 102 32 A 58 58 0 1 0 102 128"
      stroke={color}
      strokeWidth="15"
      strokeLinecap="round"
    />
    <path
      d="M 76 80 L 36 56 M 76 80 L 30 80 M 76 80 L 38 104 M 76 80 L 66 40 M 76 80 L 67 120 M 76 80 L 96 49"
      stroke={color}
      strokeWidth="8"
      strokeLinecap="round"
    />
    <path
      d="M 102 132 C 93 84 121 30 190 10 C 192 70 168 118 118 132 C 127 97 146 68 168 44 C 138 64 115 94 102 132 Z"
      fill={color}
    />
  </svg>
);
