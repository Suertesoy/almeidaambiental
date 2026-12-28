/**
 * Fonte de dados da página /contato.
 *
 * Reconstrução de 2026-08-19: a partir desta versão, os canais publicados
 * aqui vêm EXCLUSIVAMENTE dos dados oficiais fornecidos pelo responsável do
 * projeto para esta tarefa — nunca do site antigo, de buscas externas, de
 * diretórios ou de capturas arquivadas (essas fontes deixaram de ser usadas
 * a partir de agora). Nenhum fax, nenhum e-mail: nenhum dos dois faz parte
 * dos canais oficiais fornecidos, então nenhum aparece na página.
 *
 * Estrutura por região/operação (não mais por empresa) — São José reúne
 * Almeida Ambiental (matriz) e Almeida Equipamentos (mesma estrutura, sem
 * canal próprio); Araquari e Blumenau são blocos independentes.
 *
 * Reconstrução de arquitetura visual (2026-08-20): os mapas passaram de
 * ilustrações editoriais estáticas (Magnific/MCP) para o Google Maps real,
 * incorporado via iframe sem chave/API (`output=embed` — mesmo mecanismo
 * gratuito por trás do "Incorporar um mapa" do Google Maps, sem Maps Embed
 * API, sem billing).
 *
 * Revisão de 2026-12 (informada pela cliente): a matriz passa a ser publicada
 * na Rua Francisco Severino de Souza, 641, e a unidade de Araquari opera na
 * nova sede (Rua João Elias Claudino, 444, Corveta), identificada só como
 * Araquari, com telefone próprio. O WhatsApp administrativo anterior segue
 * como canal distinto (não há confirmação de substituição). CNPJs inalterados.
 */

import type { Locale } from "./i18n/locale";

export type Channel = {
  label: string;
  display: string;
  href: string;
  action: "whatsapp" | "call";
};

export type RegionContact = {
  id: "sao-jose" | "araquari" | "blumenau";
  eyebrow: string;
  headline: string;
  description: string;
  cnpjLabel: string;
  cnpj: string;
  addressLines?: string[];
  /** Link externo "Abrir no Google Maps" (busca por nome + endereço). */
  mapHref?: string;
  /** Link externo "Abrir no Waze". */
  wazeHref?: string;
  /** Google Maps real incorporado (iframe, sem chave/API). */
  mapEmbedSrc?: string;
  mapEmbedTitle?: string;
  channels: Channel[];
  /** Mensagem pré-preenchida dos botões de WhatsApp desta região (Seção 22
   *  da tarefa) — contextualiza empresa/unidade sempre que o próprio CTA
   *  permite identificá-la. */
  whatsappMessage: string;
  /** Nota curta e neutra — nunca linguagem de "estrutura operacional". */
  note?: string;
};

const mapsQuery = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
const wazeQuery = (query: string) => `https://waze.com/ul?q=${encodeURIComponent(query)}&navigate=yes`;
/** Waze por coordenadas: exato mesmo quando a busca textual não acha a rua. */
const wazePin = (lat: number, lon: number) => `https://waze.com/ul?ll=${lat}%2C${lon}&navigate=yes`;
/** Embed keyless do Google Maps (sem Maps Embed API, sem chave, sem billing). */
const mapsEmbed = (query: string) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

