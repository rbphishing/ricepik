import { motion } from "framer-motion";
import { CloudRain, Cloud, Sun, Snowflake, Moon, CloudLightning, MapPin, Droplets, Wind, Gauge } from "lucide-react";
import { ProfileData, WeatherCondition } from "@/lib/types";

const conditionIcon: Record<WeatherCondition, React.ComponentType<any>> = {
  rain: CloudRain,
  snow: Snowflake,
  cloudy: Cloud,
  "clear-day": Sun,
  "clear-night": Moon,
  storm: CloudLightning,
};

export const WeatherCard = ({ weather }: { weather: ProfileData["weather"] }) => {
  const Icon = conditionIcon[weather.condition] ?? Cloud;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="glass relative rounded-2xl sm:rounded-3xl p-4 sm:p-6 overflow-hidden group"
    >
      {/* Lens flare for clear day */}
      {weather.condition === "clear-day" && (
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-yellow-300/30 blur-3xl" />
      )}
      {weather.condition === "clear-night" && (
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
      )}

      <div className="flex items-center gap-2 mb-4">
        <Icon className="h-6 w-6 text-primary" />
        <h3 className="display font-semibold text-lg">Clima atual</h3>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            {weather.location}
          </div>
          <div className="display text-4xl sm:text-5xl md:text-6xl font-bold mt-2 sm:mt-3 text-foreground">
            {weather.temperature}°C
          </div>
          <div className="text-primary font-semibold mt-1 text-sm sm:text-base">{weather.description}</div>
          <div className="text-xs text-muted-foreground mt-1">
            Sensação: {weather.feelsLike}°C
          </div>
        </div>
        <Icon
          className="h-16 w-16 sm:h-24 sm:w-24 text-primary/70 animate-float shrink-0"
          strokeWidth={1.2}
        />
      </div>

      <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-white/5">
        <Stat icon={Droplets} value={`${weather.humidity}%`} label="Umidade" />
        <Stat icon={Wind} value={`${weather.wind} km/h`} label="Vento" />
        <Stat icon={Gauge} value={`${weather.pressure} hPa`} label="Pressão" />
      </div>
    </motion.div>
  );
};

const Stat = ({ icon: Icon, value, label }: { icon: any; value: string; label: string }) => (
  <div className="flex flex-col items-center text-center gap-1">
    <div className="flex items-center gap-1.5 text-foreground font-medium">
      <Icon className="h-4 w-4 text-primary" /> {value}
    </div>
    <span className="text-xs text-muted-foreground">{label}</span>
  </div>
);
