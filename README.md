# Blair's space

A personal garden for research projects and blog posts. It's a static site and needs no server or database.

## What's in the folder
- `index.html`: the page structure (every section and the text on it)
- `css/style.css`: all the colours, fonts, layout and animations
- `js/app.js`: everything interactive, including the drawn flowers, the dot-matrix corners, the card deck and torn paper, both writing modes and publishing
- `posts/`: your published posts, one `.json` file each, plus `index.json`, which is built automatically
- `scripts/build-index.mjs`: gathers the post files into `posts/index.json` on each deploy
- `fonts/`: where the Club Lithographer font files go
- `.github/workflows/pages.yml`: automatic deploy to GitHub Pages

## How posts are saved

- While you write, drafts save automatically in your browser.
- When you press **Publish** on the writing desk, the post is also saved as a file in this repository: `posts/<id>.json`. This only happens once you've connected GitHub (see below).
- On every deploy, `scripts/build-index.mjs` gathers those files into `posts/index.json`, and the site reads that file.
- The sample posts only show while there are no real posts yet.

## Put it online: pick one

### A. GitHub Pages (free)
1. Create a repository (for example `blair-space`) and upload everything in this folder, including the hidden `.github` folder.
2. Go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/pages.yml`, which rebuilds the post list and publishes the site to `https://<your-name>.github.io/blair-space/`.
   - On a free account, GitHub Pages needs the repository to be **public**. Your drafts are never in the repo, only published posts.

### B. Cloudflare Pages (free, and works with a private repo)
1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and choose the repository.
2. Leave **Framework preset** as *None*.
3. Set **Build command** to `node scripts/build-index.mjs`.
4. Set **Build output directory** to `/`.
5. Deploy. Every new post file pushed to the repo redeploys the site automatically (in about a minute).

## Connect the Publish button to GitHub (one time)
1. On GitHub, go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Under **Repository access**, choose **Only select repositories** and pick this repo.
3. Under **Permissions**, set **Contents** to **Read and write**. Nothing else is needed.
4. Open your live site, go to **Writing desk → Publish to your live site (GitHub)**, fill in your name, the repo, `main` and the token, then press **Save and test**.

The token stays only in that browser. Use **Forget key** on shared computers. Visitors can play with the writing desk, but without your key nothing they write leaves their own browser.

## Fonts
Montserrat, Dancing Script, Patrick Hand, Tinos (the free stand-in for Times New Roman) and Chonburi all load from Google Fonts, and all of them support Vietnamese. Club Lithographer is a paid font. See `fonts/README.md`.
