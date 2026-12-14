/**
 * Fonte ÚNICA de verdade dos projetos.
 * Substitui src/lib/projects.ts, src/components/layout/projects.ts
 * e o array inline que existia dentro de FeaturedProjects.tsx.
 *
 * Regra: nenhum dado aqui pode ser inventado. Se não há métrica real,
 * o campo fica ausente — não se preenche com estimativa.
 */

export type ProjectTier = 'system';
export type ProjectStatus = 'production' | 'review' | 'archived';

export interface ApiRoute {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  /** Só o caminho — nunca host, porta ou IP interno. */
  path: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** slug — usado na rota /projetos/[slug] e como chave de i18n */
  id: string;
  tier: ProjectTier;
  status: ProjectStatus;
  /** Ausente = o card simplesmente não mostra o ano. */
  year?: number;
  /** Nome não é traduzido — é nome próprio */
  name: string;
  /** Métrica real. Ausente quando não há número verificável. */
  metric?: { value: string; labelKey: string };
  stack: string[];
  /** Opcional: sem imagem o card cai num layout tipográfico (ver ProjectCard) */
  image?: string;
  /**
   * Projeto sem interface (APIs): no lugar do print, o topo do card mostra
   * estas rotas no estilo de terminal. Ignorado quando há `image`.
   */
  routes?: ApiRoute[];
  /** Ajuste de enquadramento para imagens que não devem ser cortadas */
  imageFit?: 'cover' | 'contain';
  /** Reduz a altura da imagem quando o card ocupa toda a largura */
  featuredImageSize?: 'default' | 'compact';
  /** Link opcional para um case study em PDF */
  caseStudyPdf?: string;
  links: ProjectLink[];
  /** true = tem página de case study própria */
  hasCaseStudy: boolean;
}

/**
 * FAIXA 1 — SISTEMAS
 * Peso visual alto. Case study próprio.
 */
export const SYSTEMS: Project[] = [
  {
    id: 'central_solicitacoes',
    tier: 'system',
    status: 'production',
    year: 2026,
    name: 'Central de Solicitações OAB/MS',
    // 39 Seleção e Inscrição + 5 Certidões + 2 Comissões + 2 Atualização
    // Cadastral — contados nos configs de requerimentos do próprio projeto.
    metric: { value: '48', labelKey: 'central_solicitacoes_metric' },
    stack: ['React', 'React Router', 'Styled Components', 'Axios', 'JWT'],
    // Print em 16:9 (fundo branco estendido embaixo). O nome fica; o CPF foi
    // trocado por um fictício — o original fica fora de /public.
    image: '/images/projects/central-solicitacoes/dashboard.png',
    links: [{ label: 'link_live', href: 'https://centraldesolicitacoes.oabms.org.br' }],
    hasCaseStudy: false,
  },
  {
    id: 'parlatorio_virtual',
    tier: 'system',
    status: 'production',
    // Commits de mar/2025 a dez/2025.
    year: 2025,
    name: 'Parlatório Virtual OAB/MS',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Google Calendar API', 'JWT'],
    // Print com dados de teste (sem dado sensível), completado para 16:9
    // com o fundo da própria página. Original fora de /public.
    image: '/images/projects/agendamento-parlatorio/parlatorio.png',
    // Roda só na rede interna da OAB/MS — sem endereço público, o card fica sem link.
    // Sem métrica: não há número verificável de uso.
    links: [],
    hasCaseStudy: false,
  },
  {
    id: 'app_corregedoria',
    tier: 'system',
    status: 'production',
    // Em produção desde 2023 (o repositório atual só tem commits a partir de nov/2024).
    year: 2023,
    name: 'App Corregedoria OAB/MS',
    stack: ['Flutter', 'Dart', 'Android', 'iOS', 'Firebase', 'REST API'],
    // Print de celular composto num quadro 16:9 com o azul do próprio app.
    // Original fora de /public.
    image: '/images/projects/app-corregedoria/app.png',
    // Dois links → o card mostra um botão por loja (ver ProjectCard).
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.corregedoriaOABMS' },
      { label: 'App Store', href: 'https://apps.apple.com/br/app/corregedoria-oab-ms/id6450463960' },
    ],
    hasCaseStudy: false,
  },
  {
    id: 'apis_oabms',
    tier: 'system',
    status: 'production',
    year: 2026,
    name: 'APIs OAB/MS',
    // Contadas em "apis - oabms": aasp-verificacao-suplementar, anexo-ged,
    // certidao-nada-consta, comissoes, endereco, gerador-titulos,
    // pendencia-notificacao, portes, protocolo, register-login.
    metric: { value: '10', labelKey: 'apis_oabms_metric' },
    stack: ['Node.js', 'Express', 'SQL Server', 'JWT', 'Helmet', 'PM2'],
    // Rotas reais, tiradas dos routers de cada API. Só caminhos: nada de
    // host, porta ou IP da rede interna.
    routes: [
      { method: 'POST', path: '/protocolo/criar' },
      { method: 'POST', path: '/documentos/anexar' },
      { method: 'POST', path: '/titulos/:id/pix' },
      { method: 'POST', path: '/certidoes/nada-consta/emitir' },
      { method: 'GET', path: '/certidoes/nada-consta/validar/:codigo' },
      { method: 'GET', path: '/cep/:cep' },
      { method: 'GET', path: '/comissoes/ativas' },
      { method: 'GET', path: '/profile' },
    ],
    // APIs internas: sem endereço público para linkar.
    links: [],
    hasCaseStudy: false,
  },
];
