# 🔵 Adryan Pietraski — Portfólio Full-Stack

![Adryan Pietraski](src/app/opengraph-image.png)

Portfólio pessoal de um desenvolvedor full-stack que constrói e mantém sistemas em produção na **OAB/MS**: portais web, app mobile e as APIs que sustentam tudo isso. Bilíngue PT/EN, matriz de pontos reativa em canvas e um orçamento de performance tratado como requisito.

---

## 📝 Sobre o projeto

O posicionamento é direto: **desenvolvedor full-stack que entrega sistemas completos, do banco de dados ao deploy** — e cuida deles depois que entram no ar.

O princípio de construção acompanha esse discurso: se o site diz que eu construo sistemas rápidos e bem feitos, ele próprio precisa ser um. Server Components por padrão, efeitos sem re-render e acessibilidade medida, não estimada.

**Todo o conteúdo é real.** Os sistemas listados estão em produção, os números vieram do código dos próprios projetos e nenhum dado foi inventado: se não existe métrica verificável, o card simplesmente não mostra uma.

---

## 🗂️ Projetos em destaque

| Sistema | O que é | Stack |
|---------|---------|-------|
| **Central de Solicitações OAB/MS** | Portal onde advogados, estagiários e sociedades fazem inscrições, pedem certidões e acompanham protocolos. 48 tipos de requerimento, boleto e PIX integrados | React, React Router, Styled Components, JWT |
| **Parlatório Virtual OAB/MS** | Sistema interno de agendamentos: valida a inscrição do advogado e, na aprovação, cria o evento com link do Google Meet | React, Node.js, Express, PostgreSQL, Google Calendar API |
| **App Corregedoria OAB/MS** | App Android e iOS para o advogado relatar morosidade, violação de prerrogativas e falso advogado, e agendar atendimentos | Flutter, Dart, Firebase |
| **APIs OAB/MS** | 10 APIs REST: protocolo, anexo de documentos, cobrança no Banco do Brasil, Certidão Nada Consta com QR Code, cadastro e login, endereços, comissões e notificação de pendências | Node.js, Express, SQL Server, JWT, PM2 |

Os dados de cada projeto ficam em [`src/data/projects.ts`](src/data/projects.ts) e os textos em [`messages/`](messages/).

> Os prints dos sistemas passaram por revisão antes de entrar em `public/`: CPF, nomes e contatos de terceiros foram removidos ou pixelizados. Os originais ficam fora da pasta publicada.

---

## ✨ Destaques técnicos

### Matriz de pontos reativa no hero
- Canvas 2D sem biblioteca, com grade de 17 px no desktop e 22 px no mobile — menos pontos onde há menos GPU
- Densidade e brilho respondem à distância do ponteiro; no toque, quem reage é o scroll
- Onda de entrada que percorre a grade na abertura da página
- Zero estado do React no caminho: posição via `ref` e custom properties CSS dentro de `requestAnimationFrame`

### Efeitos de ponteiro sem re-render
| Efeito | Onde |
|--------|------|
| **Matriz reativa** | Hero — canvas com densidade por distância |
| **Luz do cursor** | Página inteira — gradiente radial em `--mx`/`--my` |
| **Botões magnéticos** | CTAs do hero — `translate` proporcional ao offset |

### Card de projeto que se adapta ao conteúdo
- **Sistema com interface** → print em 16:9, sem corte e sem ampliação além da versão servida
- **Projeto só de API** → no lugar do print, rotas reais em estilo de terminal (texto de verdade, nítido em qualquer tela)
- **Mais de um destino** (ex.: Play Store + App Store) → um botão por link, em vez de um card inteiro clicável

### Detalhes em CSS puro
- **Reveal do headline** palavra por palavra, rodando antes da hidratação — por isso não usa Framer Motion
- **Barra de progresso** com `animation-timeline: scroll()`, sem nenhum listener de JavaScript
- **Atmosfera** (grid, luz azul, vinheta e grão) em camadas estáticas — nenhuma delas anima

