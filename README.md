# Tarang Single-Product Funnel — Static Preview

Self-contained static build (`index.html`, `styles.css`, `app.js`, and local `assets/` downloaded from `https://tarang.online/`). Zero build step required — ready for **GitHub Pages**, **Netlify/Vercel**, or **localhost tunneling**.

## 1. Local Preview (Fastest)
```bash
cd "03-shopify-theme/preview"
python3 -m http.server 8080
```
Open `http://localhost:8080` (or test affiliate attribution with `http://localhost:8080/?ref=SIRDEMO`).

## 2. Localhost Tunneling (Share Live Link on Mobile)
In a second terminal while `python3 -m http.server 8080` is running:
- **Cloudflare Quick Tunnel:** `cloudflared tunnel --url http://localhost:8080`
- **ngrok:** `ngrok http 8080`

## 3. GitHub Pages Deployment
1. Push the contents of `03-shopify-theme/preview/` to the root of a GitHub repo (or a `docs/` folder).
2. Go to **Repo Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.
3. Your static Tarang funnel will be live at `https://<username>.github.io/<repo>/`.

## 4. Quick Edit: Update Final Price or Finish Names
Open `app.js` and edit `TARANG_CONFIG` at the top (plus the matching price span in `index.html`).

## 5. Assets Used (Downloaded from `https://tarang.online/`)
- `assets/logo.png` — Official Tarang monogram
- `assets/header-1.jpeg` — Tarang Basic Reception Table hero lobby photo
- `assets/use-case/1.jpeg` — Corporate reception placement
- `assets/use-case/2.jpeg` — Luxury home & studio placement
- `assets/use-case/3.jpeg` — Boutique hotel lobby placement
- `assets/app-img/1.jpeg`–`3.jpeg` — Tarang companion app showcase
