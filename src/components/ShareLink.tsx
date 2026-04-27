import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ShareLinkProps {
  slug?: string;
  username: string;
}

export const ShareLink = ({ slug, username }: ShareLinkProps) => {
  const [copied, setCopied] = useState(false);
  
  if (!slug) return null;

  const baseUrl = window.location.origin;
  const profileUrl = `${baseUrl}/profile/${slug}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    toast.success("Link copiado!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50 border border-border/50">
      <div className="flex-1 truncate text-sm text-muted-foreground">
        {profileUrl}
      </div>
      <Button
        size="sm"
        variant="ghost"
        onClick={handleCopy}
        className="gap-2"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" />
            Copiado
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            Copiar
          </>
        )}
      </Button>
    </div>
  );
};
