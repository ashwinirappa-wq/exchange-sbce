// Dynamic content generator — produces unique, varied content on every call
// by combining fragments, data points, and structures randomly.

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function pickRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// --- Fragment pools ---

const HOOKS = {
  RWA: [
    "Institutional access, retail execution",
    "The $10T migration has begun",
    "TradFi infrastructure, crypto rails",
    "Tokenized. Fractionalized. 24/7.",
    "From Wall Street vaults to your wallet",
    "Real assets. Real yield. Real-time.",
    "Bonds don't sleep anymore",
    "The settlement revolution",
  ],
  Commodity: [
    "Gold doesn't sleep. Neither do we.",
    "Geopolitics = opportunity",
    "Your inflation hedge, always on",
    "Trade macro events in real-time",
    "Commodities meet crypto execution",
    "When markets close, we're still open",
    "Physical assets. Digital access.",
    "The 24/7 commodity era",
  ],
  TradFi: [
    "Wall Street, without the hours",
    "No PDT rule. No T+2. No limits.",
    "Indices on crypto rails",
    "Trade the S&P at 3am",
    "When TradFi sleeps, we don't",
    "Every market. Every hour.",
    "The exchange that never closes",
    "Equities meet crypto-native UX",
  ],
  Crypto: [
    "One platform. Every asset class.",
    "350+ pairs and counting",
    "Sub-millisecond. Institutional-grade.",
    "Not just crypto anymore",
    "The multi-asset era is here",
    "From Bitcoin to bonds — all here",
    "More than an exchange",
    "Your trading command center",
  ],
};

const STATS = {
  RWA: [
    "$4.2B+ tokenized treasuries",
    "$12B total RWA TVL",
    "340% YoY growth",
    "47 active protocols",
    "$8B+ private credit on-chain",
    "127% real estate token growth",
    "24/7 settlement",
    "$500M+ institutional inflows",
  ],
  Commodity: [
    "Gold at ATH ($2,800+)",
    "Oil volatility: 34% annualized",
    "20x leverage available",
    "Silver up 28% YTD",
    "No expiry dates",
    "Deep institutional liquidity",
    "BTC-Gold correlation: -0.12",
    "24/7 perp trading",
  ],
  TradFi: [
    "S&P 500 perps — 24/7",
    "Up to 50x leverage",
    "No PDT restrictions",
    "Nasdaq 100 available",
    "USDC-settled, instant",
    "FTSE 100 perps live",
    "EUR/USD, GBP/USD pairs",
    "Zero market hours",
  ],
  Crypto: [
    "350+ trading pairs",
    "Sub-ms matching engine",
    "$10B+ daily volume",
    "99.99% uptime",
    "Institutional-grade custody",
    "Cross-margin support",
    "Advanced order types",
    "VIP fee tiers available",
  ],
};

const HEADLINES = {
  RWA: [
    "Tokenized Treasuries Are Here",
    "Real Assets. Digital Rails.",
    "The RWA Revolution",
    "From TradFi to DeFi in One Click",
    "Institutional Assets, Retail Access",
    "On-Chain Bonds, 24/7",
    "Real World. Real Yield.",
    "The Future Is Tokenized",
  ],
  Commodity: [
    "Gold Perps. Always On.",
    "Commodities Without Boundaries",
    "Trade Macro. Trade Now.",
    "Physical Meets Digital",
    "Your Portfolio, Diversified",
    "Geopolitics → Opportunity",
    "Metals. Oil. 24/7.",
    "The Commodity Edge",
  ],
  TradFi: [
    "Wall Street Never Sleeps",
    "Indices on Crypto Rails",
    "Trade the Move. Any Hour.",
    "TradFi + Crypto = One Platform",
    "S&P 500. No Restrictions.",
    "The Multi-Asset Broker",
    "Every Market. One Account.",
    "24/7 Index Trading",
  ],
  Crypto: [
    "Every Asset. One Exchange.",
    "Beyond Crypto",
    "350+ Pairs. Zero Compromise.",
    "Institutional Speed. Retail Access.",
    "The Exchange Reimagined",
    "Trade Everything Here",
    "Multi-Asset. Multi-Chain.",
    "One Platform to Rule Them All",
  ],
};

const PLATFORMS = ["X (Twitter)", "LinkedIn", "Instagram", "Telegram"];

const FORMATS = ["image-post", "video-reel", "carousel", "thread", "infographic", "story"];

