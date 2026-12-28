import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { business, faqs } from "../content/business";
import { servicePages } from "../content/services";
import { whatsappUrl } from "../lib/links";
import {
  breadcrumbSchema,
  pageMetadata,
  serviceSchema,
  siteSchema,
} from "../lib/seo";

// Localização anterior e agenda online desativada não podem voltar ao site.
const outdated = /juquitiba|barnab|godinho|soares|06950|maapp|minhaagenda/i;
const textFile = /\.(tsx?|mjs|md|txt|json|svg|xml|html|css)$/;

function walk(entry: string): string[] {
  if (!statSync(entry).isDirectory()) return [entry];
  return readdirSync(entry).flatMap((name) => walk(path.join(entry, name)));
}

test("código público e documentação não citam a localização anterior", () => {
  const files = ["src", "public", "docs", "README.md"]
    .flatMap(walk)
    .filter((file) => textFile.test(file) && !file.includes("tests"));
  assert.ok(files.length > 20);
  for (const file of files)
    assert.doesNotMatch(readFileSync(file, "utf8"), outdated, file);
});

test("transição para Sorocaba não afirma endereço, abertura ou horário", () => {
  assert.deepEqual(business.location, { city: "Sorocaba", state: "SP" });
  assert.match(faqs[0].answer, /^Ainda não\./);
  const data = JSON.stringify([siteSchema(), servicePages.map(serviceSchema)]);
  assert.doesNotMatch(data, outdated);
  assert.doesNotMatch(
    data,
    /PostalAddress|LocalBusiness|NailSalon|"(address|geo|areaServed|openingHours\w*|aggregateRating|review|price\w*|offers)"/,
  );
  assert.match(whatsappUrl(), /Sorocaba/);
});

test("JSON-LD liga organização, profissional, site e serviços", () => {
  const graph = siteSchema()["@graph"];
  assert.deepEqual(
    graph.map((node) => node["@type"]),
    ["Organization", "Person", "WebSite"],
  );
  const ids = new Set(graph.map((node) => node["@id"]));
  for (const page of servicePages) {
    const schema = serviceSchema(page);
    assert.ok(ids.has(schema.provider["@id"]));
    assert.equal(schema.url, `${business.domain}/servicos/${page.slug}`);
  }
  assert.equal(
    breadcrumbSchema([{ name: "Início", path: "/" }]).itemListElement[0].item,
    `${business.domain}/`,
  );
});

test("metadados definem canônica, Open Graph e descrições únicas por serviço", () => {
  const metadata = pageMetadata("Título", "Descrição", "/contato");
  assert.equal(metadata.alternates?.canonical, "/contato");
  assert.equal(metadata.openGraph?.url, "/contato");
  assert.deepEqual(metadata.robots, { index: true, follow: true });
  const descriptions = servicePages.map((page) => page.description);
  assert.equal(new Set(descriptions).size, descriptions.length);
  for (const description of descriptions) {
    assert.match(description, /em breve em Sorocaba/);
    assert.ok(description.length >= 90 && description.length <= 165, description);
  }
});

test("sitemap e robots de produção expõem todas as rotas canônicas", () => {
  assert.deepEqual(
    sitemap().map((entry) => entry.url.replace(business.domain, "")),
    [
      "/",
      "/servicos",
      ...servicePages.map((page) => `/servicos/${page.slug}`),
      "/galeria",
      "/contato",
      "/privacidade",
    ],
  );
  const result = robots();
  assert.deepEqual(result.rules, { userAgent: "*", allow: "/" });
  assert.equal(result.sitemap, `${business.domain}/sitemap.xml`);
});
