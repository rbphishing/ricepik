import { useEffect, useRef } from "react";
import { WeatherCondition } from "@/lib/types";

interface Props {
  background: string;
  condition: WeatherCondition;
}

/**
 * Cinematic background with deep parallax + gaussian blur reveal +
 * weather particles (rain / snow / starfield).
 */
export const CinematicBackground = ({ background, condition }: Props) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isCoarse = window.matchMedia?.("(hover: none), (pointer: coarse)").matches;
    let raf = 0;
    let targetX = 0, targetY = 0, x = 0, y = 0;
    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 30;
      targetY = (e.clientY / window.innerHeight - 0.5) * 20;
    };
    const onScroll = () => {
      if (!layerRef.current) return;
      const s = window.scrollY * (isCoarse ? 0.15 : 0.25);
      layerRef.current.style.setProperty("--scroll-y", `${s}px`);
    };
    const tick = () => {
      x += (targetX - x) * 0.06;
      y += (targetY - y) * 0.06;
      if (layerRef.current) {
        layerRef.current.style.setProperty("--mx", `${x}px`);
        layerRef.current.style.setProperty("--my", `${y}px`);
      }
      raf = requestAnimationFrame(tick);
    };
    if (!isCoarse) {
      window.addEventListener("mousemove", onMove);
      tick();
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Cinematic reveal
  useEffect(() => {
    const o = overlayRef.current;
    if (!o) return;
    o.style.opacity = "1";
    requestAnimationFrame(() => {
      o.style.transition = "opacity 1.6s var(--ease-cinematic), backdrop-filter 1.6s var(--ease-cinematic)";
      o.style.opacity = "0";
    });
  }, [background]);

  const isImage = !!background;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden gpu pointer-events-none">
      {/* Deep parallax image layer */}
      <div
        ref={layerRef}
        className="absolute inset-[-8%] gpu"
        style={{
          transform: "translate3d(var(--mx,0), calc(var(--my,0) + var(--scroll-y,0)), 0) scale(1.08)",
        }}
      >
        {isImage && (
          <img
            src={background}
            alt=""
            className="w-full h-full object-cover"
            style={{ filter: "saturate(1.05) brightness(0.7)" }}
          />
        )}
      </div>

      {/* Gradient veils for depth + readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/55 to-background/90" />
      <div className="absolute inset-0 bg-gradient-radial" />
      <div
        className="absolute inset-0 opacity-60 mix-blend-screen animate-aurora-shift"
        style={{ background: "var(--gradient-aurora)" }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{ boxShadow: "inset 0 0 240px 60px hsl(var(--background))" }}
      />

      {/* Weather particles */}
      {condition === "rain" && <Rain />}
      {condition === "snow" && <Snow />}
      {(condition === "clear-night" || condition === "clear-day") && <Stars />}

      {/* Cinematic blur reveal overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-background/60"
        style={{ backdropFilter: "blur(40px)", WebkitBackdropFilter: "blur(40px)" }}
      />
    </div>
  );
};

const Rain = () => {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
  const drops = Array.from({ length: isMobile ? 35 : 70 });
  return (
    <div className="absolute inset-0 pointer-events-none">
      {drops.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const dur = 0.6 + Math.random() * 0.8;
        const opacity = 0.15 + Math.random() * 0.35;
        return (
          <span
            key={i}
            className="absolute top-0 w-px h-12 bg-gradient-to-b from-transparent via-primary-glow to-transparent animate-rain"
            style={{
              left: `${left}%`,
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
              opacity,
              animationIterationCount: "infinite",
              animationName: "rain",
            } as any}
          />
        );
      })}
    </div>
  );
};

const Snow = () => {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
  const flakes = Array.from({ length: isMobile ? 25 : 50 });
  return (
    <div className="absolute inset-0 pointer-events-none">
      {flakes.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 6;
        const dur = 6 + Math.random() * 8;
        const size = 2 + Math.random() * 3;
        return (
          <span
            key={i}
            className="absolute top-0 rounded-full bg-white/70 animate-snow"
            style={{
              left: `${left}%`,
              width: size, height: size,
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
              animationIterationCount: "infinite",
            } as any}
          />
        );
      })}
    </div>
  );
};

const Stars = () => {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
  const stars = Array.from({ length: isMobile ? 30 : 60 });
  return (
    <div className="absolute inset-0 pointer-events-none">
      {stars.map((_, i) => {
        const left = Math.random() * 100;
        const top = Math.random() * 70;
        const delay = Math.random() * 3;
        const size = 1 + Math.random() * 2;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: `${left}%`, top: `${top}%`,
              width: size, height: size,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
};
