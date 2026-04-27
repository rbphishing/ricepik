export type WeatherCondition = "clear-night" | "clear-day" | "rain" | "snow" | "cloudy" | "storm";

export interface ProfileData {
  slug?: string; // URL-safe unique identifier (generated automatically)
  username: string;
  handle: string;
  verified: boolean;
  online: boolean;
  avatar: string;
  background: string;
  bio: string;
  about: string;
  quote: string;
  tags: string[];
  spotify: {
    enabled: boolean;
    track: string;
    artist: string;
    cover: string;
  };
  weather: {
    location: string;
    temperature: number;
    condition: WeatherCondition;
    description: string;
    feelsLike: number;
    humidity: number;
    wind: number;
    pressure: number;
  };
  reading: {
    title: string;
    author: string;
    description: string;
    cover: string;
    progress: number;
  };
  socials: SocialLink[];
  accent: string; // HSL "h s% l%"
}

export interface SocialLink {
  id: "discord" | "whatsapp" | "instagram" | "tiktok" | "twitter" | "github" | "youtube" | "twitch";
  label: string;
  url: string;
}
