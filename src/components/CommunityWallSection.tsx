import React, { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { Heart, LogIn, LogOut, MessageSquareHeart, Send, Trash2 } from 'lucide-react';
import { authFetch } from '../lib/firebase';
import { UI_TEXT } from '../lib/i18n';

export interface CommunityMessageItem {
  id: number;
  authorName: string;
  authorUid: string;
  mood: string;
  message: string;
  likesCount: number;
  createdAt: string;
}

interface CommunityWallSectionProps {
  lang: 'id' | 'en';
  user: User | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

const MOOD_OPTIONS = [
  { id: 'bucin', labelId: 'Bucin', labelEn: 'Sweet', bg: '#FFE4E6' },
  { id: 'rocket', labelId: 'Roket', labelEn: 'Rocket', bg: '#FEF3C7' },
  { id: 'diamond', labelId: 'Diamond', labelEn: 'Diamond', bg: '#E0F2FE' },
  { id: 'smile', labelId: 'Ceria', labelEn: 'Happy', bg: '#D1FAE5' },
] as const;

function getMoodMeta(mood: string) {
  return MOOD_OPTIONS.find((m) => m.id === mood) ?? MOOD_OPTIONS[0];
}

function formatDate(iso: string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export const CommunityWallSection: React.FC<CommunityWallSectionProps> = ({
  lang,
  user,
  onSignIn,
  onSignOut,
}) => {
  const t = UI_TEXT[lang].community;
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  const [messages, setMessages] = useState<CommunityMessageItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [selectedMood, setSelectedMood] = useState<string>('bucin');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadMessages = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/messages');
      if (!res.ok) throw new Error(lang === 'id' ? 'Belum dapat memuat papan pesan komunitas.' : 'Unable to load community notes.');
      const data = (await res.json()) as { messages: CommunityMessageItem[] };
      setMessages(data.messages ?? []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error loading messages.');
    } finally {
      setIsLoading(false);
    }
  }, [lang]);

  useEffect(() => {
    void loadMessages();
  }, [loadMessages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newMessage.trim();
    if (!trimmed) return;
    if (!user) {
      await onSignIn();
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      const res = await authFetch('/api/messages', {
        method: 'POST',
        body: JSON.stringify({
          message: trimmed,
          mood: selectedMood,
          authorName: user.displayName || user.email?.split('@')[0] || 'Bubu Fan',
        }),
      });
      const data = (await res.json()) as { message?: CommunityMessageItem; error?: string };
      if (!res.ok || !data.message) {
        throw new Error(data.error || 'Failed to post message.');
      }
      setMessages((prev) => [data.message!, ...prev]);
      setNewMessage('');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to post message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (id: number) => {
    if (!user) {
      await onSignIn();
      return;
    }
    try {
      const res = await authFetch(`/api/messages/${id}/like`, { method: 'POST' });
      if (!res.ok) return;
      const data = (await res.json()) as { id: number; likesCount: number };
      setMessages((prev) =>
        prev.map((item) => (item.id === data.id ? { ...item, likesCount: data.likesCount } : item)),
      );
    } catch {
      setError(lang === 'id' ? 'Gagal menyukai pesan.' : 'Could not like message.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!user) return;
    try {
      const res = await authFetch(`/api/messages/${id}`, { method: 'DELETE' });
      if (!res.ok) return;
      setMessages((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError(lang === 'id' ? 'Gagal menghapus pesan.' : 'Could not delete message.');
    }
  };

  return (
    <section id="community" className="px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#111111]/65 dark:text-[#FAF5E8]/65">
              {t.kicker}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#111111] dark:text-[#FAF5E8]">
              {t.heading}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-bold text-[#111111] dark:text-[#FAF5E8] truncate max-w-[160px]">
                  {t.hello}, {user.displayName || user.email?.split('@')[0]}
                </span>
                <button
                  type="button"
                  onClick={() => void onSignOut()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-white dark:bg-[#23202C] px-3 py-1.5 text-xs font-bold text-[#111111] dark:text-[#FAF5E8] retro-btn-sm cursor-pointer whitespace-nowrap"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.signOut}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#E0F2FE] px-4 py-2 text-sm font-bold text-[#111111] retro-btn-sm cursor-pointer whitespace-nowrap"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                {t.signIn}
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Composer Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-2xl bg-[#FEF3C7] dark:bg-[#2F281D] p-5 sm:p-6 retro-card-lg space-y-4"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[#111111] dark:text-[#FAF5E8]">
              <MessageSquareHeart className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.formTitle}</span>
            </div>

            <div>
              <label
                htmlFor="community-msg-input"
                className="block text-xs font-bold text-[#111111]/75 dark:text-[#FAF5E8]/75 mb-1.5"
              >
                {t.inputLabel}
              </label>
              <textarea
                id="community-msg-input"
                rows={4}
                maxLength={280}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder={t.inputPlaceholder}
                className="w-full rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] bg-white dark:bg-[#191721] p-3.5 text-sm font-medium text-[#111111] dark:text-[#FAF5E8] placeholder:text-[#111111]/40 dark:placeholder:text-[#FAF5E8]/35 focus:outline-none focus:ring-2 focus:ring-[#FBBF24]"
              />
              <p className="mt-1 text-right font-mono text-[11px] font-semibold text-[#111111]/60 dark:text-[#FAF5E8]/60 tabular-nums">
                {newMessage.length}/280
              </p>
            </div>

            <div>
              <span className="block text-xs font-bold text-[#111111]/75 dark:text-[#FAF5E8]/75 mb-1.5">
                {t.moodLabel}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {MOOD_OPTIONS.map((mood) => {
                  const active = selectedMood === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => setSelectedMood(mood.id)}
                      style={{ backgroundColor: active ? mood.bg : undefined }}
                      className={`min-h-[38px] rounded-xl border-2 border-[#111111] dark:border-[#F4EFE2] px-2 text-xs font-bold cursor-pointer transition-transform ${
                        active
                          ? 'text-[#111111] shadow-[2px_2px_0px_#111111] -translate-y-0.5'
                          : 'bg-white dark:bg-[#23202C] text-[#111111] dark:text-[#FAF5E8] opacity-80 hover:opacity-100'
                      }`}
                    >
                      {lang === 'id' ? mood.labelId : mood.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl border-2 border-[#111111] bg-[#FFE4E6] px-3 py-2 text-xs font-bold text-[#111111]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || (!newMessage.trim() && !!user)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#FBBF24] px-4 py-2.5 text-sm font-bold text-[#111111] retro-btn cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {user ? (
                <>
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {isSubmitting ? t.submittingBtn : t.submitBtn}
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {t.submitLoginBtn}
                </>
              )}
            </button>
          </form>

          {/* Feed */}
          <div className="lg:col-span-7 space-y-4">
            {isLoading ? (
              <div className="rounded-2xl bg-white dark:bg-[#23202C] p-8 text-center retro-card">
                <p className="text-sm font-bold text-[#111111]/70 dark:text-[#FAF5E8]/70">{t.loading}</p>
              </div>
            ) : messages.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#23202C] p-8 text-center retro-card">
                <h3 className="font-display text-xl font-bold text-[#111111] dark:text-[#FAF5E8]">
                  {t.emptyTitle}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#111111]/70 dark:text-[#FAF5E8]/70">
                  {t.emptyDesc}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {messages.map((item) => {
                  const mood = getMoodMeta(item.mood);
                  const isOwner = user?.uid === item.authorUid;
                  return (
                    <article
                      key={item.id}
                      style={{ backgroundColor: mood.bg }}
                      className="flex flex-col justify-between rounded-2xl p-4 text-[#111111] retro-card"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#111111]/70">
                          <span className="truncate">{item.authorName}</span>
                          <span className="shrink-0">{lang === 'id' ? mood.labelId : mood.labelEn}</span>
                        </div>
                        <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#111111] break-words">
                          {item.message}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t-2 border-[#111111]/12 pt-3">
                        <span className="text-[11px] font-semibold text-[#111111]/60 tabular-nums">
                          {formatDate(item.createdAt, locale)}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleLike(item.id)}
                            aria-label={`Like ${item.authorName}`}
                            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#111111] retro-btn-sm cursor-pointer tabular-nums"
                          >
                            <Heart className="h-3.5 w-3.5 text-[#E11D48]" aria-hidden="true" />
                            {item.likesCount}
                          </button>

                          {isOwner && (
                            <button
                              type="button"
                              onClick={() => void handleDelete(item.id)}
                              aria-label="Delete message"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#111111] retro-btn-sm cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
