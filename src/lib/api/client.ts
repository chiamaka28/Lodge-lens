import { useAuthStore } from '@/stores/authStore';

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

// Adjust these three to match your backend.
const REFRESH_PATH = '/api/auth/refresh';
const refreshBody = (refreshToken: string) => ({ refreshToken });
const readTokens = (body: any) => {
  const data = body?.data ?? body;
  return {
    accessToken: data?.accessToken as string | undefined,
    refreshToken: data?.refreshToken as string | undefined,
  };
};

let refreshPromise: Promise<string> | null = null;

// One refresh at a time. Concurrent 401s share the same promise.
function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const { refresh, setToken, setRefreshToken } = useAuthStore.getState();
      if (!refresh) throw new Error('No refresh token');

      const res = await fetch(`${BASE_URL}${REFRESH_PATH}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(refreshBody(refresh)),
      });
      if (!res.ok) throw new Error('Refresh failed');

      const { accessToken, refreshToken } = readTokens(await res.json());
      if (!accessToken) throw new Error('No access token in refresh response');

      setToken(accessToken);
      if (refreshToken) setRefreshToken(refreshToken);
      return accessToken;
    })().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

async function send(path: string, init: RequestInit, token: string | null) {
  return fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response = await send(path, init, useAuthStore.getState().access);

  if (response.status === 401) {
    try {
      const newAccess = await refreshAccessToken();
      response = await send(path, init, newAccess);
    } catch {
      useAuthStore.getState().logout();
      window.location.href = '/login';
      throw new Error('Your session has expired. Please log in again.');
    }
  }

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (body?.message) message = body.message;
    } catch {
      // no JSON body
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}
