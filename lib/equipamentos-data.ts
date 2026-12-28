/**
 * Fonte de dados da página /almeida-equipamentos. Portfólio AUTORIZADO e
 * EXATO (Seção 32 da tarefa) — seis itens, nem mais nem menos:
 * Compactador de Fuso, APV 90 e APV 100, Compactador Hidráulico,
 * Contêineres Almeida, Prensas Horizontais Grandes, Crocodile. O catálogo
 * antigo da Almeida NÃO autoriza adicionar nenhum outro modelo (APV 160,
 * 200, 260, 520 etc.) — só serviu para entender funcionamento/aplicação.
 *
 * Specs só aparecem quando confirmadas em fonte oficial do fabricante
 * (pesquisa registrada no relatório final do checkpoint): motor 9–15 kW e
 * relação de compactação até 5:1 do Compactador de Fuso vêm do material
 * oficial Pöttinger (poettinger-oneworld.at). Onde a pesquisa não
 * confirmou um número (ex.: dimensões dos Contêineres Almeida, percentual
 * de líquido retirado pelo Crocodile), a copy fica qualitativa de
 * propósito — não inventar (AGENT_RULES_SITE.md, Regra 5).
 */

import { img } from "./media";
import type { EditorialImage, EditorialVideo } from "./media";

export type Product = {
  id: string;
  name: string;
  manufacturer: string;
  /** Frase curta de descoberta: o que o equipamento resolve, em uma linha. */
  headline: string;
  /** "Para que serve" — texto de aprofundamento, não de descoberta. */
  copy: string;
  /** "Onde faz sentido" — materiais e contextos de aplicação. */
  idealFor: string[];
  /** "Principais benefícios". */
  benefits: string[];
  /** Só specs confirmadas em fonte oficial — nunca aproximação inventada. */
  confirmedSpecs?: string[];
  /** Imagem principal do equipamento. */
  image: EditorialImage;
  /**
   * Campos preparados para a captação real (rodada de refino editorial).
   * Enquanto estiverem ausentes, NADA é renderizado no lugar deles — sem
   * placeholder, sem "vídeo em breve", sem moldura vazia. Quando os assets
   * chegarem, basta preencher aqui: o explorador de catálogo já os consome
   * sem nenhuma mudança de interface.
   *
   * gallery — fotos adicionais e detalhes, exibidas depois da principal.
   * video   — vídeo de funcionamento do equipamento (nunca autoplay com som).
   */
  gallery?: EditorialImage[];
  video?: EditorialVideo;
};

