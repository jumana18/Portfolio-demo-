import type {
  CaseStudyData,
  ExpandedService,
  CreativeContentItem,
  ProcessStep7,
  KpiExplanation
} from '@/types/portfolio';

export const MARKETER_NAME = "Alex Rivers";

// 8 Dedicated Services (01 to 08)
export const DEDICATED_SERVICES: ExpandedService[] = [
  {
    number: "01",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    description: "Building consistent, engaging, and strategic social media presence across core brand platforms.",
    whatIsIncluded: [
      "Platform voice & visual identity alignment",
      "Monthly content scheduling & calendar management",
      "Community engagement & comment response workflows",
      "Hashtag & keyword discovery matrix",
      "Monthly qualitative & quantitative performance reviews"
    ],
    idealFor: "Brands seeking to transition from random posting to a structured, professional daily social presence.",
    iconName: "Share2",
    tag: "Core Social"
  },
  {
    number: "02",
    slug: "content-strategy",
    title: "Content Strategy",
    description: "Planning content around audience needs, brand positioning, and measurable business objectives.",
    whatIsIncluded: [
      "Audience persona definition & pain point mapping",
      "3-tier content bucket matrix (Awareness, Authority, Action)",
      "Storytelling frameworks & copy tone guidelines",
      "Visual content asset direction & moodboarding",
      "Content repurposing workflows across channels"
    ],
    idealFor: "Businesses looking to build strategic authority and turn attention into audience trust.",
    iconName: "FileText",
    tag: "Strategy Pillar"
  },
  {
    number: "03",
    slug: "instagram-marketing",
    title: "Instagram Marketing",
    description: "Creating high-aesthetic visual feeds, engaging Reel formats, and interactive Story campaigns.",
    whatIsIncluded: [
      "Grid aesthetic design & layout pacing",
      "Short-form Reel concept creation & scriptwriting",
      "Interactive Story campaigns & sticker engagement",
      "Bio optimization & custom highlight icons",
      "Explore page hashtag strategy & reach optimization"
    ],
    idealFor: "Lifestyle, consumer, and visual brands targeting highly engaged Instagram audiences.",
    iconName: "Instagram",
    tag: "Visual Growth"
  },
  {
    number: "04",
    slug: "meta-ads",
    title: "Meta Advertising",
    description: "Building targeted Facebook and Instagram ad campaigns for awareness, traffic, and lead generation.",
    whatIsIncluded: [
      "Full account structure & campaign setup",
      "Custom & lookalike audience targeting build",
      "Ad creative copywriting & visual design concepting",
      "Meta Pixel & Conversions API integration",
      "A/B creative testing & ad spend allocation"
    ],
    idealFor: "Companies ready to deploy paid budget to acquire qualified leads and prospective customers.",
    iconName: "Target",
    tag: "Paid Acquisition"
  },
  {
    number: "05",
    slug: "google-ads",
    title: "Google Advertising",
    description: "Building search-focused campaigns designed around active user search intent.",
    whatIsIncluded: [
      "High-intent keyword research & grouping",
      "Responsive Search Ads (RSA) copy construction",
      "Ad extensions (sitelinks, callouts, call assets)",
      "Negative keyword audit & filtering lists",
      "Conversion action tracking & bidding optimization"
    ],
    idealFor: "Businesses wanting to capture potential clients actively searching for specific solutions.",
    iconName: "Search",
    tag: "Intent Search"
  },
  {
    number: "06",
    slug: "seo",
    title: "SEO (Search Engine Optimization)",
    description: "Improving online search visibility through practical on-page optimization and structure.",
    whatIsIncluded: [
      "On-page title tag & meta description optimization",
      "Heading hierarchy (H1-H4) & content structure audit",
      "Local SEO & Google Business Profile optimization",
      "Keyword research & search intent mapping",
      "Technical search indexing recommendations"
    ],
    idealFor: "Brands seeking sustainable, long-term organic visibility on Google.",
    iconName: "TrendingUp",
    tag: "Organic Search"
  },
  {
    number: "07",
    slug: "content-creation",
    title: "Content Creation",
    description: "Designing high-quality visual graphics, carousels, ad concepts, and copywriting assets.",
    whatIsIncluded: [
      "Multi-slide educational carousel graphics",
      "Promotional feed post banners & story templates",
      "Reel cover typography & thumbnail designs",
      "Ad creative variation graphics",
      "Platform-optimized copywriting & captions"
    ],
    idealFor: "Teams with great products needing professional creative assets to stand out visually.",
    iconName: "Palette",
    tag: "Creative Asset"
  },
  {
    number: "08",
    slug: "analytics-reporting",
    title: "Analytics & Reporting",
    description: "Tracking performance data and turning metrics into actionable strategic improvements.",
    whatIsIncluded: [
      "Custom reporting dashboard configuration",
      "Core KPI tracking (Reach, ER, CTR, CPL, ROAS)",
      "Clear monthly performance summaries & insights",
      "Data-backed campaign recommendations",
      "Conversion funnel drop-off analysis"
    ],
    idealFor: "Decision-makers who want transparent data clarity on campaign returns and progress.",
    iconName: "BarChart3",
    tag: "Data Insights"
  }
];

