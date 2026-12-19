import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Wallet } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { UI_TEXT } from '../lib/i18n';
import type { ConnectedWallet } from './WalletModal';

interface HeroSectionProps {
  lang: 'id' | 'en';
  connectedWallet: ConnectedWallet | null;
  onOpenWallet: () => void;
  onBuyClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  connectedWallet,
  onOpenWallet,
  onBuyClick,
}) => {
  const { content } = useSiteContent();
  const [copied, setCopied] = useState(false);
  const t = UI_TEXT[lang].hero;

  const handleCopyCA = async () => {
    const text = content.hero.contractAddress;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const subtitle = lang === 'id' ? content.hero.subtitleId : content.hero.subtitleEn;
  const primaryCta = lang === 'id' ? content.hero.primaryCtaId : content.hero.primaryCtaEn;

  return (
    <section id="top" className="relative px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-bold tracking-wide text-[#111111]/75 dark:text-[#FAF5E8]/75">
              {content.hero.chain} Meme Coin <span aria-hidden="true">·</span> 0% Tax{' '}
              <span aria-hidden="true">·</span> 100% Community
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.35rem)] font-bold leading-[1.03] tracking-tight text-[#111111] dark:text-[#FAF5E8]">
              <span className="block">{content.hero.titleLine1}</span>
              <span className="mt-1 inline-block text-[#FBBF24] retro-headline-outline">
                {content.hero.titleLine2}
              </span>
            </h1>

            <p className="max-w-lg text-base sm:text-lg font-medium leading-relaxed text-[#111111]/80 dark:text-[#FAF5E8]/80">
              {subtitle}
            </p>

            {/* Contract Address Box */}
            <div className="max-w-lg rounded-2xl bg-white dark:bg-[#23202C] p-2.5 pl-4 retro-card">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold text-[#111111]/55 dark:text-[#FAF5E8]/55">
                    {t.contractLabel} ({content.hero.chain})
                  </span>
                  <code className="block truncate font-mono text-xs sm:text-sm font-bold text-[#111111] dark:text-[#FAF5E8] tabular-nums">
                    {content.hero.contractAddress}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCA}
                  className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap shrink-0 ${
                    copied ? 'bg-[#D1FAE5]' : 'bg-[#FEF3C7]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t.copyCA}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onBuyClick}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-6 py-3 text-base font-bold text-[#111111] retro-btn cursor-pointer whitespace-nowrap shrink-0"
              >
                {primaryCta}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenWallet}
                className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-bold text-[#111111] retro-btn cursor-pointer whitespace-nowrap shrink-0 ${
                  connectedWallet ? 'bg-[#D1FAE5]' : 'bg-[#FB7185]'
                }`}
              >
                <Wallet className="h-4 w-4 shrink-0" aria-hidden="true" />
                {connectedWallet ? connectedWallet.shortAddress : content.hero.walletCta || t.connectWallet}
              </button>
            </div>

            {/* Quick metadata line */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs sm:text-sm font-semibold text-[#111111]/70 dark:text-[#FAF5E8]/70">
              <span>
                {t.supplyLabel}:{' '}
                <strong className="font-mono text-[#111111] dark:text-[#FAF5E8] tabular-nums">
                  {content.hero.totalSupplyLabel}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.lpLabel}: <strong className="text-[#111111] dark:text-[#FAF5E8]">100%</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.taxLabel}: <strong className="text-[#111111] dark:text-[#FAF5E8]">0% Buy / 0% Sell</strong>
              </span>
            </div>
          </div>

          {/* Right Hero Rocket Visual */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-2xl">
              <div
                aria-hidden="true"
                className="absolute -inset-2 -rotate-2 rounded-[28px] border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#E0F2FE] dark:bg-[#223447] shadow-[4px_4px_0px_#111111] dark:shadow-[4px_4px_0px_#09080C] hidden sm:block"
              />
              <figure className="relative overflow-hidden rounded-[24px] border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FEF3C7] shadow-[6px_6px_0px_#111111] dark:shadow-[6px_6px_0px_#09080C]">
                <img
                  src={content.media.heroRocket}
                  alt={t.rocketCaption}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
                <figcaption className="flex items-center justify-between gap-3 border-t-2 border-[#111111] dark:border-[#F4EFE2] bg-white dark:bg-[#23202C] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#111111] dark:text-[#FAF5E8]">
                  <span>{t.rocketCaption}</span>
                  <span className="font-mono text-xs text-[#111111]/70 dark:text-[#FAF5E8]/70 tabular-nums">
                    {content.hero.ticker} · {t.fairLaunch}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
