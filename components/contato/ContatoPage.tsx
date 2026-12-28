import { Fragment } from "react";
import Link from "next/link";
import shared from "../shared/company-page.module.css";
import styles from "./contato.module.css";
import Reveal from "../shared/Reveal";
import UnitNav from "./UnitNav";
import { PhoneIcon, WhatsAppIcon } from "../icons";
import { REGIONS, REGIONS_EN, type Channel } from "../../lib/contact-data";
import { localizeHref } from "../../lib/i18n/routes";
import type { Locale } from "../../lib/i18n/locale";

const DIRECTORY = [
  { id: "sao-jose", title: "São José" },
  { id: "araquari", title: "Araquari" },
  { id: "blumenau", title: "Blumenau" },
];

const withMessage = (href: string, message: string) => `${href}?text=${encodeURIComponent(message)}`;

const COPY = {
  pt: {
    eyebrow: "Contato",
    heroTitle: "Encontre o canal certo para sua operação.",
    directoryAriaLabel: "Diretório de unidades",
    progressLabel: "Progresso pelas unidades",
    progressTemplate: "Unidade {index} de {total}: {title}",
    channelsLabel: "Canais de contato",
    openInGoogleMaps: "Abrir no Google Maps",
    openInWaze: "Abrir no Waze",
    newTab: "abre em nova aba",
    finalHeadline: "Três frentes. Um mesmo Grupo.",
    finalBody:
      "Almeida Ambiental, Almeida Equipamentos e Saturno Ambiental trabalham de forma complementar para conectar gestão de resíduos, tecnologia e presença regional.",
    backToHome: "Voltar para a Home",
    ourStory: "Conheça nossa história",
    typeLabelWhatsapp: "WhatsApp",
    typeLabelPhone: "Telefone",
    callCta: "Ligar",
    whatsappCta: "Falar pelo WhatsApp",
    talkTo: (label: string) => `Falar com ${label}`,
  },
  en: {
    eyebrow: "Contact",
    heroTitle: "Find the right channel for your operation.",
    directoryAriaLabel: "Unit directory",
    progressLabel: "Progress through units",
    progressTemplate: "Unit {index} of {total}: {title}",
    channelsLabel: "Contact channels",
    openInGoogleMaps: "Open in Google Maps",
    openInWaze: "Open in Waze",
    newTab: "opens in a new tab",
    finalHeadline: "Three fronts. One Group.",
    finalBody:
      "Almeida Ambiental, Almeida Equipamentos and Saturno Ambiental work together, connecting waste management, technology and regional presence.",
    backToHome: "Back to Home",
    ourStory: "See our story",
    typeLabelWhatsapp: "WhatsApp",
    typeLabelPhone: "Phone",
    callCta: "Call",
    whatsappCta: "Chat on WhatsApp",
    talkTo: (label: string) => `Talk to ${label}`,
  },
} as const;

/** Endereço em linhas semânticas: cada linha é um bloco que quebra de forma
 *  natural (text-wrap: balance) e cada trecho separado por " — " (e o CEP)
 *  é um bloco inline que não se parte no meio — sem <br> nem largura fixa.
 *  O travessão fica colado ao trecho anterior (NBSP) para nunca abrir linha. */