// 3 Detailed Case Studies (Velora, Brew & Bean, FitCore)
export const DETAILED_CASE_STUDIES: CaseStudyData[] = [
  {
    slug: "velora",
    title: "VELORA",
    clientName: "Premium Fashion Brand — Demo Campaign",
    badge: "DEMO CASE STUDY",
    category: "Social Media + Content Strategy",
    shortDescription: "A concept campaign created to demonstrate how a premium fashion brand could build awareness and engagement through Instagram.",
    image: "/images/velora.jpg",
    brand: "Velora Studio — A concept capsule fashion label focused on minimalist luxury, sustainable textiles, and modern tailoring.",
    challenge: "The crowded fashion market makes it difficult for new luxury brands to capture consumer attention without establishing a distinct editorial visual identity and clear narrative authority.",
    overview: "This demo case study illustrates a high-fashion Instagram strategy designed to build aspirational brand perception, drive organic saves, and establish cohesive visual storytelling.",
    objective: "Build top-of-funnel brand awareness, cultivate a design-conscious audience, and test structured styling carousels.",
    targetAudience: "Urban professionals aged 24–42 with an interest in minimalist design, capsule wardrobes, sustainable textiles, and refined aesthetics.",
    strategy: [
      "Establish a 3x3 editorial grid matrix balancing product detail close-ups with lifestyle imagery",
      "Develop 'Capsule Styling' carousels illustrating 1 garment styled across 3 distinct occasions",
      "Implement a 3-tier hashtag matrix targeting niche minimalist fashion communities"
    ],
    contentStrategy: [
      "Pillar 1: Product Craftsmanship (Behind-the-scenes textile sourcing & artisan highlights)",
      "Pillar 2: Styling Utility (Educational carousels showing capsule wardrobe assembly)",
      "Pillar 3: Aspirational Storytelling (Editorial imagery and minimal quote statements)"
    ],
    socialMediaPlan: [
      "Publish 4x weekly feed posts (2 carousels, 1 Reel, 1 single image)",
      "Daily Instagram Stories featuring interactive fabric polls & outfit moodboards",
      "Proactive engagement with aesthetic fashion creators and micro-curators"
    ],
    sampleInstagramPosts: [
      {
        title: "The Autumn Capsule Collection",
        type: "Single Image Editorial",
        caption: "Timeless silhouettes crafted from 100% organic cashmere. Designed for effortless transitions from morning meetings to evening dinners. 🌾 #VeloraStudio #CapsuleWardrobe"
      },
      {
        title: "1 Trench Coat, 3 Ways",
        type: "Educational Carousel (5 Slides)",
        caption: "Swipe to see how to elevate a single outerwear piece across casual weekend, corporate, and evening looks. Save this post for seasonal outfit inspiration! 💡"
      }
    ],
    reelConcepts: [
      {
        hook: "3 minimalist outfit rules to instantly elevate your daily style.",
        visual: "Quick cut edits showing texture close-ups and outfit assembly.",
        audio: "Lo-fi ambient editorial soundtrack."
      },
      {
        hook: "Inside the Velora fabric lab: Sourcing sustainable cashmere.",
        visual: "Soft sunlight studio lighting, showing tactile textile details.",
        audio: "Voiceover explaining ethical garment sourcing."
      }
    ],
    metaAdConcepts: [
      {
        format: "Instagram Reel / Story Ad (9:16 Video)",
        headline: "Refined Luxury. Sustainable Craftsmanship.",
        body: "Discover timeless wardrobe essentials designed for modern living. Explore the Autumn Collection.",
        cta: "Shop Collection"
      },
      {
        format: "Carousel Ad (1:1 Square)",
        headline: "The Modern Wardrobe Blueprint",
        body: "Complimentary worldwide express shipping on orders over $200. Crafted in limited artisan runs.",
        cta: "Explore Velora"
      }
    ],
    kpiFramework: [
      { metric: "Monthly Reach", explanation: "Unique user accounts viewing feed posts and Reels", sampleTarget: "Target Model: +35% MoM Reach" },
      { metric: "Save Rate", explanation: "Percentage of viewers saving styling carousels for later reference", sampleTarget: "Target Model: 5.8% Save Rate" },
      { metric: "Profile Visit Rate", explanation: "Users clicking through to brand profile from feed", sampleTarget: "Target Model: 12.5% Profile Clicks" },
      { metric: "Outbound CTR", explanation: "Click-through rate on link in bio / product stickers", sampleTarget: "Target Model: 2.9% Bio Link CTR" }
    ],
    sampleDashboard: {
      headline: "Sample Fashion Campaign Reporting Dashboard",
      metrics: [
        { name: "Sample Reach", value: "42,500", trend: "+24% Reach" },
        { name: "Sample Save Rate", value: "6.2%", trend: "High Value" },
        { name: "Sample Bio Clicks", value: "1,280", trend: "+15% CTR" },
        { name: "Sample ROAS Model", value: "3.4x", trend: "Target Multiplier" }
      ]
    },
    learnings: [
      "High-save educational styling carousels drive significantly higher organic reach than static promotional photos.",
      "Tactile close-up video content builds immediate trust in garment quality.",
      "Clear, minimal captions align better with luxury brand positioning than overly hyped promotional language."
    ]
  },
  {
    slug: "brew-and-bean",
    title: "BREW & BEAN",
    clientName: "Café Marketing — Demo Campaign",
    badge: "DEMO CASE STUDY",
    category: "Social Media + Local Marketing",
    shortDescription: "A sample local marketing strategy designed to increase neighborhood visibility, engagement and customer cafe visits.",
    image: "/images/brew.jpg",
    brand: "Brew & Bean Roastery — An artisanal neighborhood coffee shop and community roastery serving specialty coffee and fresh pastries.",
    challenge: "Local cafes face intense competition from established chains and need a distinct neighborhood presence to drive mid-week morning and afternoon customer visits.",
    overview: "This demo strategy shows how a local business can combine hyper-local Instagram content, geo-targeted ads, and community incentives to build a loyal customer base.",
    objective: "Increase foot traffic during off-peak hours, grow local Instagram follower engagement, and build Google Maps local search rank.",
    targetAudience: "Neighborhood residents, remote professionals, college students, and coffee enthusiasts living within a 3-mile radius.",
    strategy: [
      "Deploy hyper-local geo-fenced Instagram and Facebook story campaigns",
      "Launch a 'Morning Rituals' short-form video series showcasing barista craftsmanship",
      "Offer trackable digital coupons exclusively via Instagram Stories"
    ],
    contentStrategy: [
      "Pillar 1: Craftsmanship (Single-origin roasting process & latte art clips)",
      "Pillar 2: Community (Spotlighting local regulars and work-from-cafe culture)",
      "Pillar 3: Local Promotions (Time-sensitive morning pastry & coffee combo offers)"
    ],
    socialMediaPlan: [
      "Daily morning Instagram Stories (7:30 AM) featuring daily roasts & pastry specials",
      "3x weekly Reel videos showing espresso extraction and cafe atmosphere",
      "Google Business Profile weekly post updates for local search optimization"
    ],
    sampleInstagramPosts: [
      {
        title: "Morning Rituals at Main Street",
        type: "Instagram Reel",
        caption: "Freshly roasted single-origin Ethiopian espresso pouring now. Pair your cup with an almond croissant baked in-house every morning. ☕🥐 #BrewAndBean #LocalCoffee"
      },
      {
        title: "Work From Our Cafe",
        type: "Feed Carousel",
        caption: "Fast Wi-Fi, abundant power outlets, and endless specialty roasts. Your ideal remote work desk is waiting at Brew & Bean. 💻☕"
      }
    ],
    reelConcepts: [
      {
        hook: "How to pour perfect latte art in 15 seconds.",
        visual: "High-speed barista pour footage with smooth sound design.",
        audio: "Satisfying coffee machine sound effects."
      },
      {
        hook: "3 reasons local roasting tastes 10x better than chain coffee.",
        visual: "Roasting machine bean color transformation footage.",
        audio: "Voiceover detailing roasting temperature precision."
      }
    ],
    metaAdConcepts: [
      {
        format: "Hyper-Local Geo Story Ad (1.5 Mile Radius)",
        headline: "Your Morning Coffee Upgrade ☕",
        body: "Show this story at the register for 20% off your first handcrafted drink at Brew & Bean.",
        cta: "Get Directions"
      },
      {
        format: "Feed Carousel Ad",
        headline: "Artisanal Coffee & Fresh Pastries",
        body: "Located on Main Street. Enjoy single-origin specialty coffees roasted right in front of you.",
        cta: "Visit Cafe"
      }
    ],
    kpiFramework: [
      { metric: "Local Radius Reach", explanation: "Unique local residents within 3 miles reached by ads", sampleTarget: "Target Model: 15,000+ Local Reach/Wk" },
      { metric: "Story Sticker Taps", explanation: "User interactions on direction stickers & menu links", sampleTarget: "Target Model: 8.5% Sticker Tap Rate" },
      { metric: "Offer Redemptions", explanation: "Tracked promotional code redemptions at POS", sampleTarget: "Target Model: 40-60 Redemptions/Campaign" },
      { metric: "Google Search Clicks", explanation: "Direction requests & call clicks from local profile", sampleTarget: "Target Model: +30% Local Search Views" }
    ],
    sampleDashboard: {
      headline: "Sample Cafe Local Marketing Reporting Dashboard",
      metrics: [
        { name: "Sample Local Reach", value: "18,400", trend: "+30% Local Reach" },
        { name: "Sample Offer Taps", value: "320", trend: "High Engagement" },
        { name: "Sample Redemptions", value: "54 Redemptions", trend: "Tracked at POS" },
        { name: "Sample Local Rank", value: "#1 Local Roaster", trend: "Google Maps" }
      ]
    },
    learnings: [
      "Time-sensitive morning Instagram Stories (7:00 - 8:30 AM) generate the highest direct foot traffic response.",
      "Behind-the-counter barista video content builds personal community warmth that chains cannot replicate.",
      "Geo-targeted local ads with simple location incentives have low CPC costs."
    ]
  },
  {
    slug: "fitcore",
    title: "FITCORE",
    clientName: "Fitness Brand — Demo Campaign",
    badge: "DEMO CASE STUDY",
    category: "Social Media + Paid Ads",
    shortDescription: "A sample campaign concept combining organic workout content and paid Meta lead acquisition to generate challenge signups.",
    image: "/images/fitcore.jpg",
    brand: "FitCore Performance — A high-energy workout program and athletic activewear concept designed for strength and athletic conditioning.",
    challenge: "Fitness programs struggle with high customer acquisition costs (CAC) unless organic workout content actively nurtures trust before launching paid conversion ads.",
    overview: "This demo case study details a dual-funnel strategy pairing instructional Instagram Reels with targeted Meta lead generation campaigns.",
    objective: "Generate low-cost qualified leads for a 14-day fitness challenge while growing organic social audience retention.",
    targetAudience: "Fitness enthusiasts aged 20–38 interested in athletic conditioning, structured training programs, and motivational fitness content.",
    strategy: [
      "Build a dual-funnel marketing architecture: Organic exercise breakdown Reels + Paid Meta lead ads",
      "A/B test ad formats (Dynamic exercise montage vs. Trainer voiceover vs. Transformation breakdowns)",
      "Retarget users who watched >50% of organic video content with direct challenge offer ads"
    ],
    contentStrategy: [
      "Pillar 1: Exercise Technique (Step-by-step form breakdown Reels)",
      "Pillar 2: Motivation & Mindset (High-energy athlete workout clips)",
      "Pillar 3: Lead Magnet Conversion (Free 14-day training blueprint downloads)"
    ],
    socialMediaPlan: [
      "3x weekly form tutorial Reels on Instagram & TikTok",
      "Static carousel graphics highlighting training program modules",
      "Daily Instagram Stories featuring workout Q&As and member motivation"
    ],
    sampleInstagramPosts: [
      {
        title: "Master The Barbell Squat Form",
        type: "Instructional Reel",
        caption: "Fix your squat depth and protect your knees with these 3 biomechanical cues. Save this form guide for your next leg day! 🏋️‍♂️ #FitCore #WorkoutTips"
      },
      {
        title: "14-Day Athletic Challenge",
        type: "Lead Gen Promo Post",
        caption: "Ready to take your fitness to the next level? Claim your free 14-day athlete training guide. Tap the link in bio to download instantly! 🔥"
      }
    ],
    reelConcepts: [
      {
        hook: "Stop doing deadlifts like this if you want to avoid back pain.",
        visual: "Side-by-side incorrect vs. correct form demonstration.",
        audio: "Clear instructional trainer voiceover."
      },
      {
        hook: "5-minute athletic mobility routine before heavy lifting.",
        visual: "Dynamic movement clips with exercise names overlaid.",
        audio: "High-tempo workout soundtrack."
      }
    ],
    metaAdConcepts: [
      {
        format: "Meta Instant Lead Form Ad (4:5 Video)",
        headline: "Transform Your Workouts in 14 Days",
        body: "Unlock athlete-tested training modules and custom nutrition blueprints. Download your 14-day free guide today.",
        cta: "Download Free Guide"
      },
      {
        format: "Retargeting Carousel Ad",
        headline: "Ready To Elevate Your Training?",
        body: "Join 1,000+ athletes who upgraded their workout structure with FitCore. Instant digital access.",
        cta: "Claim Challenge Spot"
      }
    ],
    kpiFramework: [
      { metric: "Cost Per Lead (CPL)", explanation: "Acquisition cost per email/phone submission in lead form", sampleTarget: "Target Model: $2.50 - $4.00 CPL" },
      { metric: "Ad CTR", explanation: "Click-through rate from ad impressions to lead form", sampleTarget: "Target Model: 2.5% - 3.8% CTR" },
      { metric: "Form Completion Rate", explanation: "Percentage of users opening lead form who submit details", sampleTarget: "Target Model: 42% Completion Rate" },
      { metric: "Projected ROAS", explanation: "Backend revenue multiplier across challenge upgrades", sampleTarget: "Target Model: 3.5x ROAS" }
    ],
    sampleDashboard: {
      headline: "Sample Fitness Lead Gen Reporting Dashboard",
      metrics: [
        { name: "Sample Leads", value: "248 Leads", trend: "+35% Growth" },
        { name: "Sample Avg CPL", value: "$3.12", trend: "Cost Efficient" },
        { name: "Sample Form CVR", value: "44.2%", trend: "High Conversion" },
        { name: "Sample ROAS", value: "3.8x", trend: "Target Benchmark" }
      ]
    },
    learnings: [
      "Instructional exercise form correction videos generate the highest organic save and share rates in the fitness category.",
      "Native Meta Instant Lead Forms perform with ~30% lower acquisition cost than external web landing pages.",
      "Retargeting engaged video viewers delivers 2x higher lead conversion rates."
    ]
  }
];

