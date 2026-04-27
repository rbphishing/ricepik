import { motion, useMotionValue, useTransform } from "framer-motion";
import { BookOpen } from "lucide-react";
import { useRef } from "react";
import { ProfileData } from "@/lib/types";

export const ReadingCard = ({ reading }: { reading: ProfileData["reading"] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [10, -10]);
  const rotateY = useTransform(x, [-50, 50], [-12, 12]);

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col"
    >
      <div className="flex items-center gap-2 mb-3 sm:mb-4">
        <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
        <h3 className="display font-semibold text-base sm:text-lg">Leitura atual</h3>
      </div>

      <div className="grid grid-cols-[auto_1fr] gap-4 sm:gap-5 items-start">
        <motion.div
          ref={ref}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d", transformPerspective: 800 }}
          className="relative gpu shrink-0"
        >
          <div className="absolute -inset-2 rounded-lg bg-primary/30 blur-xl opacity-60" />
          <img
            src={reading.cover}
            alt={reading.title}
            className="relative h-36 w-24 sm:h-44 sm:w-32 object-cover rounded-md shadow-elevated ring-1 ring-white/10"
          />
        </motion.div>

        <div className="min-w-0">
          <h4 className="display text-lg sm:text-2xl font-bold leading-tight break-words">{reading.title}</h4>
          <p className="text-primary text-xs sm:text-sm mt-0.5">{reading.author}</p>
          <p className="text-xs sm:text-sm text-foreground/80 mt-2 sm:mt-3 leading-relaxed line-clamp-4 sm:line-clamp-none">{reading.description}</p>
        </div>
      </div>

      <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-white/5">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-primary font-medium">{reading.progress}% concluído</span>
        </div>
        <div className="h-2 rounded-full bg-secondary overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${reading.progress}%` }}
            transition={{ duration: 1.4, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-gradient-primary shadow-[0_0_20px_hsl(var(--primary)/0.6)]"
          />
        </div>
      </div>
    </motion.div>
  );
};
