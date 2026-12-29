import "./test-resolve.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/* Regras comerciais validadas pela cliente (revisão de 2026-12). */
const { SELECTOR_MATERIALS, MATERIAL_MATRIX, matchProducts, selectorLabel } = await import("./equipamentos-materiais.ts");
const { PRODUCTS, PRODUCTS_EN } = await import("./equipamentos-data.ts");
const { CORE_MATERIALS } = await import("./materials.ts");

const PRENSAS = ["apv-90", "apv-100", "k70", "prensas-horizontais"];

/* Escrita por extenso, de propósito: é a tabela da cliente, não uma derivação
   do código que está sendo testado. */
const EXPECTED: Record<string, string[]> = {
  "Papelão": ["compactador-fuso", ...PRENSAS],
  "Papel branco": PRENSAS,
  "Gráfica colorida": PRENSAS,
  "Sacos de cimento": PRENSAS,
  "Jornal": PRENSAS,
  "Plástico": [...PRENSAS, "crocodile"],
  "Tetra Pak": [...PRENSAS, "crocodile"],
  "Madeira": ["compactador-fuso"],
  "Alumínio": ["apv-90", "apv-100", "k70"],
  "Resíduo orgânico": ["compactador-hidraulico"],
};

const read = (p: string) => readFileSync(p, "utf8");
const product = (id: string, list = PRODUCTS) => list.find((p) => p.id === id)!;
const ids = (selected: Parameters<typeof matchProducts>[0]) => matchProducts(selected).products.map((p) => p.productId).sort();

test("seletor comercial tem exatamente as dez categorias válidas", () => {
  assert.deepEqual([...SELECTOR_MATERIALS].sort(), Object.keys(EXPECTED).sort());
  assert.equal(SELECTOR_MATERIALS.length, 10);
});

test("Ferro e Documentos sigilosos saem só do seletor, não da lista institucional", () => {
  for (const material of ["Ferro", "Documentos sigilosos"] as const) {
    assert.ok(!(SELECTOR_MATERIALS as readonly string[]).includes(material));
    assert.ok(!(material in MATERIAL_MATRIX));
    assert.ok(CORE_MATERIALS.includes(material));
  }
  assert.equal(CORE_MATERIALS.length, 12);
});

test("matriz completa: correspondências positivas e negativas", () => {
  for (const material of SELECTOR_MATERIALS) {
    const found = ids([material]);
    for (const { id } of PRODUCTS) {
      assert.equal(found.includes(id), EXPECTED[material].includes(id), `${material} → ${id}`);
    }
  }
});

test("nenhuma recomendação aponta para produto inexistente (PT e EN)", () => {
  for (const id of new Set(Object.values(MATERIAL_MATRIX).flat())) {
    assert.ok(product(id, PRODUCTS), `PT: ${id}`);
    assert.ok(product(id, PRODUCTS_EN), `EN: ${id}`);
  }
});

test("seleção múltipla agrupa por equipamento", () => {
  const paperAndWood = matchProducts(["Papelão", "Madeira"]);
  assert.equal(paperAndWood.products[0].productId, "compactador-fuso");
  assert.deepEqual(paperAndWood.products[0].materials, ["Papelão", "Madeira"]);
  assert.equal(paperAndWood.singleProductCoversAll, true);

  const disjoint = matchProducts(["Madeira", "Resíduo orgânico"]);
  assert.equal(disjoint.singleProductCoversAll, false);
  assert.deepEqual(ids(["Madeira", "Resíduo orgânico"]), ["compactador-fuso", "compactador-hidraulico"]);

  const all = ids([...SELECTOR_MATERIALS]);
  assert.ok(!all.includes("conteineres-almeida"));
});

test("alumínio é identificado como latas", () => {
  assert.equal(selectorLabel("Alumínio", "pt"), "Latas de alumínio");
  assert.equal(selectorLabel("Alumínio", "en"), "Aluminum cans");
  assert.equal(selectorLabel("Papelão", "en"), "Cardboard");
});

