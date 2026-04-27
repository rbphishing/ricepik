import { motion } from "framer-motion";
import { User, Quote } from "lucide-react";
import { ProfileData } from "@/lib/types";

export const AboutCard = ({ profile }: { profile: ProfileData }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col"
    >
      <div className="flex items-center gap-2 mb-4">
        <User className="h-6 w-6 text-primary" />
        <h3 className="display font-semibold text-lg">Sobre mim</h3>
      </div>

      <p className="text-sm text-foreground/85 leading-relaxed">{profile.about}</p>

      <div className="flex flex-wrap gap-2 mt-5">
        {profile.tags.map((t) => (
          <button
            key={t}
            className="group relative px-3.5 py-1.5 text-xs rounded-full border border-primary/30 text-foreground/90 transition-all duration-300 hover:border-primary hover:text-primary hover:shadow-[inset_0_0_20px_hsl(var(--primary)/0.25),0_0_20px_hsl(var(--primary)/0.35)]"
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-auto pt-5 border-t border-white/5 mt-5 flex gap-2 text-sm text-muted-foreground italic">
        <Quote className="h-4 w-4 text-primary shrink-0 mt-0.5" />
        <p>{profile.quote}</p>
      </div>
    </motion.div>
  );
};
