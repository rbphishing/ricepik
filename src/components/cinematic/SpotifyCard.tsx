import { ProfileData } from "@/lib/types";

interface Props {
  spotify: ProfileData["spotify"];
}

export const SpotifyCard = ({ spotify }: Props) => {
  return (
    <div className="glass inline-flex items-center gap-2 sm:gap-3 rounded-2xl pl-2 pr-3 sm:pl-3 sm:pr-5 py-1.5 sm:py-2 max-w-full mx-auto md:mx-0">
      <div className="h-7 w-7 sm:h-9 sm:w-9 rounded-full bg-success flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5 text-background" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.622.622 0 01-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.622.622 0 11-.277-1.215c3.81-.871 7.077-.496 9.713 1.115a.623.623 0 01.206.857zm1.224-2.722a.78.78 0 01-1.072.257c-2.687-1.652-6.785-2.131-9.965-1.166a.78.78 0 11-.452-1.494c3.632-1.102 8.147-.568 11.232 1.33.366.225.482.704.257 1.073zm.105-2.835C14.692 8.95 9.375 8.775 6.297 9.71a.935.935 0 11-.542-1.79c3.532-1.072 9.404-.866 13.115 1.337a.935.935 0 11-.955 1.61z" />
        </svg>
      </div>
      <div className="flex flex-col items-start min-w-0 flex-1">
        <span className="text-[10px] sm:text-xs text-muted-foreground leading-tight">Listening to</span>
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 w-full">
          <span className="font-semibold text-xs sm:text-sm truncate max-w-[120px] sm:max-w-[180px]">{spotify.track}</span>
          <span className="text-[10px] sm:text-xs text-muted-foreground truncate max-w-[80px] sm:max-w-[120px]">{spotify.artist}</span>
        </div>
      </div>
      <div className="flex items-end gap-0.5 ml-1 sm:ml-2 h-4 sm:h-5 shrink-0">
        {[0.3, 0.7, 0.5, 0.9, 0.4].map((d, i) => (
          <span
            key={i}
            className="w-1 bg-primary rounded-full origin-bottom animate-equalizer"
            style={{ height: "100%", animationDelay: `${i * 0.12}s`, animationDuration: `${0.6 + d}s` }}
          />
        ))}
      </div>
    </div>
  );
};