// Content Gallery Items for /content route
export const CREATIVE_GALLERY_ITEMS: CreativeContentItem[] = [
  {
    id: "c1",
    title: "Luxury Fashion Editorial",
    category: "Instagram",
    badge: "DEMO CREATIVE",
    image: "/images/velora.jpg",
    typeLabel: "Instagram Feed Post",
    caption: "Minimalist tailoring meets sustainable luxury textiles. Designed for modern living. 🌾 #VeloraStudio #CapsuleWardrobe",
    metrics: { likes: "1,420", saves: "380", shares: "210" }
  },
  {
    id: "c2",
    title: "5 Content Pillars Breakdown",
    category: "Carousel",
    badge: "DEMO CREATIVE",
    image: "/images/hero.jpg",
    typeLabel: "Educational Carousel (5 Slides)",
    caption: "Swipe to learn the 5 strategic content pillars every modern brand needs to build sustainable engagement in 2026. 💡",
    metrics: { likes: "2,980", saves: "940", shares: "480" }
  },
  {
    id: "c3",
    title: "Barista Espresso Extraction",
    category: "Reels",
    badge: "DEMO CREATIVE",
    image: "/images/brew.jpg",
    typeLabel: "Instagram Reel Cover",
    caption: "Watch how we calibrate our single-origin Ethiopian roast every morning at 7 AM. ☕ #BrewAndBean #LocalRoaster",
    metrics: { likes: "3,850", saves: "510", shares: "720" }
  },
  {
    id: "c4",
    title: "Morning Rituals Cafe Story",
    category: "Stories",
    badge: "DEMO CREATIVE",
    image: "/images/brew.jpg",
    typeLabel: "Instagram Story Special",
    caption: "Today's Special: Handcrafted Oat Latte + Fresh Almond Croissant for $8. Tap location sticker for directions! 🥐☕",
    metrics: { likes: "890", saves: "160", shares: "230" }
  },
  {
    id: "c5",
    title: "14-Day Challenge Lead Ad",
    category: "Ads",
    badge: "DEMO CREATIVE",
    image: "/images/fitcore.jpg",
    typeLabel: "Meta Ad Creative",
    caption: "Ready to test your workout potential? Download your free 14-day athlete training guide today. 🏋️‍♂️🔥",
    metrics: { likes: "2,150", saves: "620", shares: "340" }
  },
  {
    id: "c6",
    title: "Capsule Outfit Styling",
    category: "Carousel",
    badge: "DEMO CREATIVE",
    image: "/images/velora.jpg",
    typeLabel: "Styling Carousel",
    caption: "1 Trench Coat, 3 Ways. Swipe to see how to style a single outerwear piece across casual, work, and evening looks. ✨",
    metrics: { likes: "1,840", saves: "720", shares: "310" }
  }
];

