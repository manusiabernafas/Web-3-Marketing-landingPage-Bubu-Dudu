import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, X } from 'lucide-react';
import { loginAdmin } from '../lib/cmsAuth';
import { useSiteContent } from '../context/SiteContentContext';

export function AdminLoginModal({ isOpen, onClose, onSuccess }) {
  const { content } = useSiteContent();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = loginAdmin(username, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setUsername('');
    setPassword('');
    setError('');
    onSuccess(res.session);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cms-login-title"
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
              alt="Logo CMS $BUBUDU"
              className="h-11 w-11 rounded-full border-2 border-[#111111] dark:border-[#F4EFE2] bg-[#FEF3C7] object-cover"
            />
            <div>
              <h3
                id="cms-login-title"
                className="font-display text-xl font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]"
              >
                Login Admin CMS
              </h3>
              <p className="text-xs font-medium text-[#111111]/65 dark:text-[#FAF5E8]/65">
                Kelola konten {content.hero.ticker} secara langsung
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal login admin"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white dark:bg-[#2E2A3A] text-[#111111] dark:text-[#FAF5E8] retro-btn-sm cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="cms-username"
              className="mb-1.5 block text-xs font-bold text-[#111111] dark:text-[#FAF5E8]"
            >
              Username
            </label>
            <input
              id="cms-username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-white dark:bg-[#191721] px-3.5 py-2.5 text-sm font-semibold text-[#111111] dark:text-[#FAF5E8] placeholder:text-[#111111]/40 dark:placeholder:text-[#FAF5E8]/35 focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
            />
          </div>

          <div>
            <label
              htmlFor="cms-password"
              className="mb-1.5 block text-xs font-bold text-[#111111] dark:text-[#FAF5E8]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="cms-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-white dark:bg-[#191721] px-3.5 py-2.5 pr-11 text-sm font-semibold text-[#111111] dark:text-[#FAF5E8] placeholder:text-[#111111]/40 dark:placeholder:text-[#FAF5E8]/35 focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#111111]/70 dark:text-[#FAF5E8]/70 cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border-2 border-[#111111] bg-[#FFE4E6] px-3 py-2 text-xs font-bold text-[#111111]"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-4 py-2.5 text-sm font-bold text-[#111111] retro-btn cursor-pointer"
          >
            <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
            Masuk Dashboard CMS
          </button>

          <p className="rounded-xl border border-[#111111]/20 dark:border-[#F4EFE2]/20 bg-[#FEF3C7]/70 dark:bg-[#2E2A3A] px-3 py-2 text-center text-[11px] font-medium text-[#111111]/80 dark:text-[#FAF5E8]/80">
            Akun demo prototipe: <strong className="font-mono">admin</strong> /{' '}
            <strong className="font-mono">bubududu2026</strong>
          </p>
        </form>
      </div>
    </div>
  );
}