const FORMAT_RATIONALE = {
  "image-post": "Single image posts drive highest CTR on this platform for promotional content",
  "video-reel": "Short video reels get 2.5x more reach than static posts in this category",
  "carousel": "Carousels generate 3x more engagement for educational/multi-point content",
  "thread": "Threads create narrative momentum and higher follower conversion",
  "infographic": "Data-heavy content performs best as infographics with clear visual hierarchy",
  "story": "Stories create urgency with 24h expiry — ideal for time-sensitive market events",
};

const CTAS = {
  RWA: ["Explore RWA Markets →", "Trade Tokenized Assets", "Learn About RWAs", "Access Real-World Yields", "Start Trading RWAs"],
  Commodity: ["Trade Gold Perps →", "Explore Commodities", "Diversify Now", "Trade the Macro", "Open Commodity Position"],
  TradFi: ["Trade TradFi Perps →", "Explore Indices", "Go Multi-Asset", "Trade S&P 24/7", "Access TradFi Markets"],
  Crypto: ["Start Trading →", "Create Account", "Explore 350+ Pairs", "Trade Smarter", "Join the Exchange"],
};

const TONE_TEMPLATES = {
  Educational: (category, data) => {
    const intros = [
      `Here's what most traders miss about ${category}:\n\n`,
      `${category} 101 — the fundamentals:\n\n`,
      `New to ${category} on Crypto.com Exchange?\n\nHere's the breakdown:\n\n`,
      `Why ${category} matters for your portfolio:\n\n`,
    ];
    const bullets = pickN(data.stats, 3).map((s) => `✓ ${s}`).join("\n");
    return `${pick(intros)}${bullets}\n\n${pick(data.closers)}`;
  },
  "Market commentary": (category, data) => {
    const intros = [
      `📊 ${category} Market Update:\n\n`,
      `${category} — here's what's moving today:\n\n`,
      `Breaking: ${category} markets shift.\n\n`,
      `This week in ${category}:\n\n`,
    ];
    const points = pickN(data.stats, pickRange(2, 4)).map((s) => `• ${s}`).join("\n");
    return `${pick(intros)}${points}\n\n${pick(data.commentary)}\n\n${pick(data.closers)}`;
  },
  Promotional: (category, data) => {
    const intros = [
      `🚀 NEW on Crypto.com Exchange:\n\n`,
      `Limited time: ${pick(data.promos)}\n\n`,
      `🔥 Trader alert:\n\n`,
      `Exclusive for Crypto.com Exchange traders:\n\n`,
    ];
    return `${pick(intros)}${pick(data.promoBody)}\n\nNo minimum. No lockup. No gatekeepers.\n\nOnly on Crypto.com Exchange.`;
  },
  Urgent: (category, data) => {
    const events = [
      "⚡ BREAKING: Markets react to macro shift.",
      "⚡ Fed decision just dropped. Markets moving.",
      "⚡ Geopolitical event triggers volatility.",
      `⚡ ${category} breakout in progress.`,
    ];
    return `${pick(events)}\n\nWhile traditional markets sleep, Crypto.com Exchange traders are positioned:\n\n${pickN(data.stats, 3).map((s) => `• ${s}`).join("\n")}\n\n24/7. Right now. No excuses.`;
  },
  Institutional: (category, data) => {
    return `The institutional thesis for ${category} is strengthening.\n\nKey developments:\n${pickN(data.stats, 3).map((s) => `→ ${s}`).join("\n")}\n\nCrypto.com Exchange provides the infrastructure institutional participants require: deep liquidity, sub-millisecond execution, and regulatory compliance across jurisdictions.\n\n${pick(data.closers)}`;
  },
};

