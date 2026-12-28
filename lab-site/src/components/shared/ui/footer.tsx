import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

const headingClass =
  "text-xs font-semibold uppercase tracking-[0.14em] text-nav-accent";
const linkClass =
  "text-[15px] text-nav-ink opacity-85 transition-opacity hover:opacity-100";

const Footer = () => {
  const { t } = useTranslation("common");

  const columns = [
    {
      title: t("footerExplore"),
      links: [
        { to: "/research-projects", label: t("researchProjectsLink") },
        { to: "/games-and-simulations", label: t("gamesAndSimulationsLink") },
        { to: "/gen-ai-apps", label: t("genAiAppsLink") },
        { to: "/publications", label: t("publicationsLink") },
      ],
    },
    {
      title: t("mediaMenu"),
      links: [
        { to: "/blog", label: t("blogLink") },
        { to: "/podcast", label: t("podcastLink") },
      ],
    },
    {
      title: t("footerConnect"),
      links: [
        { to: "/about", label: t("aboutLink") },
        { to: "/partners", label: t("partnersLink") },
      ],
      email: "eduqlasseinteractive@gmail.com",
    },
  ];

  return (
    <footer className="bg-footer px-[clamp(24px,8vw,128px)] pb-8 pt-18 font-nav text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-14">
        <div className="flex flex-wrap justify-between gap-12">
          <p className="max-w-[340px] self-center text-pretty text-center font-body text-[15px] leading-[1.6] text-footer-muted">
            {t("footerTagline")}
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-12 sm:gap-x-16">
            {columns.map((column) => (
              <div
                key={column.title}
                className="flex min-w-35 flex-col items-start gap-3.5"
              >
                <span className={headingClass}>{column.title}</span>
                {column.links.map((link) => (
                  <Link key={link.to} to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                ))}
                {column.email && (
                  <a href={`mailto:${column.email}`} className={linkClass}>
                    {t("footerEmail")}
                  </a>
                )}
              </div>
            ))}

            <div className="flex min-w-35 flex-col items-start gap-3.5">
              <span className={headingClass}>{t("footerFollow")}</span>
              <a
                href="https://www.instagram.com/eduqlasse.lab/"
                target="_blank"
                rel="noopener"
                aria-label="Instagram @eduqlasse.lab"
                className="flex items-center gap-2.5 rounded-xl border border-white/18 bg-white/8 py-2.5 pl-3 pr-4 text-[15px] font-medium transition-colors hover:border-nav-accent/45 hover:bg-nav-accent/20"
              >
                {/*lucide no longer ships brand icons, so the Instagram one is drawn here*/}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                @eduqlasse.lab
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/12 pt-6 text-center text-[13px] text-footer-muted">
          © {new Date().getFullYear()} EduQlasse
        </div>
      </div>
    </footer>
  );
};

export default Footer;
