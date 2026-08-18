/**
 * /dpw static content — single source of truth for every section's copy.
 *
 * ALL data on this page is static (no API calls) per the build brief.
 * Copy transcribed 1:1 from the Figma design ("Latest materials" file,
 * frame "Procurement Resource | Claight - Procurement Intelligence,
 * Decoded"). Screenshot evidence: dummy/dpw-figma/tile-01..15.png.
 *
 * Design tokens sampled from the Figma render (dummy/dpw-figma/*.png):
 *   header/pill purple  #7951BD
 *   filled-card purple  #543585
 *   hero dark bg        #221944
 *   flagship section bg #1C184A
 *   flagship card bg    #2A224C
 *   AI-engine bg        #271C40 (card #3A2B54)
 *   Procure360 card     #161320
 *   CTA/footer dark     #241A3B (contact rows #2F2645)
 *   light section bg    #F6F4F1
 *   accent yellow       #FFE31F
 *   testimonial yellow  #FEEC64
 */

/* ---------------------------------------------------------------- header */

// Anchor nav — the page is a single scroller; each item targets a section id.
export const NAV_LINKS = [
  { label: "Flagship Solutions", href: "#flagship-solutions" },
  { label: "Digital Tools", href: "#digital-tools" },
  { label: "Platforms", href: "#platforms" },
  { label: "AI Engine", href: "#ai-engine" },
  { label: "Contact", href: "#contact" },
] as const;

/* ------------------------------------------------------------------ hero */

export const HERO = {
  eyebrow: "Procurement Intelligence, For Procurement Leaders",
  // H1 is split so "Decision Ready" renders in accent yellow mid-sentence.
  titlePre: "Every Sourcing Call, ",
  titleAccent: "Decision Ready",
  titlePost: " Before You Make It.",
  description:
    "Procurement teams don't suffer from a lack of information they suffer from fragmented intelligence. We combine verified trade data, purpose-built AI, and global procurement analysts into one engine, built for the sourcing decisions you make every day.",
  primaryCta: { label: "Platforms", href: "#platforms" },
  secondaryCta: { label: "See flagship solutions", href: "#flagship-solutions" },
} as const;

// Stat strip under the hero copy (yellow value + grey label).
export const HERO_STATS = [
  { value: "8%", label: "Unit price reduction" },
  { value: "7%", label: "Landed-cost reduction" },
  { value: "3,500+", label: "Industries covered" },
  { value: "50+", label: "Countries covered" },
] as const;

// Dual outbound link bars closing the hero (Figma "Section 4" shows the
// hover variant: yellow fill + dark text).
export const HERO_LINKS = [
  { label: "Visit Procurement Resource", href: "https://www.procurementresource.com" },
  { label: "Visit Claight", href: "https://www.claight.com" },
] as const;

/* ------------------------------------------------- why leaders choose us */

export const WHY_CHOOSE = {
  eyebrow: "Why Procurement Leaders Choose Us",
  title: "Three layers, one recommendation.",
  description:
    "Millions of verified procurement, market, supplier and trade data points turned into enterprise-grade predictions, then validated and enriched by our global procurement analyst team.",
  cards: [
    {
      chip: "DATA",
      // chip colors: teal-tinted for DATA, purple for AI, olive for HI —
      // sampled from tile-07.
      chipClass: "bg-[rgba(51,223,207,0.15)] text-[#0E8F83]",
      title: "Verified market data",
      description:
        "Millions of verified procurement, market, supplier and trade data points, refreshed continuously.",
    },
    {
      chip: "AI",
      chipClass: "bg-[rgba(84,53,133,0.12)] text-[#543585]",
      title: "Enterprise-grade AI",
      description:
        "Turns raw information into insights, forecasts, and recommendations — improving every layer with use.",
    },
    {
      chip: "HI",
      chipClass: "bg-[rgba(155,181,72,0.16)] text-[#5D7025]",
      title: "Human intelligence",
      description:
        "Our global procurement analysts validate, enrich, and continuously improve every recommendation.",
    },
  ],
  resultLabel: "The Result",
  resultPills: ["Faster Decisions", "Stronger Savings", "Lower Sourcing Risk"],
} as const;

