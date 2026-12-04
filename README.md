# thiagoabreu9.github.io

Meu portfólio: o que estou construindo, o roadmap do que estou estudando e os próximos vídeos do canal no YouTube. Inglês como padrão, com opção de português.

**Site:** https://thiagoabreu9.github.io

Feito com **React 19 + TypeScript + Vite**. O HTML é pré-renderizado no build (abre rápido e funciona sem JavaScript) e depois o React assume no navegador para a troca de idioma, as abas do roadmap e as animações.

## Rodando

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm test           # testes (Vitest)
npm run build      # checa tipos, gera dist/client e pré-renderiza o HTML
npm run preview    # serve o build em http://localhost:4173
```

## Como atualizar o conteúdo

Todo o conteúdo fica em `src/content/`, um arquivo por seção. Textos bilíngues são pares `t2('inglês', 'português')`; nomes iguais nos dois idiomas são strings simples.

| Arquivo | O que muda |
| --- | --- |
| `now.ts` | Seção Now (o primeiro item fica em destaque) |
| `roadmap.ts` | Trilhas, módulos e estado de cada tópico: `done`, `now`, `next` |
| `projects.ts` | Projetos (`featured: true` ocupa a largura toda) |
| `videos.ts` | Próximos vídeos e estado: `script`, `rec`, `plan` |
| `experience.ts` | Linha do tempo da seção About |
| `stack.ts` | Tecnologias (`main: true` destaca) |
| `links.ts` | Links do rodapé (sem `url` = "em breve") |

Textos fixos da interface (títulos, botões) ficam em `src/i18n/strings.ts`. Os testes falham se faltar uma tradução.

Depois de editar, faça commit na `main`: o GitHub Actions roda os testes, faz o build e publica no GitHub Pages.

## Estrutura

```
src/
├── App.tsx                  # monta as seções na ordem da página
├── main.tsx                 # entrada do navegador (hydrate)
├── entry-server.tsx         # entrada do build para pré-renderizar
├── content/                 # dados do site (um arquivo por seção) + tipos
├── i18n/                    # LanguageContext (EN/PT) e textos da interface
├── hooks/                   # useReveal, useActiveSection, usePersistentState
├── lib/                     # formatação de data e helper de estilo
├── styles/                  # tokens de design e estilos globais
└── components/
    ├── layout/              # Header, Footer, Section (rótulo + título + conteúdo)
    ├── ui/                  # Button, LanguageSwitch, StateBadge
    └── sections/            # Hero, Now, Roadmap/, Projects/, Videos, About/, Stack, Follow
scripts/prerender.mjs        # injeta o HTML renderizado no index.html do build
.github/workflows/deploy.yml # testes + build + deploy no GitHub Pages
```

Cada componente tem o seu `*.module.css` ao lado. Cores, fontes e espaçamentos vêm de variáveis em `src/styles/tokens.css`.