export const PRODUCTS: Product[] = [
  {
    id: "compactador-fuso",
    name: "Compactador de Fuso",
    manufacturer: "Pöttinger",
    headline: "Mais material por carga. Menos volume ocupando espaço.",
    copy: "Projetado para grandes volumes, o compactador de fuso utiliza uma rosca de alta força para fragmentar e compactar materiais continuamente. A solução é especialmente interessante quando papelão ou madeira passam a ocupar espaço demais antes da coleta.",
    idealFor: ["Papelão", "Madeira"],
    benefits: ["Maior densidade de carga", "Redução de volume", "Aceita materiais volumosos", "Ganho logístico"],
    confirmedSpecs: ["Motorização de 9 a 15 kW", "Relação de compactação de até 5:1"],
    image: img(
      "almeida-equipamentos",
      "produto-compactador-fuso",
      "/almeida-equipamentos/produtos/compactador-fuso.webp",
      "Compactador de fuso industrial isolado em fundo neutro, visualização ilustrativa de produto"
    ),
  },
  {
    id: "apv-90",
    name: "Prensa APV 90",
    manufacturer: "Austropressen",
    headline: "Duas câmaras verticais com cabeçote móvel sobre trilhos.",
    copy: "A APV 90 é uma prensa vertical de duas câmaras com cabeçote hidráulico deslizante sobre trilhos, permitindo alternar o carregamento entre os dois compartimentos sem interromper a preparação dos fardos. Indicada para operações com papel, papelão, têxteis e plásticos em espaço reduzido.",
    idealFor: ["Papel", "Papelão", "Têxteis", "Plásticos"],
    benefits: ["Operação prática", "Formato vertical compacto", "Baixo requisito de espaço"],
    confirmedSpecs: [
      "Sistema vertical de duas câmaras",
      "Cabeçote móvel sobre trilhos",
      "Portas frontais independentes com guias de amarração",
    ],
    image: img(
      "almeida-equipamentos",
      "produto-apv-90",
      "/models/equipamentos/apv-90/poster.webp",
      "Prensa vertical Austropressen APV 90 de duas câmaras com cabeçote móvel sobre trilhos"
    ),
  },
  {
    id: "apv-100",
    name: "Prensa APV 100",
    manufacturer: "Austropressen",
    headline: "Compactação vertical de câmara única onde cada metro quadrado importa.",
    copy: "A APV 100 atende operações que precisam organizar papel, papelão, têxteis ou plásticos sem dedicar uma grande área ao equipamento. O formato vertical de câmara única com porta superior basculante reúne compactação e praticidade para rotinas comerciais e industriais.",
    idealFor: ["Papel", "Papelão", "Têxteis", "Plásticos"],
    benefits: ["Baixo requisito de espaço", "Operação prática", "Formato vertical compacto"],
    confirmedSpecs: [
      "Prensa vertical de câmara única",
      "Porta superior basculante de carregamento",
    ],
    image: img(
      "almeida-equipamentos",
      "produto-apv-100",
      "/models/equipamentos/apv-100/poster.webp",
      "Prensa vertical Austropressen APV 100 de câmara única"
    ),
  },
  {
    id: "k70",
    name: "Prensa K70",
    manufacturer: "Austropressen",
    headline: "Duas câmaras em corpo galvanizado com cabeçote superior móvel.",
    copy: "A K70 é uma prensa vertical de duas câmaras, com estrutura robusta, portas nervuradas com travamento por alavanca e cabeçote superior móvel sobre trilhos. Em comparação à APV 90, apresenta um design mais compacto, sendo ideal para espaços reduzidos e operações com menores volumes de papel, papelão e plásticos.",
    idealFor: ["Papel", "Papelão", "Plásticos"],
    benefits: ["Operação prática", "Formato vertical compacto", "Baixo requisito de espaço"],
    confirmedSpecs: [
      "Duas câmaras com cabeçote superior azul móvel",
      "Corpo estrutural em aço galvanizado",
      "Travamento mecânico frontal por alavancas",
    ],
    image: img(
      "almeida-equipamentos",
      "produto-k70",
      "/models/equipamentos/k70/poster.webp",
      "Prensa vertical Austropressen K70 de duas câmaras em corpo galvanizado e cabeçote azul"
    ),
  },
  {
    id: "compactador-hidraulico",
    name: "Compactador Hidráulico",
    manufacturer: "Pöttinger",
    headline: "Compactação para resíduos que exigem contenção e força.",
    copy: "O compactador hidráulico combina armazenamento e compactação em uma estrutura integrada. É especialmente adequado a operações que precisam reduzir volume, manter o ambiente organizado e lidar com resíduos que podem exigir maior contenção.",
    idealFor: ["Resíduos orgânicos"],
    benefits: ["Armazenamento e compactação integrados", "Estrutura fechada", "Contenção adequada ao material"],
    image: img(
      "almeida-equipamentos",
      "produto-compactador-hidraulico",
      "/almeida-equipamentos/produtos/compactador-hidraulico.webp",
      "Compactador hidráulico fechado isolado em fundo neutro, visualização ilustrativa de produto"
    ),
  },
  {
    id: "prensas-horizontais",
    name: "Prensas Horizontais",
    manufacturer: "Austropressen",
    headline: "Alta capacidade para operações que já trabalham em outra escala.",
    copy: "Quando o volume exige processamento contínuo e fardos de alta densidade, as prensas horizontais ampliam a capacidade operacional e reduzem a necessidade de manipulação do material antes do transporte.",
    idealFor: ["Grandes volumes contínuos", "Fardos de alta densidade"],
    benefits: ["Processamento contínuo", "Fardos de alta densidade", "Menos manipulação antes do transporte"],
    image: img(
      "almeida-equipamentos",
      "produto-prensa-horizontal",
      "/almeida-equipamentos/produtos/prensas-horizontais.webp",
      "Prensa horizontal industrial de grande porte isolada em fundo neutro, visualização ilustrativa de produto"
    ),
  },
  {
    id: "crocodile",
    name: "Crocodile",
    manufacturer: "Heger",
    headline: "Menos líquido. Menos peso. Mais eficiência no processamento.",
    copy: "O Crocodile realiza a separação de líquidos de suas embalagens, permitindo o esvaziamento de produtos vencidos ou fora de especificação. O processo facilita a recuperação e a destinação adequada dos materiais, tornando o descarte mais eficiente e sustentável.",
    idealFor: ["Copos plásticos", "Embalagens Tetra Pak", "Garrafas PET", "Lodos específicos"],
    benefits: ["Redução de peso para transporte", "Preparação para reciclagem", "Processo compacto e robusto"],
    image: img(
      "almeida-equipamentos",
      "produto-crocodile",
      "/almeida-equipamentos/produtos/crocodile.webp",
      "Equipamento industrial de desidratação isolado em fundo neutro, visualização ilustrativa de produto"
    ),
  },
  {
    id: "conteineres-almeida",
    name: "Contêineres Almeida",
    manufacturer: "Produção própria",
    headline: "Estrutura desenvolvida para trabalhar junto com a operação.",
    copy: "Contêineres fabricados sob medida para atender diferentes necessidades de armazenamento e movimentação de resíduos. As dimensões e configurações são definidas conforme o material, o espaço disponível e as exigências de cada operação. O modelo 3D apresentado representa uma das soluções produzidas pela Almeida.",
    idealFor: ["Coleta roll-on/roll-off", "Operações de grande volume"],
    benefits: ["Produção própria do Grupo Almeida", "Geometria pensada para descarregamento", "Acabamento industrial resistente"],
    image: img(
      "almeida-equipamentos",
      "produto-conteineres",
      "/models/equipamentos/conteineres-almeida/poster.webp",
      "Contêiner Almeida número 111, um exemplo de configuração produzida sob medida"
    ),
  },
];

