const key = "neoshop_auth";

export type AuthState = {
  token: string;
  user: { id: string; email: string; full_name: string; role: "admin" | "user" };
};

export function save_auth(data: AuthState) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function load_auth(): AuthState | null {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export function clear_auth() {
  localStorage.removeItem(key);
}
