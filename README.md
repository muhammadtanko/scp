# SCPHPC website

Website for the Sickle Cell Patient Health Promotion Center, built with Next.js (App Router), React, TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/app/layout.tsx` | Fonts, page metadata, header and footer around every page |
| `src/app/page.tsx` | Home |
| `src/app/about/page.tsx` | About Us |
| `src/app/our-work/page.tsx` | Our Work |
| `src/app/get-involved/page.tsx` | Get Involved (with the `#donate` section) |
| `src/app/contact/page.tsx` | Contact |
| `src/components/header.tsx` | Sticky header with mobile menu |
| `src/components/footer.tsx` | Footer |
| `src/components/ui.tsx` | Shared pieces: `Container`, `Eyebrow`, `H1`/`H2`, `Button`, `PhotoSlot`, `Stat`… |
| `src/lib/site.ts` | Contact details, bank details and navigation, in one place |
| `src/app/globals.css` | Tailwind import and the brand colour/font tokens |

## Adding photos

Every photo spot is a `<PhotoSlot label="…" />`. Put the image in `public/` (for example `public/photos/founder.jpg`) and pass it in:

```tsx
<PhotoSlot label="Portrait of Hajia Badiya Inuwa" src="/photos/founder.jpg" className="…" />
```

The label becomes the image's alt text.

## Still to fill in

- Two `[NUMBER]` impact figures on the Our Work page.
- Photos for all photo spots.
