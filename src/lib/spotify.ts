// Spotify OAuth (PKCE) — fully client-side.
// Requires VITE_SPOTIFY_CLIENT_ID and VITE_SPOTIFY_REDIRECT_URI.

// TODO: REMOVER ESSES VALORES HARDCODED - usar import.meta.env em produção
const CLIENT_ID = "50ae0a833ab64aaf922620c3c46c4a6a"; // import.meta.env.VITE_SPOTIFY_CLIENT_ID as string | undefined;
const REDIRECT_URI = "https://bio-cinematic-magic.vercel.app/spotify-callback"; // import.meta.env.VITE_SPOTIFY_REDIRECT_URI as string | undefined;
const SCOPES = "user-read-currently-playing user-read-playback-state";
const TOKEN_KEY = "cpb-spotify-token";
const VERIFIER_KEY = "cpb-spotify-verifier";

export const spotifyConfigured = () => Boolean(CLIENT_ID && REDIRECT_URI);

function base64url(buffer: ArrayBuffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sha256(input: string) {
  const data = new TextEncoder().encode(input);
  return crypto.subtle.digest("SHA-256", data);
}

function randomString(len = 64) {
  const arr = new Uint8Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => ("0" + (b & 0xff).toString(16)).slice(-2)).join("");
}

export async function startSpotifyAuth() {
  if (!spotifyConfigured()) throw new Error("Spotify não configurado");
  const verifier = randomString(64);
  const challenge = base64url(await sha256(verifier));
  sessionStorage.setItem(VERIFIER_KEY, verifier);
  const params = new URLSearchParams({
    response_type: "code",
    client_id: CLIENT_ID!,
    scope: SCOPES,
    code_challenge_method: "S256",
    code_challenge: challenge,
    redirect_uri: REDIRECT_URI!,
  });
  window.location.href = `https://accounts.spotify.com/authorize?${params.toString()}`;
}

export async function handleSpotifyCallback(code: string): Promise<boolean> {
  if (!spotifyConfigured()) return false;
  const verifier = sessionStorage.getItem(VERIFIER_KEY);
  if (!verifier) return false;
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: REDIRECT_URI!,
    client_id: CLIENT_ID!,
    code_verifier: verifier,
  });
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) return false;
  const data = await res.json();
  localStorage.setItem(TOKEN_KEY, JSON.stringify({
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Date.now() + data.expires_in * 1000,
  }));
  return true;
}

async function refreshIfNeeded() {
  const raw = localStorage.getItem(TOKEN_KEY);
  if (!raw) return null;
  const tok = JSON.parse(raw);
  if (Date.now() < tok.expires_at - 60000) return tok.access_token as string;
  if (!CLIENT_ID) return null;
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: tok.refresh_token,
      client_id: CLIENT_ID,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const next = {
    access_token: data.access_token,
    refresh_token: data.refresh_token ?? tok.refresh_token,
    expires_at: Date.now() + data.expires_in * 1000,
  };
  localStorage.setItem(TOKEN_KEY, JSON.stringify(next));
  return next.access_token as string;
}

export interface NowPlaying {
  track: string;
  artist: string;
  cover: string;
  isPlaying: boolean;
}

export async function fetchNowPlaying(): Promise<NowPlaying | null> {
  const token = await refreshIfNeeded();
  if (!token) return null;
  const res = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 204 || !res.ok) return null;
  const data = await res.json();
  if (!data?.item) return null;
  return {
    track: data.item.name,
    artist: data.item.artists.map((a: any) => a.name).join(", "),
    cover: data.item.album?.images?.[0]?.url ?? "",
    isPlaying: data.is_playing,
  };
}

export function spotifyConnected() {
  return !!localStorage.getItem(TOKEN_KEY);
}

export function disconnectSpotify() {
  localStorage.removeItem(TOKEN_KEY);
}
