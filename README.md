# Akhil's portfolio

A responsive developer portfolio built with React, Vite, Framer Motion, and plain CSS.

## Run locally

Use Node.js 20.19+ or 22.12+ (Node.js 24 works as well).

```sh
npm install
npm run dev
```

Open the URL printed by Vite. To verify the production build, run `npm run build` and then `npm run preview`. The generated site lives in `dist/`.

## Personalize the portfolio

Edit `src/content.js` to add your photo, email address, GitHub and LinkedIn URLs, and project tech stacks and links. Leave unconfirmed fields blank to display the placeholder state. Project screenshots are stored in `public/`. Update the skills in their groups as needed.

For a local photo, save an optimized image in `public/` and set `photo` to a relative path such as `./akhil.webp`.

The contact form opens a prefilled draft in the visitor's email app once you set `profile.email`. The visitor sends the message from that app.
