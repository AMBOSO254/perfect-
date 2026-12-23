export type ViewType =
  | 'home'
  | 'products'
  | 'meditation'
  | 'nutrition'
  | 'business'
  | 'opportunity'
  | 'story-admin'
  | 'recipes'
  | 'about'
  | 'sitemap';

export type ProductCategory =
  | 'All'
  | 'Weight & Metabolism'
  | 'Vitality & Longevity'
  | 'Targeted Organ Care'
  | 'Joint & Cognitive Performance'
  | 'Men’s & Women’s Health'
  | 'Pediatric Wellness';

export type SafetyStandardId =
  | 'FDA'
  | 'ISO22000'
  | 'GMP'
  | 'HACCP'
  | 'NSF'
  | 'HALAL_KOSHER';

export interface SupplementProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  subcategory: string;
  tagline: string;
  description: string;
  image: string;
  imageFit?: 'contain' | 'cover-bottom';
  badgeText: 'In Stock' | 'Direct Order' | 'Confirmed on WhatsApp';
  somaticBenefits: string[];
  bioIngredients: string[];
  usageStrategy: string;
  safetyStandards: SafetyStandardId[];
}

export interface CartItem {
  product: SupplementProduct;
  quantity: number;
}

export interface MasterclassVideo {
  id: string;
  topicBadge: string;
  title: string;
  duration: string;
  description: string;
  benefits: string[];
  posterImage: string;
  embedUrl?: string;
  embedType: 'studio' | 'tiktok' | 'youtube' | 'mp4';
  whatsappPrompt: string;
}

export interface PartnerItem {
  name: string;
  region: string;
  specialty: string;
}

export interface CertificationSeal {
  id: SafetyStandardId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ProgramMilestone {
  step: string;
  title: string;
  detail: string;
}

export interface ProgramConfig {
  id: 'meditation' | 'nutrition' | 'business';
  eyebrow: string;
  title: string;
  subtitle: string;
  durationBadge: string;
  clinicalNoteTitle: string;
  clinicalNoteBody: string;
  videoTitle: string;
  videoDuration: string;
  videoPoster: string;
  milestones: ProgramMilestone[];
  outcomes: {
    value: string;
    label: string;
    context: string;
  }[];
  whatsappMessage: string;
  ctaLabel: string;
}

export interface RecommendedFood {
  name: string;
  category: 'Food' | 'Fruit' | 'Herb' | 'Spice';
  whyItHelps: string;
}

export interface ElixirRecipe {
  name: string;
  prepTime: string;
  ingredients: string[];
  steps: string[];
  clinicalBenefit: string;
}

export interface HealthProtocol {
  id: string;
  category:
    | 'Weight & Metabolism'
    | 'Fatigue & Adrenals'
    | 'Gut & Liver Detox'
    | 'Cognitive & Stress'
    | 'Joint & Anti-Inflammatory'
    | 'Hormonal & Vitality';
  issueTitle: string;
  subtitle: string;
  symptoms: string[];
  rootCause: string;
  recommendedFoods: RecommendedFood[];
  recipe: ElixirRecipe;
  lifestyleHabits: string[];
  recommendedProductIds: string[];
}

export interface TestimonialItem {
  name: string;
  country: string;
  city: string;
  program: string;
  quote: string;
  achievement: string;
}

export type OpportunitySectionId =
  | 'explore'
  | 'become-ibo'
  | 'how-it-works'
  | 'leadership'
  | 'stories'
  | 'join';

export type StoryMediaType =
  | 'photo'
  | 'certificate'
  | 'recognition'
  | 'video'
  | 'pdf'
  | 'pptx';

export interface StoryMediaItem {
  id: string;
  type: StoryMediaType;
  /** Either a public URL path (/assets/...), an external URL, or an IndexedDB key prefixed with idb:// */
  url: string;
  name: string;
  caption: string;
  order: number;
}

export interface BeforeAfterComparison {
  enabled: boolean;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  beforeDescription: string;
  afterDescription: string;
  transformationStory: string;
  milestones: string[];
}

export type StoryStatus = 'published' | 'draft' | 'slot';

export interface StoryHighlightStat {
  label: string;
  value: string;
  note?: string;
}

export interface SuccessStory {
  id: string;
  slotNumber?: number;
  status: StoryStatus;
  featured: boolean;
  order: number;
  fullName: string;
  age?: string;
  country: string;
  profession: string;
  yearJoined: string;
  storyTitle: string;
  profilePhoto: string;
  personalIntroduction: string;
  beforeJoining: string;
  businessJourney: string;
  challenges: string;
  achievements: string;
  leadershipExperience: string;
  recognition: string;
  lifestyleChanges: string;
  futureGoals: string;
  personalTestimony: string;
  disclaimer: string;
  presentationPdfUrl?: string;
  presentationLabel?: string;
  highlights: StoryHighlightStat[];
  media: StoryMediaItem[];
  beforeAfter?: BeforeAfterComparison;
  updatedAt: string;
}

