import { ProfileData } from "./types";
import avatarDefault from "@/assets/avatar-default.jpg";
import bgDefault from "@/assets/bg-default.jpg";
import bookDefault from "@/assets/book-default.jpg";

export const DEFAULT_PROFILE: ProfileData = {
  username: "username",
  handle: "@username",
  verified: true,
  online: true,
  avatar: avatarDefault,
  background: bgDefault,
  bio: "bio do usuário aparece aqui, contando um pouco sobre si mesmo, seus interesses, momentos e propósito.",
  about: "Mais informações sobre você, objetivos, o que te inspira, o que te motiva e o que está construindo no momento.",
  quote: "Construa em silêncio e deixe seu sucesso fazer todo o barulho.",
  tags: ["Desenvolvedor", "Design", "Tecnologia", "Música", "Filmes", "Livros", "Games"],
  spotify: {
    enabled: true,
    track: "The Nights",
    artist: "Avicii",
    cover: "",
  },
  weather: {
    location: "São Paulo, SP",
    temperature: 18,
    condition: "rain",
    description: "Chuva leve",
    feelsLike: 17,
    humidity: 82,
    wind: 12,
    pressure: 1015,
  },
  reading: {
    title: "1984",
    author: "George Orwell",
    description: "Um clássico distópico sobre vigilância, controle e a luta pela verdade.",
    cover: bookDefault,
    progress: 67,
  },
  socials: [
    { id: "discord", label: "Discord", url: "https://discord.com" },
    { id: "whatsapp", label: "WhatsApp", url: "https://whatsapp.com" },
    { id: "instagram", label: "Instagram", url: "https://instagram.com" },
    { id: "tiktok", label: "TikTok", url: "https://tiktok.com" },
  ],
  accent: "205 100% 60%",
};
