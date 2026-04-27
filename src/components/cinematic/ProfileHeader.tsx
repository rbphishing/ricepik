import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { ProfileData } from "@/lib/types";
import { SpotifyCard } from "./SpotifyCard";

interface Props {
  profile: ProfileData;
}

export const ProfileHeader = ({ profile }: Props) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5 sm:gap-8 md:gap-10 items-center"
    >
      {/* Avatar with aura */}
      <div className="relative mx-auto md:mx-0">
        <div
          className="absolute -inset-4 sm:-inset-6 rounded-full opacity-70 blur-2xl animate-pulse-glow"
          style={{ background: "var(--gradient-primary)" }}
        />
        <motion.div
          whileHover={{ scale: 1.04, rotate: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="relative h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 rounded-full p-[3px] glow-ring gpu"
          style={{ background: "var(--gradient-primary)" }}
        >
          <img
            src={profile.avatar}
            alt={profile.username}
            className="h-full w-full rounded-full object-cover ring-1 ring-white/10"
          />
          {profile.online && (
            <span className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 flex items-center gap-1 sm:gap-1.5 rounded-full bg-success/90 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-medium text-background backdrop-blur">
              <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-background animate-pulse" />
              ONLINE
            </span>
          )}
        </motion.div>
      </div>

      {/* Identity */}
      <div className="flex flex-col gap-3 sm:gap-4 text-center md:text-left">
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2 sm:gap-3 flex-wrap">
            <h1 className="display text-3xl sm:text-4xl md:text-6xl font-bold text-gradient leading-none break-words">
              {profile.username}
            </h1>
            {profile.verified && (
              <BadgeCheck className="h-6 w-6 sm:h-7 sm:w-7 text-primary fill-primary/20 shrink-0" />
            )}
          </div>
          <p className="mt-1 text-muted-foreground text-sm sm:text-base md:text-lg">{profile.handle}</p>
        </div>

        {profile.spotify.enabled && <SpotifyCard spotify={profile.spotify} />}

        <div className="glass rounded-2xl px-4 py-3 sm:px-5 sm:py-4 max-w-2xl">
          <p className="text-[13px] sm:text-sm md:text-base text-foreground/90 leading-relaxed">
            {profile.bio}
          </p>
        </div>
      </div>
    </motion.section>
  );
};
