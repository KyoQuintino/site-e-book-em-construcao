import { Link, useLocation } from "wouter";
import { ArrowUpRight, BookOpen, ChevronDown, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { useState } from "react";
import { business, copy, type Locale } from "@/data/catalog";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="brand-mark" aria-label="DigitalQuintino — início">
      <span className="brand-mark__seal">DQ</span>
      {!compact && <span className="brand-mark__name">Digital<span>Quintino</span></span>}
    </Link>
  );
}

export function SiteHeader({ locale, onLocaleChange }: { locale: Locale; onLocaleChange: (locale: Locale) => void }) {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark");
  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { window.localStorage.setItem("dq-theme", next ? "dark" : "light"); } catch { /* armazenamento indisponível */ }
  };
  const [location] = useLocation();
  const t = copy[locale];
  const links = [
    { href: "/", label: t.nav.home },
    { href: "/shop", label: t.nav.shop },
    { href: "/vitrine", label: t.nav.vitrine },
    { href: "/videos", label: t.nav.videos },
    { href: "/depoimentos", label: t.nav.testimonials },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];
  return (
    <header className="site-header">
      <div className="announcement"><span className="announcement__dot" /> {locale === "pt" ? "Acesso imediato em todos os e-books" : locale === "en" ? "Instant access to every e-book" : "Acceso inmediato a todos los e-books"}<span className="announcement__line" /></div>
      <div className="container header-row">
        <BrandMark />
        <nav id="main-navigation" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Navegação principal">
          {links.map((link) => <Link key={link.href} href={link.href} className={location === link.href ? "is-active" : ""} onClick={() => setOpen(false)}>{link.label}</Link>)}
        </nav>
        <div className="header-actions">
          <label className="language-picker">
            <span className="visually-hidden">Idioma</span>
            <select value={locale} onChange={(event) => onLocaleChange(event.target.value as Locale)} aria-label="Selecionar idioma">
              <option value="pt">PT</option><option value="en">EN</option><option value="es">ES</option>
            </select>
            <ChevronDown size={14} aria-hidden="true" />
          </label>
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={darkMode ? "Ativar tema claro" : "Ativar tema escuro"} aria-pressed={darkMode}><span className="theme-toggle__icon">{darkMode ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}</span><span className="theme-toggle__label">{darkMode ? "Claro" : "Escuro"}</span></button>
          <Link href="/account" className="account-link"><BookOpen size={16} aria-hidden="true" /><span>{t.nav.account}</span></Link>
          <button type="button" className="menu-button" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen((value) => !value)} aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <footer className="site-footer">
    <div className="container footer-grid">
      <div className="footer-intro"><BrandMark /><p>{t.footerLine}</p><span className="footer-placeholder">{business.city} · {business.supportEmail}</span></div>
      <div><p className="footer-label">Explorar</p><Link href="/shop">{t.nav.shop}</Link><Link href="/vitrine">{t.nav.vitrine}</Link><Link href="/videos">{t.nav.videos}</Link><Link href="/depoimentos">{t.nav.testimonials}</Link><Link href="/about">{t.nav.about}</Link><Link href="/contact">{t.nav.contact}</Link></div>
      <div><p className="footer-label">Sua jornada</p><Link href="/account">{t.nav.account}</Link><Link href="/library">{t.nav.library}</Link><a href={business.instagram.startsWith("http") ? business.instagram : "#"}>{business.instagram}</a></div>
      <div><p className="footer-label">Legal</p><Link href="/privacy">Política de privacidade</Link><Link href="/terms">Termos de uso</Link><span className="footer-note">Links de pagamento serão atualizados com os seus canais oficiais.</span></div>
    </div>
    <div className="container footer-bottom"><span>© 2026 {business.name}. Placeholder editável.</span><span>Feito para quem quer avançar.</span></div>
  </footer>;
}

export function PromoBanner({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <div className="promo-banner"><div className="promo-banner__inner"><span className="promo-tag"><Sparkles size={14} aria-hidden="true" /> {t.offerLabel}</span><strong>{locale === "pt" ? "Seu próximo avanço começa em uma página." : locale === "en" ? "Your next move starts on a page." : "Tu próximo avance comienza en una página."}</strong><Link href="/shop" className="text-link">{t.viewAll} <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>;
}

export function SiteShell({ children, locale, onLocaleChange }: { children: React.ReactNode; locale: Locale; onLocaleChange: (locale: Locale) => void }) {
  return <div className="site-shell"><a className="skip-link" href="#main-content">Pular para o conteúdo</a><SiteHeader locale={locale} onLocaleChange={onLocaleChange} /><PromoBanner locale={locale} /><main id="main-content">{children}</main><SiteFooter locale={locale} /></div>;
}
