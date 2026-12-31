# Página pessoal trilíngue

Fonte do GitHub Pages deste repositório. Site estático, sem etapa de build.

## Estrutura

- `index.html` — pt-BR (idioma padrão, `x-default`)
- `en/index.html` — inglês
- `he/index.html` — hebraico (`dir="rtl"`)
- `assets/css/site.css` — estilo compartilhado pelos três idiomas
- `assets/js/site.js` — ano, relógio e botão de copiar e-mail
- `assets/img/perfil.jpg` — foto de perfil

## Como editar

1. Altere o texto em `index.html` (pt-BR) e replique a mesma alteração em `en/index.html` e `he/index.html`.
2. Mantenha os mesmos `id` de seção, a mesma quantidade de cards e os mesmos links externos nos três arquivos.
3. Rode a verificação de paridade:

   ```bash
   node tools/check-i18n.mjs
   ```

4. Para conferir o resultado localmente, sirva a pasta `docs/` com um servidor estático e abra `/`, `/en/` e `/he/`.

## Publicação

O GitHub Pages publica a pasta `docs/` da branch `main`. A URL esperada é `https://mzet97.github.io/mzet97/`, com `/en/` e `/he/` para os demais idiomas.

Os caminhos de assets são relativos de propósito: a página é servida em um subcaminho. `canonical`, `hreflang` e `og:url` usam URLs absolutas.