/* ==========================================================
   VERSÃO EM INGLÊS — mesmo portfólio, mesmos IDs, mesmos fabricantes e
   specs confirmadas. Ver lib/i18n/locale.ts. Nomes descritivos genéricos
   (ex.: "Compactador de Fuso") viram termos técnicos em inglês; nomes de
   marca e códigos de modelo (Pöttinger, Austropressen, Heger, APV 90/100,
   Crocodile) não são traduzidos.
   ========================================================== */
export const PRODUCTS_EN: Product[] = [
  {
    id: "compactador-fuso",
    name: "Screw Compactor",
    manufacturer: "Pöttinger",
    headline: "More material per load. Less volume taking up space.",
    copy: "Designed for large volumes, the screw compactor uses a high-force screw to continuously shred and compact material. It's especially useful when cardboard or wood start taking up too much space before collection.",
    idealFor: ["Cardboard", "Wood"],
    benefits: ["Higher load density", "Volume reduction", "Handles large materials", "Logistics gain"],
    confirmedSpecs: ["9 to 15 kW motor", "Compaction ratio up to 5:1"],
    image: img(
      "almeida-equipamentos",
      "produto-compactador-fuso",
      "/almeida-equipamentos/produtos/compactador-fuso.webp",
      "Industrial screw compactor isolated on a neutral background, illustrative product visualization"
    ),
  },
  {
    id: "apv-90",
    name: "APV 90 Baler",
    manufacturer: "Austropressen",
    headline: "Dual vertical chambers with a rail-mounted sliding press head.",
    copy: "The APV 90 is a dual-chamber vertical baler with a hydraulic press head that slides along rails between compartments, allowing continuous loading while bales are prepared. Suited to paper, cardboard, textiles and plastics in compact floor spaces.",
    idealFor: ["Paper", "Cardboard", "Textiles", "Plastics"],
    benefits: ["Practical operation", "Compact vertical format", "Low space requirement"],
    confirmedSpecs: [
      "Dual-chamber vertical system",
      "Rail-mounted sliding press head",
      "Independent front doors with strapping guides",
    ],
    image: img(
      "almeida-equipamentos",
      "produto-apv-90",
      "/models/equipamentos/apv-90/poster.webp",
      "Austropressen APV 90 dual-chamber vertical baler with rail-mounted sliding press head"
    ),
  },
  {
    id: "apv-100",
    name: "APV 100 Baler",
    manufacturer: "Austropressen",
    headline: "Single-chamber vertical compaction where every square meter counts.",
    copy: "The APV 100 serves operations that need to keep paper, cardboard, textiles or plastic organized without dedicating a large floor area. Its single-chamber vertical format with a top-hinged loading door combines compaction and practicality.",
    idealFor: ["Paper", "Cardboard", "Textiles", "Plastics"],
    benefits: ["Low space requirement", "Practical operation", "Compact vertical format"],
    confirmedSpecs: [
      "Single-chamber vertical baler",
      "Top-hinged loading door",
    ],
    image: img(
      "almeida-equipamentos",
      "produto-apv-100",
      "/models/equipamentos/apv-100/poster.webp",
      "Austropressen APV 100 single-chamber vertical baler"
    ),
  },
  {
    id: "k70",
    name: "K70 Baler",
    manufacturer: "Austropressen",
    headline: "Dual chambers in a galvanized body with a movable upper press head.",
    copy: "The K70 is a dual-chamber vertical baler with a sturdy structure, ribbed doors with lever locking and a movable upper press head on rails. Compared with the APV 90, it has a more compact design, making it ideal for tight spaces and operations handling smaller volumes of paper, cardboard and plastics.",
    idealFor: ["Paper", "Cardboard", "Plastics"],
    benefits: ["Practical operation", "Compact vertical format", "Low space requirement"],
    confirmedSpecs: [
      "Dual chambers with movable blue upper press head",
      "Galvanized steel body construction",
      "Front mechanical lever locking",
    ],
    image: img(
      "almeida-equipamentos",
      "produto-k70",
      "/models/equipamentos/k70/poster.webp",
      "Austropressen K70 dual-chamber vertical baler with galvanized body and blue upper press head"
    ),
  },
  {
    id: "compactador-hidraulico",
    name: "Hydraulic Compactor",
    manufacturer: "Pöttinger",
    headline: "Compaction for waste that requires containment and force.",
    copy: "The hydraulic compactor combines storage and compaction in a single enclosed unit. It suits operations that need to cut volume, keep the site tidy and safely contain waste that calls for it.",
    idealFor: ["Organic waste"],
    benefits: ["Integrated storage and compaction", "Enclosed structure", "Containment suited to the material"],
    image: img(
      "almeida-equipamentos",
      "produto-compactador-hidraulico",
      "/almeida-equipamentos/produtos/compactador-hidraulico.webp",
      "Enclosed hydraulic compactor isolated on a neutral background, illustrative product visualization"
    ),
  },
  {
    id: "prensas-horizontais",
    name: "Horizontal Balers",
    manufacturer: "Austropressen",
    headline: "High capacity for operations already working at a different scale.",
    copy: "When volume calls for continuous processing and high-density bales, horizontal balers add capacity and cut down on material handling before transport.",
    idealFor: ["Large continuous volumes", "High-density bales"],
    benefits: ["Continuous processing", "High-density bales", "Less handling before transport"],
    image: img(
      "almeida-equipamentos",
      "produto-prensa-horizontal",
      "/almeida-equipamentos/produtos/prensas-horizontais.webp",
      "Large industrial horizontal baler isolated on a neutral background, illustrative product visualization"
    ),
  },
  {
    id: "crocodile",
    name: "Crocodile",
    manufacturer: "Heger",
    headline: "Less liquid. Less weight. More efficient processing.",
    copy: "The Crocodile separates liquids from their packaging, making it possible to empty expired or off-spec products. The process makes it easier to recover materials and send them to the right destination, for more efficient and sustainable disposal.",
    idealFor: ["Plastic cups", "Tetra Pak packaging", "PET bottles", "Specific sludges"],
    benefits: ["Reduced weight for transport", "Prepares material for recycling", "Compact, robust process"],
    image: img(
      "almeida-equipamentos",
      "produto-crocodile",
      "/almeida-equipamentos/produtos/crocodile.webp",
      "Industrial dewatering equipment isolated on a neutral background, illustrative product visualization"
    ),
  },
  {
    id: "conteineres-almeida",
    name: "Almeida Containers",
    manufacturer: "In-house production",
    headline: "Built for day-to-day operations.",
    copy: "Containers custom-built to meet different waste storage and handling needs. Dimensions and configurations are defined according to the material, the available space and the requirements of each operation. The 3D model shown represents one of the solutions manufactured by Almeida.",
    idealFor: ["Roll-on/roll-off collection", "Large-volume operations"],
    benefits: ["In-house production by Grupo Almeida", "Geometry designed for unloading", "Durable industrial finish"],
    image: img(
      "almeida-equipamentos",
      "produto-conteineres",
      "/models/equipamentos/conteineres-almeida/poster.webp",
      "Almeida container number 111, one example of a custom-built configuration"
    ),
  },
];