const CATEGORY_DATA = {
  RWA: {
    stats: STATS.RWA,
    closers: [
      "The multi-asset broker era has arrived. Trade on Crypto.com Exchange.",
      "Access the full RWA suite on Crypto.com Exchange →",
      "Crypto.com Exchange: Where traditional assets meet crypto-native execution.",
      "One platform. Multiple asset classes. 24/7. Start now.",
    ],
    commentary: [
      "The narrative isn't coming. It's here.",
      "Institutional capital continues flowing on-chain.",
      "This is the fastest-growing sector in DeFi — and it's just getting started.",
      "Smart money is positioning. Are you?",
    ],
    promos: ["0% maker fees on RWA products this week", "Tokenized Treasury trading launched", "New RWA pairs added"],
    promoBody: [
      "Trade tokenized US Treasuries with 0% maker fees.\n\nYield + liquidity + 24/7 access.",
      "New RWA trading pairs just went live.\n\nFractional ownership. Instant settlement. No middlemen.",
      "Earn yield on tokenized bonds while maintaining full liquidity.\n\nNo lockup periods.",
    ],
  },
  Commodity: {
    stats: STATS.Commodity,
    closers: [
      "Commodities trading, reimagined. Only on Crypto.com Exchange.",
      "Diversify beyond crypto. Trade commodities 24/7.",
      "Same platform. Same wallet. New markets. Crypto.com Exchange.",
      "The always-on commodity exchange is here.",
    ],
    commentary: [
      "Geopolitical uncertainty = commodity tailwinds. Position accordingly.",
      "While TradFi traders wait for Monday, you're already in.",
      "Gold doesn't care about your time zone. Neither does Crypto.com Exchange.",
      "Macro traders know: access matters more than analysis when news breaks.",
    ],
    promos: ["0 fees on gold perps this weekend", "Silver perps now live", "2x volume multiplier on commodity trades"],
    promoBody: [
      "Trade gold perpetuals with zero maker fees.\n\nUp to 20x leverage. No expiry. 24/7.",
      "Silver perpetuals just launched.\n\nHigher beta. Industrial demand. Trade it now.",
      "Commodity trading competition: $100K prize pool.\n\nTop volume traders win. 7 days only.",
    ],
  },
  TradFi: {
    stats: STATS.TradFi,
    closers: [
      "Crypto.com Exchange: Where TradFi meets crypto-native execution.",
      "Trade indices 24/7. No PDT. No T+2. No excuses.",
      "The multi-asset broker of the future. Available today.",
      "Every market. Every hour. One platform.",
    ],
    commentary: [
      "The line between crypto exchanges and traditional brokers is disappearing.",
      "Why wait for Monday when you can trade now?",
      "The future of trading isn't crypto OR TradFi — it's both.",
      "Crypto rails make everything better: faster, cheaper, always on.",
    ],
    promos: ["S&P 500 perps now live", "New: Nasdaq 100 perps with 50x leverage", "TradFi perps — 0% fees for launch week"],
    promoBody: [
      "S&P 500 perpetuals with up to 50x leverage.\n\nNo PDT rule. USDC-settled. 24/7.",
      "Nasdaq 100 perps just went live.\n\nTrade the tech thesis around the clock.",
      "Trade FX pairs (EUR/USD, GBP/USD) alongside crypto and indices.\n\nOne account. One margin pool.",
    ],
  },
  Crypto: {
    stats: STATS.Crypto,
    closers: [
      "One exchange. Every asset class. Crypto.com Exchange.",
      "350+ pairs. Commodities. TradFi. RWA. All here.",
      "The exchange reimagined. Start trading on Crypto.com Exchange.",
      "More than crypto. Your multi-asset trading platform.",
    ],
    commentary: [
      "The best exchanges aren't crypto-only anymore.",
      "One platform to trade every macro thesis — crypto, gold, indices, bonds.",
      "Why split across 5 apps when one does it all?",
      "The multi-asset revolution is live on Crypto.com Exchange.",
    ],
    promos: ["$500K trading competition", "New pairs added — 350+ and counting", "VIP fee reductions for high-volume traders"],
    promoBody: [
      "🔥 TRADING COMPETITION: $500K USDC prize pool.\n\nBTC/USDT + ETH/USDT perps. 7 days. Top 100 win.",
      "20 new trading pairs just added.\n\n350+ pairs across crypto, commodities, and TradFi.",
      "VIP tier upgrade: Hit $1M monthly volume and unlock maker rebates.",
    ],
  },
};

// --- Generators ---

export function generatePosts(category, tone, audience, trigger) {
  const data = CATEGORY_DATA[category] || CATEGORY_DATA.Crypto;
  const toneGen = TONE_TEMPLATES[tone] || TONE_TEMPLATES.Educational;
  const platforms = pickN(PLATFORMS, pickRange(2, 3));
  const count = pickRange(2, 4);

  const posts = [];
  for (let i = 0; i < count; i++) {
    const platform = platforms[i % platforms.length];
    const format = pick(FORMATS);
    posts.push({
      platform,
      copy: toneGen(category, data),
      hashtags: generateHashtags(category, tone),
      cta: pick(CTAS[category] || CTAS.Crypto),
      hook: pick(HOOKS[category] || HOOKS.Crypto),
      category,
      recommendedFormat: format,
      formatRationale: FORMAT_RATIONALE[format],
      bannerHeadline: pick(HEADLINES[category] || HEADLINES.Crypto),
      bannerStats: pickN(STATS[category] || STATS.Crypto, 3),
      visualDirection: generateVisualDirection(category, format),
    });
  }

  return posts;
}

