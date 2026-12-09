# Brand assets

Put the original logo file here (white logo on black, as on the brand board), e.g.
`brand/forme-logo.png`, then run:

```bash
npm run logo -- brand/forme-logo.png
```

This traces the logo's own pixels with potrace (`apt install potrace` / `brew install potrace`), so the
F mark used in the nav and favicon is the exact F from the logo, never redrawn. Outputs:

| File | Used for |
| --- | --- |
| `public/brand/forme-mark.svg` | nav mark (silver gradient fill applied in `Logo.tsx`) |
| `public/brand/forme-wordmark.svg` | wordmark alone |
| `public/brand/forme-logo.svg` | footer lockup |
| `public/brand/forme-logo.png` | Open Graph image |
| `src/app/icon.svg` | favicon |

Commit the generated files. If you already have a vector original (AI/EPS/SVG), export SVGs with those
names instead and skip the script.

Keep the brand board here too (`brand/brand-board.png`) for reference.
