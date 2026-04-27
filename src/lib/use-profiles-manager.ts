import { ProfileData } from "./types";
import { DEFAULT_PROFILE } from "./profile-defaults";

const PROFILES_KEY = "cinematic-profiles-v1";
const CURRENT_PROFILE_KEY = "cinematic-current-profile-slug";

// Gera um slug URL-safe a partir do username
export function generateSlug(username: string): string {
  const base = username
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove acentos
    .replace(/[^a-z0-9]+/g, "-") // Substitui caracteres especiais por hífen
    .replace(/^-+|-+$/g, ""); // Remove hífens no início/fim

  if (!base) return "user-" + Math.random().toString(36).substr(2, 9);

  // Adiciona um número aleatório para garantir unicidade
  const uniquePart = Math.random().toString(36).substr(2, 6);
  return `${base}-${uniquePart}`;
}

// Obtém todos os profiles salvos
export function getAllProfiles(): Map<string, ProfileData> {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) return new Map();
    const data = JSON.parse(raw);
    return new Map(Object.entries(data) as [string, ProfileData][]);
  } catch {
    return new Map();
  }
}

// Salva um profile
export function saveProfile(profile: ProfileData): void {
  try {
    const allProfiles = getAllProfiles();
    const slug = profile.slug || generateSlug(profile.username);
    allProfiles.set(slug, { ...profile, slug });
    
    const obj: Record<string, ProfileData> = {};
    allProfiles.forEach((p, k) => {
      obj[k] = p;
    });
    localStorage.setItem(PROFILES_KEY, JSON.stringify(obj));
    
    // Marcar como current
    localStorage.setItem(CURRENT_PROFILE_KEY, slug);
  } catch {}
}

// Obtém um profile pelo slug
export function getProfileBySlug(slug: string): ProfileData | null {
  try {
    const allProfiles = getAllProfiles();
    return allProfiles.get(slug) || null;
  } catch {
    return null;
  }
}

// Obtém o profile atual
export function getCurrentProfile(): ProfileData | null {
  try {
    const slug = localStorage.getItem(CURRENT_PROFILE_KEY);
    if (!slug) return null;
    return getProfileBySlug(slug);
  } catch {
    return null;
  }
}

// Define o profile atual
export function setCurrentProfile(slug: string): void {
  try {
    localStorage.setItem(CURRENT_PROFILE_KEY, slug);
  } catch {}
}

// Cria um novo profile com slug
export function createNewProfile(username?: string): ProfileData {
  const newProfile: ProfileData = {
    ...DEFAULT_PROFILE,
    username: username || DEFAULT_PROFILE.username,
    slug: generateSlug(username || DEFAULT_PROFILE.username),
  };
  return newProfile;
}

// Lista todos os slugs
export function getAllProfileSlugs(): string[] {
  return Array.from(getAllProfiles().keys());
}

// Deleta um profile
export function deleteProfile(slug: string): void {
  try {
    const allProfiles = getAllProfiles();
    allProfiles.delete(slug);
    
    const obj: Record<string, ProfileData> = {};
    allProfiles.forEach((p, k) => {
      obj[k] = p;
    });
    localStorage.setItem(PROFILES_KEY, JSON.stringify(obj));
    
    // Se era o profile atual, limpa
    if (localStorage.getItem(CURRENT_PROFILE_KEY) === slug) {
      localStorage.removeItem(CURRENT_PROFILE_KEY);
    }
  } catch {}
}
