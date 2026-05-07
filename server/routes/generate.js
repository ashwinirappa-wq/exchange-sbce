import { Router } from "express";
import { generateWithClaude, isConfigured } from "../services/bedrock.js";

const router = Router();

const SOCIAL_SYSTEM_PROMPT = `You are an AI content strategist for Crypto.com Exchange. You generate social media content focused on positioning Crypto.com Exchange as a multi-asset broker (not just crypto). Your content covers RWA (Real World Assets), Commodities, TradFi perpetuals, and Crypto.

For each request, return a JSON object with this exact structure:
{
  "posts": [
    {
      "platform": "X (Twitter)" | "LinkedIn" | "Instagram" | "Telegram",
      "copy": "the post copy with newlines",
      "hashtags": ["#tag1", "#tag2"],
      "cta": "Call to action text",
      "hook": "Brief hook description",
      "recommendedFormat": "image-post" | "video-reel" | "carousel" | "thread" | "infographic" | "story",
      "formatRationale": "Why this format works best",
      "visualDirection": "Description of what the accompanying visual should convey",
      "bannerHeadline": "Short headline for the banner image (max 8 words)",
      "bannerStats": ["stat1", "stat2"]
    }
  ],
  "threads": [
    {
      "title": "Thread title with emoji",
      "tweets": ["tweet1", "tweet2", "..."]
    }
  ],
  "videoStoryboard": {
    "title": "Video title",
    "duration": "15s" | "30s" | "60s",
    "scenes": [
      {
        "scene": 1,
        "duration": "3s",
        "visual": "Visual description",
        "text": "On-screen text",
        "voiceover": "Voiceover script",
        "transition": "cut" | "fade" | "slide"
      }
    ]
  }
}

Generate 2-3 posts across different platforms, 1 thread idea, and 1 video storyboard. Ensure content is professional, data-driven, and positions Crypto.com Exchange as the multi-asset broker of the future.`;

router.post("/social", async (req, res) => {
  const { category, audience, tone, trigger } = req.body;

  if (!isConfigured()) {
    return res.status(503).json({
      error: "AI not configured",
      message: "AWS Bedrock credentials not set. Running in demo mode.",
      demo: true,
    });
  }

  try {
    const userPrompt = `Generate social media content with these parameters:
- Asset Category: ${category}
- Target Audience: ${audience}
- Tone: ${tone}
- Market Trigger: ${trigger}

Return ONLY valid JSON matching the specified structure.`;

    const response = await generateWithClaude(SOCIAL_SYSTEM_PROMPT, userPrompt);
    const parsed = JSON.parse(response);
    res.json(parsed);
  } catch (error) {
    console.error("Generation error:", error);
    res.status(500).json({ error: "Generation failed", message: error.message });
  }
});

export default router;
