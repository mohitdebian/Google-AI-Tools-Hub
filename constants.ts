import { Tool, ToolCategory, SkillLevel, PricingModel, UseCase, ComparisonMetric } from './types';

export const TOOLS: Tool[] = [
  {
    id: 'gemini-advanced',
    slug: 'gemini-advanced',
    name: 'Gemini Advanced',
    tagline: 'Google’s most capable AI assistant.',
    description: 'The consumer-facing chat interface powered by Google’s most capable models (Gemini 1.5 Pro/Ultra). Ideal for drafting, brainstorming, coding assistance, and analyzing complex documents.',
    category: ToolCategory.CHATBOT,
    skillLevel: SkillLevel.NO_CODE,
    pricing: [PricingModel.FREEMIUM],
    bestFor: ['Daily productivity', 'Brainstorming', 'Quick coding help', 'Summarizing documents'],
    notRecommendedFor: ['Building production apps', 'Fine-tuning models', 'Automated workflows'],
    platforms: ['Web', 'Mobile'],
    iconName: 'Sparkles',
    features: ['1M+ context window', 'Google Workspace integration', 'Python code execution'],
    link: 'https://gemini.google.com'
  },
  {
    id: 'notebooklm',
    slug: 'notebooklm',
    name: 'NotebookLM',
    tagline: 'Your personalized AI research assistant.',
    description: 'An AI research assistant that grounds its answers in your documents. Upload PDFs, Google Docs, or audio, and get citations, summaries, and "Audio Overviews" (podcasts) generated instantly.',
    category: ToolCategory.CHATBOT,
    skillLevel: SkillLevel.NO_CODE,
    pricing: [PricingModel.FREE],
    bestFor: ['Studying', 'Research papers', 'Understanding complex docs', 'Generating podcasts'],
    notRecommendedFor: ['Creative writing', 'General chatbots', 'Math problems'],
    platforms: ['Web'],
    iconName: 'Book',
    features: ['Grounded answers', 'Inline citations', 'Audio Overview'],
    link: 'https://notebooklm.google.com'
  },
  {
    id: 'ai-studio',
    slug: 'ai-studio',
    name: 'Google AI Studio',
    tagline: 'The fastest way to build with Gemini.',
    description: 'A web-based prototyping environment for developers. Quickly design prompts, test models, and get API keys to use Gemini in your applications. It bridges the gap between a playground and code.',
    category: ToolCategory.DEVELOPER_PLATFORM,
    skillLevel: SkillLevel.INTERMEDIATE,
    pricing: [PricingModel.FREE, PricingModel.PAY_AS_YOU_GO],
    bestFor: ['Prototyping prompts', 'Getting Gemini API keys', 'Testing model capabilities', 'Indie developers'],
    notRecommendedFor: ['Enterprise-scale MLOps', 'Hosting custom models', 'Training from scratch'],
    platforms: ['Web', 'API'],
    iconName: 'Code',
    features: ['Prompt gallery', 'Tunable safety settings', 'Export to code (Python, JS, cURL)'],
    link: 'https://aistudio.google.com'
  },
  {
    id: 'vertex-ai',
    slug: 'vertex-ai',
    name: 'Vertex AI',
    tagline: 'Enterprise-grade generative AI platform.',
    description: 'A fully managed unified AI platform on Google Cloud. Train, deploy, and manage ML models. Includes Model Garden, Agent Builder, and robust MLOps tools.',
    category: ToolCategory.CLOUD_INFRA,
    skillLevel: SkillLevel.ADVANCED,
    pricing: [PricingModel.PAY_AS_YOU_GO, PricingModel.ENTERPRISE],
    bestFor: ['Enterprise applications', 'Custom model training', 'Scalable deployment', 'Data sovereignty'],
    notRecommendedFor: ['Quick experiments', 'Students/Hobbyists (due to complexity)', 'Simple chatbots'],
    platforms: ['Web', 'API', 'Cloud'],
    iconName: 'Cloud',
    features: ['Model Garden (130+ models)', 'AutoML', 'Vector Search', 'Agent Builder'],
    link: 'https://cloud.google.com/vertex-ai'
  },
  {
    id: 'firebase-studio',
    slug: 'firebase-studio',
    name: 'Firebase Studio',
    tagline: 'AI-assisted full-stack development (formerly Project IDX).',
    description: 'Formerly Project IDX, now part of the Firebase family. An AI-assisted full-stack development workspace in the browser that helps you build the next generation of apps with Gemini built-in.',
    category: ToolCategory.IDE,
    skillLevel: SkillLevel.INTERMEDIATE,
    pricing: [PricingModel.FREE],
    bestFor: ['Web & Flutter dev', 'Quick environment setup', 'Coding from any device'],
    notRecommendedFor: ['Data science heavy lifting', 'Offline development'],
    platforms: ['Web', 'IDE'],
    iconName: 'Terminal',
    features: ['AI code completion', 'Built-in emulators', 'Firebase integration'],
    link: 'https://idx.dev'
  },
  {
    id: 'gemini-nano',
    slug: 'gemini-nano',
    name: 'Gemini Nano',
    tagline: 'The most efficient model for on-device tasks.',
    description: 'Google’s most efficient model, built to run locally on mobile devices (via Android AICore) and Desktop Chrome. Delivers zero-latency, offline-capable AI features while preserving privacy.',
    category: ToolCategory.MODEL,
    skillLevel: SkillLevel.ADVANCED,
    pricing: [PricingModel.FREE],
    bestFor: ['Android development', 'Offline-first apps', 'Privacy-sensitive features'],
    notRecommendedFor: ['Heavy reasoning tasks', 'Server-side processing'],
    platforms: ['Mobile', 'Web'],
    iconName: 'Smartphone',
    features: ['Offline execution', 'Zero latency', 'Privacy first'],
    link: 'https://ai.google.dev/gemini-api/docs/get-started/android_aicore'
  },
  {
    id: 'veo',
    slug: 'veo',
    name: 'Google Veo',
    tagline: 'High-definition generative video.',
    description: 'Google’s most capable generative video model. Create high-quality 1080p video clips from text, image, and video prompts. Available via VideoFX and Vertex AI.',
    category: ToolCategory.CLOUD_INFRA,
    skillLevel: SkillLevel.NO_CODE,
    pricing: [PricingModel.WAITLIST],
    bestFor: ['Filmmakers', 'Content creators', 'Advertising', 'Storyboarding'],
    notRecommendedFor: ['Real-time streaming generation'],
    platforms: ['Web', 'Cloud'],
    iconName: 'Video',
    features: ['1080p resolution', 'Cinematic control', 'Consistency'],
    link: 'https://deepmind.google/technologies/veo/'
  },
  {
    id: 'imagen',
    slug: 'imagen',
    name: 'Imagen 3',
    tagline: 'Highest quality text-to-image generation.',
    description: 'Generate photorealistic images with incredible detail, lighting, and fewer artifacts. Understands complex prompts better than previous versions. Available in ImageFX and Vertex AI.',
    category: ToolCategory.CLOUD_INFRA,
    skillLevel: SkillLevel.NO_CODE,
    pricing: [PricingModel.FREE, PricingModel.PAY_AS_YOU_GO],
    bestFor: ['Graphic design', 'Marketing assets', 'Concept art'],
    notRecommendedFor: ['Text editing in images (use Canvas)'],
    platforms: ['Web', 'API'],
    iconName: 'Image',
    features: ['Photorealism', 'Text rendering', 'Inpainting'],
    link: 'https://aitestkitchen.withgoogle.com/tools/image-fx'
  },
  {
    id: 'gemma',
    slug: 'gemma',
    name: 'Gemma',
    tagline: 'State-of-the-art open models.',
    description: 'A family of lightweight, state-of-the-art open models built from the same research and technology used to create the Gemini models. Run them locally or in the cloud.',
    category: ToolCategory.MODEL,
    skillLevel: SkillLevel.ADVANCED,
    pricing: [PricingModel.FREE],
    bestFor: ['Local LLMs', 'Research', 'Custom fine-tuning', 'Cost-effective deployment'],
    notRecommendedFor: ['Zero-setup requirements'],
    platforms: ['Library', 'Cloud'],
    iconName: 'Cpu',
    features: ['Open weights', 'Lightweight', 'Cross-framework (Keras/PyTorch)'],
    link: 'https://ai.google.dev/gemma'
  },
  {
    id: 'colab',
    slug: 'colab',
    name: 'Google Colab',
    tagline: 'Interactive Python notebooks for everyone.',
    description: 'Hosted Jupyter notebook service that requires no setup and provides free access to computing resources (GPUs/TPUs). The standard for sharing data science work.',
    category: ToolCategory.DEVELOPER_PLATFORM,
    skillLevel: SkillLevel.INTERMEDIATE,
    pricing: [PricingModel.FREE, PricingModel.FREEMIUM],
    bestFor: ['Data Science', 'Machine Learning education', 'Running Python scripts', 'Sharing research'],
    notRecommendedFor: ['Production app hosting', 'Persistent long-running services'],
    platforms: ['Web'],
    iconName: 'BookOpen',
    features: ['Free GPU access', 'Drive integration', 'AI coding assistance'],
    link: 'https://colab.research.google.com'
  },
  {
    id: 'keras-tensorflow',
    slug: 'keras-tensorflow',
    name: 'Keras / TensorFlow',
    tagline: 'The open-source ML framework.',
    description: 'The fundamental libraries for building and training neural networks. Keras provides the high-level API, while TensorFlow handles the low-level execution.',
    category: ToolCategory.FRAMEWORK,
    skillLevel: SkillLevel.ADVANCED,
    pricing: [PricingModel.FREE],
    bestFor: ['Building models from scratch', 'Deep learning research', 'Complex custom architectures'],
    notRecommendedFor: ['Simple text generation (use APIs instead)', 'Non-technical users'],
    platforms: ['Library'],
    iconName: 'Layers',
    features: ['Deep Learning', 'Cross-platform deployment', 'Huge community support'],
    link: 'https://www.tensorflow.org'
  }
];

