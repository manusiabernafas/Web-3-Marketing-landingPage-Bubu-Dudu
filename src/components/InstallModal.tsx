import React, { useEffect } from 'react';
import { Smartphone, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { UI_TEXT } from '../lib/i18n';

interface InstallModalProps {
  lang: 'id' | 'en';
  isOpen: boolean;
  onClose: () => void;
  isIOS: boolean;
}

export const InstallModal: React.FC<InstallModalProps> = ({ lang, isOpen, onClose, isIOS }) => {
  const { content } = useSiteContent();
  const t = UI_TEXT[lang].install;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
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
              alt={`Ikon ${content.hero.ticker}`}
              className="h-12 w-12 rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] object-cover bg-[#FEF3C7]"
            />
            <div>
              <h3 id="install-modal-title" className="font-display text-xl font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]">
                {t.title}
              </h3>
              <p className="text-xs font-medium text-[#111111]/70 dark:text-[#FAF5E8]/70">
                {t.subtitle}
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

        <div className="mt-5 space-y-3">
          {isIOS ? (
            <div className="rounded-xl bg-[#E0F2FE] p-4 retro-card space-y-3 text-sm font-medium text-[#111111]">
              <p><strong>1.</strong> {t.ios1}</p>
              <p><strong>2.</strong> {t.ios2}</p>
              <p><strong>3.</strong> {t.ios3}</p>
            </div>
          ) : (
            <div className="rounded-xl bg-[#D1FAE5] p-4 retro-card space-y-3 text-sm font-medium text-[#111111]">
              <p><strong>1.</strong> {t.desk1}</p>
              <p><strong>2.</strong> {t.desk2}</p>
              <p className="flex items-start gap-2 text-xs text-[#111111]/80">
                <Smartphone className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.desk3}</span>
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-[#FBBF24] px-4 py-2.5 text-sm font-bold text-[#111111] retro-btn cursor-pointer"
        >
          {t.okBtn}
        </button>
      </div>
    </div>
  );
};
