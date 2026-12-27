# tools

`md2pdf.mjs` — генератор PDF из Markdown (адаптирован из `PM-portfolio/tools/md2pdf.mjs`).

Поддерживает: H1/H2/H3, параграфы, списки, таблицы, callout (`>`), **bold**, автоссылки (`https://...`, `github.com/...`), изображения `![подпись](file.png)`, разрыв страницы `<!-- pagebreak -->`, front matter (`kicker`/`subtitle`).

```bash
cd tools
npm install
npm run build           # собирает все 10 PDF (K2, K3, K4, K5 case/framework, Kaiten, PRD, Strategy, A/B, Discovery)
npm run build:k2        # только K2_product_case.pdf
npm run build:k3        # только K3_po_case.pdf
npm run build:k4        # только K4_po_case.pdf
npm run build:k5        # оба PDF кейса К5 (K5_po_case.pdf + K5_po_framework.pdf)
npm run build:k5-case      # только K5_po_case.pdf
npm run build:k5-framework # только K5_po_framework.pdf
npm run build:kaiten    # только artifacts/kaiten-sandbox/Kaiten_sandbox_FitAtletic.pdf
npm run build:prd       # только artifacts/fintech-prd-rko/PRD_RKO_Onboarding_SME.pdf
npm run build:strategy  # только artifacts/product-strategy-roadmap/Product_Strategy_Roadmap_SME.pdf
npm run build:ab        # только artifacts/experiment-ab-analytics/AB_Experiment_Design_Fintech.pdf
npm run build:discovery # только artifacts/discovery-custdev-interviews/Product_Discovery_CustDev_SME.pdf
```

Шрифты: DejaVu Sans (пакет `dejavu-fonts-ttf`) — полная поддержка кириллицы и символов `₽`, `→`, `≤`, `≥`.
