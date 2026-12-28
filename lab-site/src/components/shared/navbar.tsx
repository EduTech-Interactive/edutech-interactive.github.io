import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import logo from "/img/shared/logo.webp";

const LANGUAGES = ["en", "fr"] as const;

const desktopItemClass =
  "relative py-2 text-nav-ink opacity-85 transition-opacity hover:opacity-100 " +
  "aria-[current=page]:text-white aria-[current=page]:opacity-100 " +
  "aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:bottom-0 " +
  "aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-nav-accent";

const panelItemClass =
  "text-white transition-colors hover:bg-white/8 aria-[current=page]:bg-white/8";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { i18n, t } = useTranslation("common");
  const isHome = useLocation({
    select: (location) => location.pathname === "/",
  });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mainLinks = [
    { to: "/", label: t("homeLink") },
    { to: "/research-projects", label: t("researchProjectsLink") },
    { to: "/games-and-simulations", label: t("gamesAndSimulationsLink") },
    { to: "/gen-ai-apps", label: t("genAiAppsLink") },
    //{ to: '/resources', label: t("resourcesLink") },
    { to: "/publications", label: t("publicationsLink") },
  ];
  const mediaLinks = [
    { to: "/blog", label: t("blogLink") },
    { to: "/podcast", label: t("podcastLink") },
  ];
  const aboutLink = { to: "/about", label: t("aboutLink") };
  const partnersLink = { to: "/partners", label: t("partnersLink") };

  // On the homepage the bar floats over the hero, see-through until you scroll.
  // Other pages have light backgrounds, so there it is always solid and takes up space.
  const isTransparent = isHome && !isScrolled;

  return (
    <nav
      className={`
        ${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-50 px-[clamp(24px,8vw,128px)] min-[1320px]:px-[clamp(32px,calc((100vw-1256px)/2),128px)] font-nav text-white transition-[background-color,box-shadow] duration-300
        ${isTransparent ? "" : "bg-nav/88 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)] backdrop-blur-[14px]"}
      `}
      // close the menu when escape is pressed, so that keyboard users can get out of it, also good for when the topbar uses the hamburger menu
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setIsMediaOpen(false);
          setIsMenuOpen(false);
        }
      }}
    >
      <div
        className={`
        relative mx-auto flex max-w-7xl items-center justify-between gap-4 border-b transition-[padding] duration-300 sm:gap-6 min-[1600px]:gap-8
        ${isTransparent ? "border-white/18 py-4" : "border-transparent py-2.5"}
      `}
      >
        {/*logo*/}
        <Link
          to="/"
          aria-label={t("homeAriaLabel")}
          onClick={() => setIsMenuOpen(false)}
          className="flex shrink-0 items-center gap-3.5"
        >
          <span className="block size-13 rounded-[14px] bg-white p-[5px] shadow-[0_6px_16px_-6px_rgb(0_0_0/0.35)]">
            <img src={logo} alt="" className="size-full object-contain" />
          </span>
          <span className="whitespace-nowrap text-xl font-extrabold tracking-[0.08em] max-[440px]:hidden">
            <span className="text-logo-orange">E</span>
            <span className="text-logo-gold">D</span>
            <span className="text-logo-blue">U</span>
            QLASSE
          </span>
        </Link>

        {/*desktop links: tighter below 1600px so the longer French labels fit*/}
        <div className="hidden items-center gap-5 whitespace-nowrap text-[15px] font-medium min-[1320px]:flex min-[1600px]:gap-7">
          {mainLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              className={desktopItemClass}
            >
              {link.label}
            </Link>
          ))}

          {/*media dropdown: opens on hover, click or keyboard*/}
          <div
            className="relative"
            onMouseEnter={() => setIsMediaOpen(true)}
            onMouseLeave={() => setIsMediaOpen(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                setIsMediaOpen(false);
            }}
          >
            <button
              type="button"
              className="flex cursor-pointer items-center gap-1.5 py-2 text-nav-ink"
              aria-expanded={isMediaOpen}
              onClick={() => setIsMediaOpen(true)}
            >
              {t("mediaMenu")} <ChevronDown size={14} aria-hidden="true" />
            </button>
            {isMediaOpen && (
              <div className="absolute -left-4 top-full min-w-45 pt-2">
                <div className="flex flex-col rounded-[14px] border border-white/12 bg-nav p-2 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.45)]">
                  {mediaLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsMediaOpen(false)}
                      className={`rounded-lg px-3 py-2.5 ${panelItemClass}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to={aboutLink.to} className={desktopItemClass}>
            {aboutLink.label}
          </Link>
        </div>

        <div className="flex items-center gap-3.5">
          {/*language switch*/}
          <div
            role="group"
            aria-label={t("languageLabel")}
            className="flex rounded-full bg-white/12 p-[3px] text-[13px] font-semibold"
          >
            {LANGUAGES.map((lng) => {
              const isActive = i18n.resolvedLanguage === lng;
              return (
                <button
                  key={lng}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => i18n.changeLanguage(lng)}
                  className={`cursor-pointer rounded-full px-2.5 py-[5px] ${isActive ? "bg-white text-nav" : "text-white"}`}
                >
                  {lng.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/*on phones this moves into the menu below, there is no room for it here*/}
          <Link
            to={partnersLink.to}
            className="hidden whitespace-nowrap rounded-xl border border-nav-cta-border bg-nav-cta px-4.5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-nav-cta-hover sm:block"
          >
            {partnersLink.label}
          </Link>

          <button
            type="button"
            className="flex size-11 cursor-pointer items-center justify-center rounded-xl bg-white/12 min-[1320px]:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={t("menuToggleLabel")}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/*menu for smaller screens*/}
        {isMenuOpen && (
          <div className="absolute inset-x-0 top-full mt-3 flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto rounded-2xl border border-white/12 bg-nav p-2.5 font-medium shadow-[0_24px_48px_-16px_rgb(0_0_0/0.5)] min-[1320px]:hidden">
            {[...mainLinks, ...mediaLinks, aboutLink, partnersLink].map(
              (link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  activeOptions={{ exact: link.to === "/" }}
                  onClick={() => setIsMenuOpen(false)}
                  className={`rounded-[10px] px-3.5 py-3 ${panelItemClass} ${link.to === partnersLink.to ? "sm:hidden" : ""}`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