export const HERO_IMAGE = img(
  "almeida-equipamentos",
  "hero",
  "/almeida-equipamentos/hero-compactador.webp",
  "Grande equipamento industrial de compactação integrado a instalação moderna, visualização ilustrativa"
);

export const HERO_IMAGE_EN = img(
  "almeida-equipamentos",
  "hero",
  "/almeida-equipamentos/hero-compactador.webp",
  "Large industrial compaction equipment integrated into a modern facility, illustrative visualization"
);

/*
 * Slot de posicionamento: a macro de engenharia (peça de materialidade
 * compartilhada com a Home) substitui detalhe-mecanico.webp — um close
 * vermelho/amarelo, cores fora da paleta, que lia como fotografia de uma
 * máquina específica e não levava selo. A macro é abstrata (aço grafite,
 * sem máquina inteira), no mesmo regime de materialidade da Home: sem selo.
 * objectPosition 38% mantém o eixo roscado no quadro quadrado.
 */
export const DETALHE_MECANICO_IMAGE = img(
  "almeida-equipamentos",
  "detalhe-mecanico",
  "/materialidade/equipamentos-engenharia-desktop.webp",
  "Macro editorial de engenharia industrial pesada: eixo roscado, rolamentos e engrenagens usinadas em aço grafite",
  "landscape",
  { objectPosition: "38% 50%" }
);

