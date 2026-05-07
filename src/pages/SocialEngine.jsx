import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ContentCard } from "@/components/content-card";
import { ThreadCard } from "@/components/thread-card";
import { BannerCanvas } from "@/components/banner-canvas";
import { MotionPreview } from "@/components/motion-preview";
import { VideoStoryboard } from "@/components/video-storyboard";
import { CalendarView } from "@/components/calendar-view";
import { generateSocialContent } from "@/lib/api";
import { generatePosts, generateThreads, generateStoryboard } from "@/lib/content-generator";

export default function SocialEngine() {
  const [category, setCategory] = useState("RWA");
  const [audience, setAudience] = useState("Retail");
  const [tone, setTone] = useState("Educational");
  const [trigger, setTrigger] = useState("General awareness");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [results, setResults] = useState([]);
  const [threads, setThreads] = useState([]);
  const [storyboard, setStoryboard] = useState(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGenerated(false);

    // Try API first
    try {
      const result = await generateSocialContent({ category, audience, tone, trigger });
      if (result) {
        setResults(result.posts || []);
        setThreads(result.threads || []);
        setStoryboard(result.videoStoryboard || null);
        setIsGenerating(false);
        setGenerated(true);
        return;
      }
    } catch {
      // Fall through to demo mode
    }

    // Demo mode — dynamically generates unique content every time
    setTimeout(() => {
      setResults(generatePosts(category, tone, audience, trigger));
      setThreads(generateThreads(category));
      setStoryboard(generateStoryboard(category, tone));
      setIsGenerating(false);
      setGenerated(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Input Panel */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Content Parameters</h2>
              <p className="text-xs text-muted-foreground">
                Configure inputs to generate targeted social content with assets
              </p>
            </div>
            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="h-9 gap-2 bg-gradient-to-r from-primary to-[#4da3e8] px-5 text-[13px] font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-transparent border-t-muted-foreground" />
                  Generating...
                </>
              ) : (
                <>⚡ Generate Content</>
              )}
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SelectField label="Asset Category" value={category} onValueChange={setCategory} options={["RWA", "Commodity", "TradFi", "Crypto"]} />
            <SelectField label="Target Audience" value={audience} onValueChange={setAudience} options={["Retail", "VIP", "Broker", "Affiliate", "Institutional"]} />
            <SelectField label="Tone" value={tone} onValueChange={setTone} options={["Educational", "Market commentary", "Promotional", "Urgent", "Institutional"]} />
            <SelectField label="Market Trigger" value={trigger} onValueChange={setTrigger} options={["General awareness", "Geopolitical event", "Price breakout", "New listing", "Fee promotion", "Competition launch"]} />
          </div>
        </CardContent>
      </Card>

      {/* Generating State */}
      {isGenerating && (
        <div className="flex items-center gap-2 py-5">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary" />
          <span className="text-sm text-secondary-foreground">Generating content</span>
          <span className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary" style={{ animationDelay: `${i * 200}ms` }} />
            ))}
          </span>
        </div>
      )}

      {/* Results */}
      {generated && (
        <div className="animate-in fade-in slide-in-from-bottom-3 duration-300">
          <Tabs defaultValue="posts">
            <TabsList className="mb-5 bg-muted">
              <TabsTrigger value="posts">
                Posts <Badge variant="secondary" className="ml-1.5 text-[10px]">{results.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="banners">
                Banners <Badge variant="secondary" className="ml-1.5 text-[10px]">{results.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="video">
                Video <Badge variant="secondary" className="ml-1.5 text-[10px]">{storyboard ? 1 : 0}</Badge>
              </TabsTrigger>
              <TabsTrigger value="threads">
                Threads <Badge variant="secondary" className="ml-1.5 text-[10px]">{threads.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="calendar">Calendar</TabsTrigger>
            </TabsList>

            <TabsContent value="posts">
              <div className="flex flex-col gap-4">
                {results.length > 0 ? (
                  results.map((content, i) => (
                    <ContentCard key={i} content={content} index={i} />
                  ))
                ) : (
                  <EmptyTab message="No posts available for this combination." />
                )}
              </div>
            </TabsContent>

            <TabsContent value="banners">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {results.map((content, i) => (
                  <BannerCanvas key={i} content={content} index={i} />
                ))}
                {results.map((content, i) => (
                  <MotionPreview key={`motion-${i}`} content={content} index={i} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="video">
              <div className="flex flex-col gap-4">
                {storyboard ? (
                  <VideoStoryboard storyboard={storyboard} />
                ) : (
                  <EmptyTab message="No video storyboard generated." />
                )}
              </div>
            </TabsContent>

            <TabsContent value="threads">
              <div className="flex flex-col gap-3">
                {threads.length > 0 ? (
                  threads.map((thread, i) => (
                    <ThreadCard key={i} thread={thread} />
                  ))
                ) : (
                  <EmptyTab message="No thread ideas for this category." />
                )}
              </div>
            </TabsContent>

            <TabsContent value="calendar">
              <CalendarView />
            </TabsContent>
          </Tabs>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              { label: "Posts", value: results.length, icon: "📝" },
              { label: "Banners", value: results.length * 2, icon: "🖼️" },
              { label: "Animations", value: results.length, icon: "🎞️" },
              { label: "Threads", value: threads.length, icon: "🧵" },
              { label: "Video Scripts", value: storyboard ? 1 : 0, icon: "🎬" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-2.5 rounded-lg border border-border bg-muted p-3.5">
                <span className="text-lg">{stat.icon}</span>
                <div>
                  <div className="text-base font-semibold">{stat.value}</div>
                  <div className="text-[10px] text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!generated && !isGenerating && (
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/15 bg-accent text-3xl">
            ⚡
          </div>
          <h3 className="mb-2 text-base font-semibold">Ready to Generate</h3>
          <p className="max-w-[420px] text-[13px] text-muted-foreground">
            Generate social media posts with downloadable images, motion graphics,
            video storyboards, and format recommendations. All assets ready for
            direct upload to platforms.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Badge>Posts + Banners</Badge>
            <Badge>Motion Graphics</Badge>
            <Badge>Video Storyboards</Badge>
            <Badge>Threads</Badge>
          </div>
        </div>
      )}
    </div>
  );
}

function SelectField({ label, value, onValueChange, options }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="h-9 border-border bg-muted text-[13px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function EmptyTab({ message }) {
  return <div className="py-10 text-center text-[13px] text-muted-foreground">{message}</div>;
}
