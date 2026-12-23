const SESSION_KEY = "dq-supabase-session";

type SupabaseSession = {
  access_token: string;
  refresh_token?: string;
  expires_at?: number;
  expires_in?: number;
  user?: { id: string; email?: string; user_metadata?: Record<string, unknown> };
};

function config() {
  const value = (window as any).__SUPABASE_CONFIG__ as { url?: string; publishableKey?: string } | undefined;
  if (!value?.url || !value.publishableKey) throw new Error("O login ainda está sendo configurado. Tente novamente mais tarde.");
  return { url: value.url.replace(/\/$/, ""), key: value.publishableKey };
}

function saveSession(session: SupabaseSession | null) {
  if (session) {
    const normalized = { ...session, expires_at: session.expires_at ?? (session.expires_in ? Math.floor(Date.now() / 1000) + session.expires_in : undefined) };
    localStorage.setItem(SESSION_KEY, JSON.stringify(normalized));
  } else localStorage.removeItem(SESSION_KEY);
}

export function getSupabaseSession(): SupabaseSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as SupabaseSession;
    if (!session.access_token) return null;
    if (session.expires_at && session.expires_at * 1000 < Date.now() + 30_000) {
      saveSession(null);
      return null;
    }
    return session;
  } catch { return null; }
}

async function authRequest(path: string, body?: Record<string, unknown>, method = "POST", accessToken?: string) {
  const { url, key } = config();
  const response = await fetch(`${url}/auth/v1/${path}`, {
    method,
    headers: { apikey: key, "Content-Type": "application/json", ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}) },
    ...(method === "GET" ? {} : { body: JSON.stringify(body ?? {}) }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof result.msg === "string" ? result.msg : typeof result.message === "string" ? result.message : typeof result.error_description === "string" ? result.error_description : "Não foi possível concluir a solicitação. Tente novamente.";
    throw new Error(message);
  }
  return result as SupabaseSession & { msg?: string };
}

export async function signInWithPassword(email: string, password: string) {
  const session = await authRequest("token?grant_type=password", { email, password });
  if (!session.access_token) throw new Error("A autenticação não retornou uma sessão válida.");
  saveSession(session);
  return session;
}

export async function signUpWithPassword(email: string, password: string, name: string) {
  const result = await authRequest("signup", { email, password, data: { full_name: name, name } });
  if (result.access_token) saveSession(result);
  return result;
}

export async function requestPasswordReset(email: string) {
  const redirectTo = `${window.location.origin}/account?recovery=1`;
  await authRequest(`recover?redirect_to=${encodeURIComponent(redirectTo)}`, { email });
}

export function consumePasswordRecoveryLink() {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  if (params.get("type") !== "recovery" || !params.get("access_token")) return false;
  const expiresIn = Number(params.get("expires_in") || 3600);
  saveSession({
    access_token: params.get("access_token")!,
    refresh_token: params.get("refresh_token") || undefined,
    expires_in: expiresIn,
    expires_at: Math.floor(Date.now() / 1000) + expiresIn,
  });
  window.history.replaceState({}, document.title, `${window.location.pathname}${window.location.search}`);
  return true;
}

export async function updatePassword(password: string) {
  const session = getSupabaseSession();
  if (!session?.access_token) throw new Error("O link de recuperação expirou. Solicite um novo e-mail.");
  await authRequest("user", { password }, "PUT", session.access_token);
}

export function clearSupabaseSession() { saveSession(null); }
