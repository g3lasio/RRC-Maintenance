import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  return (await import(workerUrl.href)).default;
}

const env = {
  ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
};

const context = { waitUntil() {}, passThroughOnException() {} };

test("renders development preview metadata", async () => {
  const worker = await loadWorker();

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    env,
    context,
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.match(await response.text(), developmentPreviewMeta);
});

test("publishes crawl and AI discovery endpoints", async () => {
  const worker = await loadWorker();
  for (const [path, type, pattern] of [
    ["/robots.txt", "text/plain", /Sitemap: .*sitemap\.xml/i],
    ["/sitemap.xml", "application/xml", /<loc>.*\/areas\/sacramento<\/loc>/i],
    ["/llms.txt", "text/plain", /RRC Maintenance & Hauling[\s\S]*\+1-916-775-5412/i],
  ]) {
    const response = await worker.fetch(new Request(`http://localhost${path}`), env, context);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type") ?? "", new RegExp(type), path);
    assert.match(await response.text(), pattern, path);
  }
});

test("renders canonical, language alternatives and structured business data", async () => {
  const worker = await loadWorker();
  const response = await worker.fetch(new Request("http://localhost/areas/sacramento", { headers: { accept: "text/html" } }), env, context);
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /rel=["']canonical["'][^>]*\/areas\/sacramento/i);
  assert.match(html, /hreflang=["']es-US["'][^>]*\/es\/areas\/sacramento/i);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /\+1-916-775-5412/);
});

test("quote endpoint validates safely without sending a lead", async () => {
  const worker = await loadWorker();
  const invalid = await worker.fetch(new Request("http://localhost/api/quote", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  }), env, context);
  assert.equal(invalid.status, 400);

  const honeypot = await worker.fetch(new Request("http://localhost/api/quote", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ companyWebsite: "bot.example" }),
  }), env, context);
  assert.equal(honeypot.status, 200);
  assert.deepEqual(await honeypot.json(), { ok: true });
});
