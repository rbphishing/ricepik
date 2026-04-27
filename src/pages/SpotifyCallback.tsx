import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { handleSpotifyCallback } from "@/lib/spotify";
import { toast } from "sonner";

const SpotifyCallback = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("code");
    if (!code) { navigate("/", { replace: true }); return; }
    handleSpotifyCallback(code).then((ok) => {
      toast[ok ? "success" : "error"](ok ? "Spotify conectado!" : "Falha ao conectar Spotify");
      navigate("/", { replace: true });
    });
  }, [navigate]);
  return (
    <div className="min-h-screen flex items-center justify-center text-muted-foreground">
      Conectando ao Spotify...
    </div>
  );
};

export default SpotifyCallback;
