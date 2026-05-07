const BASE_URL = "/api";

export async function checkStatus() {
  try {
    const res = await fetch(`${BASE_URL}/status`);
    return await res.json();
  } catch {
    return { status: "offline", aiConfigured: false, mode: "demo" };
  }
}

export async function generateSocialContent({ category, audience, tone, trigger }) {
  const res = await fetch(`${BASE_URL}/generate/social`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ category, audience, tone, trigger }),
  });

  if (res.status === 503) {
    const data = await res.json();
    if (data.demo) return null;
    throw new Error(data.message);
  }

  if (!res.ok) throw new Error("Generation failed");
  return await res.json();
}

export async function generateBlogContent({ topic, type, keywords, wordCount, audience }) {
  const res = await fetch(`${BASE_URL}/blog`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, type, keywords, wordCount, audience }),
  });

  if (res.status === 503) {
    const data = await res.json();
    if (data.demo) return null;
    throw new Error(data.message);
  }

  if (!res.ok) throw new Error("Generation failed");
  return await res.json();
}