// 7 Step Marketing Process (/process)
export const PROCESS_STEPS_7: ProcessStep7[] = [
  {
    number: "01",
    slug: "discover",
    title: "Discover",
    subtitle: "Brand Alignment & Goals",
    explanation: "Deep dive into your brand core identity, value proposition, target customer profiles, and key business growth objectives.",
    deliverables: [
      "Brand discovery questionnaire",
      "Value proposition definition",
      "Marketing goal & KPI benchmark mapping"
    ],
    iconName: "Compass"
  },
  {
    number: "02",
    slug: "research",
    title: "Research",
    subtitle: "Market & Audience Intelligence",
    explanation: "Analyze competitor digital strategies, audience pain points, industry trends, and platform search keyword opportunities.",
    deliverables: [
      "Competitor social & ad audit",
      "Audience demographic & interest profiles",
      "Keyword & topic opportunity matrix"
    ],
    iconName: "Search"
  },
  {
    number: "03",
    slug: "strategy",
    title: "Strategy",
    subtitle: "Campaign Blueprint Creation",
    explanation: "Develop tailored content bucket frameworks, channel distribution plans, ad funnel structures, and publishing schedules.",
    deliverables: [
      "3-tier content bucket matrix",
      "Full-funnel campaign roadmap (Meta / Google / Organic)",
      "Channel posting calendar template"
    ],
    iconName: "Target"
  },
  {
    number: "04",
    slug: "create",
    title: "Create",
    subtitle: "Asset & Copy Production",
    explanation: "Produce high-impact social graphics, video Reel scripts, carousel layouts, and compelling ad copywriting tailored to platform algorithms.",
    deliverables: [
      "Feed graphic & carousel design assets",
      "Short-form Reel scripts & story boards",
      "High-converting ad headline & body copy variations"
    ],
    iconName: "Palette"
  },
  {
    number: "05",
    slug: "launch",
    title: "Launch",
    subtitle: "Campaign Deployment",
    explanation: "Configure ad campaign structures, audience targeting, tracking pixels, and scheduled post publishing across channels.",
    deliverables: [
      "Meta & Google ad campaign builds",
      "Pixel & event tracking verification",
      "Organic feed & story publishing deployment"
    ],
    iconName: "Rocket"
  },
  {
    number: "06",
    slug: "analyze",
    title: "Analyze",
    subtitle: "Performance Data Audit",
    explanation: "Monitor real-time campaign performance across reach, engagement rate, click-through rates, lead form submissions, and cost metrics.",
    deliverables: [
      "Custom reporting dashboard data setup",
      "Channel performance audit",
      "Ad creative winner & loser breakdown"
    ],
    iconName: "BarChart3"
  },
  {
    number: "07",
    slug: "optimize",
    title: "Optimize",
    subtitle: "Continuous Improvement",
    explanation: "Refine ad spend allocation, test new creative hooks, optimize landing page call-to-actions, and scale winning campaign elements.",
    deliverables: [
      "Ad budget reallocation strategy",
      "A/B creative hook iterations",
      "Monthly growth summary & strategy update report"
    ],
    iconName: "RefreshCw"
  }
];

