import { motion } from "framer-motion";
import { useMagnetic } from "@/lib/use-magnetic";
import { SocialLink } from "@/lib/types";

const ICONS: Record<string, { node: JSX.Element; color: string; glow: string }> = {
  discord: {
    color: "#5865F2",
    glow: "rgba(88,101,242,0.55)",
    node: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M20.317 4.37a19.79 19.79 0 00-4.885-1.515.07.07 0 00-.073.035c-.21.375-.444.864-.608 1.249a18.27 18.27 0 00-5.487 0 12.65 12.65 0 00-.617-1.25.077.077 0 00-.073-.034A19.74 19.74 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.1 13.1 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.009c.12.099.246.198.373.292a.077.077 0 01-.006.127 12.3 12.3 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.84 19.84 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.673-3.549-13.66a.06.06 0 00-.031-.028zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.955 2.42-2.157 2.42zm7.974 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.946 2.42-2.157 2.42z" />
      </svg>
    ),
  },
  whatsapp: {
    color: "#25D366",
    glow: "rgba(37,211,102,0.55)",
    node: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
      </svg>
    ),
  },
  instagram: {
    color: "#E4405F",
    glow: "rgba(228,64,95,0.55)",
    node: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  tiktok: {
    color: "#FF0050",
    glow: "rgba(255,0,80,0.55)",
    node: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005.8 20.1a6.34 6.34 0 0010.86-4.43V8.55a8.16 8.16 0 005.07 1.79V6.86a4.85 4.85 0 01-2.14-.17z" />
      </svg>
    ),
  },
  twitter: { color: "#1DA1F2", glow: "rgba(29,161,242,0.55)", node: <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M22 5.8a8.5 8.5 0 01-2.36.65 4.13 4.13 0 001.81-2.27 8.21 8.21 0 01-2.61 1 4.1 4.1 0 00-7 3.74A11.64 11.64 0 013 4.79a4.1 4.1 0 001.27 5.49 4.05 4.05 0 01-1.86-.51v.05a4.1 4.1 0 003.3 4 4.1 4.1 0 01-1.86.07 4.11 4.11 0 003.83 2.85A8.22 8.22 0 012 18.41a11.62 11.62 0 006.29 1.84A11.59 11.59 0 0020 8.45c0-.18 0-.35-.01-.53A8.18 8.18 0 0022 5.8z" /></svg> },
  github: { color: "#ffffff", glow: "rgba(255,255,255,0.45)", node: <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.72-1.52-2.55-.29-5.24-1.27-5.24-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.17a10.94 10.94 0 015.74 0c2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.07 0 4.4-2.7 5.36-5.27 5.65.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" /></svg> },
  youtube: { color: "#FF0000", glow: "rgba(255,0,0,0.55)", node: <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.4 3.6-6.4 3.6z" /></svg> },
  twitch: { color: "#9146FF", glow: "rgba(145,70,255,0.55)", node: <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M2.5 0L.5 4.5v17h6v3h3l3-3h5l6-6V0H2.5zM21 14l-3 3h-5l-3 3v-3H6V2h15v12zM18 5h-2v6h2V5zm-5 0h-2v6h2V5z" /></svg> },
};

export const SocialFooter = ({ socials }: { socials: SocialLink[] }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-2xl sm:rounded-3xl px-4 py-6 sm:px-8 sm:py-10 mt-6 sm:mt-8"
    >
      <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-8">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <h3 className="display text-[10px] sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-foreground/80 whitespace-nowrap">Redes sociais</h3>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      <div className="grid grid-cols-4 sm:flex sm:flex-wrap sm:justify-center gap-x-2 gap-y-5 sm:gap-8 md:gap-14">
        {socials.map((s) => (
          <SocialIcon key={s.id} link={s} />
        ))}
      </div>
    </motion.section>
  );
};

const SocialIcon = ({ link }: { link: SocialLink }) => {
  const ref = useMagnetic<HTMLAnchorElement>(0.4, 90);
  const meta = ICONS[link.id] ?? ICONS.discord;
  return (
    <a
      ref={ref}
      href={link.url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col items-center gap-2 sm:gap-3 gpu transition-transform duration-200 active:scale-95"
    >
      <div className="relative">
        <span
          className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-500"
          style={{ background: meta.glow }}
        />
        <div
          className="relative flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/10 bg-card/60 backdrop-blur transition-all duration-300 group-hover:scale-110"
          style={{ color: meta.color, boxShadow: `0 0 0 1px ${meta.glow}` }}
        >
          <span className="[&>svg]:h-5 [&>svg]:w-5 sm:[&>svg]:h-7 sm:[&>svg]:w-7">{meta.node}</span>
          <span
            className="absolute -top-0.5 -right-0.5 h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full"
            style={{ background: meta.color, boxShadow: `0 0 10px ${meta.glow}` }}
          />
        </div>
      </div>
      <span className="text-[11px] sm:text-sm text-foreground/85 group-hover:text-foreground transition-colors">
        {link.label}
      </span>
    </a>
  );
};
