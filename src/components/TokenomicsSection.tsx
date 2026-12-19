import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { ArrowDownUp, Bookmark, Calculator, Info, Trash2 } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useSiteContent } from '../context/SiteContentContext';
import { authFetch } from '../lib/firebase';
import { UI_TEXT } from '../lib/i18n';

type Currency = 'USD' | 'SOL';

interface SavedEstimateItem {
  id: number;
  currency: string;
  amount: number;
  usdValue: number;
  estimatedBubudu: number;
  note: string;
  createdAt: string;
}

interface TokenomicSliceView {
  id: string;
  name: string;
  shortName: string;
  value: number;
  tokens: string;
  color: string;
  cardBg: string;
  description: string;
}

interface TokenomicsSectionProps {
  lang: 'id' | 'en';
  user: User | null;
  onSignIn: () => Promise<void>;
}

const PRESETS: Record<Currency, number[]> = {
  USD: [25, 100, 500, 1000],
  SOL: [0.5, 1, 5, 10],
};

function formatNumber(val: number, maxFraction = 0, locale = 'id-ID'): string {
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: maxFraction,
  }).format(val);
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: TokenomicSliceView }>;
  ticker: string;
}

const CustomChartTooltip: React.FC<CustomTooltipProps> = ({ active, payload, ticker }) => {
  if (!active || !payload || payload.length === 0) return null;
  const slice = payload[0].payload;
  return (
    <div className="rounded-xl bg-white px-3.5 py-2.5 text-left retro-card">
      <p className="font-display text-sm font-bold text-[#111111]">{slice.name}</p>
      <p className="mt-0.5 font-mono text-xs font-bold text-[#111111] tabular-nums">
        {slice.value}% · {slice.tokens} {ticker}
      </p>
    </div>
  );
};

