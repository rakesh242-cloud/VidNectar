# VidNectar

VidNectar turns a public YouTube video into quick or complete notes and a downloadable PDF. It is a public Cloudflare Worker site hosted with ChatGPT Sites. Visitors do not need an account.

## Configuration

Set `GEMINI_API_KEY` as a Sites production secret. The optional `GEMINI_MODEL` defaults to `gemini-3.8-flash`. The site first sends a public YouTube URL to Gemini for audio and visual analysis. If video analysis fails, it uses accessible YouTube captions as a fallback; visitors may also paste a transcript. The model receives instructions tailored to the video's type, the selected note depth, and the selected focus. A JSON schema fixes the output shape. Server checks reject sparse, repetitive, or non-English notes before they reach the preview or PDF.

Create a key in [Google AI Studio](https://aistudio.google.com/app/apikey), then add it to this Site's production environment as a **secret** named `GEMINI_API_KEY`. Redeploy after changing the secret so the new deployment receives it. Visitors never see or enter the key.

Without an API key, the site returns a setup message. It no longer presents copied caption fragments or a hardcoded sample as contextual analysis. Keep the key on the server, not in the page, repository, or hosting manifest. For a public site, configure an API quota and durable rate limit before allowing large-scale use.

The PDF button exports English notes as a text PDF from the Worker. The bundled jsPDF copy remains available for non-Latin text, though note validation currently requires English. Its license is in `vendor/jspdf/package/LICENSE`. Build the deployable Worker with `node scripts/build-worker.mjs`.

## Local checks

```powershell
node --check worker/index.js
node scripts/validate-artifact.mjs
```

