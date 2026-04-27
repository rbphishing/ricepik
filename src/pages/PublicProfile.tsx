import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { getProfileBySlug } from "@/lib/use-profiles-manager";
import { ProfileData } from "@/lib/types";
import { CinematicBackground } from "@/components/cinematic/CinematicBackground";
import { ProfileHeader } from "@/components/cinematic/ProfileHeader";
import { WeatherCard } from "@/components/cinematic/WeatherCard";
import { AboutCard } from "@/components/cinematic/AboutCard";
import { ReadingCard } from "@/components/cinematic/ReadingCard";
import { SocialFooter } from "@/components/cinematic/SocialFooter";
import { SpotifyCard } from "@/components/cinematic/SpotifyCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const PublicProfile = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  // Smooth scroll
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let raf = 0;
    const tick = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  // Load profile
  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    
    const p = getProfileBySlug(slug);
    if (p) {
      setProfile(p);
      // Set accent colors
      document.documentElement.style.setProperty("--primary", p.accent);
      document.documentElement.style.setProperty("--accent", p.accent);
      document.documentElement.style.setProperty("--ring", p.accent);
      // SEO
      document.title = `${p.username} — Cinematic Profile`;
    }
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Carregando...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <div className="text-2xl font-bold text-muted-foreground">Profile não encontrado</div>
        <p className="text-sm text-muted-foreground/70">Este profile pode ter sido excluído ou a URL está incorreta.</p>
        <Button onClick={() => navigate("/")} variant="outline">
          Voltar ao início
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <CinematicBackground />
      
      {/* Back button */}
      <div className="absolute top-4 left-4 z-50">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/")}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Button>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8">
        {/* Profile Cards */}
        <div className="space-y-6">
          <ProfileHeader profile={profile} />
          
          {profile.weather?.location && (
            <WeatherCard weather={profile.weather} />
          )}
          
          {profile.about && (
            <AboutCard about={profile.about} />
          )}
          
          {profile.spotify?.enabled && profile.spotify?.track && (
            <SpotifyCard spotify={profile.spotify} />
          )}
          
          {profile.reading?.title && (
            <ReadingCard reading={profile.reading} />
          )}
          
          {profile.socials && profile.socials.length > 0 && (
            <SocialFooter socials={profile.socials} />
          )}
        </div>
      </div>
    </div>
  );
};

export default PublicProfile;
