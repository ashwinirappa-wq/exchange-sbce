import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { checkStatus } from "@/lib/api";

export default function Settings() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    checkStatus().then(setStatus);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold">Settings</h2>
        <p className="text-sm text-muted-foreground">
          API configuration and system status
        </p>
      </div>

      {/* API Status */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <h3 className="mb-4 text-sm font-semibold">AI Backend Status</h3>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted p-3">
              <div>
                <p className="text-[13px] font-medium">Claude (AWS Bedrock)</p>
                <p className="text-xs text-muted-foreground">
                  Content generation AI model
                </p>
              </div>
              <Badge
                variant="outline"
                className={
                  status?.aiConfigured
                    ? "border-success/30 bg-success/10 text-success"
                    : "border-warning/30 bg-warning/10 text-warning"
                }
              >
                {status?.aiConfigured ? "● Connected" : "● Demo Mode"}
              </Badge>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-muted p-3">
              <div>
                <p className="text-[13px] font-medium">Canvas Renderer</p>
                <p className="text-xs text-muted-foreground">
                  Client-side image generation
                </p>
              </div>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
                ● Active
              </Badge>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-muted p-3">
              <div>
                <p className="text-[13px] font-medium">Motion Graphics</p>
                <p className="text-xs text-muted-foreground">
                  Client-side animation engine
                </p>
              </div>
              <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
                ● Active
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Guide */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <h3 className="mb-4 text-sm font-semibold">Enable Live AI Generation</h3>
          <p className="mb-3 text-xs text-muted-foreground">
            To connect Claude via AWS Bedrock, configure these environment variables in{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-[11px] text-primary">
              server/.env
            </code>
          </p>
          <div className="overflow-hidden rounded-lg border border-border bg-muted">
            <pre className="p-4 text-xs leading-relaxed text-secondary-foreground">
{`AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
BEDROCK_MODEL_ID=anthropic.claude-sonnet-4-20250514`}
            </pre>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Then restart the server:{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-[11px] text-primary">
              cd server && npm run dev
            </code>
          </p>
        </CardContent>
      </Card>

      {/* Feature Overview */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <h3 className="mb-4 text-sm font-semibold">Engine Capabilities</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { icon: "📝", title: "Social Posts", desc: "Multi-platform copy with hashtags & CTAs" },
              { icon: "🖼️", title: "Banner Images", desc: "Canvas-rendered, downloadable PNGs" },
              { icon: "🎞️", title: "Motion Graphics", desc: "Animated brand content with key frame export" },
              { icon: "🎬", title: "Video Storyboards", desc: "Scene-by-scene scripts for video tools" },
              { icon: "📝", title: "Blog Articles", desc: "Long-form SEO content with export" },
              { icon: "🎯", title: "Format AI", desc: "Recommends optimal content format" },
              { icon: "⬇️", title: "ZIP Downloads", desc: "All assets packaged for upload" },
              { icon: "📅", title: "Content Calendar", desc: "Weekly posting schedule" },
            ].map((feat) => (
              <div key={feat.title} className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/50 p-3">
                <span className="text-base">{feat.icon}</span>
                <div>
                  <p className="text-xs font-medium text-foreground">{feat.title}</p>
                  <p className="text-[10px] text-muted-foreground">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
