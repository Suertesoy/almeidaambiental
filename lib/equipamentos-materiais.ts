import { translateMaterial, type CoreMaterial } from "./materials";

/**
 * Matriz comercial material → equipamento do seletor de /almeida-equipamentos.
 *
 * FONTE DE VERDADE: tabela de materiais e tecnologias comercializadas enviada
 * pela cliente (revisão de 2026-12). Nada é inferido pelo nome da máquina nem
 * por "tipo parecido de material"; qualquer mudança aqui precisa vir dela.
 *
 * Esta lista é SÓ do seletor comercial. A lista institucional de materiais
 * trabalhados pelas operações ambientais continua em CORE_MATERIALS
 * (lib/materials.ts). Ferro e Documentos sigilosos ficam fora daqui porque não
 * há tecnologia comercializada para eles (a trituração de documentos é um
 * serviço ambiental, não um equipamento à venda).
 *
 * "Trituradores" consta na tabela para Madeira, mas ainda não existe no
 * catálogo validado: não entra até haver o produto.
 */
export const SELECTOR_MATERIALS = [
  "Papelão",
  "Papel branco",
  "Gráfica colorida",
  "Sacos de cimento",
  "Jornal",
  "Plástico",
  "Tetra Pak",
  "Madeira",
  "Alumínio",
  "Resíduo orgânico",
] as const satisfies readonly CoreMaterial[];

export type SelectorMaterial = (typeof SELECTOR_MATERIALS)[number];

const PRENSAS = ["apv-90", "apv-100", "k70", "prensas-horizontais"] as const;

export const MATERIAL_MATRIX: Record<SelectorMaterial, readonly string[]> = {
  "Papelão": ["compactador-fuso", ...PRENSAS],
  "Papel branco": PRENSAS,
  "Gráfica colorida": PRENSAS,
  "Sacos de cimento": PRENSAS,
  "Jornal": PRENSAS,
  "Plástico": [...PRENSAS, "crocodile"],
  "Tetra Pak": [...PRENSAS, "crocodile"],
  "Madeira": ["compactador-fuso"],
  /* Somente LATAS de alumínio (ver selectorLabel). */
  "Alumínio": ["apv-90", "apv-100", "k70"],
  "Resíduo orgânico": ["compactador-hidraulico"],
};

/** Nome exibido no seletor. Difere do institucional apenas onde a indicação
 *  comercial é mais restrita que o material: alumínio vale só para latas. */
export function selectorLabel(material: SelectorMaterial, locale: "pt" | "en"): string {
  if (material === "Alumínio") return locale === "en" ? "Aluminum cans" : "Latas de alumínio";
  return translateMaterial(material, locale);
}

export type ProductMatchResult = {
  productId: string;
  materials: SelectorMaterial[];
};

/** Agrupa as correspondências por equipamento (mais materiais atendidos primeiro). */
export function matchProducts(selected: readonly SelectorMaterial[]): {
  products: ProductMatchResult[];
  singleProductCoversAll: boolean;
} {
  const byProduct = new Map<string, ProductMatchResult>();

  for (const material of selected) {
    for (const productId of MATERIAL_MATRIX[material]) {
      const entry = byProduct.get(productId) ?? { productId, materials: [] };
      entry.materials.push(material);
      byProduct.set(productId, entry);
    }
  }

  const products = [...byProduct.values()].sort((a, b) => b.materials.length - a.materials.length);
  const singleProductCoversAll = products.length > 0 && products[0].materials.length === selected.length;

  return { products, singleProductCoversAll };
}
