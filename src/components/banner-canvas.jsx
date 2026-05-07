import { useRef, useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  renderDataCard,
  renderAbstractGradient,
  downloadCanvas,
  SIZES,
} from "@/lib/canvas-renderer";

export function BannerCanvas({ content, index = 0 }) {
  const canvasRef = useRef(null);
  const [style, setStyle] = useState("data-card");
  const [size, setSize] = useState("twitter");

  const headline = content?.bannerHeadline || content?.hook || "Trade Smarter";
  const stats = content?.bannerStats || [];
  const category = content?.category || "RWA";

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;

    if (style === "data-card") {
      renderDataCard(canvas, { headline, stats, category, size });
    } else {
      renderAbstractGradient(canvas, {
        headline,
        subtitle: content?.cta || "Crypto.com Exchange",
        category,
        size,
      });
    }
  }, [style, size, headline, stats, category, content]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const sizeLabel = SIZES[size]?.label || size;
    downloadCanvas(
      canvasRef.current,
      `crypto-com-${category.toLowerCase()}-${style}-${size}.png`
    );
  };

  return (
    <Card
      className="overflow-hidden border-border bg-card"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <CardContent className="flex flex-col gap-4 p-5">
        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Badge>🎨 Banner</Badge>
            <Badge variant="secondary">#{index + 1}</Badge>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger className="h-7 w-[130px] border-border bg-muted text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="data-card">Data Card</SelectItem>
                <SelectItem value="abstract">Abstract</SelectItem>
              </SelectContent>
            </Select>
            <Select value={size} onValueChange={setSize}>
              <SelectTrigger className="h-7 w-[150px] border-border bg-muted text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(SIZES).map(([key, { label }]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Canvas Preview */}
        <div className="overflow-hidden rounded-lg border border-border bg-muted">
          <canvas
            ref={canvasRef}
            className="w-full"
            style={{ aspectRatio: `${SIZES[size].width} / ${SIZES[size].height}` }}
          />
        </div>

        {/* Download */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-muted-foreground">
            {SIZES[size].label} &middot; PNG
          </span>
          <Button
            onClick={handleDownload}
            size="sm"
            className="h-7 gap-1.5 bg-primary/10 px-3 text-xs text-primary hover:bg-primary/20"
          >
            ⬇ Download PNG
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
