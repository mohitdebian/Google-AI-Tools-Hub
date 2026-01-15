export enum ToolCategory {
  CHATBOT = 'Chatbot',
  DEVELOPER_PLATFORM = 'Developer Platform',
  CLOUD_INFRA = 'Cloud Infrastructure',
  FRAMEWORK = 'Framework',
  IDE = 'IDE',
  MODEL = 'Open / On-Device Model'
}

export enum SkillLevel {
  NO_CODE = 'No Code / Beginner',
  INTERMEDIATE = 'Intermediate / Developer',
  ADVANCED = 'Advanced / ML Engineer'
}

export enum PricingModel {
  FREE = 'Free',
  FREEMIUM = 'Freemium',
  PAY_AS_YOU_GO = 'Pay-as-you-go',
  ENTERPRISE = 'Enterprise',
  WAITLIST = 'Waitlist / Preview'
}

export interface Tool {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ToolCategory;
  skillLevel: SkillLevel;
  pricing: PricingModel[];
  bestFor: string[];
  notRecommendedFor: string[];
  platforms: ('Web' | 'Mobile' | 'API' | 'IDE' | 'Cloud' | 'Library')[];
  iconName: string; // Linking to Lucide icon names conceptually
  features: string[];
  link: string;
}

export interface UseCase {
  id: string;
  title: string;
  description: string;
  targetAudience: string;
  recommendedTools: string[]; // Tool IDs
  iconName: string;
}

export interface ComparisonMetric {
  toolId: string;
  useCaseFit: string;
  complexity: string;
  cost: string;
  learningCurve: string;
}