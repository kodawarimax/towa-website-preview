"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface NavigationProps {
  locale: string;
}

export function Navigation({ locale }: NavigationProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const targetLocale = locale === "ja" ? "en" : "ja";

  // Build locale-switched path for static export
  // Paths are like /towa-website-preview/ja/about or /towa-website-preview/en/about
  function getLocaleSwitchHref(): string {
    // Strip basePath from pathname if present
    const basePath = "/towa-website-preview";
    let cleanPath = pathname;
    if (cleanPath.startsWith(basePath)) {
      cleanPath = cleanPath.slice(basePath.length);
    }
    // Remove current locale prefix
    const segments = cleanPath.split("/").filter(Boolean);
    if (segments[0] === "ja" || segments[0] === "en") {
      segments[0] = targetLocale;
    } else {
      segments.unshift(targetLocale);
    }
    return "/" + segments.join("/");
  }

  const navLinks = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}/about`, label: t("about") },
    { href: `/${locale}/philosophy`, label: t("philosophy") },
    { href: `/${locale}/family`, label: t("family") },
    { href: `/${locale}/contact`, label: t("contact") },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-towa-white/80 backdrop-blur-md border-b border-towa-mist-dark/30">
      {/* Logo mark */}
      <Link href={`/${locale}`} className="flex items-center gap-3 group">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="transition-transform group-hover:rotate-12">
          <circle cx="16" cy="16" r="13" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
          <circle cx="16" cy="16" r="4" fill="#c9a84c" />
          <circle cx="16" cy="16" r="8" stroke="#c9a84c" strokeWidth="0.5" fill="none" opacity="0.5" />
        </svg>
        <span className="font-serif text-lg tracking-widest text-towa-ink">灯環</span>
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-sans text-sm tracking-wider text-towa-ink/70 hover:text-towa-gold transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href={getLocaleSwitchHref()}
          className="font-sans text-sm tracking-wider px-3 py-1 border border-towa-ink/20 rounded-full hover:border-towa-gold hover:text-towa-gold transition-colors"
        >
          {t("lang")}
        </Link>
      </div>

      {/* Mobile menu button */}
      <div className="flex md:hidden items-center gap-3">
        <Link
          href={getLocaleSwitchHref()}
          className="font-sans text-xs tracking-wider px-2 py-1 border border-towa-ink/20 rounded-full"
        >
          {t("lang")}
        </Link>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1 p-1"
          aria-label="メニュー"
        >
          <span className={`w-5 h-px bg-towa-ink block transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`w-5 h-px bg-towa-ink block transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-px bg-towa-ink block transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-towa-white border-b border-towa-mist-dark/30 flex flex-col md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 font-sans text-sm tracking-wider border-b border-towa-mist/50 hover:text-towa-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
