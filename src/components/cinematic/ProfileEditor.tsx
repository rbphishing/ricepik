import { useRef } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Upload, Sparkles, RotateCcw } from "lucide-react";
import { ProfileData, WeatherCondition, SocialLink } from "@/lib/types";
import { extractAccent } from "@/lib/extract-accent";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  profile: ProfileData;
  setProfile: (p: ProfileData | ((p: ProfileData) => ProfileData)) => void;
  reset: () => void;
}

const conditions: WeatherCondition[] = ["clear-day", "clear-night", "cloudy", "rain", "snow", "storm"];
const socialIds: SocialLink["id"][] = ["discord", "whatsapp", "instagram", "tiktok", "twitter", "github", "youtube", "twitch"];

export const ProfileEditor = ({ open, onOpenChange, profile, setProfile, reset }: Props) => {
  const update = <K extends keyof ProfileData>(key: K, value: ProfileData[K]) =>
    setProfile((p) => ({ ...p, [key]: value }));

  const handleFile = (key: "avatar" | "background") => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      update(key, dataUrl);
      if (key === "avatar") {
        const accent = await extractAccent(dataUrl);
        if (accent) {
          update("accent", accent);
          toast.success("Cor de destaque atualizada a partir do avatar");
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto bg-card/95 backdrop-blur-xl border-l border-white/10 px-4 sm:px-6">
        <SheetHeader>
          <SheetTitle className="display text-2xl text-gradient">Edit Profile</SheetTitle>
          <SheetDescription>
            Personalize sua experiência cinematográfica. Tudo é salvo automaticamente.
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="identity" className="mt-6">
          <TabsList className="grid grid-cols-5 w-full text-[11px] sm:text-sm">
            <TabsTrigger value="identity">Perfil</TabsTrigger>
            <TabsTrigger value="media">Mídia</TabsTrigger>
            <TabsTrigger value="weather">Clima</TabsTrigger>
            <TabsTrigger value="reading">Leitura</TabsTrigger>
            <TabsTrigger value="social">Redes</TabsTrigger>
          </TabsList>

          {/* IDENTITY */}
          <TabsContent value="identity" className="space-y-4 mt-6">
            <Field label="Username">
              <Input value={profile.username} onChange={(e) => update("username", e.target.value)} />
            </Field>
            <Field label="Handle">
              <Input value={profile.handle} onChange={(e) => update("handle", e.target.value)} />
            </Field>
            <div className="flex items-center gap-6">
              <ToggleField label="Verificado" value={profile.verified} onChange={(v) => update("verified", v)} />
              <ToggleField label="Online" value={profile.online} onChange={(v) => update("online", v)} />
            </div>
            <Field label="Bio (header)">
              <Textarea rows={3} value={profile.bio} onChange={(e) => update("bio", e.target.value)} />
            </Field>
            <Field label="Sobre mim">
              <Textarea rows={3} value={profile.about} onChange={(e) => update("about", e.target.value)} />
            </Field>
            <Field label="Quote">
              <Textarea rows={2} value={profile.quote} onChange={(e) => update("quote", e.target.value)} />
            </Field>
            <Field label="Tags (separadas por vírgula)">
              <Input
                value={profile.tags.join(", ")}
                onChange={(e) => update("tags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
              />
            </Field>
            <Field label="Cor de destaque (HSL: '205 100% 60%')">
              <Input value={profile.accent} onChange={(e) => update("accent", e.target.value)} />
            </Field>
          </TabsContent>

          {/* MEDIA */}
          <TabsContent value="media" className="space-y-6 mt-6">
            <FileField
              label="Avatar (img / gif)"
              preview={profile.avatar}
              onChange={handleFile("avatar")}
              hint="Auto-extrai a cor de destaque ✨"
              circular
            />
            <FileField
              label="Background (img / gif)"
              preview={profile.background}
              onChange={handleFile("background")}
            />
            <div className="space-y-3 p-4 rounded-xl border border-white/10 bg-secondary/40">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Spotify Now Playing</Label>
                  <p className="text-xs text-muted-foreground">Mostrar card de música</p>
                </div>
                <Switch
                  checked={profile.spotify.enabled}
                  onCheckedChange={(v) => update("spotify", { ...profile.spotify, enabled: v })}
                />
              </div>
              <Field label="Música">
                <Input
                  value={profile.spotify.track}
                  onChange={(e) => update("spotify", { ...profile.spotify, track: e.target.value })}
                />
              </Field>
              <Field label="Artista">
                <Input
                  value={profile.spotify.artist}
                  onChange={(e) => update("spotify", { ...profile.spotify, artist: e.target.value })}
                />
              </Field>
              <p className="text-xs text-muted-foreground">
                Para ativar Spotify real: configure <code>VITE_SPOTIFY_CLIENT_ID</code> e <code>VITE_SPOTIFY_REDIRECT_URI</code> no <code>.env.local</code> e clique em "Conectar Spotify" no header.
              </p>
            </div>
          </TabsContent>

          {/* WEATHER */}
          <TabsContent value="weather" className="space-y-4 mt-6">
            <Field label="Localização">
              <Input value={profile.weather.location} onChange={(e) => update("weather", { ...profile.weather, location: e.target.value })} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Temperatura (°C)">
                <Input type="number" value={profile.weather.temperature} onChange={(e) => update("weather", { ...profile.weather, temperature: +e.target.value })} />
              </Field>
              <Field label="Sensação (°C)">
                <Input type="number" value={profile.weather.feelsLike} onChange={(e) => update("weather", { ...profile.weather, feelsLike: +e.target.value })} />
              </Field>
            </div>
            <Field label="Condição">
              <div className="grid grid-cols-3 gap-2">
                {conditions.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => update("weather", { ...profile.weather, condition: c })}
                    className={`px-3 py-2 rounded-lg text-xs border transition-all ${
                      profile.weather.condition === c
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-white/10 text-muted-foreground hover:border-white/30"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Descrição">
              <Input value={profile.weather.description} onChange={(e) => update("weather", { ...profile.weather, description: e.target.value })} />
            </Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Umidade %">
                <Input type="number" value={profile.weather.humidity} onChange={(e) => update("weather", { ...profile.weather, humidity: +e.target.value })} />
              </Field>
              <Field label="Vento km/h">
                <Input type="number" value={profile.weather.wind} onChange={(e) => update("weather", { ...profile.weather, wind: +e.target.value })} />
              </Field>
              <Field label="Pressão hPa">
                <Input type="number" value={profile.weather.pressure} onChange={(e) => update("weather", { ...profile.weather, pressure: +e.target.value })} />
              </Field>
            </div>
          </TabsContent>

          {/* READING */}
          <TabsContent value="reading" className="space-y-4 mt-6">
            <Field label="Título">
              <Input value={profile.reading.title} onChange={(e) => update("reading", { ...profile.reading, title: e.target.value })} />
            </Field>
            <Field label="Autor">
              <Input value={profile.reading.author} onChange={(e) => update("reading", { ...profile.reading, author: e.target.value })} />
            </Field>
            <Field label="Descrição">
              <Textarea rows={3} value={profile.reading.description} onChange={(e) => update("reading", { ...profile.reading, description: e.target.value })} />
            </Field>
            <FileField
              label="Capa do livro"
              preview={profile.reading.cover}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => update("reading", { ...profile.reading, cover: reader.result as string });
                reader.readAsDataURL(file);
              }}
            />
            <Field label={`Progresso: ${profile.reading.progress}%`}>
              <Slider
                value={[profile.reading.progress]}
                onValueChange={([v]) => update("reading", { ...profile.reading, progress: v })}
                max={100} step={1}
              />
            </Field>
          </TabsContent>

          {/* SOCIAL */}
          <TabsContent value="social" className="space-y-3 mt-6">
            <p className="text-xs text-muted-foreground">Adicione, edite ou remova suas redes sociais.</p>
            {profile.socials.map((s, i) => (
              <div key={i} className="grid grid-cols-[120px_1fr_auto] gap-2 items-center">
                <select
                  value={s.id}
                  onChange={(e) => {
                    const next = [...profile.socials];
                    next[i] = { ...next[i], id: e.target.value as any, label: socialIds.find(x => x === e.target.value) ?? next[i].label };
                    next[i].label = next[i].label.charAt(0).toUpperCase() + next[i].label.slice(1);
                    update("socials", next);
                  }}
                  className="bg-secondary border border-white/10 rounded-md px-2 py-2 text-sm"
                >
                  {socialIds.map((id) => <option key={id} value={id}>{id}</option>)}
                </select>
                <Input
                  value={s.url}
                  placeholder="https://..."
                  onChange={(e) => {
                    const next = [...profile.socials];
                    next[i] = { ...next[i], url: e.target.value };
                    update("socials", next);
                  }}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => update("socials", profile.socials.filter((_, idx) => idx !== i))}
                >
                  ×
                </Button>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                update("socials", [...profile.socials, { id: "github", label: "GitHub", url: "" }])
              }
            >
              + Adicionar rede
            </Button>
          </TabsContent>
        </Tabs>

        <div className="mt-8 pt-6 border-t border-white/10 flex justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={reset}>
            <RotateCcw className="h-4 w-4 mr-2" /> Resetar
          </Button>
          <Button onClick={() => onOpenChange(false)} className="bg-gradient-primary">
            <Sparkles className="h-4 w-4 mr-2" /> Concluído
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
    {children}
  </div>
);

const ToggleField = ({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) => (
  <div className="flex items-center gap-3">
    <Switch checked={value} onCheckedChange={onChange} />
    <Label className="text-sm">{label}</Label>
  </div>
);

const FileField = ({
  label, preview, onChange, hint, circular,
}: {
  label: string; preview: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; hint?: string; circular?: boolean;
}) => {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <div className="flex items-center gap-4">
        {preview ? (
          <img
            src={preview}
            alt=""
            className={`h-20 w-20 object-cover ring-1 ring-white/10 ${circular ? "rounded-full" : "rounded-lg"}`}
          />
        ) : (
          <div className={`h-20 w-20 bg-secondary ${circular ? "rounded-full" : "rounded-lg"}`} />
        )}
        <div className="flex flex-col gap-2">
          <input ref={ref} type="file" accept="image/*,image/gif" hidden onChange={onChange} />
          <Button variant="outline" size="sm" onClick={() => ref.current?.click()}>
            <Upload className="h-4 w-4 mr-2" /> Carregar
          </Button>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      </div>
    </div>
  );
};
