import { useEffect, useState } from "react";
import { Pencil, Settings, Music } from "lucide-react";
import Lenis from "lenis";
import { useProfileStore } from "@/lib/use-profile-store";
import { CinematicBackground } from "@/components/cinematic/CinematicBackground";
import { ProfileHeader } from "@/components/cinematic/ProfileHeader";
import { WeatherCard } from "@/components/cinematic/WeatherCard";
import { AboutCard } from "@/components/cinematic/AboutCard";
import { ReadingCard } from "@/components/cinematic/ReadingCard";
import { SocialFooter } from "@/components/cinematic/SocialFooter";
import { ProfileEditor } from "@/components/cinematic/ProfileEditor";
import { ShareLink } from "@/components/ShareLink";
import { Button } from "@/components/ui/button";
import { spotifyConfigured, spotifyConnected, startSpotifyAuth, fetchNowPlaying, disconnectSpotify } from "@/lib/spotify";
import { toast } from "sonner";

const Index = () => {
  const { profile, setProfile, reset, loaded } = useProfileStore();
  const [editorOpen, setEditorOpen] = useState(false);

  // Smooth scroll
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let raf = 0;
    const tick = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  // SEO
  useEffect(() => {
    document.title = `${profile.username} — Cinematic Profile Builder`;
    const desc = "Perfil cinematográfico premium: bio, clima, leitura e redes sociais com efeitos imersivos.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement("meta"); meta.setAttribute("name", "description"); document.head.appendChild(meta); }
    meta.setAttribute("content", desc);

    // Mobile viewport tweak (status bar friendly)
    let viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      viewport = document.createElement("meta");
      viewport.setAttribute("name", "viewport");
      document.head.appendChild(viewport);
    }
    viewport.setAttribute("content", "width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1");
  }, [profile.username]);

  // Spotify polling
  useEffect(() => {
    if (!spotifyConfigured() || !spotifyConnected()) return;
    let cancelled = false;
    const poll = async () => {
      const np = await fetchNowPlaying();
      if (!cancelled && np) {
        setProfile((p) => ({
          ...p,
          spotify: { enabled: true, track: np.track, artist: np.artist, cover: np.cover },
        }));
      }
    };
    poll();
    const id = setInterval(poll, 30000);
    return () => { cancelled = true; clearInterval(id); };
  }, [setProfile]);

  if (!loaded) return null;

  const handleSpotify = () => {
    if (!spotifyConfigured()) {
      toast.error("Configure VITE_SPOTIFY_CLIENT_ID e VITE_SPOTIFY_REDIRECT_URI no .env.local");
      return;
    }
    if (spotifyConnected()) {
      disconnectSpotify();
      toast.success("Spotify desconectado");
    } else {
      startSpotifyAuth();
    }
  };

  return (
    <main
      className="relative min-h-screen"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <CinematicBackground background={profile.background} condition={profile.weather.condition} />

      {/* Top bar — sticky em mobile, compacto */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-2 px-4 sm:px-6 md:px-10 py-3 sm:py-5 animate-fade-in backdrop-blur-md bg-background/30 sm:bg-transparent sm:backdrop-blur-none">
        <div className="glass inline-flex items-center gap-1.5 rounded-full px-2.5 py-1">
          <span className={`h-1.5 w-1.5 rounded-full ${profile.online ? "bg-success animate-pulse" : "bg-muted-foreground"}`} />
          <span className="text-[10px] sm:text-xs uppercase tracking-wider">{profile.online ? "Online" : "Offline"}</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {spotifyConfigured() && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSpotify}
              className="glass rounded-full h-9 px-2.5 sm:px-3"
              aria-label={spotifyConnected() ? "Spotify ligado" : "Conectar Spotify"}
            >
              <Music className="h-4 w-4 text-success sm:mr-2" />
              <span className="hidden sm:inline">{spotifyConnected() ? "Spotify ligado" : "Conectar Spotify"}</span>
            </Button>
          )}
          <Button
            onClick={() => setEditorOpen(true)}
            variant="ghost"
            size="sm"
            className="glass rounded-full h-9 px-2.5 sm:px-3"
            aria-label="Editar perfil"
          >
            <Pencil className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Edit Profile</span>
          </Button>
          <Button
            onClick={() => setEditorOpen(true)}
            variant="ghost"
            size="icon"
            className="glass rounded-full h-9 w-9 hidden sm:inline-flex"
            aria-label="Configurações"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pb-10 sm:pb-16">
        <ProfileHeader profile={profile} />

        {/* Share Link */}
        {profile.slug && (
          <div className="mt-4 sm:mt-6">
            <ShareLink slug={profile.slug} username={profile.username} />
          </div>
        )}

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mt-6 sm:mt-10">
          <WeatherCard weather={profile.weather} />
          <AboutCard profile={profile} />
          <ReadingCard reading={profile.reading} />
        </section>

        <SocialFooter socials={profile.socials} />

        <footer className="mt-8 sm:mt-10 text-center text-[11px] sm:text-xs text-muted-foreground px-2">
          Feito com paixão · <span className="text-primary">Cinematic Profile Builder</span>
        </footer>
      </div>

      <ProfileEditor
        open={editorOpen}
        onOpenChange={setEditorOpen}
        profile={profile}
        setProfile={setProfile}
        reset={reset}
      />
    </main>
  );
};

export default Index;
