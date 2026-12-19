/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AboutSection } from './components/AboutSection';
import { AdminLoginModal } from './components/AdminLoginModal';
import { CmsDashboard } from './components/CmsDashboard';
import { CommunityWallSection } from './components/CommunityWallSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowToBuySection } from './components/HowToBuySection';
import { InstallModal } from './components/InstallModal';
import { MarqueeTicker } from './components/MarqueeTicker';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { RoadmapSection } from './components/RoadmapSection';
import { TokenomicsSection } from './components/TokenomicsSection';
import { WalletModal, type ConnectedWallet } from './components/WalletModal';
import { SiteContentProvider } from './context/SiteContentContext';
import { usePWAInstall } from './hooks/usePWAInstall';
import { getAdminSession, logoutAdmin } from './lib/cmsAuth';
import { auth, logOut, signInWithGoogle } from './lib/firebase';

const THEME_STORAGE_KEY = 'bubudu_theme_mode';
const LANG_STORAGE_KEY = 'bubudu_lang';

type Language = 'id' | 'en';
type AppView = 'site' | 'admin';

function AppShell() {
  const { isMounted, isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [connectedWallet, setConnectedWallet] = useState<ConnectedWallet | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const [lang, setLang] = useState<Language>('id');
  const [isDark, setIsDark] = useState(false);
  const [view, setView] = useState<AppView>('site');
  const [adminSession, setAdminSession] = useState<{ username: string; loggedInAt?: string } | null>(null);

  // Hydrate saved preferences & admin session
  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (savedLang === 'en' || savedLang === 'id') {
        setLang(savedLang);
      }
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'dark') {
        setIsDark(true);
        document.documentElement.classList.add('dark');
      }
    } catch {
      // ignore storage errors
    }
    const existingSession = getAdminSession();
    if (existingSession) {
      setAdminSession(existingSession);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleToggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleToggleLang = () => {
    setLang((prev) => {
      const next = prev === 'id' ? 'en' : 'id';
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleSignIn = async () => {
    await signInWithGoogle();
  };

  const handleSignOut = async () => {
    await logOut();
  };

  const handleInstallClick = async () => {
    if (isInstallable) {
      const result = await install();
      if (result === 'unavailable') {
        setIsInstallModalOpen(true);
      }
      return;
    }
    setIsInstallModalOpen(true);
  };

  const handleBuyClick = () => {
    const el = document.getElementById('how-to-buy');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConnectWallet = (provider: 'Phantom' | 'MetaMask') => {
    if (provider === 'Phantom') {
      setConnectedWallet({
        provider: 'Phantom',
        address: 'BuBu7xKpLmNqRsTuVwXyZ91024DuDu88aBcDeFgHiJk',
        shortAddress: 'BuBu...HiJk',
        network: 'Solana Demo',
        balanceLabel: '4.25 SOL',
        bubuduBalance: '1.700.000',
      });
    } else {
      setConnectedWallet({
        provider: 'MetaMask',
        address: '0xBuBu4920fA1b2C3d4E5f6A7b8C9d0E1f2A3bDuDu',
        shortAddress: '0xBuBu...DuDu',
        network: 'EVM Demo',
        balanceLabel: '0.82 ETH',
        bubuduBalance: '2.450.000',
      });
    }
  };

  const handleOpenAdmin = () => {
    const current = getAdminSession();
    if (current) {
      setAdminSession(current);
      setView('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setIsAdminLoginOpen(true);
  };

  const handleAdminLoginSuccess = (session: { username: string; loggedInAt?: string }) => {
    setAdminSession(session);
    setIsAdminLoginOpen(false);
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminLogout = () => {
    logoutAdmin();
    setAdminSession(null);
    setView('site');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showInstallButton = !isMounted || !isInstalled;

  if (view === 'admin' && adminSession) {
    return (
      <CmsDashboard
        session={adminSession}
        onBackToSite={() => {
          setView('site');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onLogout={handleAdminLogout}
      />
    );
  }

  return (
    <div className="min-h-screen w-full text-[#111111] dark:text-[#FAF5E8]">
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        isDark={isDark}
        onToggleDark={handleToggleDark}
        showInstallButton={showInstallButton}
        onInstallClick={handleInstallClick}
        onBuyClick={handleBuyClick}
      />

      <main>
        <HeroSection
          lang={lang}
          connectedWallet={connectedWallet}
          onOpenWallet={() => setIsWalletModalOpen(true)}
          onBuyClick={handleBuyClick}
        />

        <MarqueeTicker />

        <AboutSection lang={lang} />

        <TokenomicsSection lang={lang} user={user} onSignIn={handleSignIn} />

        <RoadmapSection lang={lang} />

        <HowToBuySection lang={lang} onOpenWallet={() => setIsWalletModalOpen(true)} />

        <CommunityWallSection
          lang={lang}
          user={user}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
        />
      </main>

      <Footer
        lang={lang}
        showInstallLink={showInstallButton}
        onShowInstall={handleInstallClick}
        onOpenAdmin={handleOpenAdmin}
      />

      <WalletModal
        lang={lang}
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        connectedWallet={connectedWallet}
        onConnect={handleConnectWallet}
        onDisconnect={() => setConnectedWallet(null)}
      />

      <InstallModal
        lang={lang}
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
        isIOS={isIOS}
      />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onSuccess={handleAdminLoginSuccess}
      />

      <OfflineIndicator lang={lang} />
    </div>
  );
}

export default function App() {
  return (
    <SiteContentProvider>
      <AppShell />
    </SiteContentProvider>
  );
}
