import { useRef, useState, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createMotionAnimation } from "@/lib/motion-renderer";

export function MotionPreview({ content, index = 0 }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const headline = content?.bannerHeadline || content?.hook || "Crypto.com Exchange";
  const subtitle = content?.cta || "Multi-Asset Broker";
  const stats = content?.bannerStats || ["$4.2B TVL", "350+ Pairs", "24/7"];

  const playAnimation = useCallback(() => {
    if (!canvasRef.current) return;

    if (animRef.current) animRef.current.stop();

    const anim = createMotionAnimation(canvasRef.current, {
      headline,
      subtitle,
      stats,
      duration: 3000,
      onComplete: () => setIsPlaying(false),
    });

    animRef.current = anim;
    setIsPlaying(true);
    anim.start();
  }, [headline, subtitle, stats]);

  useEffect(() => {
    if (!canvasRef.current) return;
    const anim = createMotionAnimation(canvasRef.current, {
      headline,
      subtitle,
      stats,
      duration: 3000,
    });
    anim.drawFrame(1);
  }, [headline, subtitle, stats]);

  const handleExportFrames = () => {
    if (!canvasRef.current) return;
    setIsExporting(true);

    const anim = createMotionAnimation(canvasRef.current, {
      headline,
      subtitle,
      stats,
      duration: 3000,
    });

    // Export the final frame as a still
    anim.drawFrame(1);
    const link = document.createElement("a");
    link.download = `crypto-motion-${index + 1}.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();

    setIsExporting(false);
  };

  const handleDownloadStills = () => {
    if (!canvasRef.current) return;

    const anim = createMotionAnimation(canvasRef.current, {
      headline,
      subtitle,
      stats,
      duration: 3000,
    });

    // Export key frames (0%, 25%, 50%, 75%, 100%)
    [0, 0.25, 0.5, 0.75, 1].forEach((progress, i) => {
      anim.drawFrame(progress);
      const link = document.createElement("a");
      link.download = `crypto-motion-frame-${i + 1}.png`;
      link.href = canvasRef.current.toDataURL("image/png");
      link.click();
    });
  };

  return (
    <Card
      className="overflow-hidden border-border bg-card"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <CardContent className="flex flex-col gap-4 p-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge>🎞️ Motion</Badge>
            <Badge variant="secondary">3s animation</Badge>
          </div>
          <span className="text-[11px] text-muted-foreground">1080×1080</span>
        </div>

        {/* Canvas */}
        <div className="relative overflow-hidden rounded-lg border border-border bg-muted">
          <canvas
            ref={canvasRef}
            className="w-full"
            style={{ aspectRatio: "1 / 1" }}
          />
          {/* Play overlay */}
          {!isPlaying && (
            <button
              onClick={playAnimation}
              className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/30 transition-opacity hover:bg-black/40"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
                <span className="ml-1 text-2xl text-primary">▶</span>
              </div>
            </button>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={playAnimation}
            size="sm"
            variant="outline"
            className="h-7 gap-1 text-xs"
          >
            {isPlaying ? "⏸ Replay" : "▶ Play"}
          </Button>
          <Button
            onClick={handleExportFrames}
            size="sm"
            className="h-7 gap-1 bg-primary/10 text-xs text-primary hover:bg-primary/20"
            disabled={isExporting}
          >
            ⬇ Final Frame PNG
          </Button>
          <Button
            onClick={handleDownloadStills}
            size="sm"
            variant="outline"
            className="h-7 gap-1 text-xs"
          >
            ⬇ Key Frames (5)
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
