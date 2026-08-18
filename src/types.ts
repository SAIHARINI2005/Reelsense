export type TabType = 'feed' | 'insights' | 'dashboard';

export type PlatformSimulation = 'instagram' | 'youtube';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type EducationalCategory =
  | 'AI'
  | 'DSA'
  | 'Java'
  | 'System Design'
  | 'HLD'
  | 'Cybersecurity'
  | 'Cloud Computing'
  | 'Cloud'
  | 'Hardware'
  | 'Career'
  | 'Developer Tools';

export interface LatentSemanticVector {
  coding: number;
  architecture: number;
  algorithms: number;
  infrastructure: number;
  security: number;
  hardware: number;
  career: number;
  ai: number;
}

export interface ReelItem {
  id: string;
  title: string;
  creator: {
    handle: string;
    name: string;
    avatar: string;
    verified: boolean;
    subscribers?: string;
  };
  categoryBadge: string;
  category: string;
  description: string;
  tags: string[];
  hashtags: string[];
  thumbnail: string;
  gradient: string;
  audioTrack: {
    title: string;
    artist: string;
    isOriginal: boolean;
  };
  iconType: 'code' | 'brain' | 'gamepad' | 'file-code' | 'laptop' | 'scale' | 'bug' | 'rocket' | 'cloud' | 'terminal' | 'shield' | 'database' | 'cpu' | 'network' | 'layers' | 'settings';
  semanticCategory: string;
  subCategories: string[];
  latentVector: LatentSemanticVector;
  durationSeconds: number;
  likesCount: number;
  savesCount: number;
  commentsCount: number;
  sharesCount: number;
  simulatedContent: {
    type: 'code_compile' | 'ai_benchmark' | 'gameplay' | 'interview_whiteboard' | 'swe_day' | 'hardware_review' | 'bug_hunt' | 'internship_tips' | 'security_breach' | 'cloud_deploy' | 'dsa_tree' | 'system_design' | 'dev_tools';
    caption: string;
    codeLines?: string[];
    dialogue?: { speaker: string; text: string }[];
    visualTags: string[];
  };
}

export interface UserInteraction {
  reelId: string;
  action: 'watch' | 'like' | 'save' | 'skip' | 'share' | 'replay';
  timestamp: number;
  watchTimeSeconds: number;
  watchPercentage: number;
  replays?: number;
}

export interface InteractionHistoryItem {
  id: string;
  reelId: string;
  reelTitle: string;
  creatorHandle: string;
  categoryBadge: string;
  semanticCategory: string;
  description?: string;
  hashtags?: string[];
  likesCount?: number;
  commentsCount?: number;
  sharesCount?: number;
  watchTimeSeconds: number;
  watchPercentage: number;
  liked: boolean;
  saved: boolean;
  skipped: boolean;
  shared: boolean;
  replays: number;
  timestamp: number;
}

export interface RecommendationItem {
  id: string;
  rank: number;
  title: string;
  category: EducationalCategory;
  categoryLabel?: string;
  difficulty: DifficultyLevel;
  confidence: number;
  whyThisRecommendation: string;
  description: string;
  targetTopics: string[];
  estimatedMinutes: number;
  thumbnail?: string;
  instructor?: string;
  keyLearningOutcomes?: string[];
}

export interface StudentInterestProfile {
  primaryDomain: string;
  inferredBroaderInterest: string;
  semanticConfidence: number;
  skillLevelAffinity: DifficultyLevel;
  learningTrajectory: string;
  semanticDimensions: {
    name: string;
    score: number;
    description: string;
  }[];
  categoryBreakdown: {
    category: EducationalCategory;
    weight: number;
    interestLevel: 'High' | 'Medium' | 'Low' | 'Exploring';
  }[];
  trapAvoidanceStatus: {
    isTriggered: boolean;
    avoidedNarrowTrap: string;
    inferredHolisticDomain: string;
    explanation: string;
  };
}

export interface SemanticAnalysisResult {
  currentReelTitle: string;
  currentReelMapTo: string;
  detectedInterest: string;
  inferredBroaderDomain: string;
  confidencePercentage: number;
  confidenceScoreLabel: 'High' | 'Medium' | 'Calibrating';
  weightedProfile: { [key: string]: number };
  latentVectorSummary: LatentSemanticVector;
  studentProfile: StudentInterestProfile;
  whyDetected: string;
  isTrapTriggered: boolean;
  trapExplanation?: string;
  reasoningSteps: {
    step: string;
    completed: boolean;
    detail?: string;
  }[];
  recommendations: RecommendationItem[];
  exactFormatDisplay: {
    currentReel: string;
    interestDetected: string;
    why: string;
    recommendedTechReel: string;
    category: string;
    whyThisRecommendation: string;
    difficulty: DifficultyLevel;
    confidence: string;
  };
}

