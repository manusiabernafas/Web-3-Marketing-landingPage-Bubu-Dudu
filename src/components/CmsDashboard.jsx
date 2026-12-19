import React, { useRef, useState } from 'react';
import {
  Check,
  Download,
  ExternalLink,
  Image as ImageIcon,
  LogOut,
  PieChart,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Share2,
  Sparkles,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import {
  DEFAULT_ADMIN_CREDENTIALS,
  getAdminCredentials,
  resetAdminCredentials,
  updateAdminCredentials,
} from '../lib/cmsAuth';

const TABS = [
  { id: 'hero', label: 'Hero & CA', icon: Sparkles },
  { id: 'marquee', label: 'Marquee', icon: Type },
  { id: 'tokenomics', label: 'Tokenomics', icon: PieChart },
  { id: 'roadmap', label: 'Roadmap', icon: ExternalLink },
  { id: 'socials', label: 'Sosial & Footer', icon: Share2 },
  { id: 'media', label: 'Media & Stiker', icon: ImageIcon },
  { id: 'account', label: 'Pengaturan Akun', icon: Settings },
];

const MEDIA_SLOTS = [
  { key: 'coinLogo', label: 'Logo Koin ($BUBUDU)' },
  { key: 'heroRocket', label: 'Hero Banner Roket' },
  { key: 'diamondHands', label: 'Stiker Diamond Hands' },
  { key: 'astronaut', label: 'Stiker Astronaut' },
];

export function CmsDashboard({ session, onBackToSite, onLogout }) {
  const { content, saveContent, resetContent, importContent, defaultContent } = useSiteContent();
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(content)));
  const [activeTab, setActiveTab] = useState('hero');
  const [newMarqueeText, setNewMarqueeText] = useState('');
  const [toast, setToast] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Account settings state
  const currentCreds = getAdminCredentials();
  const [accUsername, setAccUsername] = useState(currentCreds.username);
  const [accPassword, setAccPassword] = useState('');
  const [accMessage, setAccMessage] = useState(null);

  const importInputRef = useRef(null);

  const showToast = (text, tone = 'success') => {
    setToast({ text, tone });
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleSave = () => {
    const ok = saveContent(draft);
    if (ok) {
      showToast('Perubahan berhasil disimpan & langsung aktif di website!', 'success');
    } else {
      showToast('Ukuran data terlalu besar (cek ukuran gambar Base64).', 'error');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bubudu-cms-content.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Konfigurasi konten berhasil diekspor ke JSON.', 'success');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const merged = importContent(parsed);
        setDraft(JSON.parse(JSON.stringify(merged)));
        showToast('File JSON berhasil diimpor & diterapkan!', 'success');
      } catch {
        showToast('Format file JSON tidak valid.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetConfirm = () => {
    resetContent();
    setDraft(JSON.parse(JSON.stringify(defaultContent)));
    setConfirmReset(false);
    showToast('Seluruh konten telah dikembalikan ke default.', 'success');
  };

  const handleImageUpload = (slotKey, file) => {
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      showToast('Ukuran gambar maksimal 1.5 MB agar tersimpan lancar.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      setDraft((prev) => ({
        ...prev,
        media: { ...prev.media, [slotKey]: dataUrl },
      }));
      showToast('Gambar siap digunakan. Klik "Simpan Perubahan".', 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateAccount = (e) => {
    e.preventDefault();
    const res = updateAdminCredentials(accUsername, accPassword);
    if (!res.ok) {
      setAccMessage({ tone: 'error', text: res.error });
      return;
    }
    setAccPassword('');
    setAccMessage({ tone: 'success', text: 'Kredensial admin demo berhasil diperbarui!' });
  };

  const handleResetAccount = () => {
    resetAdminCredentials();
    setAccUsername(DEFAULT_ADMIN_CREDENTIALS.username);
    setAccPassword('');
    setAccMessage({ tone: 'success', text: 'Kredensial kembali ke admin / bubududu2026.' });
  };

  const totalTokenomicsPercent = draft.tokenomics.reduce(
    (sum, item) => sum + (Number(item.value) || 0),
    0,
  );

  const inputClass =
    'w-full rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-white dark:bg-[#191721] px-3.5 py-2.5 text-sm font-medium text-[#111111] dark:text-[#FAF5E8] focus:outline-none focus:ring-2 focus:ring-[#FBBF24]';

  const labelClass =
    'mb-1 block text-xs font-bold text-[#111111]/80 dark:text-[#FAF5E8]/80';

  return (
    <div className="min-h-screen bg-[#FFF8E7] dark:bg-[#16141C] px-3 py-5 sm:px-6 sm:py-8 text-[#111111] dark:text-[#FAF5E8]">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Bar */}
        <header className="flex flex-col gap-4 rounded-2xl bg-white dark:bg-[#23202C] p-4 sm:p-5 retro-card-lg lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <img
              src={draft.media.coinLogo}
              alt="Logo CMS"
              className="h-11 w-11 rounded-full border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FEF3C7] object-cover shrink-0"
            />
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]">
                CMS Dashboard · {draft.hero.ticker}
              </h1>
              <p className="text-xs font-semibold text-[#111111]/65 dark:text-[#FAF5E8]/65">
                Masuk sebagai <span className="font-mono text-[#111111] dark:text-[#FAF5E8]">{session?.username || 'admin'}</span> · Perubahan tersinkron real-time
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#FBBF24] px-4 py-2 text-xs sm:text-sm font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap"
            >
              <Save className="h-4 w-4 shrink-0" aria-hidden="true" />
              Simpan Perubahan
            </button>

            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#D1FAE5] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap"
            >
              Lihat Website
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#E0F2FE] px-3 py-2 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Export JSON
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#FEF3C7] px-3 py-2 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Import JSON
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#FB7185] px-3 py-2 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Logout
            </button>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav aria-label="Tab CMS" className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] px-4 py-2 text-xs sm:text-sm font-bold transition-transform cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#FBBF24] text-[#111111] shadow-[3px_3px_0px_#111111] dark:shadow-[3px_3px_0px_#09080C] -translate-y-0.5'
                    : 'bg-white dark:bg-[#23202C] text-[#111111] dark:text-[#FAF5E8] hover:bg-[#FEF3C7] dark:hover:bg-[#2E2A3A]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Main Editor Panel */}
        <main className="rounded-2xl bg-white dark:bg-[#23202C] p-5 sm:p-7 retro-card-lg space-y-6">
          {/* TAB 1: HERO & CA */}
          {activeTab === 'hero' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold">Hero Section, CA &amp; Teks PWA</h2>
                <p className="text-sm text-[#111111]/70 dark:text-[#FAF5E8]/70">
                  Ubah judul utama, alamat kontrak, tombol CTA, dan teks tombol pasang aplikasi.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Judul Baris 1</label>
                  <input
                    className={inputClass}
                    value={draft.hero.titleLine1}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, titleLine1: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Judul Baris 2 (Highlight)</label>
                  <input
                    className={inputClass}
                    value={draft.hero.titleLine2}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, titleLine2: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Subjudul Hero (Bahasa Indonesia)</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={draft.hero.subtitleId}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, subtitleId: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Subjudul Hero (English)</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={draft.hero.subtitleEn}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, subtitleEn: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Contract Address (CA)</label>
                  <input
                    className={`${inputClass} font-mono`}
                    value={draft.hero.contractAddress}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, contractAddress: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Teks Tombol CTA Utama (ID)</label>
                  <input
                    className={inputClass}
                    value={draft.hero.primaryCtaId}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, primaryCtaId: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Teks Tombol CTA Utama (EN)</label>
                  <input
                    className={inputClass}
                    value={draft.hero.primaryCtaEn}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, primaryCtaEn: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Teks Tombol Wallet</label>
                  <input
                    className={inputClass}
                    value={draft.hero.walletCta}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, walletCta: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Label Total Supply</label>
                  <input
                    className={`${inputClass} font-mono`}
                    value={draft.hero.totalSupplyLabel}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, totalSupplyLabel: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>

              {/* PWA Text Editing */}
              <div className="rounded-2xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#D1FAE5] dark:bg-[#1E332B] p-4 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#111111] dark:text-[#FAF5E8]">
                  Teks Tombol PWA
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Label Tombol PWA (ID)</label>
                    <input
                      className={inputClass}
                      value={draft.pwa.installLabelId}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          pwa: { ...prev.pwa, installLabelId: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Label Tombol PWA (EN)</label>
                    <input
                      className={inputClass}
                      value={draft.pwa.installLabelEn}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          pwa: { ...prev.pwa, installLabelEn: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MARQUEE */}
          {activeTab === 'marquee' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold">Marquee Ticker Berjalan</h2>
                <p className="text-sm text-[#111111]/70 dark:text-[#FAF5E8]/70">
                  Tambah, edit, atau hapus teks yang berjalan terus di pita emas.
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  className={inputClass}
                  placeholder="Tambah teks baru (mis. AUDIT PASSED)"
                  value={newMarqueeText}
                  onChange={(e) => setNewMarqueeText(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => {
                    const clean = newMarqueeText.trim();
                    if (!clean) return;
                    setDraft((prev) => ({ ...prev, marquee: [...prev.marquee, clean] }));
                    setNewMarqueeText('');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#D1FAE5] px-5 py-2 text-sm font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Tambah Item
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {draft.marquee.map((text, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FEF3C7] dark:bg-[#2E2A3A] p-2.5"
                  >
                    <input
                      className="flex-1 rounded-lg border border-[#111111] dark:border-[#F4EFE2] bg-white dark:bg-[#191721] px-3 py-1.5 text-sm font-bold text-[#111111] dark:text-[#FAF5E8]"
                      value={text}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraft((prev) => ({
                          ...prev,
                          marquee: prev.marquee.map((item, i) => (i === idx ? val : item)),
                        }));
                      }}
                    />
                    <button
                      type="button"
                      disabled={draft.marquee.length <= 1}
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          marquee: prev.marquee.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Hapus item marquee"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FB7185] text-[#111111] retro-btn-sm cursor-pointer disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: TOKENOMICS */}
          {activeTab === 'tokenomics' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold">Distribusi Tokenomics &amp; Rasio Kalkulator</h2>
                  <p className="text-sm text-[#111111]/70 dark:text-[#FAF5E8]/70">
                    Total ideal seluruh alokasi adalah 100%.
                  </p>
                </div>
                <span
                  className={`rounded-xl border-2 border-[#111111] px-3.5 py-1.5 font-mono text-sm font-bold text-[#111111] tabular-nums ${
                    totalTokenomicsPercent === 100 ? 'bg-[#D1FAE5]' : 'bg-[#FFE4E6]'
                  }`}
                >
                  Total: {totalTokenomicsPercent}%
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-2xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FEF3C7] dark:bg-[#2E2A3A] p-4">
                <div>
                  <label className={labelClass}>Simulasi Harga $BUBUDU (USD)</label>
                  <input
                    type="number"
                    step="0.00001"
                    min="0.000001"
                    className={`${inputClass} font-mono`}
                    value={draft.hero.simulatedPriceUsd}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: {
                          ...prev.hero,
                          simulatedPriceUsd: Number.parseFloat(e.target.value) || 0.00042,
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Simulasi Harga 1 SOL (USD)</label>
                  <input
                    type="number"
                    step="1"
                    min="1"
                    className={`${inputClass} font-mono`}
                    value={draft.hero.simulatedSolPriceUsd}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: {
                          ...prev.hero,
                          simulatedSolPriceUsd: Number.parseFloat(e.target.value) || 168,
                        },
                      }))
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {draft.tokenomics.map((slice, idx) => (
                  <div
                    key={slice.id}
                    className="rounded-2xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FFF8E7] dark:bg-[#191721] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-bold">Slice #{idx + 1}</span>
                      <input
                        type="color"
                        aria-label={`Warna ${slice.name}`}
                        value={slice.color}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraft((prev) => ({
                            ...prev,
                            tokenomics: prev.tokenomics.map((t, i) =>
                              i === idx ? { ...t, color: val } : t,
                            ),
                          }));
                        }}
                        className="h-8 w-12 cursor-pointer rounded-lg border-2 border-[#111111]"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-2">
                        <label className={labelClass}>Label</label>
                        <input
                          className={inputClass}
                          value={slice.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraft((prev) => ({
                              ...prev,
                              tokenomics: prev.tokenomics.map((t, i) =>
                                i === idx ? { ...t, name: val } : t,
                              ),
                            }));
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Persen %</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          className={`${inputClass} font-mono`}
                          value={slice.value}
                          onChange={(e) => {
                            const val = Number.parseFloat(e.target.value) || 0;
                            setDraft((prev) => ({
                              ...prev,
                              tokenomics: prev.tokenomics.map((t, i) =>
                                i === idx ? { ...t, value: val } : t,
                              ),
                            }));
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Jumlah Token (Teks)</label>
                      <input
                        className={`${inputClass} font-mono`}
                        value={slice.tokens}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraft((prev) => ({
                            ...prev,
                            tokenomics: prev.tokenomics.map((t, i) =>
                              i === idx ? { ...t, tokens: val } : t,
                            ),
                          }));
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Deskripsi</label>
                      <textarea
                        rows={2}
                        className={inputClass}
                        value={slice.description}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraft((prev) => ({
                            ...prev,
                            tokenomics: prev.tokenomics.map((t, i) =>
                              i === idx ? { ...t, description: val } : t,
                            ),
                          }));
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ROADMAP */}
          {activeTab === 'roadmap' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold">Roadmap 3 Fase</h2>
                <p className="text-sm text-[#111111]/70 dark:text-[#FAF5E8]/70">
                  Edit judul fase, status, dan poin target perjalanan Bubu &amp; Dudu.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                {draft.roadmap.map((phase, pIdx) => (
                  <div
                    key={phase.id}
                    className="rounded-2xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FFF8E7] dark:bg-[#191721] p-4 space-y-3"
                  >
                    <p className="font-display text-lg font-bold">{phase.phase}</p>
                    <div>
                      <label className={labelClass}>Judul Fase</label>
                      <input
                        className={inputClass}
                        value={phase.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraft((prev) => ({
                            ...prev,
                            roadmap: prev.roadmap.map((p, i) =>
                              i === pIdx ? { ...p, title: val } : p,
                            ),
                          }));
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Label Waktu</label>
                      <input
                        className={inputClass}
                        value={phase.timeline}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraft((prev) => ({
                            ...prev,
                            roadmap: prev.roadmap.map((p, i) =>
                              i === pIdx ? { ...p, timeline: val } : p,
                            ),
                          }));
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Status</label>
                      <select
                        className={inputClass}
                        value={phase.status}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraft((prev) => ({
                            ...prev,
                            roadmap: prev.roadmap.map((p, i) =>
                              i === pIdx ? { ...p, status: val } : p,
                            ),
                          }));
                        }}
                      >
                        <option value="Completed">Completed (Selesai)</option>
                        <option value="In Progress">In Progress (Berjalan)</option>
                        <option value="Upcoming">Upcoming (Mendatang)</option>
                      </select>
                    </div>
                    <div className="space-y-2 pt-1">
                      <label className={labelClass}>Poin Target</label>
                      {phase.items.map((point, mIdx) => (
                        <div key={mIdx} className="flex items-center gap-1.5">
                          <input
                            className="flex-1 rounded-lg border border-[#111111] dark:border-[#F4EFE2] bg-white dark:bg-[#23202C] px-2.5 py-1.5 text-xs font-medium text-[#111111] dark:text-[#FAF5E8]"
                            value={point}
                            onChange={(e) => {
                              const val = e.target.value;
                              setDraft((prev) => ({
                                ...prev,
                                roadmap: prev.roadmap.map((p, i) =>
                                  i === pIdx
                                    ? {
                                        ...p,
                                        items: p.items.map((it, j) => (j === mIdx ? val : it)),
                                      }
                                    : p,
                                ),
                              }));
                            }}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                roadmap: prev.roadmap.map((p, i) =>
                                  i === pIdx
                                    ? { ...p, items: p.items.filter((_, j) => j !== mIdx) }
                                    : p,
                                ),
                              }))
                            }
                            aria-label="Hapus poin target"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFE4E6] border border-[#111111] text-[#111111] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            roadmap: prev.roadmap.map((p, i) =>
                              i === pIdx
                                ? { ...p, items: [...p.items, 'Target komunitas baru'] }
                                : p,
                            ),
                          }))
                        }
                        className="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-[#111111] bg-[#D1FAE5] py-1.5 text-xs font-bold text-[#111111] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        Tambah Poin
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SOCIALS & FOOTER */}
          {activeTab === 'socials' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold">Sosial Media &amp; Footer</h2>
                <p className="text-sm text-[#111111]/70 dark:text-[#FAF5E8]/70">
                  Atur tautan komunitas dan teks disclaimer di bagian bawah website.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>URL Telegram</label>
                  <input
                    className={inputClass}
                    value={draft.socials.telegram}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        socials: { ...prev.socials, telegram: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>URL X (Twitter)</label>
                  <input
                    className={inputClass}
                    value={draft.socials.twitter}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        socials: { ...prev.socials, twitter: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>URL Discord</label>
                  <input
                    className={inputClass}
                    value={draft.socials.discord}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        socials: { ...prev.socials, discord: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>URL DexScreener</label>
                  <input
                    className={inputClass}
                    value={draft.socials.dexscreener}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        socials: { ...prev.socials, dexscreener: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Teks Copyright</label>
                  <input
                    className={inputClass}
                    value={draft.footer.copyright}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        footer: { ...prev.footer, copyright: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Disclaimer (Bahasa Indonesia)</label>
                  <textarea
                    rows={3}
                    className={inputClass}
                    value={draft.footer.disclaimerId}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        footer: { ...prev.footer, disclaimerId: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Disclaimer (English)</label>
                  <textarea
                    rows={3}
                    className={inputClass}
                    value={draft.footer.disclaimerEn}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        footer: { ...prev.footer, disclaimerEn: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: MEDIA & STIKER */}
          {activeTab === 'media' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold">Manajemen Gambar &amp; Stiker</h2>
                <p className="text-sm text-[#111111]/70 dark:text-[#FAF5E8]/70">
                  Masukkan URL gambar atau unggah file lokal (disimpan sebagai Base64, maks. 1.5 MB).
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {MEDIA_SLOTS.map((slot) => (
                  <div
                    key={slot.key}
                    className="rounded-2xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FFF8E7] dark:bg-[#191721] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold">{slot.label}</h3>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            media: { ...prev.media, [slot.key]: defaultContent.media[slot.key] },
                          }))
                        }
                        className="text-xs font-bold underline decoration-2 cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                    <div className="flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-[#111111] bg-white p-2">
                      <img
                        src={draft.media[slot.key]}
                        alt={slot.label}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <input
                      className={`${inputClass} font-mono text-xs`}
                      value={draft.media[slot.key]}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          media: { ...prev.media, [slot.key]: e.target.value },
                        }))
                      }
                      placeholder="/assets/..."
                    />
                    <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E0F2FE] py-2 text-xs font-bold text-[#111111] retro-btn-sm">
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      Upload Gambar Lokal
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(slot.key, e.target.files?.[0])}
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: ACCOUNT SETTINGS */}
          {activeTab === 'account' && (
            <div className="max-w-lg space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold">Pengaturan Akun Demo CMS</h2>
                <p className="text-sm text-[#111111]/70 dark:text-[#FAF5E8]/70">
                  Kredensial disimpan lokal di browser untuk keperluan prototipe. Logika auth terpisah di{' '}
                  <code className="font-mono text-xs">src/lib/cmsAuth.js</code> agar mudah di-upgrade ke Supabase / API backend.
                </p>
              </div>
              <form onSubmit={handleUpdateAccount} className="space-y-4">
                <div>
                  <label className={labelClass}>Username Baru</label>
                  <input
                    className={inputClass}
                    value={accUsername}
                    onChange={(e) => setAccUsername(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>Password Baru (min. 6 karakter)</label>
                  <input
                    type="password"
                    className={inputClass}
                    value={accPassword}
                    onChange={(e) => setAccPassword(e.target.value)}
                    placeholder="Masukkan password baru"
                    required
                  />
                </div>
                {accMessage && (
                  <p
                    className={`rounded-xl border-2 border-[#111111] px-3 py-2 text-xs font-bold text-[#111111] ${
                      accMessage.tone === 'success' ? 'bg-[#D1FAE5]' : 'bg-[#FFE4E6]'
                    }`}
                  >
                    {accMessage.text}
                  </p>
                )}
                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#FBBF24] px-5 py-2 text-sm font-bold text-[#111111] retro-btn-sm cursor-pointer"
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    Simpan Kredensial
                  </button>
                  <button
                    type="button"
                    onClick={handleResetAccount}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-white dark:bg-[#2E2A3A] px-4 py-2 text-sm font-bold text-[#111111] dark:text-[#FAF5E8] retro-btn-sm cursor-pointer"
                  >
                    Reset Akun Default
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Reset to Default Footer Bar */}
          <div className="flex flex-col gap-3 border-t-2 border-[#111111]/15 dark:border-[#F4EFE2]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium text-[#111111]/65 dark:text-[#FAF5E8]/65">
              Klik <strong>Simpan Perubahan</strong> setelah mengedit agar perubahan tampil di landing page.
            </p>
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#E11D48]">Yakin reset semua?</span>
                <button
                  type="button"
                  onClick={handleResetConfirm}
                  className="rounded-xl bg-[#FB7185] px-3 py-1.5 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer"
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-xl bg-white dark:bg-[#2E2A3A] px-3 py-1.5 text-xs font-bold text-[#111111] dark:text-[#FAF5E8] retro-btn-sm cursor-pointer"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 self-start rounded-xl bg-[#FFE4E6] px-3.5 py-2 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset ke Default
              </button>
            )}
          </div>
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-[#111111] retro-card ${
            toast.tone === 'error' ? 'bg-[#FB7185]' : 'bg-[#D1FAE5]'
          }`}
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