/* ---------------------------------------------------- flagship solutions */

export const FLAGSHIP = {
  eyebrow: "Flagship Solutions",
  title: "A Powerful Ecosystem Of Tools,\nBuilt For Smarter Procurement.",
  description:
    "Four solutions, one shared intelligence layer from category strategy through supplier risk to spend analytics.",
  cards: [
    {
      icon: "compass" as const,
      title: "Category Compass",
      description:
        "Competitor benchmarking, category insights, should-cost models, supplier landscape, and regulatory landscape in one category strategy view.",
      tags: [
        "Competitor Benchmarking",
        "Category Insights",
        "Should Cost Model",
        "Supplier Landscape",
        "Regulatory Landscape",
      ],
      stats: [
        { value: "500+", label: "Category Report" },
        { value: "400+", label: "Should Cost Models" },
        { value: "100+", label: "Competitor Benchmarking Studies" },
      ],
    },
    {
      icon: "target" as const,
      title: "Commodity Compass",
      description:
        "Strategic foresight for inflation forecasting, commodity newsletters, and impact assessment reports so price shocks stop being surprises.",
      tags: ["Impact Assessment Reports", "Inflation Forecasting", "Commodity Newsletter"],
      stats: [
        { value: "1000+", label: "Commodities" },
        { value: "90-96%", label: "Accuracy" },
        { value: "AI", label: "Forecasts" },
      ],
    },
    {
      icon: "supplier" as const,
      title: "Supplier Compass",
      description:
        "Comprehensive intelligence for supplier scouting, supplier risk assessment, supplier benchmarking, and supply chain disruption tracking.",
      tags: [
        "Supplier Scouting",
        "Supplier Risk Assessment",
        "Supply Chain Disruptions",
        "Supplier Benchmarking",
      ],
      stats: [],
    },
    {
      icon: "chart" as const,
      title: "Data Analytics & Automation",
      description:
        "Raw data turned into actionable procurement intelligence spend analytics, complexity reduction programs, and performance dashboards.",
      tags: ["Spend analytics", "Complexity Reduction Program", "Performance Dashboards"],
      stats: [],
    },
  ],
} as const;

/* ----------------------------------------------------- digital solutions */

export const DIGITAL = {
  eyebrow: "Digital Solutions",
  title: "Advanced Tools That Power\nStrategic Sourcing Decisions.",
  description: "Five instruments, oriented around one procurement first approach",
  cards: [
    {
      icon: "crosshair" as const,
      title: "Digital Should Cost Models",
      description: "Break down true product cost, line by line.",
      highlighted: false,
    },
    {
      icon: "trend" as const,
      title: "Commodity Price Database",
      description: "Real-time and historical pricing across commodities.",
      highlighted: false,
    },
    {
      icon: "compass" as const,
      title: "Sourcing Compass",
      description: "The strategic decision layer that ties every tool together.",
      // Center card is the filled-purple variant in the design.
      highlighted: true,
    },
    {
      icon: "drop" as const,
      title: "Sustainability Compass",
      description: "ESG and sustainability risk, built into sourcing choices.",
      highlighted: false,
    },
    {
      icon: "wave" as const,
      title: "Inflation Forecasting",
      description: "See cost pressure before it hits your budget.",
      highlighted: false,
    },
  ],
} as const;

/* ------------------------------------------------------------- platforms */

