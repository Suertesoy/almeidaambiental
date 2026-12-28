/**
 * Perfis oficiais exibidos no rodapé, agrupados por empresa: cada conta
 * pertence a UMA empresa e nunca é apresentada como se fosse do Grupo todo.
 * Só entram perfis fornecidos pela cliente (ou já publicados no site, caso do
 * Instagram da Almeida Ambiental). Não completar redes ausentes.
 */
export type SocialNetwork = "Instagram" | "Facebook" | "LinkedIn" | "YouTube";

export type SocialGroup = {
  company: "Almeida Ambiental" | "Saturno Ambiental";
  links: { network: SocialNetwork; href: string }[];
};

export const SOCIAL_GROUPS: SocialGroup[] = [
  {
    company: "Almeida Ambiental",
    links: [
      { network: "Instagram", href: "https://www.instagram.com/almeidaambientall/" },
      { network: "Facebook", href: "https://www.facebook.com/AlmeidaAmbiental/" },
      { network: "LinkedIn", href: "https://www.linkedin.com/company/almeida-ambiental/" },
      { network: "YouTube", href: "https://www.youtube.com/@almeidaambiental8112" },
    ],
  },
  {
    company: "Saturno Ambiental",
    links: [
      { network: "Instagram", href: "https://www.instagram.com/saturnoambiental/" },
      { network: "Facebook", href: "https://www.facebook.com/ReciclagemSaturno" },
    ],
  },
];
