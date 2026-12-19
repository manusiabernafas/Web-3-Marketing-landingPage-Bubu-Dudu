import React, { useState } from 'react';
import { Download, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { UI_TEXT } from '../lib/i18n';

interface NavbarProps {
  lang: 'id' | 'en';
  onToggleLang: () => void;
  isDark: boolean;
  onToggleDark: () => void;
  showInstallButton: boolean;
  onInstallClick: () => void;
  onBuyClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  isDark,
  onToggleDark,
  showInstallButton,
  onInstallClick,
  onBuyClick,
}) => {
  const { content } = useSiteContent();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_TEXT[lang].nav;

  const pwaLabel = lang === 'id' ? content.pwa.installLabelId : content.pwa.installLabelEn;
  const pwaShort = lang === 'id' ? content.pwa.installShortId : content.pwa.installShortEn;

  const navLinks = [
    { label: t.about, href: '#about' },
    { label: t.tokenomics, href: '#tokenomics' },
    { label: t.roadmap, href: '#roadmap' },
    { label: t.howToBuy, href: '#how-to-buy' },
  ];

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex h-14 sm:h-16 items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#23202C] px-3 sm:px-5 retro-card">
          {/* Logo Koin */}
          <a
            href="#top"
            className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-[#FBBF24] rounded-lg"
          >
            <img
              src={content.media.coinLogo}
              alt={`Logo ${content.hero.tokenName}`}
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 border-[#111111] dark:border-[#F4EFE2] object-cover bg-[#FEF3C7] shrink-0"
            />
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#111111] dark:text-[#FAF5E8] whitespace-nowrap shrink-0">
              {content.hero.ticker}
            </span>
          </a>

          {/* Nav Links (Desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#111111]/85 dark:text-[#FAF5E8]/85"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 underline-offset-4 hover:text-[#111111] dark:hover:text-[#FAF5E8] hover:underline decoration-2 decoration-[#FBBF24] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={t.switchLangLabel}
              className="inline-flex h-9 sm:h-[38px] items-center gap-1 rounded-xl bg-[#E0F2FE] dark:bg-[#2E3A4B] px-2.5 text-xs font-bold text-[#111111] dark:text-[#FAF5E8] retro-btn-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.switchLang}</span>
            </button>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={isDark ? t.lightMode : t.darkMode}
              title={isDark ? t.lightMode : t.darkMode}
              className="inline-flex h-9 w-9 sm:h-[38px] sm:w-[38px] items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#3A3122] text-[#111111] dark:text-[#FBBF24] retro-btn-sm cursor-pointer shrink-0"
            >
              {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>

            {showInstallButton && (
              <button
                type="button"
                onClick={onInstallClick}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#D1FAE5] dark:bg-[#1E3B31] px-3 py-2 text-xs font-bold text-[#111111] dark:text-[#FAF5E8] retro-btn-sm cursor-pointer whitespace-nowrap shrink-0 h-[38px]"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{pwaLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onBuyClick}
              className="hidden md:inline-flex items-center rounded-xl bg-[#FBBF24] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap shrink-0 h-[38px]"
            >
              {t.buyBtn}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-[#2E2A3A] text-[#111111] dark:text-[#FAF5E8] retro-btn-sm cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi mobile"
            className="mt-2 rounded-2xl bg-white dark:bg-[#23202C] p-4 retro-card lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-bold text-[#111111] dark:text-[#FAF5E8] hover:bg-[#FEF3C7] dark:hover:bg-[#2E2A3A] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              {showInstallButton && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onInstallClick();
                  }}
                  className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D1FAE5] dark:bg-[#1E3B31] px-4 text-sm font-bold text-[#111111] dark:text-[#FAF5E8] retro-btn cursor-pointer sm:hidden"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {pwaShort}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBuyClick();
                }}
                className="mt-2 flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#FBBF24] px-4 text-sm font-bold text-[#111111] retro-btn cursor-pointer"
              >
                {t.buyBtn}
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
