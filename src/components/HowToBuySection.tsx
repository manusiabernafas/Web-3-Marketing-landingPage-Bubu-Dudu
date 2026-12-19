import React, { useState } from 'react';
import { Check, Copy, Wallet } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { UI_TEXT } from '../lib/i18n';

interface HowToBuySectionProps {
  lang: 'id' | 'en';
  onOpenWallet: () => void;
}

const STEPS_DATA = {
  id: [
    {
      step: '01',
      title: 'Siapkan Wallet',
      summary: 'Unduh wallet kripto ramah pemula seperti Phantom atau MetaMask di HP maupun ekstensi browser.',
      tip: 'Simpan seed phrase di tempat aman, jangan pernah bagikan ke siapa pun.',
      bgClass: 'bg-white dark:bg-[#23202C]',
      actionType: 'wallet',
    },
    {
      step: '02',
      title: 'Isi Saldo SOL',
      summary: 'Beli SOL dari exchange favoritmu lalu kirimkan langsung ke alamat wallet Solana milikmu.',
      tip: 'Sisakan sedikit SOL (sekitar 0.02 SOL) untuk biaya jaringan yang sangat murah.',
      bgClass: 'bg-[#FEF3C7] dark:bg-[#3A3122]',
      actionType: 'none',
    },
    {
      step: '03',
      title: 'Kunjungi DEX',
      summary: 'Buka Jupiter atau Raydium langsung dari browser bawaan wallet agar proses koneksi cepat.',
      tip: 'Selalu pastikan URL resmi sebelum menghubungkan wallet kamu.',
      bgClass: 'bg-[#D1FAE5] dark:bg-[#1E3B31]',
      actionType: 'none',
    },
    {
      step: '04',
      title: 'Tukar ke $BUBUDU',
      summary: 'Tempel Contract Address resmi $BUBUDU, masukkan nominal SOL, lalu konfirmasi swap. Beres!',
      tip: 'Pajak transaksi 0%, cukup gunakan slippage standar 0.5% – 1%.',
      bgClass: 'bg-[#E0F2FE] dark:bg-[#223447]',
      actionType: 'copy',
    },
  ],
  en: [
    {
      step: '01',
      title: 'Set Up Wallet',
      summary: 'Download a beginner-friendly wallet like Phantom or MetaMask on mobile or browser extension.',
      tip: 'Keep your seed phrase offline and never share it with anyone.',
      bgClass: 'bg-white dark:bg-[#23202C]',
      actionType: 'wallet',
    },
    {
      step: '02',
      title: 'Fund with SOL',
      summary: 'Buy SOL from your preferred exchange and send it directly to your Solana wallet address.',
      tip: 'Leave ~0.02 SOL for super low network transaction fees.',
      bgClass: 'bg-[#FEF3C7] dark:bg-[#3A3122]',
      actionType: 'none',
    },
    {
      step: '03',
      title: 'Open a DEX',
      summary: 'Open Jupiter or Raydium inside your wallet browser for quick and seamless connection.',
      tip: 'Always double-check the official URL before connecting your wallet.',
      bgClass: 'bg-[#D1FAE5] dark:bg-[#1E3B31]',
      actionType: 'none',
    },
    {
      step: '04',
      title: 'Swap for $BUBUDU',
      summary: 'Paste the official $BUBUDU Contract Address, enter your SOL amount, and confirm. Done!',
      tip: '0% transaction tax—standard slippage of 0.5% – 1% is enough.',
      bgClass: 'bg-[#E0F2FE] dark:bg-[#223447]',
      actionType: 'copy',
    },
  ],
};

export const HowToBuySection: React.FC<HowToBuySectionProps> = ({ lang, onOpenWallet }) => {
  const { content } = useSiteContent();
  const [copiedStepCA, setCopiedStepCA] = useState(false);
  const t = UI_TEXT[lang].howToBuy;
  const steps = STEPS_DATA[lang];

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
    setCopiedStepCA(true);
    window.setTimeout(() => setCopiedStepCA(false), 2000);
  };

  return (
    <section id="how-to-buy" className="px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold tracking-wide text-[#111111]/65 dark:text-[#FAF5E8]/65">
            {t.kicker}
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]">
            {t.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base font-medium text-[#111111]/75 dark:text-[#FAF5E8]/75">
            {t.desc}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <article
              key={item.step}
              className={`flex flex-col justify-between rounded-2xl p-6 retro-card transition-transform duration-200 hover:-translate-y-1 ${item.bgClass}`}
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#FBBF24] font-display text-lg font-bold text-[#111111] shadow-[2px_2px_0px_#111111] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#111111] dark:text-[#FAF5E8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed font-medium text-[#111111]/80 dark:text-[#FAF5E8]/80">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t-2 border-[#111111]/12 dark:border-[#F4EFE2]/15 pt-3.5">
                <p className="text-xs font-semibold leading-relaxed text-[#111111]/65 dark:text-[#FAF5E8]/65">
                  {t.tipPrefix}: {item.tip}
                </p>

                {item.actionType === 'wallet' && (
                  <button
                    type="button"
                    onClick={onOpenWallet}
                    className="inline-flex w-full min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#FB7185] px-3 py-2 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap"
                  >
                    <Wallet className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {t.demoWalletBtn}
                  </button>
                )}

                {item.actionType === 'copy' && (
                  <button
                    type="button"
                    onClick={handleCopyCA}
                    className={`inline-flex w-full min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap ${
                      copiedStepCA ? 'bg-[#D1FAE5]' : 'bg-[#FBBF24]'
                    }`}
                  >
                    {copiedStepCA ? (
                      <>
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {t.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {t.copyCABtn}
                      </>
                    )}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
