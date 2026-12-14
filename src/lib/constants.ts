/**
 * Constantes globais do site.
 * Fonte única de verdade — nenhum dado de contato deve ser escrito inline.
 */

export const SITE = {
  name: 'Adryan Pietraski',
  role: 'Desenvolvedor Full-Stack',
  email: 'adryanmolinar@gmail.com',
  location: 'Campo Grande — MS, Brasil',
  // TODO: placeholder — trocar pelo domínio real quando o site for publicado.
  url: 'https://adryan-pietraski.vercel.app',
  locale: {
    default: 'pt',
    available: ['pt', 'en'] as const,
  },
} as const;

export const SOCIAL = {
  github: 'https://github.com/Adryan-Pietraski',
  linkedin: 'https://www.linkedin.com/in/adryan-pietraski-938b80334/',
  /**
   * Formato: 'https://wa.me/55DDNUMERO' (ex.: 'https://wa.me/5567999999999').
   * Vazio = WhatsApp desligado: o botão flutuante e os links somem do site.
   */
  whatsapp: 'https://wa.me/5567981489846' as string,
} as const;

/** Handles públicos — usados como rótulo secundário nos canais de contato. */
export const HANDLES = {
  github: '/Adryan-Pietraski',
} as const;

export const NAV_ITEMS = [
  { label: 'projects', href: '#projects' },
  { label: 'about', href: '#about' },
  { label: 'stack', href: '#stack' },
  { label: 'contact', href: '#contact' },
] as const;

/**
 * Índice do hero — prévia navegável do conteúdo.
 * Separado do NAV_ITEMS de propósito: os rótulos aqui seguem a
 * numeração das seções, não os itens do menu persistente do header.
 *
 * O número é explícito e NÃO derivado do índice do array: ele precisa
 * casar com o rótulo da própria seção (`02 — SISTEMAS`, `03 — SOBRE`…). Derivando de `i + 1` dava "01 Sistemas" apontando
 * para uma seção chamada "02" — inconsistência silenciosa.
 */
export const HERO_INDEX = [
  { n: '02', labelKey: 'ix_systems', href: '#projects' },
  { n: '03', labelKey: 'ix_about', href: '#about' },
  { n: '04', labelKey: 'ix_stack', href: '#stack' },
  { n: '05', labelKey: 'ix_contact', href: '#contact' },
] as const;
