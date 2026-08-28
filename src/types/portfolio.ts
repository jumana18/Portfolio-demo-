export interface CaseStudyData {
  slug: string;
  title: string;
  clientName: string;
  badge: 'DEMO CASE STUDY' | 'DEMO PROJECT' | 'SAMPLE CAMPAIGN' | 'CONCEPT PROJECT';
  category: string;
  shortDescription: string;
  image: string;
  brand: string;
  challenge: string;
  overview: string;
  objective: string;
  targetAudience: string;
  strategy: string[];
  contentStrategy: string[];
  socialMediaPlan: string[];
  sampleInstagramPosts: {
    title: string;
    type: string;
    caption: string;
  }[];
  reelConcepts: {
    hook: string;
    visual: string;
    audio: string;
  }[];
  metaAdConcepts: {
    format: string;
    headline: string;
    body: string;
    cta: string;
  }[];
  kpiFramework: {
    metric: string;
    explanation: string;
    sampleTarget: string;
  }[];
  sampleDashboard: {
    headline: string;
    metrics: { name: string; value: string; trend: string }[];
  };
  learnings: string[];
}

export interface ExpandedService {
  number: string;
  slug: string;
  title: string;
  description: string;
  whatIsIncluded: string[];
  idealFor: string;
  iconName: string;
  tag: string;
}

export interface CreativeContentItem {
  id: string;
  title: string;
  category: 'Instagram' | 'Reels' | 'Carousel' | 'Stories' | 'Ads';
  badge: 'DEMO CREATIVE';
  image: string;
  typeLabel: string;
  caption: string;
  metrics: {
    likes: string;
    saves: string;
    shares: string;
  };
}

export interface ProcessStep7 {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  explanation: string;
  deliverables: string[];
  iconName: string;
}

export interface KpiExplanation {
  name: string;
  abbreviation: string;
  definition: string;
  howUsed: string;
  sampleDashboardValue: string;
}
