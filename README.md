# thiagoabreu9.github.io

Meu portfólio: o que estou construindo, o roadmap do que estou estudando e os próximos vídeos do canal no YouTube. Inglês como idioma padrão, com opção de português.

Site: https://thiagoabreu9.github.io

## Como atualizar

1. Edite o conteúdo em `site.js` (as listas `NOW`, `RM`, `PJ`, `VD`, `XP`, `STK` e os textos em `T`, sempre em pares `[inglês, português]`).
2. Para mudar layout ou estilo, edite `src/template.html`.
3. Rode `node build.mjs` (Node 18+, sem dependências). Ele gera o `index.html` já com o conteúdo em inglês e a data de atualização.
4. Faça commit e push na `main`. O GitHub Pages publica em cerca de um minuto.

O `index.html` gerado funciona mesmo sem JavaScript. No navegador, o `site.js` cuida da troca de idioma, das abas do roadmap e das animações.

## Estrutura

- `src/template.html` — layout, estilos e marcadores `{{...}}`
- `site.js` — conteúdo, funções que montam o HTML e o comportamento no navegador
- `build.mjs` — junta os dois e escreve o `index.html`
- `index.html` — arquivo publicado (gerado, não edite à mão)