---

## 🛠️ Stack

### Core
- **Next.js 14** (App Router) — Server Components de verdade: a maior parte da página chega como HTML pronto
- **TypeScript** — tipagem de ponta a ponta, do dado ao componente
- **Tailwind CSS 3.4** — design system como tokens em `tailwind.config.ts`

### Animação
- **CSS puro** — reveal, barra de progresso, ondas do botão flutuante
- **Canvas 2D** — a matriz do hero
- **Framer Motion** — só em 3 componentes (`HeroShell`, `Header`, `SlideUp`), onde há estado de scroll ou viewport
- **Lenis** — smooth scroll sem quebrar acessibilidade

### Formulário e dados
- **React Hook Form + Zod** — um schema único validando no navegador **e** na Route Handler
- **Resend via REST** — `fetch` direto na API em vez do SDK, ~200 KB de bundle a menos

### Internacionalização e SEO
- **next-intl** — PT e EN com rota própria por idioma (110 chaves em cada, mesma estrutura)
- **generateMetadata + JSON-LD** — OG e Twitter card por idioma, `schema.org/Person`

### Fontes e ícones
- **next/font** — Switzer variável (local) + Inter + JetBrains Mono, sem CLS
- **lucide-react** + paths da **simple-icons** inlinados em `currentColor`

---

## 🧠 Decisões técnicas

### Server Components por padrão
`"use client"` só aparece onde existe interação real. O Server Component monta o conteúdo; um Client Component fino só aplica o movimento, recebendo o conteúdo por slots. O texto do LCP não espera JavaScript.

### Efeito de cursor nunca passa por estado do React
Um `setState` por `pointermove` é re-render a 60 fps. Todos os efeitos de ponteiro escrevem custom properties CSS dentro de `requestAnimationFrame`. O React renderiza uma vez e sai do caminho.

### `IntersectionObserver`, nunca listener de scroll
Ler `offsetTop` a cada scroll força reflow no meio do frame. O observer entrega a mesma informação sem tocar em layout — é assim que o header muda ao rolar e que o canvas pausa fora da viewport.

### Mobile não é o desktop encolhido
O corte é feito por `@media (pointer: fine)`, não por largura de tela: a pergunta certa é "existe ponteiro preciso?". Sem cursor, a matriz troca de fonte de reação e passa a responder ao scroll.

### Contraste medido
Labels mono em **5.04:1** e borda de campo de formulário em **3.33:1**, atendendo WCAG AA e o critério 1.4.11 (contraste de componente de interface).

### `prefers-reduced-motion` caso a caso
Cada animação tem um estado final definido à mão: o reveal termina legível em vez de parar desfocado, e nada fica congelado no meio.

### Uma fonte de verdade
`src/lib/constants.ts` concentra e-mail, links e handles; `src/data/projects.ts` concentra os projetos. Nenhum contato ou dado de projeto é escrito direto no JSX.

---

## 📊 Orçamento de performance

| Métrica | Alvo |
|---------|------|
| LCP | < 2.0 s |
| CLS | < 0.05 |
| INP | < 100 ms |
| Bundle JS | < 150 KB gzipped |

- Animar só `transform` e `opacity`
- `next/image` em toda imagem, `priority` só no hero
- Rotas geradas estaticamente por idioma

> ⚠️ Lighthouse só vale em build de produção (`npm run build && npm start`). Em `dev` o número não representa nada.

---

## ♿ Acessibilidade

- **Skip link** como primeiro elemento tabulável
- **Formulário com ARIA de verdade** — `aria-invalid`, `aria-describedby`, `role="alert"` e `aria-busy`
- **`:focus-visible`** com contorno próprio
- **Nada exclusivo de hover** — tudo que o cursor revela tem caminho equivalente no toque

---

## 📦 Rodando localmente

### Pré-requisitos
- Node.js 18+
- npm

