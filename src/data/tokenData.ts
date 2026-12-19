export const ASSETS = {
  coinLogo: '/assets/aistudio/Gemini_Generated_Image_9118856b2e06c082_4925d988.png',
  heroRocket: '/assets/aistudio/Gemini_Generated_Image_9118856b2e06c082_02d26f8b.jpeg',
  diamondHands: '/assets/aistudio/Gemini_Generated_Image_9118856b2e06c082__1__60e54c54.png',
  astronaut: '/assets/aistudio/Gemini_Generated_Image_9118856b2e06c082__2__70184862.png',
} as const;

export const TOKEN_INFO = {
  name: 'Bubu & Dudu',
  ticker: '$BUBUDU',
  chain: 'Solana',
  contractAddress: '7BuBuDuDu8xKpLmNqRsTuVwXyZ91024bUbUdU123456',
  shortCA: '7BuBuDu...U123456',
  totalSupply: 1_000_000_000,
  totalSupplyLabel: '1.000.000.000',
  simulatedPriceUsd: 0.00042,
  simulatedSolPriceUsd: 168,
} as const;

export const MARQUEE_ITEMS = [
  '$BUBUDU',
  '0% TAX',
  'LP BURNED',
  '100% COMMUNITY',
  'NO PRESALE',
  'DUO BERUANG TERBUCIN',
  'TO THE MOON',
  'PWA READY',
];

export interface TokenomicSlice {
  id: string;
  name: string;
  shortName: string;
  value: number;
  tokens: string;
  color: string;
  cardBg: string;
  description: string;
}

export const TOKENOMICS_DATA: TokenomicSlice[] = [
  {
    id: 'lp',
    name: 'Liquidity Pool (LP)',
    shortName: 'LP Burned',
    value: 70,
    tokens: '700.000.000',
    color: '#FBBF24',
    cardBg: '#FEF3C7',
    description: 'Dikunci dan dibakar permanen agar perdagangan aman, transparan, dan anti rug-pull.',
  },
  {
    id: 'community',
    name: 'Community Rewards',
    shortName: 'Community',
    value: 15,
    tokens: '150.000.000',
    color: '#34D399',
    cardBg: '#D1FAE5',
    description: 'Airdrop, kontes meme mingguan, giveaway holder setia, dan kolaborasi komunitas.',
  },
  {
    id: 'marketing',
    name: 'Marketing & Growth',
    shortName: 'Marketing',
    value: 10,
    tokens: '100.000.000',
    color: '#38BDF8',
    cardBg: '#E0F2FE',
    description: 'Kampanye media sosial, listing DEX/CEX, kemitraan kreator, dan merchandise resmi.',
  },
  {
    id: 'team',
    name: 'Team & Development',
    shortName: 'Team',
    value: 5,
    tokens: '50.000.000',
    color: '#FB7185',
    cardBg: '#FFE4E6',
    description: 'Dialokasikan untuk pengembangan website, aplikasi PWA, dan operasional jangka panjang.',
  },
];

export interface RoadmapPhase {
  id: string;
  phase: string;
  title: string;
  timeline: string;
  status: 'Selesai' | 'Berjalan' | 'Mendatang';
  bgColor: string;
  accentColor: string;
  items: string[];
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-1',
    phase: 'Phase 1',
    title: 'Launch',
    timeline: 'Q1 · Lepas Landas',
    status: 'Selesai',
    bgColor: '#FEF3C7',
    accentColor: '#FBBF24',
    items: [
      'Fair launch $BUBUDU di jaringan Solana tanpa presale',
      'Peluncuran landing page PWA yang bisa di-install di HP',
      'Likuiditas dikunci & 100% LP tokens dibakar permanen',
      'Pembentukan komunitas awal di Telegram & X (Twitter)',
    ],
  },
  {
    id: 'phase-2',
    phase: 'Phase 2',
    title: 'Spread the Love',
    timeline: 'Q2 · Tebar Cuan & Cinta',
    status: 'Berjalan',
    bgColor: '#D1FAE5',
    accentColor: '#34D399',
    items: [
      'Pendaftaran di CoinGecko & CoinMarketCap',
      'Kontes meme Bubu & Dudu berhadiah $BUBUDU mingguan',
      'Target 10.000+ holder & paket stiker komunitas gratis',
      'Kolaborasi kreator & kampanye viral lintas platform',
    ],
  },
  {
    id: 'phase-3',
    phase: 'Phase 3',
    title: 'Moon Mission',
    timeline: 'Q3 · Menuju Bulan',
    status: 'Mendatang',
    bgColor: '#E0F2FE',
    accentColor: '#38BDF8',
    items: [
      'Listing di CEX Tier-2 & ekspansi likuiditas global',
      'Peluncuran merchandise resmi Bubu & Dudu edisi kolektor',
      'Mini-game kasual PWA berbasis skor komunitas',
      'Donasi amal satwa bersama holder untuk panda & beruang',
    ],
  },
];

export interface BuyStep {
  step: string;
  title: string;
  summary: string;
  tip: string;
  bgColor: string;
  actionType: 'wallet' | 'copy' | 'none';
  actionLabel?: string;
}

export const HOW_TO_BUY_STEPS: BuyStep[] = [
  {
    step: '01',
    title: 'Siapkan Wallet',
    summary: 'Unduh wallet kripto ramah pemula seperti Phantom atau MetaMask di HP maupun ekstensi browser.',
    tip: 'Simpan seed phrase di tempat aman, jangan pernah bagikan ke siapa pun.',
    bgColor: '#FFFFFF',
    actionType: 'wallet',
    actionLabel: 'Coba Demo Wallet',
  },
  {
    step: '02',
    title: 'Isi Saldo SOL',
    summary: 'Beli SOL dari exchange favoritmu lalu kirimkan langsung ke alamat wallet Solana milikmu.',
    tip: 'Sisakan sedikit SOL (sekitar 0.02 SOL) untuk biaya jaringan yang sangat murah.',
    bgColor: '#FEF3C7',
    actionType: 'none',
  },
  {
    step: '03',
    title: 'Kunjungi DEX',
    summary: 'Buka Jupiter atau Raydium langsung dari browser bawaan wallet agar proses koneksi cepat.',
    tip: 'Selalu pastikan URL resmi sebelum menghubungkan wallet kamu.',
    bgColor: '#D1FAE5',
    actionType: 'none',
  },
  {
    step: '04',
    title: 'Tukar ke $BUBUDU',
    summary: 'Tempel Contract Address resmi $BUBUDU, masukkan nominal SOL, lalu konfirmasi swap. Beres!',
    tip: 'Pajak transaksi 0%, cukup gunakan slippage standar 0.5% – 1%.',
    bgColor: '#E0F2FE',
    actionType: 'copy',
    actionLabel: 'Copy CA Resmi',
  },
];
