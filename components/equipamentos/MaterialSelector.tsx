"use client";

import { useRef, useState } from "react";
import cards from "../shared/MaterialCards.module.css";
import shared from "../shared/company-page.module.css";
import styles from "./material-selector.module.css";
import { MATERIAL_ICONS } from "../icons";
import { SELECTOR_MATERIALS, matchProducts, selectorLabel, type SelectorMaterial } from "../../lib/equipamentos-materiais";
import { PRODUCTS, PRODUCTS_EN } from "../../lib/equipamentos-data";
import type { Locale } from "../../lib/i18n/locale";

const COPY = {
  pt: {
    headline: "Encontre o equipamento para sua operação",
    guide: "Selecione os materiais que sua operação precisa processar.",
    groupLabel: "Materiais",
    find: "Encontrar equipamentos",
    retry: "Tentar novamente",
    selectedCount: (n: number) => (n === 0 ? "Nenhum material selecionado" : n === 1 ? "1 material selecionado" : `${n} materiais selecionados`),
    resultsTitle: "Equipamentos potencialmente compatíveis",
    allInOne: "Um mesmo equipamento atende todos os materiais selecionados.",
    several: "Os materiais selecionados correspondem a equipamentos diferentes.",
    attends: "Materiais atendidos",
    cansNote: "Para alumínio, a indicação vale somente para latas.",
    viewInCatalog: "Ver no catálogo",
    disclaimer:
      "Indicação preliminar conforme as aplicações comercializadas de cada tecnologia. A escolha final depende do material, do volume e do espaço da sua operação.",
  },
  en: {
    headline: "Find the equipment for your operation",
    guide: "Select the materials your operation needs to process.",
    groupLabel: "Materials",
    find: "Find equipment",
    retry: "Try again",
    selectedCount: (n: number) => (n === 0 ? "No materials selected" : n === 1 ? "1 material selected" : `${n} materials selected`),
    resultsTitle: "Potentially compatible equipment",
    allInOne: "A single piece of equipment handles all the selected materials.",
    several: "The selected materials match different pieces of equipment.",
    attends: "Materials handled",
    cansNote: "For aluminum, this recommendation applies to cans only.",
    viewInCatalog: "View in catalog",
    disclaimer:
      "Preliminary guidance based on the applications each technology is offered for. The final choice depends on your material, volume and available space.",
  },
} as const;

/**
 * Seletor de materiais → equipamentos potencialmente compatíveis.
 *
 * A grade reutiliza as classes de MaterialCards (mesmos ícones e proporções
 * do Material Atlas da Almeida Ambiental); o seletor acrescenta o estado
 * interativo e a própria contagem de colunas (material-selector.module.css).
 * Materiais e correspondências: lib/equipamentos-materiais.ts (matriz
 * comercial da cliente, separada da lista institucional).
 */
export default function MaterialSelector({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const products = locale === "en" ? PRODUCTS_EN : PRODUCTS;
  const [selected, setSelected] = useState<SelectorMaterial[]>([]);
  const [shown, setShown] = useState<SelectorMaterial[] | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const toggle = (material: SelectorMaterial) => {
    setSelected((prev) => (prev.includes(material) ? prev.filter((m) => m !== material) : [...prev, material]));
  };

  const find = () => {
    // Preserva a ordem canônica dos materiais, independente da ordem de clique.
    setShown(SELECTOR_MATERIALS.filter((m) => selected.includes(m)));
    requestAnimationFrame(() => {
      resultsRef.current?.focus({ preventScroll: true });
      resultsRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
    });
  };

  const reset = () => {
    setSelected([]);
    setShown(null);
    headingRef.current?.focus();
  };

  const result = shown ? matchProducts(shown) : null;
  const nameOf = (id: string) => products.find((p) => p.id === id);

  return (
    <div id="seletor-de-materiais" className={styles.root}>
      <h3 ref={headingRef} tabIndex={-1} className={`${shared.subheading} ${styles.headline}`}>
        {t.headline}
      </h3>
      <p id="material-selector-guide" className={styles.guide}>
        {t.guide}
      </p>

      <ul className={`${cards.grid} ${cards.ambiental} ${styles.grid}`} role="group" aria-labelledby="material-selector-guide">
        {SELECTOR_MATERIALS.map((material) => {
          const Icon = MATERIAL_ICONS[material];
          const isOn = selected.includes(material);
          return (
            <li key={material} className={styles.cell}>
              <button
                type="button"
                className={`${cards.card} ${styles.tile} ${isOn ? styles.tileOn : ""}`}
                aria-pressed={isOn}
                onClick={() => toggle(material)}
              >
                {Icon && <Icon className={cards.icon} />}
                <span className={cards.name}>{selectorLabel(material, locale)}</span>
                <span className={styles.check} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <p className={styles.count} role="status">
        {t.selectedCount(selected.length)}
      </p>

      {/* Duas colunas iguais. A direita fica RESERVADA (div vazio, sem controle
          acessível) até a primeira consulta; só então entra "Tentar novamente".
          Ao tentar de novo a seleção e os resultados são limpos e a coluna
          volta a ficar vazia — sem deslocar a composição. */}
      <div className={styles.actions}>
        <button
          type="button"
          className={`${shared.btn} ${shared.btnSolidGold} ${styles.actionBtn}`}
          disabled={selected.length === 0}
          onClick={find}
        >
          {t.find}
        </button>
        {shown !== null ? (
          <button type="button" className={`${shared.btn} ${shared.btnOutlineOnLight} ${styles.actionBtn}`} onClick={reset}>
            {t.retry}
          </button>
        ) : (
          <div aria-hidden="true" />
        )}
      </div>

      <div ref={resultsRef} tabIndex={-1} className={styles.results} aria-live="polite">
        {result && (
          <section aria-labelledby="material-results-title" className={styles.resultsInner}>
            <h4 id="material-results-title" className={styles.resultsTitle}>
              {t.resultsTitle}
            </h4>
            <p className={styles.resultsLead}>{result.singleProductCoversAll ? t.allInOne : t.several}</p>

            <ul className={styles.resultList}>
              {result.products.map((entry) => {
                const product = nameOf(entry.productId);
                if (!product) return null;
                return (
                  <li key={entry.productId} className={styles.resultItem}>
                    <div className={styles.resultHead}>
                      <p className={styles.resultName}>{product.name}</p>
                      <p className={styles.resultMaker}>{product.manufacturer}</p>
                    </div>
                    <p className={styles.resultLabel}>{t.attends}</p>
                    <ul className={styles.chips}>
                      {entry.materials.map((material) => {
                        const Icon = MATERIAL_ICONS[material];
                        return (
                          <li key={material} className={styles.chip}>
                            {Icon && <Icon className={styles.chipIcon} />}
                            {selectorLabel(material, locale)}
                          </li>
                        );
                      })}
                    </ul>
                    {entry.materials.includes("Alumínio") && <p className={styles.basis}>{t.cansNote}</p>}
                    <a className={styles.catalogLink} href={`#${entry.productId}`}>
                      {t.viewInCatalog}
                      <span aria-hidden="true"> ↓</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <p className={styles.disclaimer}>{t.disclaimer}</p>
          </section>
        )}
      </div>
    </div>
  );
}