export function generateThreads(category) {
  const data = CATEGORY_DATA[category] || CATEGORY_DATA.Crypto;
  const title = `🧵 ${pick(HEADLINES[category])} — A Thread`;
  const tweetCount = pickRange(4, 6);
  const tweets = [];

  tweets.push(`1/ ${pick(HOOKS[category])}\n\nMost people don't understand why this matters. Here's the full picture 👇`);

  for (let i = 2; i <= tweetCount - 1; i++) {
    const stat = pick(STATS[category]);
    const commentary = pick(data.commentary);
    tweets.push(`${i}/ ${stat}\n\n${commentary}`);
  }

  tweets.push(`${tweetCount}/ ${pick(data.closers)}\n\nTrade ${category} on Crypto.com Exchange →`);

  return [{ title, tweets }];
}

export function generateStoryboard(category, tone) {
  const headline = pick(HEADLINES[category]);
  const stats = pickN(STATS[category], 3);
  const hook = pick(HOOKS[category]);
  const duration = pick(["15s", "30s", "60s"]);

  const scenes = [
    {
      scene: 1,
      duration: "3s",
      visual: "Dark background with particle effects assembling into Crypto.com brand mark",
      text: hook,
      voiceover: `What if every market was always open?`,
      transition: "fade",
    },
    {
      scene: 2,
      duration: pick(["5s", "7s", "8s"]),
      visual: `${category} assets visualized as flowing data streams connecting global financial centers`,
      text: headline,
      voiceover: `${category} is changing how the world trades. Here's why.`,
      transition: pick(["slide", "cut"]),
    },
    {
      scene: 3,
      duration: "5s",
      visual: "Trading interface mockup with live charts showing instant execution",
      text: stats.join(" • "),
      voiceover: `${stats[0]}. ${stats[1]}. All on one platform.`,
      transition: "cut",
    },
    {
      scene: 4,
      duration: "4s",
      visual: "Stats counters animating upward with brand gradient background",
      text: "Institutional Grade. Retail Access.",
      voiceover: "Deep liquidity. Sub-millisecond execution. One exchange for everything.",
      transition: "fade",
    },
    {
      scene: 5,
      duration: "3s",
      visual: "Crypto.com Exchange logo with CTA button animating in on brand gradient",
      text: pick(CTAS[category]),
      voiceover: "Crypto.com Exchange. Trade everything. Anytime.",
      transition: "fade",
    },
  ];

  return { title: `${category} — ${headline}`, duration, scenes };
}

function generateHashtags(category, tone) {
  const base = [`#CryptoExchange`, `#Trading`];
  const categoryTags = {
    RWA: ["#RWA", "#Tokenization", "#DeFi", "#TradFi", "#OnChain"],
    Commodity: ["#Gold", "#Commodities", "#Oil", "#Silver", "#Macro"],
    TradFi: ["#TradFi", "#SPX", "#Perps", "#Indices", "#MultiAsset"],
    Crypto: ["#Crypto", "#BTC", "#ETH", "#DeFi", "#Web3"],
  };
  const toneTags = {
    Educational: ["#Learn", "#Education"],
    "Market commentary": ["#MarketUpdate", "#Analysis"],
    Promotional: ["#Promo", "#NewListing"],
    Urgent: ["#Breaking", "#Alert"],
    Institutional: ["#Institutional", "#InstitutionalCrypto"],
  };

  return [...pickN(categoryTags[category] || categoryTags.Crypto, 2), ...pickN(base, 1), ...pickN(toneTags[tone] || [], 1)];
}

function generateVisualDirection(category, format) {
  const directions = {
    "image-post": `Clean ${category} data visualization with brand blue accent on dark background. Key stat prominently displayed.`,
    "video-reel": `Fast-paced ${category} montage with animated data points, brand transitions, and trading interface clips.`,
    "carousel": `Multi-slide breakdown: slide 1 = hook question, slides 2-4 = key stats with icons, final slide = CTA with brand gradient.`,
    "thread": `Thread header image: bold typography on dark gradient with ${category}-themed abstract elements.`,
    "infographic": `Vertical data flow infographic: stats cascade from top with brand blue connection lines on dark background.`,
    "story": `Full-bleed vertical: dramatic gradient with centered bold text and swipe-up CTA indicator.`,
  };
  return directions[format] || directions["image-post"];
}
