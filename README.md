# For Minnu — birthday site (Next.js)

The exact site from the claude.ai preview, rebuilt as a Next.js (App Router) project.
Photos and the song are real files in `public/`, so the page loads fast and you can host it anywhere.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
```

Needs Node 18.17 or newer.

## Host it (Vercel, free)

1. Push this folder to a GitHub repo.
2. Go to vercel.com → **Add New → Project** → import the repo → **Deploy**.
   (No settings needed. Or run `npx vercel` from this folder.)
3. Share the `*.vercel.app` link. A custom domain can be added under Project → Settings → Domains.

Netlify / Cloudflare Pages also work with the default `next build`.

## Where things are

| What | File |
| --- | --- |
| Names, captions, letter, messages, which photo goes where | `lib/data.js` |
| Photos | `public/photos/<number>.webp` |
| Song for the opening reel | `public/song.mp3` |
| All styling (same CSS as the preview) | `app/globals.css` |
| Reel (photos cut to the beat) | `components/IntroReel.js` |
| Cake, balloons, mystery boxes, birthday card | `components/Surprises.js` |
| The letter | `components/Letter.js` |

## Common edits

- **Swap a photo:** replace the file in `public/photos/` (keep the same number), or add `NN.webp` and point to `NN` in `lib/data.js`.
- **Re-time the reel to a different song:** replace `public/song.mp3` and change the `at` seconds in `SCENES` (`lib/data.js`).
  Each `at` is the second that photo appears. For a 0.36 s beat, use steps of about 0.36.
- **Edit the letter:** `LETTER` in `lib/data.js` (`t` = normal paragraph, `q` = highlighted line).
- **Secret message:** tap the "For Minnu" title in the top bar 5 times.

## Notes

- The sound needs a tap (browsers block autoplay), which is why the reel starts with a ▶ button.
- The opening song is a clip from a film. It's fine for a private gift, but if you make the link public
  you may want to swap it for a track you have the rights to.
