# Brand Kit Renderer

A single-page React application that renders a beautiful, printable brand kit document (7-page A4 PDF) for Boxless AI Ltd clients. The app receives client data via URL query parameters and renders the document designed for PDF capture via Playwright.

## URL Parameters

| Param | Description | Default |
|-------|-------------|---------|
| `name` | Client name | `Your Name` |
| `primary` | Primary brand color (hex) | `#802662` |
| `secondary` | Secondary brand color (hex) | `#4D1F4D` |
| `accent` | Accent brand color (hex) | `#FFB266` |
| `font_heading` | Google Font name for headings | `DM Sans` |
| `font_body` | Google Font name for body | `DM Sans` |
| `positioning` | Positioning statement text | `Your positioning statement` |
| `oneliner` | Banner one-liner (max ~8 words) | `Your one-liner here` |
| `feel_words` | Comma-separated brand feel words | `Strategic, credible, trusted` |
| `rationale` | Design rationale text | `These choices reflect your brand` |
| `logo_1_url` | URL to logo option 1 | (empty) |
| `logo_2_url` | URL to logo option 2 | (empty) |
| `report_date` | Date string | Current date |
| `ready` | If `true`, sets `data-ready` attribute immediately | (empty) |

## Example URL

```
http://localhost:5173/?name=Acme+Corp&primary=%23802662&secondary=%234D1F4D&accent=%23FFB266&font_heading=Playfair+Display&font_body=Inter&positioning=We+help+startups+scale&oneliner=Growth+made+simple&feel_words=Bold%2C+modern%2C+trusted&rationale=The+deep+plum+conveys+authority
```

## Playwright PDF Capture

```javascript
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const params = new URLSearchParams({
    name: 'Acme Corp',
    primary: '#802662',
    secondary: '#4D1F4D',
    accent: '#FFB266',
    font_heading: 'Playfair Display',
    font_body: 'Inter',
    positioning: 'We help startups scale',
    oneliner: 'Growth made simple',
    feel_words: 'Bold, modern, trusted',
    rationale: 'The deep plum conveys authority',
    ready: 'true',
  });

  await page.goto(`https://brandkit.boxless-ai.com/?${params.toString()}`);
  await page.waitForSelector('[data-ready="true"]');

  await page.pdf({
    path: 'brand-kit.pdf',
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });

  await browser.close();
})();
```

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

Deploy to Vercel:
```bash
vercel --prod
```

## Tech Stack

- React 18 + Vite
- No Tailwind CSS (print reliability)
- Inline styles + single CSS file (`index.css`)
- DM Sans + DM Mono from Google Fonts