export const TokenomicsSection: React.FC<TokenomicsSectionProps> = ({ lang, user, onSignIn }) => {
  const { content } = useSiteContent();
  const t = UI_TEXT[lang].tokenomics;
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  const slices: TokenomicSliceView[] = content.tokenomics;

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [amountInput, setAmountInput] = useState<string>('100');
  const [noteInput, setNoteInput] = useState<string>('');
  const [savedEstimates, setSavedEstimates] = useState<SavedEstimateItem[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const safeIndex = Math.min(activeIndex, Math.max(slices.length - 1, 0));
  const activeSlice = slices[safeIndex];

  const loadEstimates = useCallback(async () => {
    if (!user) {
      setSavedEstimates([]);
      return;
    }
    try {
      const res = await authFetch('/api/estimates');
      if (!res.ok) return;
      const data = (await res.json()) as { estimates: SavedEstimateItem[] };
      setSavedEstimates(data.estimates ?? []);
    } catch {
      setSaveError(lang === 'id' ? 'Belum dapat memuat riwayat simulasi.' : 'Could not load saved estimates.');
    }
  }, [user, lang]);

  useEffect(() => {
    void loadEstimates();
  }, [loadEstimates]);

  const numericAmount = useMemo(() => {
    const cleaned = amountInput.replace(',', '.');
    const parsed = Number.parseFloat(cleaned);
    if (!Number.isFinite(parsed) || parsed < 0) return 0;
    return Math.min(parsed, 1_000_000_000);
  }, [amountInput]);

  const priceUsd = Number(content.hero.simulatedPriceUsd) || 0.00042;
  const solPriceUsd = Number(content.hero.simulatedSolPriceUsd) || 168;
  const totalSupply = Number(content.hero.totalSupply) || 1_000_000_000;

  const usdValue = currency === 'USD' ? numericAmount : numericAmount * solPriceUsd;
  const estimatedBubudu = usdValue / priceUsd;
  const supplyShare = (estimatedBubudu / totalSupply) * 100;

  const handleCurrencySwitch = (nextCurrency: Currency) => {
    setCurrency(nextCurrency);
    setAmountInput(nextCurrency === 'USD' ? '100' : '1');
  };

  const handleSaveEstimate = async () => {
    if (!user) {
      await onSignIn();
      return;
    }
    if (numericAmount <= 0) {
      setSaveError(lang === 'id' ? 'Masukkan nominal lebih dari 0 terlebih dahulu.' : 'Enter an amount greater than 0.');
      return;
    }
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);
    try {
      const res = await authFetch('/api/estimates', {
        method: 'POST',
        body: JSON.stringify({
          currency,
          amount: numericAmount,
          note: noteInput.trim(),
        }),
      });
      const data = (await res.json()) as { estimate?: SavedEstimateItem; error?: string };
      if (!res.ok || !data.estimate) {
        throw new Error(data.error || 'Failed to save estimate.');
      }
      setSavedEstimates((prev) => [data.estimate!, ...prev]);
      setNoteInput('');
      setSaveSuccess(true);
      window.setTimeout(() => setSaveSuccess(false), 2000);
    } catch (err: unknown) {
      setSaveError(err instanceof Error ? err.message : 'Failed to save estimate.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEstimate = async (id: number) => {
    if (!user) return;
    try {
      const res = await authFetch(`/api/estimates/${id}`, { method: 'DELETE' });
      if (!res.ok) return;
      setSavedEstimates((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setSaveError(lang === 'id' ? 'Gagal menghapus simulasi.' : 'Could not delete estimate.');
    }
  };

  return (
    <section id="tokenomics" className="relative px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#111111]/65 dark:text-[#FAF5E8]/65">
              {t.kicker}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]">
              {t.heading}
            </h2>
          </div>
          <p className="font-mono text-sm font-bold text-[#111111] dark:text-[#FAF5E8] tabular-nums">
            {t.totalSupply}: {content.hero.totalSupplyLabel} {content.hero.ticker}
          </p>
        </div>

        {/* Main Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Left: Donut Chart */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-white dark:bg-[#23202C] p-5 sm:p-7 retro-card-lg">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-6 relative h-[260px] sm:h-[290px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={slices}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius="54%"
                      outerRadius="84%"
                      paddingAngle={2}
                      stroke="#111111"
                      strokeWidth={2.5}
                      onMouseEnter={(_, index) => setActiveIndex(index)}
                      onClick={(_, index) => setActiveIndex(index)}
                      className="cursor-pointer outline-none"
                    >
                      {slices.map((entry, idx) => (
                        <Cell
                          key={entry.id}
                          fill={entry.color}
                          opacity={safeIndex === idx ? 1 : 0.72}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomChartTooltip ticker={content.hero.ticker} />} />
                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                  <span className="font-display text-3xl sm:text-4xl font-bold leading-none text-[#111111] dark:text-[#FAF5E8] tabular-nums">
                    {activeSlice.value}%
                  </span>
                  <span className="mt-1 text-xs font-bold text-[#111111]/75 dark:text-[#FAF5E8]/75">
                    {activeSlice.shortName || activeSlice.name}
                  </span>
                </div>
              </div>

              <div className="md:col-span-6 space-y-2.5">
                {slices.map((slice, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={slice.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      style={{
                        backgroundColor: isActive ? slice.cardBg : undefined,
                      }}
                      className={`w-full rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] px-4 py-3 text-left transition-transform duration-150 cursor-pointer ${
                        isActive
                          ? 'text-[#111111] shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#09080C] -translate-x-0.5 -translate-y-0.5'
                          : 'bg-[#FFF8E7] dark:bg-[#191721] text-[#111111] dark:text-[#FAF5E8] hover:bg-[#FEF3C7]/60 dark:hover:bg-[#2E2A3A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#111111]"
                            style={{ backgroundColor: slice.color }}
                            aria-hidden="true"
                          />
                          <span className="truncate font-display text-sm sm:text-[15px] font-bold">
                            {slice.name}
                          </span>
                        </div>
                        <span className="font-mono text-sm font-bold tabular-nums shrink-0">
                          {slice.value}%
                        </span>
                      </div>
                      <p className="mt-1 pl-6 text-xs font-medium opacity-75">
                        <span className="font-mono font-bold tabular-nums">{slice.tokens}</span> {t.tokenUnit}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{ backgroundColor: activeSlice.cardBg }}
              className="mt-5 rounded-xl border-2 border-[#111111] px-4 py-3 text-sm font-medium text-[#111111]"
            >
              <strong className="font-display">
                {activeSlice.name} ({activeSlice.value}%):
              </strong>{' '}
              {activeSlice.description}
            </div>
          </div>

          {/* Right: Diamond Hands Sticker */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-1 flex-col items-center justify-center rounded-2xl bg-white p-5 sm:p-6 text-center retro-card-lg">
              <img
                src={content.media.diamondHands}
                alt={t.stickerTitle}
                referrerPolicy="no-referrer"
                className="w-full max-w-[280px] sm:max-w-[300px] aspect-square object-contain animate-gentle-bob"
              />
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#111111]">
                {t.stickerTitle}
              </h3>
              <p className="mt-1.5 max-w-xs text-sm font-medium text-[#111111]/75">
                {t.stickerDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Conversion Calculator */}
        <div className="mt-6 rounded-2xl bg-[#FEF3C7] dark:bg-[#2F281D] p-5 sm:p-7 retro-card-lg">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#111111] dark:text-[#FAF5E8]">
                <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.calcLabel}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]">
                {t.calcHeading}
              </h3>
              <p className="text-sm font-medium leading-relaxed text-[#111111]/80 dark:text-[#FAF5E8]/80">
                {t.calcDesc}
              </p>
              <p className="flex items-start gap-1.5 pt-1 text-xs font-medium text-[#111111]/65 dark:text-[#FAF5E8]/65">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {t.calcNote}: 1 {content.hero.ticker} ≈ ${priceUsd} · 1 SOL ≈ ${solPriceUsd} {t.calcNoteSuffix}
                </span>
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white dark:bg-[#23202C] p-4 sm:p-5 retro-card space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label htmlFor="calc-amount" className="text-sm font-bold text-[#111111] dark:text-[#FAF5E8]">
                    {t.amountLabel}
                  </label>
                  <div
                    role="group"
                    aria-label={t.currencyAria}
                    className="inline-flex rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FFF8E7] dark:bg-[#191721] p-1"
                  >
                    {(['USD', 'SOL'] as Currency[]).map((curr) => (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => handleCurrencySwitch(curr)}
                        className={`rounded-lg px-3.5 py-1 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          currency === curr
                            ? 'bg-[#FBBF24] text-[#111111] border border-[#111111]'
                            : 'text-[#111111]/70 dark:text-[#FAF5E8]/70 hover:text-[#111111] dark:hover:text-[#FAF5E8]'
                        }`}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-[#111111]/60 dark:text-[#FAF5E8]/60">
                    {currency === 'USD' ? '$' : 'SOL'}
                  </span>
                  <input
                    id="calc-amount"
                    type="number"
                    min="0"
                    step={currency === 'USD' ? '10' : '0.1'}
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    placeholder="0"
                    className={`w-full rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FFF8E7] dark:bg-[#191721] py-3 pr-4 font-mono text-lg font-bold text-[#111111] dark:text-[#FAF5E8] tabular-nums focus:bg-white dark:focus:bg-[#2E2A3A] focus:outline-none focus:ring-2 focus:ring-[#FBBF24] ${
                      currency === 'USD' ? 'pl-9' : 'pl-14'
                    }`}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {PRESETS[currency].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmountInput(String(preset))}
                      className="rounded-lg bg-[#E0F2FE] px-3 py-1.5 font-mono text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer tabular-nums"
                    >
                      {currency === 'USD' ? `$${preset}` : `${preset} SOL`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 rounded-xl border-2 border-[#111111] bg-[#D1FAE5] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-white">
                    <ArrowDownUp className="h-5 w-5 text-[#111111]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#111111]/70">{t.outputLabel}</p>
                    <p className="truncate font-display text-2xl sm:text-3xl font-bold text-[#111111] tabular-nums">
                      {formatNumber(estimatedBubudu, 0, locale)} {content.hero.ticker}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-[#111111]/70 tabular-nums">
                      ≈ ${formatNumber(usdValue, 2, locale)} USD · {formatNumber(supplyShare, 4, locale)}% {t.supplyShare}
                    </p>
                  </div>
                </div>

                {/* Save Simulation Control */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    maxLength={80}
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder={t.notePlaceholder}
                    className="flex-1 rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FFF8E7] dark:bg-[#191721] px-3.5 py-2 text-xs font-medium text-[#111111] dark:text-[#FAF5E8] placeholder:text-[#111111]/45 dark:placeholder:text-[#FAF5E8]/40 focus:bg-white dark:focus:bg-[#2E2A3A] focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
                  />
                  <button
                    type="button"
                    onClick={() => void handleSaveEstimate()}
                    disabled={isSaving}
                    className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60 ${
                      saveSuccess ? 'bg-[#D1FAE5]' : 'bg-[#FBBF24]'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {saveSuccess ? t.savedBtn : user ? (isSaving ? t.savingBtn : t.saveBtn) : t.loginAndSaveBtn}
                  </button>
                </div>

                {saveError && (
                  <p role="alert" className="text-xs font-bold text-[#FB7185]">
                    {saveError}
                  </p>
                )}

                {user && savedEstimates.length > 0 && (
                  <div className="border-t-2 border-[#111111]/12 dark:border-[#F4EFE2]/15 pt-3 space-y-2">
                    <p className="text-xs font-bold text-[#111111]/70 dark:text-[#FAF5E8]/70">
                      {t.savedHistory} ({savedEstimates.length})
                    </p>
                    <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                      {savedEstimates.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-[#111111]/25 dark:border-[#F4EFE2]/25 bg-[#FFF8E7] dark:bg-[#191721] px-3 py-2 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="font-mono font-bold text-[#111111] dark:text-[#FAF5E8] tabular-nums truncate">
                              {item.currency === 'USD'
                                ? `$${formatNumber(item.amount, 2, locale)}`
                                : `${formatNumber(item.amount, 2, locale)} SOL`}{' '}
                              → {formatNumber(item.estimatedBubudu, 0, locale)} {content.hero.ticker}
                            </p>
                            {item.note && (
                              <p className="truncate text-[11px] font-medium text-[#111111]/65 dark:text-[#FAF5E8]/65">
                                {item.note}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => void handleDeleteEstimate(item.id)}
                            aria-label="Hapus simulasi tersimpan"
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#111111] bg-white hover:bg-[#FFE4E6] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5 text-[#111111]" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
