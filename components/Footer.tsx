import Link from "next/link";
import BrandMark from "./shared/BrandMark";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "./icons";
import { SOCIAL_GROUPS } from "../lib/social-links";
import { BRANDS } from "../lib/brands";
import type { Locale } from "../lib/i18n/locale";
import { localizeHref } from "../lib/i18n/routes";
import { dict } from "../lib/i18n/dictionary";

/** O Grupo Almeida é marca/grupo institucional, sem CNPJ próprio — só as
 *  quatro empresas/unidades abaixo têm CNPJ. Não inventar razão social,
 *  endereço ou telefone além do que foi fornecido. Nomes de empresa e
 *  localização (cidade/UF) são nomes próprios — não traduzidos. */
const SOCIAL_ICONS = { Instagram: InstagramIcon, Facebook: FacebookIcon, LinkedIn: LinkedInIcon, YouTube: YouTubeIcon };

const COMPANIES = [
  { name: "Almeida Ambiental", location: "São José / SC", cnpj: "04.910.399/0001-07" },
  { name: "Almeida Ambiental", location: "Araquari / SC", cnpj: "04.910.399/0002-80" },
  { name: "Almeida Equipamentos", location: "São José / SC", cnpj: "21.263.766/0001-39" },
  { name: "Saturno Ambiental", location: "Blumenau / SC", cnpj: "02.111.538/0001-07" },
];

/**
 * Checkpoint G: Footer recomposto em grid editorial left-aligned (marca ·
 * empresas · links institucionais), mesmo max-width institucional das
 * páginas de empresa (1320px, company-page.module.css) — antes era uma
 * coluna centralizada, alta e isolada do resto do sistema visual. Nenhum
 * dado legal removido/alterado, nenhum accordion no desktop nem no mobile.
 */
export default function Footer({ locale }: { locale: Locale }) {
  const t = dict(locale).footer;

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col footer-col-brand">
            <BrandMark brand={BRANDS["grupo-almeida"]} variant="branca" className="footer-brand-logo" />
          </div>

          <div className="footer-col footer-col-companies">
            <p className="footer-heading">{t.groupCompanies}</p>
            <ul className="footer-companies-grid">
              {COMPANIES.map((company) => (
                <li key={`${company.name}-${company.cnpj}`} className="footer-company">
                  <p className="footer-company-name">{company.name}</p>
                  <p className="footer-company-location">{company.location}</p>
                  <p className="footer-company-cnpj">CNPJ {company.cnpj}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col-links">
            <nav className="footer-links-nav" aria-label={t.institutionalLinksLabel}>
              <p className="footer-heading">{t.links}</p>
              <ul className="footer-links-list">
                {/* "Institucional" e "Política de Privacidade" ainda não têm rota
                    própria definida na arquitetura do site: permanecem como
                    texto até existirem. */}
                <li>
                  <span>{t.institutional}</span>
                </li>
                <li>
                  <Link href={localizeHref("/contato", locale)}>{t.contact}</Link>
                </li>
                <li>
                  <span>{t.privacyPolicy}</span>
                </li>
              </ul>
            </nav>
            <div className="footer-socials">
              <p className="footer-heading">{t.socialMedia}</p>
              {SOCIAL_GROUPS.map((group) => (
                <div key={group.company} className="footer-social-group">
                  <p className="footer-social-company">{group.company}</p>
                  <ul className="footer-social-list">
                    {group.links.map((link) => {
                      const Icon = SOCIAL_ICONS[link.network];
                      return (
                        <li key={link.href}>
                          <a
                            className="footer-social"
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t.socialLabel(link.network, group.company)}
                            title={`${link.network} — ${group.company}`}
                          >
                            <Icon />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-line">{t.locationLine}</p>
          <p className="footer-copyright">© Grupo Almeida</p>
        </div>
      </div>
    </footer>
  );
}