// KPI Explanations (/results)
export const KPI_EXPLANATIONS: KpiExplanation[] = [
  {
    name: "Reach",
    abbreviation: "Reach",
    definition: "The total number of unique individual accounts who saw your content or advertisement at least once.",
    howUsed: "Measures overall brand awareness and top-of-funnel audience expansion.",
    sampleDashboardValue: "48,500 Unique Users / Mo"
  },
  {
    name: "Impressions",
    abbreviation: "Imp",
    definition: "The total number of times your content or ad was rendered on users' screens (includes multiple views by same user).",
    howUsed: "Evaluates ad frequency and total exposure volume across targeted channels.",
    sampleDashboardValue: "142,000 Total Display Views"
  },
  {
    name: "Engagement Rate",
    abbreviation: "ER",
    definition: "The percentage of people who interacted with your content via likes, comments, saves, or shares relative to total reach.",
    howUsed: "Assesses how compelling, relevant, and valuable your creative content is to viewers.",
    sampleDashboardValue: "5.4% Average ER"
  },
  {
    name: "Click-Through Rate",
    abbreviation: "CTR",
    definition: "The percentage of ad viewers who clicked on your link or call-to-action out of total ad impressions.",
    howUsed: "Evaluates how effectively your ad headline, visual hook, and copy motivate action.",
    sampleDashboardValue: "2.85% Ad Link CTR"
  },
  {
    name: "Cost Per Click",
    abbreviation: "CPC",
    definition: "The average dollar amount paid for each user click on your targeted paid advertisement.",
    howUsed: "Monitors paid ad bidding efficiency and ad creative relevance scores.",
    sampleDashboardValue: "$0.84 Avg. CPC"
  },
  {
    name: "Leads",
    abbreviation: "Leads",
    definition: "The total count of qualified prospects who submitted a contact form, requested a guide, or booked a consultation.",
    howUsed: "Directly connects digital marketing acquisition efforts to sales pipeline growth.",
    sampleDashboardValue: "64 Qualified Submissions"
  },
  {
    name: "Conversion Rate",
    abbreviation: "CVR",
    definition: "The percentage of website or landing page visitors who completed a key business action.",
    howUsed: "Measures landing page offer alignment, user experience, and conversion friction.",
    sampleDashboardValue: "4.2% Page CVR"
  },
  {
    name: "Return On Ad Spend",
    abbreviation: "ROAS",
    definition: "The gross revenue multiplier generated for every single dollar invested in paid marketing campaigns.",
    howUsed: "The primary financial metric for evaluating paid advertising profitability.",
    sampleDashboardValue: "3.8x Target ROAS"
  }
];
