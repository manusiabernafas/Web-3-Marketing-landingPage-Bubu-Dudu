/**
 * Helper autentikasi CMS prototipe (terpisah agar mudah di-upgrade ke Supabase Auth / API backend).
 * Kredensial default demo dapat diubah lewat panel CMS -> Tab "Pengaturan Akun"
 * atau langsung di konstanta DEFAULT_ADMIN_CREDENTIALS di bawah ini.
 */

const SESSION_KEY = 'bubudu_cms_session_v1';
const CREDS_KEY = 'bubudu_cms_creds_v1';

export const DEFAULT_ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'bubududu2026',
};

export function getAdminCredentials() {
  if (typeof window === 'undefined') return DEFAULT_ADMIN_CREDENTIALS;
  try {
    const raw = window.localStorage.getItem(CREDS_KEY);
    if (!raw) return DEFAULT_ADMIN_CREDENTIALS;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.username === 'string' && typeof parsed.password === 'string') {
      return parsed;
    }
    return DEFAULT_ADMIN_CREDENTIALS;
  } catch {
    return DEFAULT_ADMIN_CREDENTIALS;
  }
}

export function updateAdminCredentials(nextUsername, nextPassword) {
  const cleanUser = String(nextUsername || '').trim();
  const cleanPass = String(nextPassword || '');
  if (!cleanUser || cleanUser.length < 3) {
    return { ok: false, error: 'Username minimal 3 karakter.' };
  }
  if (!cleanPass || cleanPass.length < 6) {
    return { ok: false, error: 'Password minimal 6 karakter.' };
  }
  try {
    window.localStorage.setItem(
      CREDS_KEY,
      JSON.stringify({ username: cleanUser, password: cleanPass }),
    );
    return { ok: true };
  } catch {
    return { ok: false, error: 'Gagal menyimpan kredensial ke browser.' };
  }
}

export function resetAdminCredentials() {
  try {
    window.localStorage.removeItem(CREDS_KEY);
  } catch {
    // ignore storage errors
  }
}

export function loginAdmin(username, password) {
  const creds = getAdminCredentials();
  const inputUser = String(username || '').trim();
  const inputPass = String(password || '');

  if (inputUser === creds.username && inputPass === creds.password) {
    const session = {
      username: creds.username,
      loggedInAt: new Date().toISOString(),
    };
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      // ignore storage errors
    }
    return { ok: true, session };
  }

  return {
    ok: false,
    error: 'Username atau password salah. Gunakan kredensial demo yang sesuai.',
  };
}

export function logoutAdmin() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}

export function getAdminSession() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.username === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}
