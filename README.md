# Shivam Kumar Kunwar — Portfolio

A modern, responsive personal portfolio built with React and Vite.

## Run locally

1. Install [Node.js](https://nodejs.org/) (version 18 or newer).
2. Open this folder in a terminal.
3. Run:

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

## Customize

- Profile content and links: `src/App.jsx`
- Projects and skills: `src/data.js`
- Colors and styling: `src/styles.css`
- Profile photo: `public/shivam-profile.png`

## Upload to GitHub

```bash
git init
git add .
git commit -m "Add personal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## Deploy to Vercel

1. Sign in at [vercel.com](https://vercel.com/) with GitHub.
2. Click **Add New → Project**.
3. Import this repository.
4. Vercel will detect Vite automatically.
5. Click **Deploy**.

Build command: `npm run build`  
Output directory: `dist`
