import "./test-resolve.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

/* Contatos, redes, vídeos e textos institucionais (revisão de 2026-12). */
const { REGIONS, REGIONS_EN } = await import("./contact-data.ts");
const { SOCIAL_GROUPS } = await import("./social-links.ts");
const { INSTITUTIONAL_VIDEO, PROCESS_VIDEO, youTubeEmbedSrc } = await import("./videos.ts");

const read = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

test("endereços e mapas novos em PT e EN", () => {
  for (const regions of [REGIONS, REGIONS_EN]) {
    const [saoJose, araquari] = regions;
    assert.deepEqual(saoJose.addressLines, ["Rua Francisco Severino de Souza, 641 — Distrito Industrial", "São José, SC — CEP 88104-760"]);
    assert.deepEqual(araquari.addressLines, ["Rua João Elias Claudino, 444 — Corveta", "Araquari, SC — CEP 89245-000"]);
    for (const [region, street, pin] of [
      [saoJose, "Rua Francisco Severino de Souza, 641", "ll=-27.6238691,-48.6443114"],
      [araquari, "Rua João Elias Claudino, 444", "ll=-26.4295081,-48.8103861"],
    ] as const) {
      for (const href of [region.mapHref, region.mapEmbedSrc]) {
        assert.ok(decodeURIComponent(href!).includes(street), href);
      }
      assert.ok(decodeURIComponent(region.wazeHref!).includes(pin), region.wazeHref);
    }
    assert.doesNotMatch(JSON.stringify(regions), /Boabaid|Amorim|Joinville/);
  }
  assert.doesNotMatch(read("components/Footer.tsx"), /Joinville/);
});

test("Araquari: telefone novo como ligação, WhatsApp administrativo preservado, CNPJs intactos", () => {
  for (const regions of [REGIONS, REGIONS_EN]) {
    const [phone, admin] = regions[1].channels;
    assert.deepEqual([phone.display, phone.href, phone.action], ["(47) 3436-2566", "tel:+554734362566", "call"]);
    assert.deepEqual([admin.href, admin.action], ["https://wa.me/5547999496299", "whatsapp"]);
    assert.deepEqual(regions.map((r) => r.cnpj), ["04.910.399/0001-07", "04.910.399/0002-80", "02.111.538/0001-07"]);
  }
});

test("redes sociais separadas por empresa, sem perfis inventados", () => {
  const byCompany = Object.fromEntries(SOCIAL_GROUPS.map((g) => [g.company, g.links.map((l) => l.href)]));
  assert.deepEqual(byCompany, {
    "Almeida Ambiental": [
      "https://www.instagram.com/almeidaambientall/",
      "https://www.facebook.com/AlmeidaAmbiental/",
      "https://www.linkedin.com/company/almeida-ambiental/",
      "https://www.youtube.com/@almeidaambiental8112",
    ],
    "Saturno Ambiental": ["https://www.instagram.com/saturnoambiental/", "https://www.facebook.com/ReciclagemSaturno"],
  });
});

test("vídeos: dois na Home, sob demanda e com papéis corretos", () => {
  assert.equal(INSTITUTIONAL_VIDEO.id, "3aMw2iMagAE");
  assert.equal(PROCESS_VIDEO.id, "bIqxtaUraX8");
  for (const video of [INSTITUTIONAL_VIDEO, PROCESS_VIDEO]) {
    assert.ok(existsSync(`public${video.poster}`), video.poster);
    assert.ok(video.title.pt && video.title.en);
    assert.ok(youTubeEmbedSrc(video.id, "en").startsWith(`https://www.youtube-nocookie.com/embed/${video.id}?`));
  }
  const home = read("components/home/HomePage.tsx");
  assert.equal(home.match(/<YouTubeFacade /g)?.length, 2);
  assert.ok(home.indexOf("video={PROCESS_VIDEO}") > home.indexOf("<ProcessFlowDiagram"));
  // O iframe só pode existir depois do clique.
  assert.match(read("components/shared/YouTubeFacade.tsx"), /\{playing \? \(\s*<iframe/);
});

test("título objetivo na seção de materiais (PT e EN)", () => {
  const page = read("components/almeida-ambiental/AlmeidaAmbientalPage.tsx");
  assert.ok(page.includes('materialsHeadline: "Materiais que fazem parte da operação."'));
  assert.ok(page.includes('materialsHeadline: "Materials handled in the operation."'));
});

test("Saturno: uma única linha tracejada do meio do conector 02→03 até o cartão 02.1", () => {
  const css = read("components/saturno/saturno-flow.module.css");
  const tsx = read("components/saturno/SaturnoFlow.tsx");
  assert.match(css, /\.branchDrop \{[^}]*grid-column: 4;[^}]*grid-row: 1;/);
  assert.match(css, /\.branchDrop::before \{[^}]*top: 50%;[^}]*left: calc\(50% - 0\.75px\);[^}]*dashed/);
  assert.match(css, /\.branchLeg \{\s*display: none;/);
  assert.doesNotMatch(css + tsx, /dropIn|dropOut|branchLegIn|branchLegOut/);
  assert.equal(tsx.split("className={styles.branchDrop}").length, 2);
  assert.equal(tsx.split("className={styles.branchLeg}").length, 2);
});

test("Home e Almeida Ambiental: tratamento opcional ligado por uma única linha tracejada central", () => {
  const css = read("components/almeida-ambiental/process-flow.module.css");
  assert.match(css, /\.lMain::after \{[^}]*top: 50%;[^}]*left: calc\(50% - 0\.75px\);[^}]*dashed/);
  assert.match(css, /\.nOpcional::before \{\s*content: none;/);
  assert.doesNotMatch(css, /\.nOpcional::after/);
});
