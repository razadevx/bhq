export interface CaseStudyItem {
  id: string;
  slug: string;
  brand: string;
  headline: string;
  industry: string;
  platforms: string[];
  highlightMetric: string;
  metricLabel: string;
  service: string;
  resultsHighlights: string[];
  aboutBrand: string;
  challenge: string;
  strategy: string;
  whatWeDid: string[];
  results: string;
  clientQuote?: {
    text: string;
    author: string;
    role: string;
  };
  servicesDelivered: string[];
}

export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  {
    id: "talbeena-wears",
    slug: "talbeena-wears",
    brand: "Talbeena Wears",
    headline: "How Talbeena Wears Crossed PKR 3 Crore in Online Sales",
    industry: "Kids Fashion / E-commerce",
    platforms: ["Meta Ads", "Google Ads", "Shopify"],
    highlightMetric: "PKR 3 Crore+",
    metricLabel: "Online Sales Generated",
    service: "Meta Ads · Google Ads · Creative Production · Shopify Store · Influencer Marketing",
    resultsHighlights: [
      "PKR 3 Crore+ in sales generated",
      "Monthly orders doubled",
      "One of BHQ's longest-running performance partnerships",
    ],
    aboutBrand:
      "Talbeena Wears is an online kids clothing brand selling collections through its Shopify store across Pakistan.",
    challenge:
      "Kids wear & fashion buyers scroll fast and compare a lot. Talbeena needed ads that could show many products at once, bring back visitors who didn't buy, and keep sales steady between collection launches.",
    strategy:
      "We built a full-funnel Meta Ads system. New audiences saw product videos and catalog ads, website visitors saw retargeting ads with the exact products they viewed, and past buyers got new-collection offers. We tested fresh creatives every month so ads never felt old.",
    whatWeDid: [
      "Set up catalog and dynamic product ads on Meta",
      "Built retargeting for viewers, cart abandoners and past buyers",
      "Produced product shoots, reels and influencer content",
      "Redesigned and optimized the Shopify store for a smoother checkout",
      "Ran Google Ads to capture people searching for the brand and its products",
    ],
    results:
      "Online sales grew past PKR 3 crore, and monthly orders doubled. Talbeena now has a sales system that scales with every new collection.",
    clientQuote: {
      text:
        "BHQ has played a big part in growing Talbeena Wears online. From the store to the ads to the creatives, they handle everything properly and keep pushing for better results. Our sales numbers speak for themselves.",
      author: "Awais Lagari",
      role: "Talbeena Wears",
    },
    servicesDelivered: [
      "Meta Ads",
      "Google Ads",
      "Creative Production",
      "Influencer Marketing",
      "Shopify Development",
    ],
  },
  {
    id: "ashraf-naturals",
    slug: "ashraf-naturals",
    brand: "Ashraf Naturals",
    headline: "PKR 1 Crore in One Month for a Natural Wellness Brand",
    industry: "Health and Wellness",
    platforms: ["Meta Ads (Facebook and Instagram)"],
    highlightMetric: "PKR 1 Crore",
    metricLabel: "Monthly Sales Milestone",
    service: "Meta Ads · Product Positioning · UGC and Video Content · Sales Campaigns",
    resultsHighlights: [
      "PKR 1 Crore in sales in a single month",
      "38% lower cost per order",
      "Delivery to 40+ cities across Pakistan",
    ],
    aboutBrand:
      "Ashraf Naturals sells Shilajit and other natural health products to customers across Pakistan.",
    challenge:
      "Wellness buyers are careful. They want proof that a product is pure and that it works. The brand needed to build trust quickly and turn that trust into orders, at a cost that stayed profitable as spend grew.",
    strategy:
      "We positioned the products around purity, tradition and real results. Our ads showed the product clearly, explained the benefits in plain language and used real customer-style UGC reels to build trust. A structured funnel moved people from first view to purchase.",
    whatWeDid: [
      "Built product positioning and key messages for Shilajit and other products",
      "Produced UGC reels and product-focused video ads",
      "Ran prospecting, retargeting and offer campaigns on Meta",
      "Tested hooks, angles and offers every week to lower the cost per order",
      "Expanded targeting city by city as results stayed strong",
    ],
    results:
      "The brand reached PKR 1 crore in monthly sales, cut its cost per order by 38% and now delivers to more than 40 cities across Pakistan.",
    clientQuote: {
      text:
        "BHQ understood our products from day one. Their video ads and content built real trust with our customers, and our sales grew month after month. What I value most is how open they are with reporting. We always know where our money is going.",
      author: "Zuhair Ashraf",
      role: "Ashraf Naturals",
    },
    servicesDelivered: [
      "Meta Ads",
      "Product Positioning",
      "UGC and Video Production",
      "Sales Campaigns",
    ],
  },
  {
    id: "atomic-muscles",
    slug: "atomic-muscles",
    brand: "Atomic Muscles",
    headline: "4.1x ROAS in 90 Days for a Sports Nutrition Brand",
    industry: "Fitness and Sports Nutrition",
    platforms: ["Meta Ads", "Shopify"],
    highlightMetric: "4.1x ROAS",
    metricLabel: "Return on Ad Spend in 90 Days",
    service: "Meta Ads · Tracking Setup (CAPI) · UGC Scripts · Creative Testing · Retargeting",
    resultsHighlights: [
      "4.1x ROAS within 90 days",
      "Server-side tracking for accurate data",
      "Steady month-on-month sales growth",
    ],
    aboutBrand:
      "Atomic Muscles sells supplements and sports nutrition products to gym-goers and athletes across Pakistan.",
    challenge:
      "The supplement market is crowded, and customers compare prices and brands closely. Tracking gaps also made it hard to see which ads were really driving sales.",
    strategy:
      "We fixed tracking first, so every decision was based on real sales data. Then we rebuilt the creatives around strong hooks, real results and clear offers, and built retargeting in several steps to turn interest into orders.",
    whatWeDid: [
      "Set up Meta Conversions API (CAPI) for server-side tracking",
      "Wrote UGC scripts and produced fresh ad creatives",
      "Ran weekly creative tests to find winning hooks and angles",
      "Built multi-step retargeting for viewers, cart abandoners and repeat buyers",
    ],
    results:
      "Campaigns reached 4.1x ROAS within 90 days, and sales continue to grow month after month.",
    clientQuote: {
      text:
        "The BHQ team knows performance marketing. Their creative testing and campaign management have delivered strong results for Atomic Muscles. They feel like part of our own team.",
      author: "Sadaqat Zia",
      role: "Atomic Muscles",
    },
    servicesDelivered: [
      "Meta Ads",
      "Tracking Setup (CAPI)",
      "UGC Scripts",
      "Creative Testing",
      "Retargeting",
    ],
  },
  {
    id: "jadenos-jewellery",
    slug: "jadenos-jewellery",
    brand: "Jadenos Jewellery",
    headline: "Profitable Google Ads for a Jewellery Brand",
    industry: "Jewellery",
    platforms: ["Google Ads", "Meta Ads"],
    highlightMetric: "Profitable",
    metricLabel: "Consistent Monthly Returns",
    service: "Google Ads · Meta Ads · Product Photography · Ad Creatives",
    resultsHighlights: [
      "Consistently profitable ad campaigns month after month",
      "High-intent buyer acquisition on Google Search & Shopping",
      "Premium social proof on Meta retargeting",
    ],
    aboutBrand:
      "Jadenos Jewellery offers jewellery pieces to customers across Pakistan.",
    challenge:
      "Jewellery is a high-value purchase. Customers need to trust the brand and see the product clearly before they buy, and ad costs can rise fast in this category.",
    strategy:
      "We focused on buyers who were already searching for jewellery on Google, and backed this with premium product visuals on Meta to build trust and bring visitors back.",
    whatWeDid: [
      "Built and managed Google Search and Shopping campaigns",
      "Produced premium product photos and ad creatives",
      "Ran Meta retargeting for website visitors",
      "Optimized bids and keywords for profit, not just clicks",
    ],
    results:
      "Jadenos Jewellery's campaigns have stayed consistently profitable, month after month.",
    servicesDelivered: [
      "Google Ads",
      "Meta Ads",
      "Product Photography",
      "Ad Creatives",
    ],
  },
  {
    id: "herbicure-naturals",
    slug: "herbicure-naturals",
    brand: "Herbicure Naturals",
    headline: "3x Instagram Reach for a Herbal Haircare and Skincare Brand",
    industry: "Haircare and Skincare",
    platforms: ["Instagram", "Facebook", "Meta Ads", "Shopify"],
    highlightMetric: "3x Reach",
    metricLabel: "Organic Instagram Growth",
    service: "Branding · Social Media Management · Reels Production · Performance Marketing",
    resultsHighlights: [
      "Instagram reach grew 3x",
      "Consistent, professional social presence",
      "Reel-first content plan converted into direct sales",
    ],
    aboutBrand:
      "Herbicure Naturals makes herbal haircare and skincare products.",
    challenge:
      "The brand had good products but a weak online presence. Its page needed a fresh look and content that showed why herbal care works.",
    strategy:
      "We refreshed the brand's visual identity and moved to a reel-first content plan, with simple educational videos, product demos and before-and-after style content.",
    whatWeDid: [
      "Rebranded the social media look and feel",
      "Built a monthly content calendar focused on reels",
      "Produced and edited reels and product content",
      "Ran Meta Ads to turn new reach into sales",
    ],
    results:
      "Instagram reach grew 3x, and the brand now has a consistent, professional presence that supports its sales.",
    clientQuote: {
      text:
        "Working with BHQ has been a great experience. They gave our brand a fresh look and a clear content plan, and our page is now growing and getting the right kind of attention. The team is responsive and always ready with new ideas.",
      author: "Mushtaq Ahmed",
      role: "Herbicure Naturals",
    },
    servicesDelivered: [
      "Branding",
      "Social Media Management",
      "Reels Production",
      "Performance Marketing",
    ],
  },
  {
    id: "zamal-jewels",
    slug: "zamal-jewels",
    brand: "Zamal Jewels",
    headline: "Building a Luxury Jewellery Brand on Instagram",
    industry: "Premium Jewellery",
    platforms: ["Instagram", "Facebook"],
    highlightMetric: "+280%",
    metricLabel: "Video Views & Reach",
    service: "Social Media Management · Reels and Video Production · Content Strategy",
    resultsHighlights: [
      "Strong growth in video views and reach",
      "Consistent luxury content style and brand elevation",
      "High-engagement Instagram community built",
    ],
    aboutBrand: "Zamal Jewels is a luxury jewellery brand in Pakistan.",
    challenge:
      "A luxury brand needs a social media presence that looks as premium as its jewellery, and content that people stop to watch.",
    strategy:
      "We created a consistent luxury content style, with rich close-up reels, elegant styling and a regular posting plan.",
    whatWeDid: [
      "Planned a monthly content calendar",
      "Produced premium reels and product videos",
      "Managed the Instagram and Facebook pages",
    ],
    results:
      "The brand gained strong video views and reach, and its page now reflects a true luxury image.",
    servicesDelivered: [
      "Social Media Management",
      "Reels and Video Production",
      "Content Strategy",
    ],
  },
  {
    id: "bay-bacha",
    slug: "bay-bacha",
    brand: "Bay Bacha",
    headline: "Growing a Kids Wear Brand From the First Month",
    industry: "Kids Wear",
    platforms: ["Meta Ads", "Instagram"],
    highlightMetric: "Fast Scale",
    metricLabel: "Immediate First-Month Performance",
    service: "Meta Ads · Social Media Management · Creative Production",
    resultsHighlights: [
      "Strong performance from the first months of launch",
      "High parent engagement on targeted ads",
      "Scalable customer acquisition foundation established",
    ],
    aboutBrand: "Bay Bacha is a kids clothing brand.",
    challenge:
      "Kids wear is bought by parents, who look for quality, comfort and value. The brand needed to reach the right parents and build trust quickly.",
    strategy:
      "We built targeted ads and content made for parents, showing the clothes on real kids, the fabric up close and clear prices.",
    whatWeDid: [
      "Set up and managed Meta Ads campaigns",
      "Created product content and reels",
      "Managed the brand's social media",
    ],
    results:
      "Bay Bacha is one of our newer partners, and the account has performed well from the first months.",
    servicesDelivered: [
      "Meta Ads",
      "Social Media Management",
      "Creative Production",
    ],
  },
];
