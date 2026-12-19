import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { UI_TEXT } from '../lib/i18n';

interface OfflineIndicatorProps {
  lang?: 'id' | 'en';
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ lang = 'id' }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-[#FBBF24] px-3.5 py-2 text-xs font-bold text-[#111111] retro-card"
    >
      <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{UI_TEXT[lang].offline}</span>
    </div>
  );
};
