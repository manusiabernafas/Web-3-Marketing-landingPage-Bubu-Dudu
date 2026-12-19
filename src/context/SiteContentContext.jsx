import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ASSETS,
  MARQUEE_ITEMS,
  ROADMAP_PHASES,
  TOKEN_INFO,
  TOKENOMICS_DATA,
} from '../data/tokenData';

const STORAGE_KEY = 'bubudu_site_content_v1';

const normalizeRoadmapStatus = (status) => {
  if (status === 'Selesai' || status === 'Completed') return 'Completed';
  if (status === 'Berjalan' || status === 'In Progress') return 'In Progress';
  return 'Upcoming';
};

export const DEFAULT_SITE_CONTENT = {
  pwa: {
    installLabelId: 'Pasang App',
    installLabelEn: 'Install App',
    installShortId: 'Pasang',
    installShortEn: 'Get App',
  },
  hero: {
    titleLine1: 'Bubu & Dudu',
    titleLine2: 'to the Moon!',
    subtitleId:
      'Duo beruang paling bucin di Web3 hadir membawa energi ceria, likuiditas aman terbakar, dan komunitas yang kompak tumbuh bareng.',
    subtitleEn:
      'Web3’s sweetest bear duo bringing cozy vibes, burned liquidity, and a fun community growing together.',
    primaryCtaId: 'Beli Sekarang',
    primaryCtaEn: 'Buy Now',
    walletCta: 'Connect Wallet',
    chain: TOKEN_INFO.chain,
    ticker: TOKEN_INFO.ticker,
    tokenName: TOKEN_INFO.name,
    contractAddress: TOKEN_INFO.contractAddress,
    totalSupply: TOKEN_INFO.totalSupply,
    totalSupplyLabel: TOKEN_INFO.totalSupplyLabel,
    simulatedPriceUsd: TOKEN_INFO.simulatedPriceUsd,
    simulatedSolPriceUsd: TOKEN_INFO.simulatedSolPriceUsd,
  },
  marquee: [...MARQUEE_ITEMS],
  tokenomics: TOKENOMICS_DATA.map((item) => ({ ...item })),
  roadmap: ROADMAP_PHASES.map((phase) => ({
    ...phase,
    status: normalizeRoadmapStatus(phase.status),
    items: [...phase.items],
  })),
  socials: {
    telegram: 'https://t.me/',
    twitter: 'https://x.com/',
    discord: 'https://discord.com/',
    dexscreener: 'https://dexscreener.com/',
  },
  footer: {
    copyright: '© 2026 $BUBUDU Community',
    disclaimerId:
      '$BUBUDU adalah proyek meme coin berbasis komunitas yang dibuat murni untuk tujuan hiburan dan kebersamaan. Token ini tidak memiliki nilai intrinsik, tidak menjanjikan keuntungan finansial, dan tidak berafiliasi dengan pihak resmi mana pun. Selalu lakukan riset mandiri (DYOR) sebelum bertransaksi kripto.',
    disclaimerEn:
      '$BUBUDU is a community-driven meme coin created purely for entertainment and togetherness. It has no intrinsic value, no expectation of financial return, and is not affiliated with any official brand. Always do your own research (DYOR).',
  },
  media: {
    coinLogo: ASSETS.coinLogo,
    heroRocket: ASSETS.heroRocket,
    diamondHands: ASSETS.diamondHands,
    astronaut: ASSETS.astronaut,
  },
};

function mergeContent(saved) {
  if (!saved || typeof saved !== 'object') return DEFAULT_SITE_CONTENT;
  return {
    pwa: { ...DEFAULT_SITE_CONTENT.pwa, ...(saved.pwa || {}) },
    hero: { ...DEFAULT_SITE_CONTENT.hero, ...(saved.hero || {}) },
    marquee:
      Array.isArray(saved.marquee) && saved.marquee.length > 0
        ? saved.marquee
        : DEFAULT_SITE_CONTENT.marquee,
    tokenomics:
      Array.isArray(saved.tokenomics) && saved.tokenomics.length > 0
        ? saved.tokenomics
        : DEFAULT_SITE_CONTENT.tokenomics,
    roadmap:
      Array.isArray(saved.roadmap) && saved.roadmap.length === 3
        ? saved.roadmap
        : DEFAULT_SITE_CONTENT.roadmap,
    socials: { ...DEFAULT_SITE_CONTENT.socials, ...(saved.socials || {}) },
    footer: { ...DEFAULT_SITE_CONTENT.footer, ...(saved.footer || {}) },
    media: { ...DEFAULT_SITE_CONTENT.media, ...(saved.media || {}) },
  };
}

/** @type {React.Context<{ content: typeof DEFAULT_SITE_CONTENT, isLoaded: boolean, saveContent: (next: any) => boolean, resetContent: () => void, importContent: (obj: any) => typeof DEFAULT_SITE_CONTENT, defaultContent: typeof DEFAULT_SITE_CONTENT } | null>} */
const SiteContentContext = createContext(null);

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_SITE_CONTENT);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setContent(mergeContent(parsed));
      }
    } catch {
      setContent(DEFAULT_SITE_CONTENT);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const persist = useCallback((nextContent) => {
    setContent(nextContent);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextContent));
      return true;
    } catch {
      return false;
    }
  }, []);

  const saveContent = useCallback(
    (nextContent) => {
      return persist(mergeContent(nextContent));
    },
    [persist],
  );

  const resetContent = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setContent(DEFAULT_SITE_CONTENT);
  }, []);

  const importContent = useCallback(
    (jsonObject) => {
      const merged = mergeContent(jsonObject);
      persist(merged);
      return merged;
    },
    [persist],
  );

  const value = {
    content,
    isLoaded,
    saveContent,
    resetContent,
    importContent,
    defaultContent: DEFAULT_SITE_CONTENT,
  };

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return ctx;
}