export const REGIONS: RegionContact[] = [
  {
    id: "sao-jose",
    eyebrow: "Matriz · São José",
    headline: "Grupo Almeida",
    description: "Atendimento da matriz e suporte às operações do Grupo Almeida em São José.",
    cnpjLabel: "CNPJ Almeida Ambiental",
    cnpj: "04.910.399/0001-07",
    addressLines: ["Rua Francisco Severino de Souza, 641 — Distrito Industrial", "São José, SC — CEP 88104-760"],
    // Com o nome da empresa na query o Maps abre a ficha oficial. Só o
    // endereço cai em "R. Carmelino Giacomelli", nome que o Google dá à via.
    // Coordenadas do Waze = pino dessa mesma ficha (conferido em 2026-12-28).
    mapHref: mapsQuery("Almeida Ambiental, Rua Francisco Severino de Souza, 641, Distrito Industrial, São José, SC, 88104-760"),
    wazeHref: wazePin(-27.6238691, -48.6443114),
    mapEmbedSrc: mapsEmbed("Almeida Ambiental, Rua Francisco Severino de Souza, 641, Distrito Industrial, São José, SC, 88104-760"),
    mapEmbedTitle: "Mapa — Almeida Ambiental, São José, SC",
    channels: [
      { label: "Atendimento", display: "(48) 3259-4444", href: "https://wa.me/554832594444", action: "whatsapp" },
      { label: "Logística", display: "(48) 99946-6066", href: "https://wa.me/5548999466066", action: "whatsapp" },
    ],
    whatsappMessage: "Olá! Vim pelo site do Grupo Almeida e gostaria de falar com a Almeida Ambiental em São José.",
    note: "Para Almeida Equipamentos, utilize os canais da matriz em São José.",
  },
  {
    id: "araquari",
    eyebrow: "Araquari",
    headline: "Almeida Ambiental",
    description: "Atendimento da unidade de Araquari.",
    cnpjLabel: "CNPJ Almeida Ambiental",
    cnpj: "04.910.399/0002-80",
    addressLines: ["Rua João Elias Claudino, 444 — Corveta", "Araquari, SC — CEP 89245-000"],
    // "Almeida Ambiental Araquari" é o nome da ficha oficial no Maps; só o
    // endereço abre uma vista regional com vários pinos.
    mapHref: mapsQuery("Almeida Ambiental Araquari, Rua João Elias Claudino, 444, Corveta, Araquari, SC, 89245-000"),
    wazeHref: wazePin(-26.4295081, -48.8103861),
    mapEmbedSrc: mapsEmbed("Almeida Ambiental Araquari, Rua João Elias Claudino, 444, Corveta, Araquari, SC, 89245-000"),
    mapEmbedTitle: "Mapa — Almeida Ambiental, Araquari, SC",
    channels: [
      { label: "Telefone", display: "(47) 3436-2566", href: "tel:+554734362566", action: "call" },
      { label: "Administrativo", display: "(47) 99949-6299", href: "https://wa.me/5547999496299", action: "whatsapp" },
    ],
    whatsappMessage: "Olá! Vim pelo site do Grupo Almeida e gostaria de falar com a Almeida Ambiental em Araquari.",
  },
  {
    id: "blumenau",
    eyebrow: "Vale do Itajaí",
    headline: "Saturno Ambiental",
    description: "Serviços ambientais, gestão de resíduos e cartonagem em Blumenau e região.",
    cnpjLabel: "CNPJ Saturno Ambiental",
    cnpj: "02.111.538/0001-07",
    addressLines: ["Rua Marechal Rondon, 510 — Salto Norte", "Blumenau, SC — CEP 89065-200"],
    mapHref: mapsQuery("Saturno Ambiental, Rua Marechal Rondon, 510, Salto Norte, Blumenau, SC, 89065-200"),
    wazeHref: wazeQuery("Rua Marechal Rondon, 510, Salto Norte, Blumenau, SC, 89065-200"),
    mapEmbedSrc: mapsEmbed("Saturno Ambiental, Rua Marechal Rondon, 510, Salto Norte, Blumenau, SC, 89065-200"),
    mapEmbedTitle: "Mapa — Saturno Ambiental, Blumenau, SC",
    channels: [
      { label: "Telefone", display: "(47) 3323-8441", href: "tel:+554733238441", action: "call" },
      { label: "WhatsApp", display: "(48) 98464-9289", href: "https://wa.me/5548984649289", action: "whatsapp" },
    ],
    whatsappMessage: "Olá! Vim pelo site do Grupo Almeida e gostaria de falar com a Saturno Ambiental em Blumenau.",
  },
];

/**
 * WhatsApp contextual de um equipamento (Almeida Equipamentos).
 *
 * Não é um canal novo: reaproveita exatamente o número de Atendimento da
 * matriz em São José já publicado acima (a Almeida Equipamentos não tem
 * canal próprio — ver `note` da região) e o mesmo mecanismo de mensagem
 * pré-preenchida que /contato usa. A única diferença é que o nome do
 * equipamento selecionado viaja junto com a ação, para que quem atende já
 * saiba do que se trata. Nenhum número, e-mail ou canal é inventado aqui.
 */
const SAO_JOSE = REGIONS.find((region) => region.id === "sao-jose")!;
const SAO_JOSE_WHATSAPP = SAO_JOSE.channels.find((channel) => channel.action === "whatsapp")!;

