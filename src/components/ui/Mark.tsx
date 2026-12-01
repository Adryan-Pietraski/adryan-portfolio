import { SITE } from '@/lib/constants';
import { cn } from '@/lib/utils';

/**
 * Mark — o monograma AP. A marca, sozinha.
 *
 * ── A ideia ──────────────────────────────────────────────────────
 * Uma ÚNICA haste vertical é compartilhada pelas duas letras: é a perna
 * direita do A e, ao mesmo tempo, a haste do P. O topo do A corre reto
 * até virar a barriga do P. É isso que separa monograma de lockup — as
 * letras compartilham estrutura em vez de ficarem lado a lado.
 *
 * O travessão do A é o acento azul: a camada do meio, onde o conceito
 * de full-stack mora dentro da letra, não ilustrado em volta dela.
 *
 * ── Por que sólida, e não traço ──────────────────────────────────
 * Massa sólida com contraforma cortada lê como logotipo e sobrevive à
 * redução: em 16px linha afina até desaparecer, massa continua tendo corpo.
 *
 * ── Proporções ───────────────────────────────────────────────────
 * Massa 18 em todas as hastes e na barriga do P. Ombro do A em raio 32
 * (contraforma 14) — a única curva do A, que impede a leitura como "FP".
 *
 * As contraformas são subcaminhos com `fill-rule="evenodd"`.
 * Mesmo desenho em public/mark*.svg e src/app/icon.svg — mudou aqui,
 * muda lá.
 */
interface MarkProps {
  /** altura em px */
  size?: number;
  className?: string;
  /** true = reprodução em uma cor (o travessão de acento acompanha) */
  mono?: boolean;
  /** decorativo quando há texto acessível ao lado */
  decorative?: boolean;
}

/** Contorno: perna esquerda → ombro → topo → barriga do P → haste → contraforma do A. Segundo subcaminho = miolo do P. */
const OUTLINE =
  'M2 88 V40 A32 32 0 0 1 34 8 H91 A27 27 0 0 1 91 62 H66 V88 H48 V26 H34 A14 14 0 0 0 20 40 V88 Z ' +
  'M66 26 H91 A9 9 0 0 1 91 44 H66 Z';

export function Mark({ size = 24, className, mono, decorative }: MarkProps) {
  const a11y = decorative
    ? { 'aria-hidden': true as const }
    : { role: 'img' as const, 'aria-label': SITE.name };

  return (
    <svg viewBox="0 0 120 96" height={size} className={cn('shrink-0', className)} {...a11y}>
      <path d={OUTLINE} fill="currentColor" fillRule="evenodd" />
      {/* Travessão do A — o acento, e a camada do meio */}
      <rect x="20" y="54" width="28" height="16" fill={mono ? 'currentColor' : '#2E63FF'} />
    </svg>
  );
}
