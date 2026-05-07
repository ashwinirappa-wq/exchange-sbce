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
import { ImagePromptCard } from "@/components/image-prompt-card";
import { CalendarView } from "@/components/calendar-view";
import { contentDatabase, imagePrompts, threadIdeas } from "@/data/content";

export default function App() {
  const [category, setCategory] = useState("RWA");
  const [audience, setAudience] = useState("Retail");
  const [tone, setTone] = useState("Educational");
  const [trigger, setTrigger] = useState("General awareness");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [results, setResults] = useState([]);
  const [threads, setThreads] = useState([]);
  const [prompts, setPrompts] = useState([]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      const categoryContent = contentDatabase[category] || {};
      const toneContent =
        categoryContent[tone] || categoryContent["Educational"] || [];
      setResults(toneContent);
      setThreads(threadIdeas[category] || []);
      setPrompts(imagePrompts[category] || []);
      setIsGenerating(false);
      setGenerated(true);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Radial gradient overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(146,209,255,0.06) 0%, transparent 45%),
            radial-gradient(ellipse at 80% 30%, rgba(146,209,255,0.03) 0%, transparent 35%),
            radial-gradient(ellipse at 20% 25%, rgba(146,209,255,0.02) 0%, transparent 30%)
          `,
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border bg-background/80 px-8 py-5 backdrop-blur-xl">
        <div className="flex items-center gap-3.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[#4da3e8] text-sm font-bold text-primary-foreground">
            C
          </div>
          <div>
            <h1 className="text-base font-semibold leading-5 tracking-tight">
              Content Engine
            </h1>
            <p className="text-[11px] leading-[14px] text-muted-foreground">
              Crypto.com Exchange &middot; AI Social Media
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
            ● Live
          </Badge>
          <span className="text-[11px] text-muted-foreground">v1.0 MVP</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-[1200px] px-6 py-8">
        {/* Input Panel */}
        <Card className="mb-7 border-border bg-card">
          <CardContent className="p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold">Content Parameters</h2>
                <p className="text-xs text-muted-foreground">
                  Configure inputs to generate targeted social content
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

            {/* Input Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SelectField
                label="Asset Category"
                value={category}
                onValueChange={setCategory}
                options={["RWA", "Commodity", "TradFi", "Crypto"]}
              />
              <SelectField
                label="Target Audience"
                value={audience}
                onValueChange={setAudience}
                options={[
                  "Retail",
                  "VIP",
                  "Broker",
                  "Affiliate",
                  "Institutional",
                ]}
              />
              <SelectField
                label="Tone"
                value={tone}
                onValueChange={setTone}
                options={[
                  "Educational",
                  "Market commentary",
                  "Promotional",
                  "Urgent",
                  "Institutional",
                ]}
              />
              <SelectField
                label="Market Trigger"
                value={trigger}
                onValueChange={setTrigger}
                options={[
                  "General awareness",
                  "Geopolitical event",
                  "Price breakout",
                  "New listing",
                  "Fee promotion",
                  "Competition launch",
                ]}
              />
            </div>
          </CardContent>
        </Card>

        {/* Generating State */}
        {isGenerating && (
          <div className="flex items-center gap-2 py-5">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary" />
            <span className="text-sm text-secondary-foreground">
              Generating content
            </span>
            <span className="flex gap-0.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary"
                  style={{ animationDelay: `${i * 200}ms` }}
                />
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
                  Posts
                  <Badge variant="secondary" className="ml-1.5 text-[10px]">
                    {results.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="threads">
                  Threads
                  <Badge variant="secondary" className="ml-1.5 text-[10px]">
                    {threads.length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="visuals">
                  Image Prompts
                  <Badge variant="secondary" className="ml-1.5 text-[10px]">
                    {prompts.length}
                  </Badge>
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
                    <EmptyState message="No posts available for this combination. Try changing the tone or category." />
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
                    <EmptyState message="No thread ideas for this category yet." />
                  )}
                </div>
              </TabsContent>

              <TabsContent value="visuals">
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {prompts.map((prompt, i) => (
                    <ImagePromptCard key={i} prompt={prompt} index={i} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="calendar">
                <CalendarView />
              </TabsContent>
            </Tabs>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Posts Generated", value: results.length, icon: "📝" },
                { label: "Thread Ideas", value: threads.length, icon: "🧵" },
                { label: "Image Prompts", value: prompts.length, icon: "🎨" },
                { label: "Est. Engagement", value: "2.4x avg", icon: "📈" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-muted p-3.5"
                >
                  <span className="text-lg">{stat.icon}</span>
                  <div>
                    <div className="text-base font-semibold">{stat.value}</div>
                    <div className="text-[10px] text-muted-foreground">
                      {stat.label}
                    </div>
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
            <p className="max-w-[400px] text-[13px] text-muted-foreground">
              Configure your content parameters above and hit Generate to create
              AI-powered social media content for Crypto.com Exchange.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Badge>RWA</Badge>
              <Badge>Commodities</Badge>
              <Badge>TradFi Perps</Badge>
              <Badge>Multi-Asset Broker</Badge>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function SelectField({ label, value, onValueChange, options }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="h-9 border-border bg-muted text-[13px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className="py-10 text-center text-[13px] text-muted-foreground">
      {message}
    </div>
  );
}
