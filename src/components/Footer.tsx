import React from 'react';
import { BarChart3, Lock, MessageCircle, Send } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { UI_TEXT } from '../lib/i18n';

interface FooterProps {
  lang: 'id' | 'en';
  onShowInstall: () => void;
  showInstallLink: boolean;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onShowInstall,
  showInstallLink,
  onOpenAdmin,
}) => {
  const { content } = useSiteContent();
  const t = UI_TEXT[lang].footer;
  const navT = UI_TEXT[lang].nav;
  const pwaLabel = lang === 'id' ? content.pwa.installLabelId : content.pwa.installLabelEn;
  const disclaimer = lang === 'id' ? content.footer.disclaimerId : content.footer.disclaimerEn;

  const socials = [
    {
      name: 'Telegram',
      href: content.socials.telegram,
      bg: '#E0F2FE',
      icon: Send,
    },
    {
      name: 'X (Twitter)',
      href: content.socials.twitter,
      bg: '#FEF3C7',
      icon: null,
    },
    {
      name: 'Discord',
      href: content.socials.discord,
      bg: '#FFE4E6',
      icon: MessageCircle,
    },
    {
      name: 'DexScreener',
      href: content.socials.dexscreener,
      bg: '#D1FAE5',
      icon: BarChart3,
    },
  ];

  return (
    <footer className="px-4 pt-6 pb-10 sm:px-6 sm:pb-14">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Community CTA Card */}
        <div className="rounded-2xl bg-[#FB7185] p-6 sm:p-8 retro-card-lg">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div className="flex flex-col items-center gap-4 md:flex-row">
              <img
                src={content.media.coinLogo}
                alt={`Logo ${content.hero.ticker}`}
                className="h-16 w-16 shrink-0 rounded-full border-2 border-[#111111] bg-[#FEF3C7] object-cover shadow-[3px_3px_0px_#111111]"
              />
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                  {t.joinHeading}
                </h2>
                <p className="mt-1 max-w-md text-sm sm:text-base font-medium text-[#111111]/85">
                  {t.joinDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.name}
                    style={{ backgroundColor: social.bg }}
                    className="inline-flex h-12 items-center gap-2 rounded-xl px-4 text-sm font-bold text-[#111111] retro-btn-sm whitespace-nowrap shrink-0"
                  >
                    {Icon ? (
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 shrink-0 fill-[#111111]"
                        aria-hidden="true"
                      >
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    )}
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Legal, Disclaimer & Discreet Admin Link */}
        <div className="rounded-2xl bg-white dark:bg-[#23202C] px-5 py-6 sm:px-7 retro-card">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={content.media.coinLogo}
                alt={`Ikon ${content.hero.tokenName}`}
                className="h-8 w-8 rounded-full border-2 border-[#111111] dark:border-[#F4EFE2] object-cover bg-[#FEF3C7]"
              />
              <span className="font-display text-lg font-bold text-[#111111] dark:text-[#FAF5E8]">
                {content.hero.tokenName} ({content.hero.ticker})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-[#111111]/75 dark:text-[#FAF5E8]/75">
              <a href="#about" className="hover:text-[#111111] dark:hover:text-[#FAF5E8] hover:underline decoration-2 decoration-[#FBBF24]">
                {navT.about}
              </a>
              <a href="#tokenomics" className="hover:text-[#111111] dark:hover:text-[#FAF5E8] hover:underline decoration-2 decoration-[#FBBF24]">
                {navT.tokenomics}
              </a>
              <a href="#roadmap" className="hover:text-[#111111] dark:hover:text-[#FAF5E8] hover:underline decoration-2 decoration-[#FBBF24]">
                {navT.roadmap}
              </a>
              <a href="#how-to-buy" className="hover:text-[#111111] dark:hover:text-[#FAF5E8] hover:underline decoration-2 decoration-[#FBBF24]">
                {navT.howToBuy}
              </a>
              {showInstallLink && (
                <button
                  type="button"
                  onClick={onShowInstall}
                  className="font-bold text-[#111111] dark:text-[#FAF5E8] hover:underline decoration-2 decoration-[#34D399] cursor-pointer"
                >
                  {pwaLabel}
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 border-t-2 border-[#111111]/10 dark:border-[#F4EFE2]/12 pt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between text-xs leading-relaxed text-[#111111]/65 dark:text-[#FAF5E8]/65">
            <p className="max-w-3xl">
              <strong className="text-[#111111] dark:text-[#FAF5E8]">{t.disclaimerLabel}</strong>{' '}
              {disclaimer}
            </p>
            <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
              <span className="font-semibold text-[#111111]/75 dark:text-[#FAF5E8]/75">
                {content.footer.copyright}
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <button
                type="button"
                onClick={onOpenAdmin}
                aria-label={t.adminAria}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#111111]/45 dark:text-[#FAF5E8]/45 hover:text-[#111111] dark:hover:text-[#FAF5E8] transition-colors cursor-pointer"
              >
                <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{t.adminLink}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
