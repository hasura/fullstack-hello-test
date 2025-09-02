import express from "express";
import fetch from "node-fetch";

const PORT = process.env.PORT || 3000;
const API_BASE_URL = process.env.API_BASE_URL;

if (!API_BASE_URL) {
  // eslint-disable-next-line no-console
  console.error("API_BASE_URL is required but not set");
  process.exit(1);
}

const app = express();

app.get("/healthz", (_req, res) => {
  res.json({ ok: true });
});

app.get("/whoami", async (_req, res) => {
  try {
    // Hit a benign endpoint; with GitHub it's /rate_limit
    const r = await fetch(`${API_BASE_URL.replace(/\/$/, "")}/rate_limit`, {
      headers: { "User-Agent": "PromptQL" }
    });
    const json = await r.json();
    res.json({
      upstream: API_BASE_URL,
      ok: true,
      sample: json?.rate?.limit ?? null
    });
  } catch (err) {
    res.status(502).json({ ok: false, error: String(err) });
  }
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`api listening on :${PORT}`);
});
