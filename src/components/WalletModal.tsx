import React, { useEffect } from 'react';
import { Check, Copy, LogOut, ShieldCheck, Wallet, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export interface ConnectedWallet {
  provider: 'Phantom' | 'MetaMask';
  address: string;
  shortAddress: string;
  network: string;
  balanceLabel: string;
  bubuduBalance: string;
}

interface WalletModalProps {
  lang: 'id' | 'en';
  isOpen: boolean;
  onClose: () => void;
  connectedWallet: ConnectedWallet | null;
  onConnect: (provider: 'Phantom' | 'MetaMask') => void;
  onDisconnect: () => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({
  lang,
  isOpen,
  onClose,
  connectedWallet,
  onConnect,
  onDisconnect,
}) => {
  const { content } = useSiteContent();
  const [copiedAddr, setCopiedAddr] = React.useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyAddress = async () => {
    if (!connectedWallet) return;
    try {
      await navigator.clipboard.writeText(connectedWallet.address);
      setCopiedAddr(true);
      window.setTimeout(() => setCopiedAddr(false), 1800);
    } catch {
      setCopiedAddr(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wallet-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#FFF8E7] dark:bg-[#23202C] p-6 retro-card-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={content.media.coinLogo}
              alt="Logo Bubu & Dudu"
              className="h-11 w-11 rounded-full border-2 border-[#111111] dark:border-[#F4EFE2] object-cover bg-[#FEF3C7]"
            />
            <div>
              <h3 id="wallet-modal-title" className="font-display text-xl font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]">
                {connectedWallet
                  ? lang === 'id' ? 'Wallet Terhubung' : 'Wallet Connected'
                  : 'Connect Wallet'}
              </h3>
              <p className="text-xs font-medium text-[#111111]/70 dark:text-[#FAF5E8]/70">
                {lang === 'id'
                  ? 'Simulasi UI demo — tidak ada transaksi nyata'
                  : 'UI demo simulation — no real transactions'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white dark:bg-[#2E2A3A] text-[#111111] dark:text-[#FAF5E8] retro-btn-sm cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {connectedWallet ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl bg-white dark:bg-[#191721] p-4 retro-card">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#111111]/65 dark:text-[#FAF5E8]/65">
                <span>{connectedWallet.provider} · {connectedWallet.network}</span>
                <span className="inline-flex items-center gap-1 text-[#047857] dark:text-[#34D399]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Demo
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="font-mono text-sm font-bold text-[#111111] dark:text-[#FAF5E8] tabular-nums">
                  {connectedWallet.shortAddress}
                </span>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedAddr ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedAddr ? 'Copied!' : lang === 'id' ? 'Salin' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#D1FAE5] p-3.5 retro-card">
                <p className="text-xs font-semibold text-[#111111]/70">
                  {lang === 'id' ? 'Saldo Demo' : 'Demo Balance'}
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-[#111111] tabular-nums">
                  {connectedWallet.balanceLabel}
                </p>
              </div>
              <div className="rounded-xl bg-[#FEF3C7] p-3.5 retro-card">
                <p className="text-xs font-semibold text-[#111111]/70">
                  {content.hero.ticker}
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-[#111111] tabular-nums">
                  {connectedWallet.bubuduBalance}
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onDisconnect();
                  onClose();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FB7185] px-4 py-2.5 text-sm font-bold text-[#111111] retro-btn cursor-pointer"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                {lang === 'id' ? 'Putuskan' : 'Disconnect'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl bg-[#FBBF24] px-4 py-2.5 text-sm font-bold text-[#111111] retro-btn cursor-pointer"
              >
                {lang === 'id' ? 'Selesai' : 'Done'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <button
              type="button"
              onClick={() => onConnect('Phantom')}
              className="flex w-full items-center justify-between gap-3 rounded-xl bg-white dark:bg-[#191721] p-4 text-left retro-btn cursor-pointer hover:bg-[#E0F2FE] dark:hover:bg-[#2E3A4B]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#C4B5FD]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#111111]" aria-hidden="true">
                    <path d="M12 2C7.03 2 3 6.03 3 11v6.2c0 1.48 1.54 2.41 2.84 1.71l1.73-.94a2 2 0 0 1 1.94.02l1.52.86a2 2 0 0 0 1.94 0l1.52-.86a2 2 0 0 1 1.94-.02l1.73.94C19.46 19.61 21 18.68 21 17.2V11c0-4.97-4.03-9-9-9Zm-2.5 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[#111111] dark:text-[#FAF5E8]">Phantom Wallet</p>
                  <p className="text-xs font-medium text-[#111111]/65 dark:text-[#FAF5E8]/65">Solana</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#111111] dark:text-[#FAF5E8] underline decoration-2 underline-offset-2 whitespace-nowrap shrink-0">
                {lang === 'id' ? 'Hubungkan' : 'Connect'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onConnect('MetaMask')}
              className="flex w-full items-center justify-between gap-3 rounded-xl bg-white dark:bg-[#191721] p-4 text-left retro-btn cursor-pointer hover:bg-[#FEF3C7] dark:hover:bg-[#3A3122]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#FDBA74]">
                  <Wallet className="h-5 w-5 text-[#111111]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[#111111] dark:text-[#FAF5E8]">MetaMask</p>
                  <p className="text-xs font-medium text-[#111111]/65 dark:text-[#FAF5E8]/65">Multi-chain EVM</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#111111] dark:text-[#FAF5E8] underline decoration-2 underline-offset-2 whitespace-nowrap shrink-0">
                {lang === 'id' ? 'Hubungkan' : 'Connect'}
              </span>
            </button>

            <p className="pt-2 text-center text-xs leading-relaxed text-[#111111]/65 dark:text-[#FAF5E8]/65">
              {lang === 'id'
                ? 'Modal ini hanya simulasi UI untuk demo dan tidak meminta akses dana sungguhan.'
                : 'This modal is a UI demo simulation and does not request real wallet access.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
