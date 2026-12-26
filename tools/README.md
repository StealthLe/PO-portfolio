# tools

`md2pdf.mjs` — генератор PDF из Markdown (адаптирован из `PM-portfolio/tools/md2pdf.mjs`).

Поддерживает: H1/H2/H3, параграфы, списки, таблицы, callout (`>`), **bold**, автоссылки (`https://...`, `github.com/...`), изображения `![подпись](file.png)`, разрыв страницы `<!-- pagebreak -->`, front matter (`kicker`/`subtitle`).

```bash
cd tools
npm install
npm run build        # собирает K2_product_case.pdf, K3_po_case.pdf, K4_po_case.pdf, Kaiten_sandbox_FitAtletic.pdf, PRD_RKO_Onboarding_SME.pdf
npm run build:k2     # только K2_product_case.pdf
npm run build:k3     # только K3_po_case.pdf
npm run build:k4     # только K4_po_case.pdf
npm run build:kaiten # только artifacts/kaiten-sandbox/Kaiten_sandbox_FitAtletic.pdf
npm run build:prd    # только artifacts/fintech-prd-rko/PRD_RKO_Onboarding_SME.pdf
```

Шрифты: DejaVu Sans (пакет `dejavu-fonts-ttf`) — полная поддержка кириллицы и символов `₽`, `→`, `≤`, `≥`.
