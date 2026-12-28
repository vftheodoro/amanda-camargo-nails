import assert from "node:assert/strict";
import { writeFile, mkdir } from "node:fs/promises";
const base = process.argv[2] || "http://localhost:3100";
const routes = [
  "/",
  "/servicos",
  "/servicos/alongamento-de-unhas",
  "/servicos/banho-de-gel",
  "/servicos/manicure",
  "/servicos/pedicure",
  "/galeria",
  "/contato",
  "/privacidade",
];
const results = [];
const preview = process.argv.includes("--preview");
const outdated = /juquitiba|barnab|godinho|soares|06950|maapp|minhaagenda/i;
const internal = new Set();
const titles = new Set();
const descriptions = new Set();
for (const route of routes) {
  const response = await fetch(`${base}${route}`);
  assert.equal(response.status, 200, route);
  const html = await response.text();
  assert.ok(
    !html.includes('class="announcement"'),
    `Faixa superior removida: ${route}`,
  );
  assert.doesNotMatch(html, outdated, `Localização anterior: ${route}`);
  assert.doesNotMatch(html, /já atend[eo]mos|atendemos em|atende em Sorocaba(?!\?)|venha me conhecer/i, `Atendimento ativo: ${route}`);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  assert.ok(title && !titles.has(title), `Título único: ${route}`);
  assert.ok(description && !descriptions.has(description), `Descrição única: ${route}`);
  titles.add(title);
  descriptions.add(description);
  if (!["/galeria", "/privacidade", "/servicos"].includes(route))
    assert.ok(`${title} ${description}`.includes("Sorocaba"), `Sorocaba no título ou descrição: ${route}`);
  const robotsMeta = [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((m) => m[1]);
  assert.deepEqual(robotsMeta, [preview ? "noindex, nofollow" : "index, follow"], `Robots: ${route}`);
  for (const property of ["og:title", "og:description", "og:url", "og:image"])
    assert.ok(html.includes(`property="${property}"`), `${property}: ${route}`);
  for (const image of html.match(/<img\b[^>]*>/g) || [])
    assert.match(image, /\salt="/, `alt: ${route}`);
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"]*)"/g))
    internal.add(href);
  if (route === "/") {
    assert.ok(
      html.includes("Comparar antes e depois ilustrativos"),
      "Comparador acessível",
    );
    assert.ok(
      html.includes("Comparação ilustrativa criada com IA"),
      "Origem do antes e depois identificada",
    );
  }
  assert.equal(
    (html.match(/<h1(?:\s|>)/g) || []).length,
    1,
    `Um único h1: ${route}`,
  );
  assert.ok(html.includes('lang="pt-BR"'), `Idioma: ${route}`);
  assert.ok(
    html.includes(
      `href="https://amandacamargonails.com.br${route === "/" ? "" : route}`,
    ),
    `Canônica: ${route}`,
  );
  assert.ok(
    html.includes("application/ld+json"),
    `Dados estruturados: ${route}`,
  );
  const schemas = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ].map((match) => JSON.parse(match[1]));
  assert.ok(
    schemas.some((item) => item["@graph"]?.some((node) => node["@type"] === "Organization")),
    `Organization: ${route}`,
  );
  if (route.startsWith("/servicos/"))
    assert.ok(schemas.some((item) => item["@type"] === "Service"), `Service: ${route}`);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.ok(
    response.headers
      .get("content-security-policy")
      ?.includes("object-src 'none'"),
  );
  results.push({
    route,
    status: response.status,
    title,
    description,
    schemas: schemas.map((item) => item["@type"] ?? item["@graph"].map((node) => node["@type"])),
  });
}
// Links internos: cada destino responde 200 e cada âncora existe na página.
for (const href of internal) {
  const [pathname, hash] = href.split("#");
  const response = await fetch(`${base}${pathname || "/"}`);
  assert.equal(response.status, 200, `Link: ${href}`);
  if (hash) assert.ok((await response.text()).includes(`id="${hash}"`), `Âncora: ${href}`);
}
const llms = await fetch(`${base}/llms.txt`);
assert.equal(llms.status, 200, "llms.txt");
assert.doesNotMatch(await llms.text(), outdated);
const sitemap = await fetch(`${base}/sitemap.xml`).then((response) =>
  response.text(),
);
const robotsTxt = await fetch(`${base}/robots.txt`).then((response) => response.text());
if (preview) {
  assert.ok(!sitemap.includes("<loc>"), "Sitemap vazio no preview");
  assert.ok(robotsTxt.includes("Disallow: /"), "Robots bloqueia preview");
  assert.equal((await fetch(base)).headers.get("x-robots-tag"), "noindex, nofollow");
} else {
  for (const route of routes)
    assert.ok(
      sitemap.includes(`https://amandacamargonails.com.br${route === "/" ? "/" : route}</loc>`),
      `Sitemap: ${route}`,
    );
  assert.ok(robotsTxt.includes("Sitemap: https://amandacamargonails.com.br/sitemap.xml"));
  assert.equal((await fetch(base)).headers.get("x-robots-tag"), null);
}
const missing = await fetch(`${base}/pagina-inexistente`).then((response) => response.text());
assert.ok(missing.includes('content="noindex"'), "404 com noindex");
assert.ok(!missing.includes('content="index, follow"'), "404 sem index");
assert.doesNotMatch(missing, outdated, "404 sem localização anterior");
assert.equal((await fetch(`${base}/pagina-inexistente`)).status, 404);
assert.equal((await fetch(`${base}/servicos/inexistente`)).status, 404);
for (const asset of [
  "/favicon.png",
  "/apple-icon.png",
  "/images/silk-background.webp",
  "/images/amanda-editorial.webp",
  "/opengraph-image",
])
  assert.equal((await fetch(`${base}${asset}`)).status, 200, asset);
await mkdir("artifacts", { recursive: true });
await writeFile(
  "artifacts/verification.json",
  JSON.stringify(
    { base, checkedAt: new Date().toISOString(), results },
    null,
    2,
  ),
);
console.log(
  `Verificados: ${routes.length} páginas, canônicas, metadados, JSON-LD, segurança, sitemap, robots, imagens e respostas 404.`,
);
