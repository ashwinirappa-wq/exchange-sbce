import { Router } from "express";
import { generateWithClaude, isConfigured } from "../services/bedrock.js";

const router = Router();

const BLOG_SYSTEM_PROMPT = `You are a content writer for Crypto.com Exchange. You write long-form blog posts, educational articles, market commentary, and SEO-focused content. Your writing positions Crypto.com Exchange as a multi-asset broker that bridges crypto, commodities, TradFi, and RWA products.

For each request, return a JSON object with this exact structure:
{
  "title": "Article title",
  "subtitle": "Article subtitle or deck",
  "metaTitle": "SEO meta title (60 chars max)",
  "metaDescription": "SEO meta description (160 chars max)",
  "keywords": ["keyword1", "keyword2"],
  "category": "educational" | "market-commentary" | "seo" | "landing-page",
  "estimatedReadTime": "X min read",
  "sections": [
    {
      "heading": "Section heading",
      "content": "Section content in markdown format",
      "type": "intro" | "body" | "conclusion" | "cta"
    }
  ],
  "tldr": "One-paragraph summary",
  "suggestedCTA": "Call to action for the article"
}

Write in a professional, authoritative tone. Use data points where relevant. Ensure content is factually grounded and avoids hype language.`;

router.post("/", async (req, res) => {
  const { topic, type, keywords, wordCount, audience } = req.body;

  if (!isConfigured()) {
    return res.status(503).json({
      error: "AI not configured",
      message: "AWS Bedrock credentials not set. Running in demo mode.",
      demo: true,
    });
  }

  try {
    const userPrompt = `Write a ${type} blog post with these parameters:
- Topic: ${topic}
- Target keywords: ${keywords?.join(", ") || "none specified"}
- Target word count: ${wordCount || 1500}
- Audience: ${audience || "Retail crypto traders"}

Return ONLY valid JSON matching the specified structure.`;

    const response = await generateWithClaude(BLOG_SYSTEM_PROMPT, userPrompt);
    const parsed = JSON.parse(response);
    res.json(parsed);
  } catch (error) {
    console.error("Blog generation error:", error);
    res.status(500).json({ error: "Generation failed", message: error.message });
  }
});

export default router;
