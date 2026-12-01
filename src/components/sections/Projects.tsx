import { useTranslations } from 'next-intl';

import { Container } from '@/components/ui/Container';
import { ProjectCard } from './ProjectCard';
import { SlideUp } from '@/components/motion/SlideUp';
import { SYSTEMS } from '@/data/projects';

/**
 * Projects — Server Component (SlideUp é o único wrapper client).
 *
 * Uma faixa só: 02 Sistemas → cards em uma grade 2×2.
 */
export function Projects() {
  const t = useTranslations('projects');
  return (
    // Padding no topo próprio: a dobradiça que antes entregava esse
    // respiro foi removida. O rodapé segue sem padding — quem dá o
    // intervalo até Sobre é o pt daquela seção.
    <section id="projects" className="relative scroll-mt-24 pt-section md:pt-section-lg">
      <Container>
        <SlideUp>
          <div className="flex items-center gap-4">
            <span className="meta-label shrink-0 text-accent-bright">{t('index_systems')}</span>
            <span className="rule-accent" />
          </div>
          <div className="mt-block grid gap-x-8 gap-y-5 md:grid-cols-12">
            <h2 className="font-display text-heading text-fg md:col-span-6">{t('title')}</h2>
            <p className="text-lede text-fg-muted md:col-span-6 md:self-end">{t('intro')}</p>
          </div>
        </SlideUp>

        <div className="mt-group grid grid-cols-1 gap-6 md:grid-cols-2">
          {SYSTEMS.map((project, i) => (
            <SlideUp key={project.id} delay={0.08 * i} distance={24}>
              <ProjectCard project={project} />
            </SlideUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
