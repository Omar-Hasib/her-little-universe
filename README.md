# Her Little Universe — Tawhi Edition 🎀

A React + Vite personalized website starter with a Cute Kawaii × Glassmorphism visual direction.

## Requirements
- Node.js LTS (includes npm)
- A modern browser

## Run locally
1. Extract the ZIP.
2. Open the extracted `her-little-universe` folder in Cursor or VS Code.
3. Open the terminal inside that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Personalize Tawhi's website

Edit `src/data/tawhiData.js`. This is the central content file for:
- Name and nickname
- Welcome message and introduction
- About text and traits
- Gallery captions and image paths
- Letters
- Favourite things
- Appreciation cards
- Surprise messages
- Music tracks

### Add photos
1. Put Tawhi's real photos in `public/images/`.
2. Set `profileImage` to a path such as `/images/tawhi-profile.jpg`.
3. Update each `gallery` item's `src` to a path such as `/images/photo-1.jpg`.

The project intentionally uses placeholders rather than pretending stock images are Tawhi.

### Add music
1. Put an audio file in `public/music/`.
2. Add a track to the `music` array in `src/data/tawhiData.js`, for example:
   `{ title: "Song title", artist: "Artist", src: "/music/song.mp3" }`
3. Music starts only after the visitor presses Play.

## Demo secret corner
The demo password is `tawhi`.

**Security warning:** This is a frontend-only demonstration and is not secure. Do not put private or sensitive content behind it. Real privacy requires server-side authentication and access control.

## Build for deployment
```bash
npm run build
```
The production output is generated in `dist/`.

You can deploy the `dist` folder to Vercel, Netlify, or another static hosting provider. For Vercel, import the project repository and use the default Vite build settings.

## Notes
- This project is a frontend website; it does not include a database or backend.
- Google Fonts are loaded from Google Fonts when internet access is available.
- All content is editable in `src/data/tawhiData.js`.


## Theme and interaction controls
- Use the moon/sun button in the top navigation to switch between the original soft pastel theme and a dark plum theme with rose-pink and lavender accents. Your choice is saved in this browser.
- Cards, buttons, photo frames, floating stickers, and sparkles have gentle hover and motion effects. A subtle pointer-follow glow tracks the cursor on desktop.