export interface StudentDashboardMetrics {
  mostViewedCategory: string;
  mostViewedInteractionsCount: number;
  topInterest: string;
  topInterestConfidence: number;
  totalWatchTimeSeconds: number;
  avgWatchTimeSeconds: number;
  engagementScore: number;
  semanticDepth: number;
  retentionRate: number;
  recommendedCategoriesCount: number;
  recommendedCategoriesList: string[];
  totalInteractions: number;
  watchedCount: number;
  likedCount: number;
  savedCount: number;
  sharedCount: number;
  skippedCount: number;
  replayCount: number;
  recommendationHistory: {
    id: string;
    title: string;
    category: string;
    confidence: number;
    difficulty: DifficultyLevel;
    timestamp: number;
  }[];
  interestDistribution: {
    category: string;
    percentage: number;
    score: number;
  }[];
  mostViewedCategoriesDistribution: {
    category: string;
    count: number;
  }[];
  educationalReadinessScores: {
    category: EducationalCategory;
    readiness: number;
    status: string;
  }[];
  studentProfile: {
    primaryDomain: string;
    inferredBroaderInterest: string;
    profileConfidence: number;
    learningPath: string;
    recommendedNextSteps: {
      title: string;
      category: string;
    }[];
  };
}

export interface SecurityAuditEntry {
  id: string;
  timestamp: number;
  eventType: 'watch' | 'like' | 'save' | 'share' | 'skip' | 'replay' | 'vector_compute' | 'trap_synthesis' | 'schema_validation';
  targetTitle: string;
  validationStatus: 'Verified' | 'Sanitized' | 'Clamped' | 'Safe Fallback';
  sanitizationAction: string;
  details: string;
  clientOrigin: string;
}

export interface AccessibilityPreferences {
  highContrast: boolean;
  largeText: boolean;
  reduceAnimation: boolean;
  keyboardNav: boolean;
  screenReaderSupport: boolean;
}

export interface CoreModuleTestResult {
  id: string;
  name: string;
  moduleKey: 'semantic_analysis' | 'interest_detection' | 'recommendation_generation' | 'trap_detection' | 'interaction_tracking' | 'metadata_extraction';
  status: 'passed' | 'failed';
  durationMs: number;
  message: string;
  details?: string;
  assertionsCount: number;
  coveragePercent: number;
}

export interface TestCaseResult {
  id: string;
  name: string;
  category: 'semantic_engine' | 'trap_avoidance' | 'metrics' | 'recommendations' | 'accessibility' | 'security' | 'metadata' | 'interactions';
  status: 'passed' | 'failed';
  durationMs: number;
  message?: string;
  details?: string;
}

export interface TestSuiteSummary {
  totalTests: number;
  passedTests: number;
  failedTests: number;
  durationMs: number;
  passRate: number;
  coveragePercentage: number;
  accessibilityScore: number;
  securityScore: number;
  timestamp: number;
  coreSimulations: CoreModuleTestResult[];
  results: TestCaseResult[];
}

export type QAStatus = 'PASS' | 'WARNING' | 'FAILED';

export type QAPillarKey = 'security' | 'accessibility' | 'testing' | 'code_quality' | 'problem_alignment';

export interface QACheckItem {
  id: string;
  name: string;
  pillar: QAPillarKey;
  status: QAStatus;
  score: number;
  badge: string;
  badgeVariant: 'emerald' | 'indigo' | 'purple' | 'amber' | 'blue' | 'rose';
  requirement: string;
  verifiedDetail: string;
  timestamp: number;
}

export interface QAPillarSummary {
  pillar: QAPillarKey;
  name: string;
  score: number;
  status: QAStatus;
  checksCount: number;
  passedCount: number;
  warningCount: number;
  failedCount: number;
  description: string;
  badge: string;
}

export interface AIQASummary {
  overallScore: number;
  overallStatus: QAStatus;
  securityScore: number;
  accessibilityScore: number;
  testingScore: number;
  codeQualityScore: number;
  problemAlignmentScore: number;
  totalChecks: number;
  completedChecks: number;
  passedChecks: number;
  warningChecks: number;
  failedChecks: number;
  pillars: Record<QAPillarKey, QAPillarSummary>;
  checks: QACheckItem[];
  timestamp: number;
}