test("aplicações do Compactador de Fuso e do Compactador Hidráulico", () => {
  assert.deepEqual(product("compactador-fuso").idealFor, ["Papelão", "Madeira"]);
  assert.deepEqual(product("compactador-fuso", PRODUCTS_EN).idealFor, ["Cardboard", "Wood"]);
  assert.doesNotMatch(product("compactador-fuso").copy, /pl[áa]stico/i);
  assert.doesNotMatch(product("compactador-fuso", PRODUCTS_EN).copy, /plastic/i);
  assert.deepEqual(product("compactador-hidraulico").idealFor, ["Resíduos orgânicos"]);
  assert.deepEqual(product("compactador-hidraulico", PRODUCTS_EN).idealFor, ["Organic waste"]);
});

test("textos aprovados da K70 e do Crocodile", () => {
  assert.equal(
    product("k70").copy,
    "A K70 é uma prensa vertical de duas câmaras, com estrutura robusta, portas nervuradas com travamento por alavanca e cabeçote superior móvel sobre trilhos. Em comparação à APV 90, apresenta um design mais compacto, sendo ideal para espaços reduzidos e operações com menores volumes de papel, papelão e plásticos."
  );
  assert.equal(
    product("crocodile").copy,
    "O Crocodile realiza a separação de líquidos de suas embalagens, permitindo o esvaziamento de produtos vencidos ou fora de especificação. O processo facilita a recuperação e a destinação adequada dos materiais, tornando o descarte mais eficiente e sustentável."
  );
  assert.match(product("k70", PRODUCTS_EN).copy, /Compared with the APV 90, it has a more compact design/);
  assert.match(product("crocodile", PRODUCTS_EN).copy, /expired or off-spec products/);
});

test("modalidades: somente Compra e Consignação nos oito equipamentos", () => {
  assert.equal(PRODUCTS.length, 8);
  const explorer = read("components/equipamentos/ProductExplorer.tsx");
  assert.ok(explorer.includes('modalities: ["Compra", "Consignação"]'));
  assert.ok(explorer.includes('modalities: ["Purchase", "Consignment"]'));
  for (const file of ["components/equipamentos/ProductExplorer.tsx", "components/equipamentos/EquipamentosPage.tsx"]) {
    assert.doesNotMatch(read(file), /"Locação"|"Rental"|locação ou|rental or/);
  }
});

test("oito modelos 3D na coreografia; o contêiner usa os próprios arquivos e é sob medida", async () => {
  const { CHOREOGRAPHY_SEQUENCE, getChoreographyConfigs } = await import("./equipamentos-3d.ts");
  assert.deepEqual(CHOREOGRAPHY_SEQUENCE, [
    "prensas-horizontais",
    "crocodile",
    "conteineres-almeida",
    "compactador-fuso",
    "apv-90",
    "apv-100",
    "k70",
    "compactador-hidraulico",
  ]);
  const configs = getChoreographyConfigs();
  assert.equal(configs.length, 8);
  assert.equal(new Set(configs.map((c) => c.glbUrl)).size, 8);
  for (const c of configs) {
    for (const url of [c.glbUrl, c.posterUrl, c.contactShadowUrl]) assert.ok(read(`public${url}`).length > 0, url);
  }
  // O primeiro fornece o poster inicial da coreografia: WebP com canal alfa (bit 0x10 do VP8X).
  assert.equal(configs[0].posterUrl, "/models/equipamentos/prensa-horizontal/poster.webp");
  // Os oito posters têm transparência real: nenhum fundo retangular enquanto o modelo carrega.
  for (const { posterUrl } of configs) {
    const webp = readFileSync(`public${posterUrl}`);
    assert.equal(webp.toString("ascii", 12, 16), "VP8X", posterUrl);
    assert.ok(webp[20] & 0x10, `${posterUrl}: poster sem alfa`);
  }
  const conteiner = configs[2];
  assert.equal(conteiner.glbUrl, "/models/equipamentos/conteineres-almeida/modelo.glb");

  assert.match(product("conteineres-almeida").copy, /sob medida.*uma das soluções/);
  assert.match(product("conteineres-almeida", PRODUCTS_EN).copy, /custom-built.*one of the solutions/);
  for (const list of [PRODUCTS, PRODUCTS_EN]) {
    assert.doesNotMatch(JSON.stringify([product("conteineres-almeida", list), conteiner]), /fuso|screw/i);
  }
});
