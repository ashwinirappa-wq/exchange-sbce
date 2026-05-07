import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function BlogPreview({ article }) {
  if (!article) return null;

  const handleExportMarkdown = () => {
    const md = generateMarkdown(article);
    const blob = new Blob([md], { type: "text/markdown" });
    const link = document.createElement("a");
    link.download = `${slugify(article.title)}.md`;
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handleExportHTML = () => {
    const html = generateHTML(article);
    const blob = new Blob([html], { type: "text/html" });
    const link = document.createElement("a");
    link.download = `${slugify(article.title)}.html`;
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handleExportText = () => {
    const text = generatePlainText(article);
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.download = `${slugify(article.title)}.txt`;
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* SEO Metadata Card */}
      <Card className="border-border bg-card">
        <CardContent className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <Badge>🔍 SEO</Badge>
            <Badge variant="secondary">{article.estimatedReadTime}</Badge>
            <Badge variant="secondary">{article.category}</Badge>
          </div>
          <div className="flex flex-col gap-2">
            <div>
              <span className="text-[10px] font-medium uppercase text-muted-foreground">
                Meta Title
              </span>
              <p className="text-xs text-foreground">{article.metaTitle}</p>
            </div>
            <div>
              <span className="text-[10px] font-medium uppercase text-muted-foreground">
                Meta Description
              </span>
              <p className="text-xs text-secondary-foreground">
                {article.metaDescription}
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {article.keywords?.map((kw) => (
                <Badge key={kw} variant="secondary" className="text-[10px]">
                  {kw}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Article Preview */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          {/* Article Header */}
          <div className="mb-6 border-b border-border pb-6">
            <h1 className="mb-2 text-xl font-bold leading-tight text-foreground">
              {article.title}
            </h1>
            <p className="text-sm text-muted-foreground">{article.subtitle}</p>
          </div>

          {/* TL;DR */}
          {article.tldr && (
            <div className="mb-6 rounded-lg border border-primary/20 bg-accent p-4">
              <span className="mb-1 block text-[10px] font-semibold uppercase text-primary">
                TL;DR
              </span>
              <p className="text-xs leading-relaxed text-foreground">
                {article.tldr}
              </p>
            </div>
          )}

          {/* Sections */}
          <div className="flex flex-col gap-5">
            {article.sections?.map((section, i) => (
              <div key={i}>
                <h2 className="mb-2 text-base font-semibold text-foreground">
                  {section.heading}
                </h2>
                <div className="whitespace-pre-wrap text-[13px] leading-relaxed text-secondary-foreground">
                  {section.content}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          {article.suggestedCTA && (
            <div className="mt-6 rounded-lg bg-gradient-to-r from-primary/10 to-[#4da3e8]/10 p-4 text-center">
              <p className="text-sm font-semibold text-primary">
                {article.suggestedCTA}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Export Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          onClick={handleExportMarkdown}
          size="sm"
          className="h-8 gap-1.5 bg-primary/10 text-xs text-primary hover:bg-primary/20"
        >
          ⬇ Markdown
        </Button>
        <Button
          onClick={handleExportHTML}
          size="sm"
          className="h-8 gap-1.5 bg-primary/10 text-xs text-primary hover:bg-primary/20"
        >
          ⬇ HTML
        </Button>
        <Button
          onClick={handleExportText}
          size="sm"
          variant="outline"
          className="h-8 gap-1.5 text-xs"
        >
          ⬇ Plain Text
        </Button>
      </div>
    </div>
  );
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function generateMarkdown(article) {
  let md = `# ${article.title}\n\n`;
  md += `*${article.subtitle}*\n\n`;
  md += `---\n\n`;

  if (article.tldr) {
    md += `> **TL;DR:** ${article.tldr}\n\n`;
  }

  for (const section of article.sections || []) {
    md += `## ${section.heading}\n\n`;
    md += `${section.content}\n\n`;
  }

  if (article.suggestedCTA) {
    md += `---\n\n**${article.suggestedCTA}**\n`;
  }

  return md;
}

function generateHTML(article) {
  let html = `<!DOCTYPE html>\n<html lang="en">\n<head>\n`;
  html += `<meta charset="UTF-8">\n`;
  html += `<meta name="viewport" content="width=device-width, initial-scale=1.0">\n`;
  html += `<title>${article.metaTitle || article.title}</title>\n`;
  html += `<meta name="description" content="${article.metaDescription || ""}">\n`;
  html += `<meta name="keywords" content="${article.keywords?.join(", ") || ""}">\n`;
  html += `</head>\n<body>\n`;
  html += `<article>\n`;
  html += `<h1>${article.title}</h1>\n`;
  html += `<p><em>${article.subtitle}</em></p>\n`;

  for (const section of article.sections || []) {
    html += `<h2>${section.heading}</h2>\n`;
    html += `<p>${section.content.replace(/\n/g, "</p>\n<p>")}</p>\n`;
  }

  html += `</article>\n</body>\n</html>`;
  return html;
}

function generatePlainText(article) {
  let text = `${article.title}\n${"=".repeat(article.title.length)}\n\n`;
  text += `${article.subtitle}\n\n`;

  if (article.tldr) {
    text += `TL;DR: ${article.tldr}\n\n---\n\n`;
  }

  for (const section of article.sections || []) {
    text += `${section.heading}\n${"-".repeat(section.heading.length)}\n\n`;
    text += `${section.content}\n\n`;
  }

  return text;
}
