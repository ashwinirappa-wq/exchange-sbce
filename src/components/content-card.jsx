import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function ContentCard({ content, index }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content.copy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card
      className="border-border bg-card transition-all hover:border-primary/30 hover:shadow-[0_4px_24px_rgba(146,209,255,0.06)]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <CardContent className="flex flex-col gap-3.5 p-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge>{content.platform}</Badge>
            <Badge variant="secondary">{content.hook}</Badge>
          </div>
          <button
            onClick={handleCopy}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-all ${
              copied
                ? "border-success/30 bg-success/15 text-success"
                : "border-border bg-transparent text-muted-foreground hover:border-primary/30 hover:text-primary"
            }`}
          >
            {copied ? "✓ Copied" : "Copy"}
          </button>
        </div>

        {/* Content */}
        <div className="whitespace-pre-wrap rounded-lg border border-border bg-muted p-3.5 text-[13px] leading-5 text-foreground">
          {content.copy}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {content.hashtags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] text-primary opacity-80"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="rounded bg-primary/8 px-2 py-0.5 text-[11px] font-medium text-primary">
            CTA: {content.cta}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
