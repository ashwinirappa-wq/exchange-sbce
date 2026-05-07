import { Badge } from "@/components/ui/badge";

const FORMAT_CONFIG = {
  "image-post": { icon: "🖼️", label: "Image Post", color: "text-primary" },
  "video-reel": { icon: "🎬", label: "Video Reel", color: "text-warning" },
  carousel: { icon: "📱", label: "Carousel", color: "text-success" },
  thread: { icon: "🧵", label: "Thread", color: "text-primary" },
  infographic: { icon: "📊", label: "Infographic", color: "text-accent-foreground" },
  story: { icon: "📷", label: "Story", color: "text-destructive" },
};

export function FormatBadge({ format }) {
  const config = FORMAT_CONFIG[format] || FORMAT_CONFIG["image-post"];
  return (
    <Badge variant="outline" className={`gap-1 border-border ${config.color}`}>
      {config.icon} {config.label}
    </Badge>
  );
}

export function FormatSelector({ value, onChange, rationale }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1.5">
        {Object.entries(FORMAT_CONFIG).map(([key, config]) => (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
              value === key
                ? "border-primary/50 bg-primary/10 text-primary"
                : "border-border bg-transparent text-muted-foreground hover:border-primary/30"
            }`}
          >
            {config.icon} {config.label}
          </button>
        ))}
      </div>
      {rationale && (
        <p className="text-[11px] italic text-muted-foreground">
          AI recommendation: {rationale}
        </p>
      )}
    </div>
  );
}