export const equipmentWhatsAppHref = (equipmentName: string, locale: Locale = "pt") =>
  `${SAO_JOSE_WHATSAPP.href}?text=${encodeURIComponent(
    locale === "en"
      ? `Hello! I found you through the Grupo Almeida website and I'd like to ask about the ${equipmentName} equipment.`
      : `Olá! Vim pelo site do Grupo Almeida e gostaria de falar sobre o equipamento ${equipmentName}.`
  )}`;

/** Anchors regionais reutilizados pelos CTAs de outras páginas — única
 *  fonte de verdade para não duplicar "/contato#..." espalhado pelo site.
 *  Sempre no formato canônico em português: components/páginas convertem
 *  para a rota em inglês com lib/i18n/routes.ts (`localizeHref`) na hora
 *  de renderizar, então o mesmo valor serve os dois idiomas. */
export const CONTACT_ANCHORS = {
  saoJose: "/contato#sao-jose",
  araquari: "/contato#araquari",
  blumenau: "/contato#blumenau",
};

/* ==========================================================
   VERSÃO EM INGLÊS — mesmos dados oficiais (endereços, CNPJs, números de
   telefone/WhatsApp, links de mapa) da versão em português. Endereços e
   queries de mapa NÃO são traduzidos: são usados como estão para geocoding
   real (Google Maps/Waze) e para localização física por correio. Só
   texto editorial (eyebrow, descrição, nota, mensagem de WhatsApp, rótulos
   de canal e título do mapa) muda de idioma. Ver lib/i18n/locale.ts.
   ========================================================== */
export const REGIONS_EN: RegionContact[] = [
  {
    id: "sao-jose",
    eyebrow: "Headquarters · São José",
    headline: "Grupo Almeida",
    description: "Headquarters service and support for Grupo Almeida's operations in São José.",
    cnpjLabel: "CNPJ Almeida Ambiental",
    cnpj: "04.910.399/0001-07",
    addressLines: ["Rua Francisco Severino de Souza, 641 — Distrito Industrial", "São José, SC — CEP 88104-760"],
    mapHref: REGIONS[0].mapHref,
    wazeHref: REGIONS[0].wazeHref,
    mapEmbedSrc: REGIONS[0].mapEmbedSrc,
    mapEmbedTitle: "Map — Almeida Ambiental, São José, SC",
    channels: [
      { label: "Customer Service", display: "(48) 3259-4444", href: "https://wa.me/554832594444", action: "whatsapp" },
      { label: "Logistics", display: "(48) 99946-6066", href: "https://wa.me/5548999466066", action: "whatsapp" },
    ],
    whatsappMessage:
      "Hello! I found you through the Grupo Almeida website and I'd like to speak with Almeida Ambiental in São José.",
    note: "For Almeida Equipamentos, please use the headquarters channels in São José.",
  },
  {
    id: "araquari",
    eyebrow: "Araquari",
    headline: "Almeida Ambiental",
    description: "Customer service for the Araquari unit.",
    cnpjLabel: "CNPJ Almeida Ambiental",
    cnpj: "04.910.399/0002-80",
    addressLines: ["Rua João Elias Claudino, 444 — Corveta", "Araquari, SC — CEP 89245-000"],
    mapHref: REGIONS[1].mapHref,
    wazeHref: REGIONS[1].wazeHref,
    mapEmbedSrc: REGIONS[1].mapEmbedSrc,
    mapEmbedTitle: "Map — Almeida Ambiental, Araquari, SC",
    channels: [
      { label: "Phone", display: "(47) 3436-2566", href: "tel:+554734362566", action: "call" },
      { label: "Administration", display: "(47) 99949-6299", href: "https://wa.me/5547999496299", action: "whatsapp" },
    ],
    whatsappMessage:
      "Hello! I found you through the Grupo Almeida website and I'd like to speak with Almeida Ambiental in Araquari.",
  },
  {
    id: "blumenau",
    eyebrow: "Vale do Itajaí",
    headline: "Saturno Ambiental",
    description: "Environmental services, waste management and cardboard packaging in Blumenau and the surrounding region.",
    cnpjLabel: "CNPJ Saturno Ambiental",
    cnpj: "02.111.538/0001-07",
    addressLines: ["Rua Marechal Rondon, 510 — Salto Norte", "Blumenau, SC — CEP 89065-200"],
    mapHref: REGIONS[2].mapHref,
    wazeHref: REGIONS[2].wazeHref,
    mapEmbedSrc: REGIONS[2].mapEmbedSrc,
    mapEmbedTitle: "Map — Saturno Ambiental, Blumenau, SC",
    channels: [
      { label: "Phone", display: "(47) 3323-8441", href: "tel:+554733238441", action: "call" },
      { label: "WhatsApp", display: "(48) 98464-9289", href: "https://wa.me/5548984649289", action: "whatsapp" },
    ],
    whatsappMessage:
      "Hello! I found you through the Grupo Almeida website and I'd like to speak with Saturno Ambiental in Blumenau.",
  },
];

