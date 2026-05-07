import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function ImagePromptCard({ prompt, index }) {
  return (
    <Card
      className="border-border bg-card"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <span className="text-base">🎨</span>
          <span className="text-xs font-medium text-muted-foreground">
            Image Prompt #{index + 1}
          </span>
        </div>
        <p className="text-[13px] leading-5 text-foreground">{prompt}</p>
        <div className="flex gap-1.5">
          <Badge variant="secondary">1200×675</Badge>
          <Badge variant="secondary">Dark theme</Badge>
          <Badge variant="secondary">Brand blue</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
