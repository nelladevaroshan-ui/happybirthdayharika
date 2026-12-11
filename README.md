# Happy Birthday, Harika ❤️

A romantic, mobile-first digital love letter & birthday experience built with Next.js (App Router), TypeScript, Tailwind CSS, Three.js, Motion, and Lenis.

---

## Quick Customization Guide

### 1. Add Your Favourite Song
- Replace the placeholder file at `public/music/song.mp3` with your chosen MP3 track (keep the exact filename `song.mp3`).
- When Harika taps **"Tap to begin 💌"**, the song starts automatically, and she can pause/resume anytime using the floating button in the top-right corner.

### 2. Change Photos & Captions
- All extracted and web-optimized photos live in `public/photos/photo-01.jpg` through `photo-15.jpg`.
- To edit labels or tags, open `lib/photos.ts` and update `GALLERY_ONE_PHOTOS` and `GALLERY_TWO_PHOTOS`.
- Keep the two arrays using separate photos so each `FanGallery` maintains unique card keys.

### 3. Enable or Change the Special Date Lock
- Open `lib/constants.ts`:
  - Set `ENABLE_DATE_LOCK = true` to show a sweet date-lock question on the intro screen before she can enter.
  - Set `SPECIAL_DATE_ANSWER = "1112"` (or any date/secret word you want — comparison ignores spaces, slashes, and letter case).
  - Customize `DATE_LOCK_QUESTION` and `DATE_LOCK_HINT` as needed.

### 4. Edit the Love Letter or 6 Reasons
- Open `lib/constants.ts` and edit `LOVE_LETTER_PARAGRAPHS` or `REASONS_I_LOVE_YOU`.

### 5. Update Open Graph / WhatsApp Link Preview
- Metadata, title, and favicon are configured in `app/layout.tsx` and `app/icon.svg`.
- The WhatsApp / social link preview image is `public/og-image.png`.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Deploy to Vercel (Free)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Happy Birthday Harika"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Import on Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub.
   - Click **Add New → Project** and select your repository.
   - Leave the default **Next.js** build settings as-is (`npm run build`).
   - Click **Deploy**. In ~1 minute, you will get a live `https://...vercel.app` link to send to Harika!