export const USE_CASES: UseCase[] = [
  {
    id: 'studying',
    title: 'AI for Studying',
    description: 'Accelerate learning, summarize papers, and explain complex topics.',
    targetAudience: 'Students & Researchers',
    recommendedTools: ['notebooklm', 'gemini-advanced', 'colab'],
    iconName: 'GraduationCap'
  },
  {
    id: 'coding',
    title: 'AI for Developers',
    description: 'Generate boilerplate, debug errors, and build full-stack apps.',
    targetAudience: 'Software Engineers',
    recommendedTools: ['firebase-studio', 'ai-studio', 'gemma', 'gemini-nano'],
    iconName: 'Code2'
  },
  {
    id: 'enterprise',
    title: 'Enterprise Solutions',
    description: 'Build secure, scalable AI agents and search engines for business data.',
    targetAudience: 'CTOs & Architects',
    recommendedTools: ['vertex-ai', 'veo', 'imagen'],
    iconName: 'Building2'
  },
  {
    id: 'creators',
    title: 'AI for Creators',
    description: 'Generate marketing copy, brainstorm video ideas, and create images.',
    targetAudience: 'Marketers & Content Creators',
    recommendedTools: ['veo', 'imagen', 'gemini-advanced'],
    iconName: 'Palette'
  }
];

export const COMPARISONS: ComparisonMetric[] = [
  {
    toolId: 'gemini-advanced',
    useCaseFit: 'General Purpose Assistant',
    complexity: 'Low',
    cost: '$20/mo',
    learningCurve: 'Instant'
  },
  {
    toolId: 'notebooklm',
    useCaseFit: 'Deep Research & Study',
    complexity: 'Low',
    cost: 'Free',
    learningCurve: 'Instant'
  },
  {
    toolId: 'ai-studio',
    useCaseFit: 'App Prototyping & API Access',
    complexity: 'Medium',
    cost: 'Free (Tier limits)',
    learningCurve: 'Hours'
  },
  {
    toolId: 'vertex-ai',
    useCaseFit: 'Production & Enterprise',
    complexity: 'High',
    cost: 'Pay-per-use (High)',
    learningCurve: 'Weeks'
  }
];