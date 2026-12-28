/**
 * Vídeos institucionais publicados no canal oficial da Almeida Ambiental
 * (youtube.com/@almeidaambiental8112), identificados por título e descrição
 * do próprio canal. São narrados em português; a versão inglesa avisa.
 * Miniaturas hospedadas no site: nada é pedido ao YouTube antes do clique.
 */
import type { Locale } from "./i18n/locale";

export type YouTubeVideo = {
  id: string;
  poster: string;
  duration: string;
  title: Record<Locale, string>;
};

export const INSTITUTIONAL_VIDEO: YouTubeVideo = {
  id: "3aMw2iMagAE",
  poster: "/images/youtube/3aMw2iMagAE.webp",
  duration: "2:05",
  title: {
    pt: "Almeida Ambiental: eficiente, rápido e sustentável",
    en: "Almeida Ambiental: efficient, fast and sustainable",
  },
};

export const PROCESS_VIDEO: YouTubeVideo = {
  id: "bIqxtaUraX8",
  poster: "/images/youtube/bIqxtaUraX8.webp",
  duration: "2:51",
  title: {
    pt: "O que acontece com o resíduo produzido pelas empresas",
    en: "What happens to the waste companies produce",
  },
};

/** Player sem cookies até a reprodução; só é montado depois do clique. */
export const youTubeEmbedSrc = (id: string, locale: Locale) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=${locale}`;
