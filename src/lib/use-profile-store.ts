import { useEffect, useState, useCallback } from "react";
import { ProfileData } from "./types";
import { DEFAULT_PROFILE } from "./profile-defaults";
import { 
  getCurrentProfile, 
  setCurrentProfile, 
  saveProfile, 
  createNewProfile,
  generateSlug,
} from "./use-profiles-manager";

// Legacy key for backward compatibility
const KEY = "cinematic-profile-v1";

export function useProfileStore() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      // First try new system
      let currentProfile = getCurrentProfile();
      
      // If no profile exists, try legacy system
      if (!currentProfile) {
        const legacyRaw = localStorage.getItem(KEY);
        if (legacyRaw) {
          const legacyProfile = JSON.parse(legacyRaw);
          const slug = generateSlug(legacyProfile.username || DEFAULT_PROFILE.username);
          const migratedProfile = { ...DEFAULT_PROFILE, ...legacyProfile, slug };
          saveProfile(migratedProfile);
          currentProfile = migratedProfile;
        }
      }
      
      // If still no profile, create default
      if (!currentProfile) {
        const newProfile = createNewProfile(DEFAULT_PROFILE.username);
        saveProfile(newProfile);
        currentProfile = newProfile;
      }
      
      if (currentProfile) {
        setProfile(currentProfile);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      // Save to new system
      saveProfile(profile);
      // Also maintain legacy for backward compatibility
      localStorage.setItem(KEY, JSON.stringify(profile));
    } catch {}
    // Apply accent to CSS var
    document.documentElement.style.setProperty("--primary", profile.accent);
    document.documentElement.style.setProperty("--accent", profile.accent);
    document.documentElement.style.setProperty("--ring", profile.accent);
  }, [profile, loaded]);

  const update = useCallback(<K extends keyof ProfileData>(key: K, value: ProfileData[K]) => {
    setProfile((p) => ({ ...p, [key]: value }));
  }, []);

  const reset = useCallback(() => {
    const newProfile = createNewProfile();
    saveProfile(newProfile);
    setProfile(newProfile);
  }, []);

  return { profile, setProfile, update, reset, loaded };
}
