import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function VideoStoryboard({ storyboard }) {
  if (!storyboard) return null;

  return (
    <Card className="border-border bg-card">
      <CardContent className="flex flex-col gap-4 p-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge>🎬 Video</Badge>
            <Badge variant="secondary">{storyboard.duration}</Badge>
          </div>
          <span className="text-xs text-muted-foreground">
            {storyboard.scenes?.length || 0} scenes
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold">{storyboard.title}</h3>

        {/* Scene Timeline */}
        <div className="flex flex-col gap-2">
          {storyboard.scenes?.map((scene, i) => (
            <div
              key={i}
              className="flex gap-3 rounded-lg border border-border bg-muted p-3"
            >
              {/* Scene number */}
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {scene.scene || i + 1}
              </div>

              {/* Scene content */}
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-foreground">
                    {scene.duration}
                  </span>
                  <Badge variant="secondary" className="text-[9px]">
                    {scene.transition}
                  </Badge>
                </div>
                <p className="text-xs leading-relaxed text-secondary-foreground">
                  <span className="font-medium text-foreground">Visual: </span>
                  {scene.visual}
                </p>
                {scene.text && (
                  <p className="text-xs text-primary">
                    <span className="font-medium">Text: </span>
                    &ldquo;{scene.text}&rdquo;
                  </p>
                )}
                {scene.voiceover && (
                  <p className="text-xs italic text-muted-foreground">
                    VO: &ldquo;{scene.voiceover}&rdquo;
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Export hint */}
        <div className="rounded-lg border border-border bg-accent/50 p-3 text-xs text-muted-foreground">
          💡 Use this storyboard with Runway, Sora, or Veo to generate the final video asset.
        </div>
      </CardContent>
    </Card>
  );
}