export const DETALHE_MECANICO_IMAGE_EN = img(
  "almeida-equipamentos",
  "detalhe-mecanico",
  "/materialidade/equipamentos-engenharia-desktop.webp",
  "Industrial engineering macro: threaded shaft, bearings and machined gears in graphite steel",
  "landscape",
  { objectPosition: "38% 50%" }
);

export const FEIRA_IMAGE = img(
  "almeida-equipamentos",
  "parcerias-internacionais",
  "/almeida-equipamentos/feira-tecnologica.webp",
  "Ambiente conceitual de feira de tecnologia ambiental internacional, ilustrativo"
);

export const FEIRA_IMAGE_EN = img(
  "almeida-equipamentos",
  "parcerias-internacionais",
  "/almeida-equipamentos/feira-tecnologica.webp",
  "Conceptual environment of an international environmental technology trade fair, illustrative"
);

export const PARTNERS = ["Pöttinger", "Austropressen", "Heger"];

/**
 * Seção "Eficiência que aparece no transporte" (ponte editorial entre os
 * seis produtos e "qual tecnologia para qual material"). Pesquisa dedicada
 * em Pöttinger, Austropressen e Heger não encontrou uma relação de
 * capacidade logística comparável e confiável entre os três estágios
 * (solto/prensado/compactado) — nenhuma fonte oficial publica kg por
 * transporte equivalentes entre produtos diferentes, e o catálogo antigo da
 * Almeida (fora do portfólio autorizado, ver header deste arquivo) não
 * conta como fonte. Por isso `scale` é só a proporção ilustrativa da
 * barra (0–1), não um dado medido — nenhum número aparece no rótulo. O
 * único número confirmado (motor/relação de compactação do Compactador de
 * Fuso, "até 5:1", fonte Pöttinger — ver PRODUCTS acima) é citado como nota
 * de apoio abaixo do gráfico, não como valor das três barras.
 */
export type DensityStage = {
  id: string;
  label: string;
  density: string;
  scale: number;
};

export const DENSITY_STAGES: DensityStage[] = [
  { id: "solto", label: "Material solto", density: "Baixa densidade", scale: 0.3 },
  { id: "prensado", label: "Material prensado", density: "Densidade intermediária", scale: 0.62 },
  { id: "compactado", label: "Material compactado", density: "Alta densidade", scale: 1 },
];

export const DENSITY_STAGES_EN: DensityStage[] = [
  { id: "solto", label: "Loose material", density: "Low density", scale: 0.3 },
  { id: "prensado", label: "Baled material", density: "Intermediate density", scale: 0.62 },
  { id: "compactado", label: "Compacted material", density: "High density", scale: 1 },
];