export const PLATFORMS = {
  eyebrow: "Platforms",
  title: "Two platforms. One procurement\nintelligence layer.",
  description:
    "Whether you need global trade data at the SKU level or an integrated workspace for your whole team, both platforms draw from the same verified intelligence engine.",
  cards: [
    {
      // Near-black card (#161320) with yellow eyebrow.
      eyebrow: "ONE TOOL",
      title: "Procure360 — Global Trade Data Analytics",
      description: "Transforms global trade data into decision-ready procurement intelligence.",
      bullets: [
        "8% average unit price reduction",
        "7% landed-cost reduction",
        "Costs reduced by up to 9%",
        "Outpaces competitors by 4–6%",
      ],
      stats: [
        { value: "20%", label: "Cost savings" },
        { value: "10×", label: "Supplier base expansion" },
      ],
      variant: "dark" as const,
    },
    {
      // Purple card (#543585) with yellow eyebrow.
      eyebrow: "ONE PLATFORM",
      title: "Claight HUB — Integrated Intelligence Suite",
      description:
        "Complete procurement and market intelligence in a single workspace for your team.",
      bullets: [
        "Market, supplier, cost & trade intelligence in one place",
        "AI-powered search across 1M+ data points",
        "Upload documents, get instant insights",
        "Custom dashboards, saved reports, shared intelligence",
      ],
      stats: [
        { value: "3,500+", label: "Industries" },
        { value: "50+", label: "Countries" },
      ],
      variant: "purple" as const,
    },
  ],
} as const;

/* ------------------------------------------------------------- AI engine */

export const AI_ENGINE = {
  chip: "Our Core AI Engine",
  title: "Inrity Our Procurement\nFirst AI Engine",
  description:
    "Inrity is our proprietary AI engine, built specifically for procurement intelligence. Unlike general-purpose AI, it's updated on procurement data, grounded in verified intelligence and expert review.",
  modulesTitle: "5 AI Modules In Procure 360",
  modules: [
    "Resilience",
    "Cost Intelligence",
    "Strategy",
    "Benchmarking",
    "Supplier Intelligence",
  ],
  // 2×2 stat grid on the right card; the 4th cell is the "Powered by" note.
  stats: [
    {
      value: "70B",
      label: "Parameter LLM with RAG",
      description: "Locally deployed, grounded in millions of real-world trade data points.",
    },
    {
      value: "95%+",
      label: "Decision confidence",
      description: "Agentic, instruction-tuned — thinks in layers before it responds, not just fast.",
    },
    {
      value: "92%+",
      label: "Analytical coherence",
      description: "Fully air-gapped, with zero external data exposure.",
    },
  ],
  poweredBy: {
    title: "Powered by",
    subtitle: "Inrity, by Claight",
    description: "The engine behind every Compass and every dashboard.",
  },
} as const;

/* ----------------------------------------------------------- testimonial */

export const TESTIMONIAL = {
  quote: '"Trusted source for global commodity pricing information."',
  author: "-Rod Sherkin, President, ProPurchaser.com Inc.",
} as const;

/* --------------------------------------------------- contact (footer) CTA */

export const CONTACT = {
  eyebrow: "Get In Touch",
  title: "Unlock AI-Driven Savings, Stronger Supplier Relationships, And A Resilient Supply Chain",
  description:
    "Connect with our procurement experts and see the Compass suite, Procure360, and Claight HUB working on your own category data.",
  phone: "+1-307-363-1045",
  email: "sales@procurementresource.com",
  websites: [
    { label: "www.procurementresource.com", href: "https://www.procurementresource.com" },
    { label: "www.claight.com", href: "https://www.claight.com" },
  ],
  form: {
    title: "Contact Us",
    subtitle:
      "We'd love to hear from you. Please fill out the form below and we'll get back to you shortly.",
    submitLabel: "Send message",
    disclaimer: "By submitting, you agree to be contacted regarding your inquiry.",
  },
} as const;

/* --------------------------------------------------------- contact modal */

// "Book a demo" opens this modal (Figma frame 2 shows it over a dimmed hero).
export const CONTACT_MODAL = {
  title: "Contact Us",
  subtitle: "We'll get back to you in less than 24 hours.",
  submitLabel: "Send Message",
  requiredNote: "* Required fields",
} as const;
