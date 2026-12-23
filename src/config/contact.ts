/**
 * Configuração centralizada de contato e redes sociais — Júnior Cordeiro
 * Número extraído do link oficial da bio (nutr.in/juniorcordeiro).
 * Para alterar o telefone em toda a página, edite apenas WHATSAPP_NUMBER abaixo.
 */
export const WHATSAPP_NUMBER = '5581981774131';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/nutri_juniorcordeiro/',
  instagramHandle: '@nutri_juniorcordeiro',
  bioLink: 'https://www.nutr.in/juniorcordeiro',
} as const;

export const WHATSAPP_MESSAGES = {
  header:
    'Olá, Júnior! Vim pelo link da bio do Instagram e gostaria de agendar minha consulta nutricional.',
  hero:
    'Olá, Júnior! Vim pelo seu site na bio do Instagram e quero agendar minha consulta para iniciar meu acompanhamento.',
  journey:
    'Olá, Júnior! Gostaria de entender qual formato de acompanhamento nutricional é o ideal para o meu objetivo.',
  plan: (planName: string) =>
    `Olá, Júnior! Me identifiquei com a proposta do ${planName} e gostaria de saber como funciona para iniciar.`,
  area: (areaName: string) =>
    `Olá, Júnior! Tenho interesse em acompanhamento focado em ${areaName}. Podemos conversar sobre horários para consulta?`,
  finalCta:
    'Olá, Júnior! Acabei de conhecer seu trabalho pelo link da bio e quero dar o primeiro passo para agendar minha consulta.',
  floating:
    'Olá, Júnior! Vim pelo link da bio e gostaria de informações sobre agendamento de consulta.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