```bash
git clone https://github.com/Adryan-Pietraski/adryan-portfolio
cd adryan-portfolio
npm install
npm run dev
```

Acesse `http://localhost:3000` — você será redirecionado para `/pt`.

### Antes do primeiro build

**1. Fonte display.** A Switzer é gratuita, mas não vem do npm. Baixe em [fontshare.com/fonts/switzer](https://www.fontshare.com/fonts/switzer) e coloque o arquivo variável em `public/fonts/Switzer-Variable.woff2`.

**2. Envio de e-mail.** Crie `.env.local` na raiz:

```env
RESEND_API_KEY=re_sua_chave
CONTACT_FROM=contato@seudominio.com
```

Sem essas variáveis o formulário não quebra: responde com uma mensagem orientando o visitante a usar outro canal.

**3. WhatsApp (opcional).** O botão flutuante só aparece quando `SOCIAL.whatsapp` está preenchido em `src/lib/constants.ts`, no formato `https://wa.me/55DDNUMERO`.

### Scripts

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Serve o build — é aqui que se mede performance |
| `npm run lint` | ESLint |
| `npm run type-check` | `tsc --noEmit` |

---

## 📁 Estrutura de pastas

```
src/
├── app/
│   ├── [locale]/            # Layout (fontes, JSON-LD, metadata) e página
│   ├── api/contact/         # Route Handler do formulário (Resend via fetch)
│   ├── globals.css          # Atmosfera, reveal, reduced-motion
│   └── opengraph-image.png  # Imagens sociais, favicon e apple-icon por convenção do Next
├── components/
│   ├── hero/                # DotMatrix (canvas), HeroIndex, HeroShell
│   ├── layout/              # Header, Footer, troca de idioma
│   ├── motion/              # SlideUp, WordReveal
│   ├── sections/            # Hero, Projects, ProjectCard, About, Stack, Contact
│   └── ui/                  # Atmosphere, CursorGlow, MagneticLink, ScrollProgress, WhatsAppFab…
├── data/
│   ├── projects.ts          # Todos os projetos (nunca hardcoded no JSX)
│   ├── brands.ts            # Paths da simple-icons em currentColor
│   └── blur.ts              # Placeholders de blur para next/image
├── hooks/                   # useReducedMotion
└── lib/                     # constants (fonte única), fonts, schemas, motion, utils

messages/
├── pt.json
└── en.json

public/images/projects/      # Prints dos sistemas, já revisados
```

---

## 🎨 Design system

| Token | Valor | Uso |
|-------|-------|-----|
| `bg` | `#07070A` | Fundo base |
| `surface` | `#0E0E13` | Cards |
| `accent` | `#2E63FF` | Ultramarino elétrico — o único acento |
| `accent-bright` | `#6E93FF` | Texto e ícone de acento sobre fundo escuro |
| `fg` | `#F2F3F7` | Texto principal — 18.1:1 |
| `fg-muted` | `#8E8FA0` | Texto secundário — 6.3:1 |
| `fg-dim` | `#7C7E92` | Labels mono — 5.04:1 |

Easing padrão `cubic-bezier(0.16, 1, 0.3, 1)`, durações de 200 a 700 ms, entradas com `opacity` + `translateY`. Sem bounce, sem elastic.

---

## 🙏 Créditos

- **Switzer** — [Fontshare](https://www.fontshare.com/fonts/switzer), licença gratuita
- **simple-icons** (CC0) — paths de marca inlinados; as marcas pertencem aos respectivos donos
- **Lucide** — ícones de interface
- **Lenis** — smooth scroll

---

## 🙋‍♂️ Autor

**Adryan Pietraski**
Desenvolvedor Full-Stack · Campo Grande — MS, Brasil

- 💼 [LinkedIn](https://www.linkedin.com/in/adryan-pietraski-938b80334/)
- 🐙 [GitHub](https://github.com/Adryan-Pietraski)
- 📧 [adryanmolinar@gmail.com](mailto:adryanmolinar@gmail.com)