function AddressLine({ line }: { line: string }) {
  const parts = line.split(" — ");
  return (
    <span className={styles.addressLine}>
      {parts.map((part, index) => (
        <Fragment key={part}>
          <span className={styles.addressPart}>
            {part}
            {index < parts.length - 1 ? " —" : null}
          </span>
          {index < parts.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

function channelCopy(channel: Channel, locale: Locale) {
  const t = COPY[locale];
  const typeLabel = channel.action === "whatsapp" ? t.typeLabelWhatsapp : t.typeLabelPhone;
  const meta = channel.label === typeLabel ? channel.display : `${typeLabel} · ${channel.display}`;
  const cta = channel.action === "call" ? t.callCta : channel.label === "WhatsApp" ? t.whatsappCta : t.talkTo(channel.label);
  return { meta, cta };
}

/**
 * /contato — reconstrução da arquitetura visual (2026-08-20): a página
 * inteira responde a uma única sequência (Qual unidade? → Onde fica? →
 * Como chego lá? → Como falo com ela?), não mais um mosaico de mini
 * landing pages por empresa. Hero escuro → diretório compacto → São José /
 * Araquari / Blumenau sobre a MESMA superfície clara contínua
 * (--color-stone-warm, sem alternância cream/verde por unidade) → CTA
 * terminal escuro. Cada unidade segue a mesma gramática (identidade → CNPJ
 * recuado → localização com Google Maps real → ações Maps/Waze → canais de
 * contato), sem reordenar por empresa. Mapas ilustrativos (Magnific)
 * removidos; Google Maps real via iframe keyless (`output=embed`, sem
 * chave/API — ver lib/contact-data.ts). Dados oficiais em
 * lib/contact-data.ts — sem fax, sem e-mail.
 */
export default function ContatoPage({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const regions = locale === "en" ? REGIONS_EN : REGIONS;

  return (
    <div className={styles.page} data-page="contato">
      {/* ---------------- Hero ---------------- */}
      <section className={`${shared.toneForest} ${styles.heroSection}`}>
        <div className={shared.container}>
          <div className={styles.heroGrid}>
            <Reveal className={styles.heroCopy}>
              <p className={`${shared.eyebrow} ${shared.eyebrowAccent}`}>{t.eyebrow}</p>
              <h1 className={styles.heroTitle}>{t.heroTitle}</h1>
            </Reveal>

            <Reveal className={styles.heroOfficeMedia} style={{ transitionDelay: "80ms" }}>
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet="/images/captacao-2026/foto-escritorio-contatos-mobile.webp"
                />
                <img
                  src="/images/captacao-2026/foto-escritorio-contatos-desktop.webp"
                  alt={
                    locale === "en"
                      ? "Administrative and customer service office of Grupo Almeida"
                      : "Escritório administrativo e de atendimento do Grupo Almeida"
                  }
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Diretório sticky + Unidades ---------------- */}
      <div className={styles.units}>
        <UnitNav
          items={DIRECTORY}
          ariaLabel={t.directoryAriaLabel}
          progressLabel={t.progressLabel}
          progressTemplate={t.progressTemplate}
        />

        {regions.map((region) => {
          const hasLocation = Boolean(region.addressLines && region.addressLines.length > 0);

          return (
            <section key={region.id} id={region.id} tabIndex={-1} className={`${shared.chapterMiddle} ${shared.toneStone} ${styles.unitBlock}`}>
              {/* Links antigos para a unidade continuam caindo aqui. */}
              {region.id === "araquari" && <span id="araquari-joinville" />}
              <div className={shared.container}>
                <Reveal>
                  <div className={`${styles.unitGrid} ${!hasLocation ? styles.unitGridNoLocation : ""}`}>
                    <div className={styles.unitIdentity}>
                      <p className={`${shared.eyebrow} ${styles.unitEyebrow}`}>{region.eyebrow}</p>
                      <h2 className={`${shared.subheading} ${styles.unitTitle}`}>{region.headline}</h2>
                      <p className={`${shared.body} ${styles.unitDescription}`}>{region.description}</p>
                      {region.note && <p className={styles.unitNote}>{region.note}</p>}
                    </div>

                    <p className={styles.unitCnpj}>
                      {region.cnpjLabel}: <span className={styles.nowrap}>{region.cnpj}</span>
                    </p>

                    {hasLocation && (
                      <div className={styles.unitLocation}>
                        <p className={styles.addressText}>
                          {region.addressLines!.map((line) => (
                            <AddressLine key={line} line={line} />
                          ))}
                        </p>

                        {region.mapEmbedSrc && (
                          <div className={styles.mapFrame}>
                            <iframe
                              src={region.mapEmbedSrc}
                              title={region.mapEmbedTitle ?? (locale === "en" ? `Map — ${region.headline}` : `Mapa — ${region.headline}`)}
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            />
                          </div>
                        )}

                        <div className={styles.mapActions}>
                          {region.mapHref && (
                            <a className={styles.mapBtn} href={region.mapHref} target="_blank" rel="noopener noreferrer" aria-label={`${t.openInGoogleMaps} (${t.newTab})`}>
                              <img src="/brand/external/google-maps.svg" alt="" width="18" height="26" className={styles.mapBtnIcon} />
                              Google Maps
                            </a>
                          )}
                          {region.wazeHref && (
                            <a className={styles.mapBtn} href={region.wazeHref} target="_blank" rel="noopener noreferrer" aria-label={`${t.openInWaze} (${t.newTab})`}>
                              <img src="/brand/external/waze.svg" alt="" width="24" height="24" className={styles.mapBtnIcon} />
                              Waze
                            </a>
                          )}
                        </div>
                      </div>
                    )}

                    <div className={styles.unitChannels}>
                      <span className={styles.channelGroupLabel}>{t.channelsLabel}</span>
                      <div className={styles.channelList}>
                        {region.channels.map((channel) => {
                          const { meta, cta } = channelCopy(channel, locale);
                          const isWhatsApp = channel.action === "whatsapp";
                          return (
                            <div key={channel.href} className={styles.channelRow}>
                              <div className={styles.channelText}>
                                <span className={styles.channelName}>{channel.label}</span>
                                <span className={styles.channelMeta}>{meta}</span>
                              </div>
                              <a
                                className={`${shared.btn} ${shared.btnCompact} ${shared.btnSolidGold}`}
                                href={isWhatsApp ? withMessage(channel.href, region.whatsappMessage) : channel.href}
                                target={isWhatsApp ? "_blank" : undefined}
                                rel={isWhatsApp ? "noopener noreferrer" : undefined}
                              >
                                {isWhatsApp ? <WhatsAppIcon /> : <PhoneIcon />}
                                {cta}
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* ---------------- Fechamento ---------------- */}
      <section className={`${shared.pageClose} ${shared.toneCarvao} ${shared.finalCta}`}>
        <div className={shared.container}>
          <h2 className={shared.finalCtaHeadline}>{t.finalHeadline}</h2>
          <p className={shared.body}>{t.finalBody}</p>
          <div className={styles.closeLinks}>
            <Link className={shared.btnEditorial} href={localizeHref("/historia", locale)}>
              {t.ourStory}
            </Link>
            <Link className={shared.btnEditorial} href={localizeHref("/", locale)}>
              {t.backToHome}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
