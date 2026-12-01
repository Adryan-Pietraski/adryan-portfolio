import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import type { Project } from '@/data/projects';
import { BLUR } from '@/data/blur';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  /** featured = card grande de largura total */
  featured?: boolean;
}

/**
 * ProjectCard — Server Component. Todo o hover é CSS.
 *
 * Correções em relação à versão antiga:
 * - o gradiente cobria a imagem em 70%. A screenshot É a prova do trabalho:
 *   agora ela fica visível, e o gradiente só escurece o pé para o texto ler.
 * - não usa transition-all (que animava box-shadow e causava repaint).
 *   O glow entra por um pseudo-irmão com opacity.
 */
export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const t = useTranslations('projects');
  const locale = useLocale();
  // Mais de um link (ex.: Play Store + App Store): o card deixa de ser um
  // link único — <a> dentro de <a> é HTML inválido — e cada destino vira
  // um botão próprio no rodapé do card.
  const multiLink = !project.caseStudyPdf && project.links.length > 1;
  const href = multiLink ? undefined : (project.caseStudyPdf ?? project.links[0]?.href);
  // Rotas internas precisam do prefixo de locale — o middleware usa
  // localePrefix: 'always', então /projetos/x sem locale dá 404.
  const isInternal = !!href && href.startsWith('/') && !href.startsWith('/docs/');

  const StatusBadge = ({ inline = false }: { inline?: boolean }) => (
    <div
      className={cn(
        'flex items-center gap-2 rounded-full border border-line-strong bg-bg/70 px-3 py-1.5 backdrop-blur-md',
        !inline && 'absolute left-4 top-4',
      )}
    >
      <span
        className={cn(
          'size-1.5 rounded-full',
          project.status === 'review' ? 'bg-amber-400' : 'bg-accent-bright animate-status-pulse',
        )}
        aria-hidden="true"
      />
      <span className="font-mono text-meta uppercase text-fg-muted">
        {t(`status_${project.status}`)}
      </span>
    </div>
  );

  // Mesmo tratamento do selo de status: sobre um print claro ou colorido,
  // texto solto some — o fundo translúcido garante leitura em qualquer imagem.
  const Year = () =>
    project.year ? (
      <span className="absolute right-4 top-4 rounded-full border border-line-strong bg-bg/70 px-3 py-1.5 font-mono text-meta tabular text-fg-muted backdrop-blur-md">
        {project.year}
      </span>
    ) : null;

  const Card = (
    <article
      className={cn(
        'group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface',
        'transition-[border-color,transform] duration-base ease-out-quart',
        'hover:-translate-y-1 hover:border-accent/40',
      )}
    >
      {/* Glow azul no hover — opacity, não box-shadow animado */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-2xl opacity-0 shadow-glow-lg transition-opacity duration-base group-hover:opacity-100"
      />

      {/* Imagem — ou, sem ela, um cabeçalho tipográfico.
          Estado vazio previsto: um projeto pode entrar antes do print
          existir, e um card quebrado é pior que um card sem foto. */}
      {project.image ? (
        <div
          className={cn(
            'relative w-full overflow-hidden bg-surface-raised',
            featured
              ? project.featuredImageSize === 'compact'
                ? 'aspect-[16/8] md:aspect-[21/6]'
                : 'aspect-[16/9] md:aspect-[21/9]'
              : // 16:9 = proporção de um print de tela. Com 16:10 o cover
                // cortava as laterais e ampliava a imagem além da versão
                // servida — era isso que borrava o print.
                'aspect-video',
          )}
        >
          <Image
            src={project.image}
            alt={project.name}
            fill
            // Print de interface tem texto fino: a qualidade padrão (75)
            // deixa as letras com artefatos.
            quality={90}
            sizes={
              featured ? '(max-width: 1024px) 100vw, 1280px' : '(max-width: 768px) 100vw, 640px'
            }
            placeholder={BLUR[project.id] ? 'blur' : 'empty'}
            blurDataURL={BLUR[project.id]}
            className={cn(
              project.imageFit === 'contain' ? 'object-contain p-3' : 'object-cover',
              'transition-transform duration-slow ease-out-quart group-hover:scale-[1.03]',
            )}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-surface to-transparent" />
          <StatusBadge />
          <Year />
        </div>
      ) : project.routes?.length ? (
        // Projeto sem interface: as rotas fazem o papel do print.
        // É texto de verdade, não imagem — nítido em qualquer tela.
        <div className="relative aspect-video w-full overflow-hidden bg-surface-raised">
          {/* Grade sutil de fundo + luz azul no canto, para não ser um bloco chapado */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(theme(colors.line.DEFAULT)_1px,transparent_1px),linear-gradient(90deg,theme(colors.line.DEFAULT)_1px,transparent_1px)] [background-size:28px_28px]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 size-56 rounded-full bg-accent/20 blur-3xl"
          />
          <ul
            aria-label={t('routes_label')}
            className="relative flex flex-col gap-2.5 px-6 pt-16 font-mono text-[13px] leading-none md:gap-3 md:text-sm"
          >
            {project.routes.map((route) => (
              <li key={`${route.method} ${route.path}`} className="flex items-baseline gap-4 whitespace-nowrap">
                <span
                  className={cn(
                    'w-11 shrink-0 font-medium',
                    route.method === 'GET' ? 'text-accent-bright' : 'text-emerald-400',
                  )}
                >
                  {route.method}
                </span>
                <span className="truncate text-fg-muted">
                  {/* Parâmetros (:id, :cep…) destacados, como num editor */}
                  {route.path.split(/(:[a-zA-Z]+)/).map((part, i) =>
                    part.startsWith(':') ? (
                      <span key={i} className="text-accent-soft">
                        {part}
                      </span>
                    ) : (
                      part
                    ),
                  )}
                </span>
              </li>
            ))}
          </ul>
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface to-transparent" />
          <StatusBadge />
          <Year />
        </div>
      ) : (
        <div className="relative flex items-center justify-between gap-4 border-b border-line px-6 py-5 md:px-8">
          <StatusBadge inline />
          <span className="font-mono text-meta tabular text-fg-dim">{project.year}</span>
        </div>
      )}

      {/* Conteúdo */}
      <div className={cn('flex flex-1 flex-col gap-5 p-6', featured && 'md:p-9')}>
        <div className={cn('flex flex-col gap-3', featured && 'md:max-w-2xl')}>
          <div className="flex items-start justify-between gap-4">
            {/* Mesmo tamanho no card grande e no médio.
                Um título de card não deve superar o título da seção que o
                contém — o card em destaque ganha presença pela imagem maior
                e pela métrica em azul, não por tipografia maior. */}
            <h3 className="font-display text-title text-fg">
              {project.name}
            </h3>
            {href && (
              <ArrowUpRight
                size={featured ? 26 : 20}
                strokeWidth={1.75}
                aria-hidden="true"
                className="mt-1 shrink-0 text-fg-dim transition-[transform,color] duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-bright"
              />
            )}
          </div>
          <p className="text-body text-fg-muted">{t(`${project.id}_desc`)}</p>
        </div>

        {/* Métrica — só quando existe de verdade */}
        {project.metric && (
          <div className="flex items-baseline gap-3 border-t border-line pt-5">
            <span className="font-display text-title tabular text-accent-bright">
              {project.metric.value}
            </span>
            <span className="meta-label leading-snug">{t(project.metric.labelKey)}</span>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-5 pt-2">
          {/* Stack */}
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
            {project.stack.map((tech) => (
              <li key={tech} className="font-mono text-meta uppercase text-fg-dim">
                {tech}
              </li>
            ))}
          </ul>

          {/* Um botão por destino — só quando o card não é um link único */}
          {multiLink && (
            <div className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 font-mono text-meta uppercase text-fg-muted transition-colors duration-fast hover:border-accent/60 hover:text-accent-bright focus-visible:outline-offset-4"
                >
                  {link.label}
                  <ArrowUpRight
                    size={14}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="transition-transform duration-fast group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );

  const wrapperClass = cn('block h-full focus-visible:outline-offset-4', featured && 'col-span-full');

  // Sem link nenhum: o card aparece, mas não é clicável.
  if (!href) return <div className={wrapperClass}>{Card}</div>;

  const CardLink = isInternal ? (
    <Link href={`/${locale}${href}`}className={wrapperClass} aria-label={project.name}>
      {Card}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={wrapperClass}
      aria-label={project.name}
    >
      {Card}
    </a>
  );

  return CardLink;
}
