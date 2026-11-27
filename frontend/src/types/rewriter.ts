export type ToneOption =
  | "Professional"
  | "Friendly"
  | "Polite"
  | "Confident"
  | "Persuasive"
  | "Casual"
  | "Formal";

export type WritingStyleOption =
  | "Natural Human English"
  | "Short & Clear"
  | "Detailed & Professional"
  | "Client-Friendly";

export type MessagePurposeOption =
  | "Client Reply"
  | "Project Proposal"
  | "Order Update"
  | "Revision Request"
  | "Delivery Message"
  | "Follow-up Message"
  | "Custom";

export type LanguageOption =
  | "English (US)"
  | "English (UK)"
  | "Auto-Detect"
  | "Banglish / Informal"
  | "Spanish"
  | "French"
  | "German";

export type RestrictedMaskStyle = "apostrophe" | "hyphen" | "dot";

export type RestrictedCategory = "Payment" | "Contact" | "Review" | "Custom";

export interface RestrictedWordRule {
  word: string;
  splitIndex: number;
  category: RestrictedCategory;
}

export interface DetectedRestrictedWord {
  original: string;
  converted: string;
  category: RestrictedCategory;
}

export interface AdditionalSettings {
  convertRestrictedWords: boolean;
  onlyConvertRestrictedWords: boolean;
  maskStyle: RestrictedMaskStyle;
  preserveMeaning: boolean;
  fixGrammar: boolean;
  improveStructure: boolean;
  soundNatural: boolean;
  avoidRobotic: boolean;
}

export interface AdvancedRewriteOptions {
  customInstructions: string;
  sentenceLength: "Concise" | "Balanced" | "Elaborate";
  formalityLevel: 1 | 2 | 3 | 4 | 5;
  grammarIntensity: "Light" | "Standard" | "Thorough";
  meaningStrictness: "Flexible" | "Balanced" | "Strict";
}

export interface RewriteConfig {
  tone: ToneOption;
  style: WritingStyleOption;
  purpose: MessagePurposeOption;
  customPurpose?: string;
  language: LanguageOption;
  settings: AdditionalSettings;
  advanced?: AdvancedRewriteOptions;
  customWords?: RestrictedWordRule[];
  enabledCategories?: RestrictedCategory[];
}

export interface HistoryItem {
  id: string;
  original: string;
  rewritten: string;
  tone: ToneOption;
  style: WritingStyleOption;
  purpose: MessagePurposeOption;
  createdAt: string;
  source: "Rewriter" | "Advanced Mode" | "AI Generator" | "Bulk Rewrite";
}

export interface SampleConversation {
  id: string;
  label: string;
  purpose: MessagePurposeOption;
  tone: ToneOption;
  text: string;
}

export interface GeneratorPreset {
  id: string;
  title: string;
  category: MessagePurposeOption;
  tone: ToneOption;
  length: "Short" | "Medium" | "Detailed";
  prompt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  read: boolean;
}

export type ToastVariant = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

export interface UserPreferences {
  defaultTone: ToneOption;
  defaultStyle: WritingStyleOption;
  defaultMaskStyle: RestrictedMaskStyle;
  autoCopy: boolean;
  showWordCount: boolean;
}
