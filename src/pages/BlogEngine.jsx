import { useState } from "react";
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
import { BlogPreview } from "@/components/blog-editor";
import { blogTemplates } from "@/data/blog-templates";
import { generateBlogContent } from "@/lib/api";

export default function BlogEngine() {
  const [topic, setTopic] = useState("");
  const [type, setType] = useState("educational");
  const [category, setCategory] = useState("RWA");
  const [keywords, setKeywords] = useState("");
  const [wordCount, setWordCount] = useState("1500");
  const [isGenerating, setIsGenerating] = useState(false);
  const [article, setArticle] = useState(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setArticle(null);

    // Try API first, fall back to templates
    try {
      const result = await generateBlogContent({
        topic: topic || `${category} ${type} article`,
        type,
        keywords: keywords ? keywords.split(",").map((k) => k.trim()) : [],
        wordCount: parseInt(wordCount),
        audience: "Retail crypto traders",
      });

      if (result) {
        setArticle(result);
        setIsGenerating(false);
        return;
      }
    } catch {
      // Fall through to demo mode
    }

    // Demo mode: use templates
    setTimeout(() => {
      const typeTemplates = blogTemplates[type] || blogTemplates.educational;
      const categoryTemplate = typeTemplates[category] || Object.values(typeTemplates)[0];
      setArticle(categoryTemplate || null);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Input Panel */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Blog Parameters</h2>
              <p className="text-xs text-muted-foreground">
                Generate long-form content, educational articles, and SEO-focused posts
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
                <>📝 Generate Article</>
              )}
            </Button>
          </div>

          {/* Input Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-xs font-medium text-muted-foreground">
                Topic / Title
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Why RWAs are transforming crypto..."
                className="h-9 rounded-lg border border-border bg-muted px-3 text-[13px] text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Article Type
              </label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger className="h-9 border-border bg-muted text-[13px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="educational">Educational Explainer</SelectItem>
                  <SelectItem value="market-commentary">Market Commentary</SelectItem>
                  <SelectItem value="seo">SEO Content</SelectItem>
                  <SelectItem value="landing-page">Landing Page Copy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Category Focus
              </label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-9 border-border bg-muted text-[13px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="RWA">RWA</SelectItem>
                  <SelectItem value="Commodity">Commodity</SelectItem>
                  <SelectItem value="TradFi">TradFi</SelectItem>
                  <SelectItem value="Crypto">Crypto</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-xs font-medium text-muted-foreground">
                Target Keywords (comma-separated)
              </label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g., RWA, tokenization, crypto exchange"
                className="h-9 rounded-lg border border-border bg-muted px-3 text-[13px] text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Target Word Count
              </label>
              <Select value={wordCount} onValueChange={setWordCount}>
                <SelectTrigger className="h-9 border-border bg-muted text-[13px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="800">Short (~800 words)</SelectItem>
                  <SelectItem value="1500">Standard (~1500 words)</SelectItem>
                  <SelectItem value="2500">Long (~2500 words)</SelectItem>
                  <SelectItem value="4000">In-Depth (~4000 words)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Generating State */}
      {isGenerating && (
        <div className="flex items-center gap-2 py-5">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary" />
          <span className="text-sm text-secondary-foreground">
            Generating article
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

      {/* Article Output */}
      {article && <BlogPreview article={article} />}

      {/* Empty State */}
      {!article && !isGenerating && (
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/15 bg-accent text-3xl">
            📝
          </div>
          <h3 className="mb-2 text-base font-semibold">Blog Content Engine</h3>
          <p className="max-w-[420px] text-[13px] text-muted-foreground">
            Generate long-form educational articles, market commentary,
            SEO-optimized content, and landing page copy. All positioned around
            Crypto.com Exchange as a multi-asset broker.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Badge>Educational</Badge>
            <Badge>Market Commentary</Badge>
            <Badge>SEO Content</Badge>
            <Badge>Landing Pages</Badge>
          </div>
        </div>
      )}
    </div>
  );
}
