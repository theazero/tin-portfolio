# Tin Åling — portfolio

En portfolio-webbplats för konstnären Tin Åling. Verk i tuftning, punch needle,
textil och lera.

Byggd i React + TypeScript med Vite. Upplägget (fullskärms-bildspel som startsida
med meny i hörnet, Work-galleri och About-sida) är inspirerat av joshuanazario.com.
Titlar sätts i Google-fonten **Lacquer**, all övrig text i Helvetica. Röd accent
och en röd custom cursor.

## Vyer

- **Home** — fullskärms-bildspel av de största/signaturverken (högupplösta original).
- **Work** — hela katalogen i ett masonry-galleri, grupperat i kategorier. Klick
  öppnar en lightbox med pil-navigering (piltangenter/Esc funkar).
- **About** — konstnärsfoto + biografi och kontaktuppgifter.

## Kom igång

```bash
npm install
npm run dev      # startar dev-servern
npm run build    # produktionsbygge till /dist
npm run preview  # förhandsvisa bygget
```

## Struktur

- `src/App.tsx` — hero-bildspel, meny, Work-galleri, lightbox, About, custom cursor
- `src/data.ts` — alla verk (titel, teknik, mått, år, kategori, såld, hero-flagga)
- `src/styles.css` — allt utseende
- `public/works/` — högupplösta bilder på verken
- `public/about.png` — porträtt av konstnären (About)
- `scripts/cutout.mjs` — klipper ut vit bakgrund till transparent PNG

## Innehåll

Verken och konstnärstexten kommer från Tins sida hos
[POM Gallery](https://pomgallery.se/artists/tin-aling). Uppdatera `src/data.ts`
för att lägga till, ta bort eller ändra verk — lägg motsvarande bild i
`public/works/` och peka ut den via `image`-fältet.
