export interface ServiceItem {
  id: string;
  slug: string;
  num: string;
  tag: string;
  title: string;
  summary: string;
  body: string;
  included: string[];
  problems: string;
  howWeDoIt: { step: string; title: string; desc: string }[];
  whatYouGet: string;
  ctaText: string;
  pills: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "performance-marketing",
    slug: "performance-marketing",
    num: "01",
    tag: "01 / 07",
    title: "Performance Marketing",
    summary: "Paid ads on Meta, Google and TikTok that bring sales, not just likes.",
    body: "Every rupee of ad spend, accountable. We run Meta, Google and TikTok ads like it's our own money — testing creatives weekly, cutting what doesn't sell and scaling what does. You get lower cost per customer and a ROAS you can actually see.",
    pills: [
      "Meta Ads (Facebook & Instagram)",
      "Google Ads & Performance Max",
      "TikTok Ads",
      "Retargeting Campaigns",
      "Lead Generation Campaigns",
      "E-commerce Sales Campaigns",
      "Pixel, CAPI & GA4 Tracking",
      "Weekly & Monthly Reports",
    ],
    included: [
      "Meta Ads (Facebook and Instagram)",
      "Google Ads (Search, Shopping, Performance Max, YouTube)",
      "TikTok Ads",
      "Retargeting campaigns",
      "Lead generation campaigns",
      "E-commerce sales campaigns",
      "Meta Pixel, Conversions API (CAPI) and GA4 tracking setup",
      "Weekly and monthly performance reports",
    ],
    problems:
      "Ads that spend money but don't sell. High cost per order. Campaigns that stop working when you increase the budget. Not knowing which ad is actually making money.",
    howWeDoIt: [
      {
        step: "01",
        title: "Audit",
        desc: "We check your ad account, tracking and past results to find what's working and what's wasting money.",
      },
      {
        step: "02",
        title: "Set up tracking",
        desc: "We make sure every sale and lead is tracked correctly with Conversions API and GA4, so decisions are based on real data.",
      },
      {
        step: "03",
        title: "Plan and launch",
        desc: "We build campaigns for each stage: new customers, people who visited your site, and past buyers.",
      },
      {
        step: "04",
        title: "Test creatives",
        desc: "We test different videos, images and messages to find the ones that sell best.",
      },
      {
        step: "05",
        title: "Optimize and scale",
        desc: "We cut what doesn't work, put more budget on what does, and grow spend step by step.",
      },
    ],
    whatYouGet:
      "More sales from the same budget, a lower cost per order, and clear reports on ROAS, cost per purchase and revenue.",
    ctaText: "Get a Free Ads Audit",
  },
  {
    id: "social-media-management",
    slug: "social-media-management",
    num: "02",
    tag: "02 / 07",
    title: "Social Media Management",
    summary:
      "A consistent, on-brand presence that builds trust and keeps your audience engaged.",
    body: "Stay top of mind — and top of feed. Consistent, on-brand content across Instagram, Facebook, TikTok and LinkedIn, backed by a strategic content calendar, community management and monthly reporting.",
    pills: [
      "Social media strategy",
      "Monthly content calendars",
      "Post design & caption writing",
      "Instagram, Facebook & TikTok management",
      "Community management",
      "Organic growth strategy",
      "Monthly insights reports",
    ],
    included: [
      "Social media strategy",
      "Monthly content calendars",
      "Post design and caption writing",
      "Instagram, Facebook and TikTok management",
      "Community management (comments and messages)",
      "Organic growth strategy",
      "Monthly insights reports",
    ],
    problems:
      "Posting with no plan. Pages that look outdated or inconsistent. Low reach and engagement. No time to manage social media yourself.",
    howWeDoIt: [
      {
        step: "01",
        title: "Research & Audit",
        desc: "We start by understanding your brand, audience and competitors to uncover content gaps.",
      },
      {
        step: "02",
        title: "Monthly Content Planning",
        desc: "We create a monthly calendar mixing product showcases, reels, educational content and promotional offers.",
      },
      {
        step: "03",
        title: "Review & Approval",
        desc: "You approve all visuals, copy and schedules inside the BHQ client portal before anything goes live.",
      },
      {
        step: "04",
        title: "Publishing & Community",
        desc: "We post on schedule, reply to comments and direct messages, keeping your audience engaged.",
      },
      {
        step: "05",
        title: "Insights & Iteration",
        desc: "Monthly reports analyzing top-performing posts, follower growth, and conversion touchpoints.",
      },
    ],
    whatYouGet:
      "A professional page that reflects your brand, steady growth in reach and followers, and content that supports your sales.",
    ctaText: "Plan My Content",
  },
  {
    id: "creative-production",
    slug: "creative-production",
    num: "03",
    tag: "03 / 07",
    title: "Creative Production & UGC",
    summary: "Videos, reels and photos made to stop the scroll and sell your product.",
    body: "Thumb-stopping content, made to sell. Your ads are only as good as your creative. Our in-house team shoots UGC videos, product photography and reels engineered for the first three seconds — and the checkout.",
    pills: [
      "Professional videography & editing",
      "Reels & short-form content",
      "Product photography",
      "Commercial & brand shoots",
      "UGC (user-generated content) videos",
      "Influencer-led content",
      "Drone & corporate shoots",
    ],
    included: [
      "Professional videography and video editing",
      "Reels and short-form content",
      "Product photography",
      "Commercial and brand shoots",
      "UGC (user-generated content) videos",
      "Influencer-led content",
      "Drone and corporate shoots",
    ],
    problems:
      "Ads that look like everyone else's. Low-quality photos that make products look cheap. Not enough content to keep ads fresh.",
    howWeDoIt: [
      {
        step: "01",
        title: "Brief & Script",
        desc: "Every shoot starts with a creative brief and a script. We plan hooks, angles and shots based on ad performance data, not just aesthetics.",
      },
      {
        step: "02",
        title: "Production & Shoot",
        desc: "Our production studio handles talent, lighting, cameras, sets and product styling in-house.",
      },
      {
        step: "03",
        title: "Editing & Post-Production",
        desc: "Fast cuts, captions, sound design, color grading, and aspect ratio formatting for Meta, TikTok, and YouTube.",
      },
      {
        step: "04",
        title: "Testing Variations",
        desc: "We generate multiple hook and CTA variants to test against cold audiences in paid campaigns.",
      },
    ],
    whatYouGet:
      "A steady supply of high-quality content that's ready for ads, social media and your website.",
    ctaText: "Book a Shoot",
  },
  {
    id: "graphic-design-and-branding",
    slug: "graphic-design-and-branding",
    num: "04",
    tag: "04 / 07",
    title: "Graphic Design and Branding",
    summary:
      "A clear, memorable brand identity and designs that work across every platform.",
    body: "Be the brand people pick — even when you're not the cheapest. We define who you are, who you're for and why you win, then turn it into a name, logo, visual identity and voice that sticks across packaging, digital, and print.",
    pills: [
      "Brand strategy & positioning",
      "Logo and visual identity",
      "Brand guidelines & typography",
      "Social media creatives",
      "Ad creatives & campaign designs",
      "Product graphics & packaging",
      "Marketing collateral",
    ],
    included: [
      "Brand strategy and positioning",
      "Logo and visual identity",
      "Brand guidelines",
      "Social media creatives",
      "Ad creatives and campaign designs",
      "Product graphics and promotional designs",
      "Marketing collateral (flyers, catalogues, packaging)",
    ],
    problems:
      "A brand that looks unprofessional or confusing. Designs that change from post to post. A brand that doesn't stand out from competitors.",
    howWeDoIt: [
      {
        step: "01",
        title: "Discovery & Market Research",
        desc: "We research your market and competitors, defining what makes your brand genuinely distinct.",
      },
      {
        step: "02",
        title: "Identity Design",
        desc: "We craft logos, color schemes, font hierarchies and visual systems that embody your market edge.",
      },
      {
        step: "03",
        title: "Brand Guidelines",
        desc: "We compile comprehensive brand books so internal teams and external partners maintain complete consistency.",
      },
      {
        step: "04",
        title: "Collateral Rollout",
        desc: "From social media templates to product packaging, boxes, cards and flyers, we deliver print and digital ready assets.",
      },
    ],
    whatYouGet:
      "A strong, consistent brand that customers remember, trust and advocate for.",
    ctaText: "Build My Brand",
  },
  {
    id: "influencer-marketing",
    slug: "influencer-marketing",
    num: "05",
    tag: "05 / 07",
    title: "Influencer Marketing",
    summary: "The right influencers, the right message and results you can track.",
    body: "Influencer marketing that actually moves inventory. We match your brand with creators whose followers match your buyer persona, negotiate contracts, write direct-response briefs, and repurpose top creator content into high-ROAS paid ads.",
    pills: [
      "Influencer research & shortlisting",
      "Outreach & deal management",
      "Content briefs & scripts",
      "Content review & approval",
      "Campaign execution",
      "Performance tracking & reporting",
      "Whitelisting & paid ads reuse",
    ],
    included: [
      "Influencer research and shortlisting",
      "Outreach and deal management",
      "Content briefs and scripts",
      "Content review and approval",
      "Campaign execution",
      "Performance tracking and reporting",
    ],
    problems:
      "Paying influencers who don't bring sales. Finding influencers whose audience doesn't match your customers. Content that doesn't match your brand.",
    howWeDoIt: [
      {
        step: "01",
        title: "Audience-Fit Shortlisting",
        desc: "We vet creators based on real engagement, comment sentiment, and audience demographics, not vanity follower numbers.",
      },
      {
        step: "02",
        title: "Briefs & Guardrails",
        desc: "We write conversion-focused creative briefs and scripts that allow authentic creator voice while hitting your sales points.",
      },
      {
        step: "03",
        title: "Approval & Coordination",
        desc: "We manage contracts, sample delivery, and review content before it goes live to ensure compliance.",
      },
      {
        step: "04",
        title: "Attribution & Amplification",
        desc: "We track sales through custom discount codes and UTMs, taking winning creator reels into paid Meta & TikTok campaigns.",
      },
    ],
    whatYouGet:
      "Trusted voices talking about your brand, and content that keeps working in your ads for months.",
    ctaText: "Start an Influencer Campaign",
  },
  {
    id: "shopify-and-website-development",
    slug: "shopify-and-website-development",
    num: "06",
    tag: "06 / 07",
    title: "Shopify and Website Development",
    summary:
      "Fast, easy-to-use websites and Shopify stores built to turn visitors into buyers.",
    body: "A store that sells while you sleep. Fast, mobile-first Shopify stores and custom websites built around one objective: turning visitors into paying buyers. Clean design, instant checkout, zero friction.",
    pills: [
      "Shopify store development & redesign",
      "Custom website development",
      "Landing pages for campaigns",
      "Product page optimization",
      "Speed optimization",
      "Conversion rate optimization (CRO)",
      "Payment gateway integration",
    ],
    included: [
      "Shopify store development and redesign",
      "Custom website development",
      "Landing pages for campaigns",
      "Product page optimization",
      "Speed optimization",
      "Conversion rate optimization (CRO)",
    ],
    problems:
      "Visitors who leave without buying. Slow websites. Confusing checkout. A store that doesn't look as good as the products.",
    howWeDoIt: [
      {
        step: "01",
        title: "User Journey Mapping",
        desc: "We plan the store around your customer's buying journey: clear product benefit hierarchies, simple navigation, and instant trust proof.",
      },
      {
        step: "02",
        title: "Speed & Mobile First",
        desc: "Over 85% of traffic in Pakistan is mobile. We optimize images, scripts, and layouts for sub-2.5 second loads on cellular data.",
      },
      {
        step: "03",
        title: "Frictionless Checkout",
        desc: "Streamlined single-page checkout, 1-click WhatsApp order buttons, and cash-on-delivery tracking setup.",
      },
      {
        step: "04",
        title: "Continuous CRO",
        desc: "After launch, we analyze heatmaps and session recordings to fix drop-offs and incrementally lift conversion rates.",
      },
    ],
    whatYouGet:
      "A store that looks professional, loads fast and sells more of the traffic you already pay for.",
    ctaText: "Get a Website Quote",
  },
  {
    id: "seo-and-digital-strategy",
    slug: "seo-and-digital-strategy",
    num: "07",
    tag: "07 / 07",
    title: "SEO and Digital Strategy",
    summary: "Get found on Google and build a long-term plan for growth.",
    body: "Get found by customers already searching to buy. We help your website rank on Google for the high-intent keywords that drive sales — organic traffic that keeps compounding month after month without paying for every click.",
    pills: [
      "Keyword research & intent mapping",
      "On-page & technical SEO",
      "SEO content writing",
      "E-commerce & local SEO",
      "Competitor analysis",
      "Digital marketing consultation",
      "Google Search Console & GA4 audit",
    ],
    included: [
      "Keyword research",
      "On-page and technical SEO",
      "SEO content writing",
      "E-commerce and local SEO",
      "Competitor analysis",
      "Digital marketing consultation",
    ],
    problems:
      "Customers can't find you on Google. Competitors rank above you. Too much dependence on paid ads.",
    howWeDoIt: [
      {
        step: "01",
        title: "Commercial Keyword Research",
        desc: "We identify the exact search terms buyers use when looking for your products and services.",
      },
      {
        step: "02",
        title: "Technical Site Health",
        desc: "We fix crawl errors, schema markup, broken links, sitemaps, and core web vitals for maximum Google visibility.",
      },
      {
        step: "03",
        title: "Content & Collection Optimization",
        desc: "We optimize product and category pages with rich metadata, search-friendly descriptions, and blog guides.",
      },
      {
        step: "04",
        title: "Full Digital Plan",
        desc: "We build a synchronized 6–12 month strategy ensuring SEO, paid ads, and social channels reinforce each other.",
      },
    ],
    whatYouGet:
      "More free traffic from Google, less dependence on ads, and a clear plan for the next 6–12 months.",
    ctaText: "Get a Free SEO Check",
  },
];
