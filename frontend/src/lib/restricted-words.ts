import type {
  DetectedRestrictedWord,
  RestrictedCategory,
  RestrictedMaskStyle,
  RestrictedWordRule,
} from "@/types/rewriter";

export const ALL_RESTRICTED_CATEGORIES: RestrictedCategory[] = [
  "Payment",
  "Contact",
  "Review",
  "Custom",
];

export const DEFAULT_RESTRICTED_WORDS: RestrictedWordRule[] = [
  // Payment & Money
  { word: "payments", splitIndex: 3, category: "Payment" },
  { word: "payment", splitIndex: 3, category: "Payment" },
  { word: "paypal", splitIndex: 3, category: "Payment" },
  { word: "payoneer", splitIndex: 4, category: "Payment" },
  { word: "paying", splitIndex: 3, category: "Payment" },
  { word: "paid", splitIndex: 2, category: "Payment" },
  { word: "pay", splitIndex: 1, category: "Payment" },
  { word: "money", splitIndex: 3, category: "Payment" },
  { word: "dollars", splitIndex: 3, category: "Payment" },
  { word: "dollar", splitIndex: 3, category: "Payment" },
  { word: "invoice", splitIndex: 2, category: "Payment" },
  { word: "binance", splitIndex: 3, category: "Payment" },
  { word: "bitcoin", splitIndex: 3, category: "Payment" },
  { word: "crypto", splitIndex: 4, category: "Payment" },
  { word: "usdt", splitIndex: 2, category: "Payment" },
  { word: "bkash", splitIndex: 1, category: "Payment" },
  { word: "nagad", splitIndex: 2, category: "Payment" },
  { word: "stripe", splitIndex: 3, category: "Payment" },
  { word: "skrill", splitIndex: 3, category: "Payment" },
  { word: "cashapp", splitIndex: 4, category: "Payment" },
  { word: "venmo", splitIndex: 3, category: "Payment" },
  { word: "zelle", splitIndex: 3, category: "Payment" },
  { word: "refund", splitIndex: 2, category: "Payment" },
  { word: "bank", splitIndex: 2, category: "Payment" },
  { word: "cash", splitIndex: 2, category: "Payment" },
  { word: "wise", splitIndex: 2, category: "Payment" },
  { word: "tips", splitIndex: 2, category: "Payment" },
  { word: "tip", splitIndex: 1, category: "Payment" },

  // Off-platform Contact & Social
  { word: "whatsapp", splitIndex: 5, category: "Contact" },
  { word: "telegram", splitIndex: 4, category: "Contact" },
  { word: "instagram", splitIndex: 5, category: "Contact" },
  { word: "facebook", splitIndex: 4, category: "Contact" },
  { word: "linkedin", splitIndex: 6, category: "Contact" },
  { word: "snapchat", splitIndex: 4, category: "Contact" },
  { word: "discord", splitIndex: 3, category: "Contact" },
  { word: "youtube", splitIndex: 3, category: "Contact" },
  { word: "twitter", splitIndex: 4, category: "Contact" },
  { word: "tiktok", splitIndex: 3, category: "Contact" },
  { word: "outlook", splitIndex: 3, category: "Contact" },
  { word: "hotmail", splitIndex: 3, category: "Contact" },
  { word: "emails", splitIndex: 1, category: "Contact" },
  { word: "email", splitIndex: 1, category: "Contact" },
  { word: "gmail", splitIndex: 1, category: "Contact" },
  { word: "yahoo", splitIndex: 2, category: "Contact" },
  { word: "skype", splitIndex: 3, category: "Contact" },
  { word: "slack", splitIndex: 3, category: "Contact" },
  { word: "teams", splitIndex: 2, category: "Contact" },
  { word: "zoom", splitIndex: 2, category: "Contact" },
  { word: "meet", splitIndex: 2, category: "Contact" },
  { word: "phone", splitIndex: 3, category: "Contact" },
  { word: "mobile", splitIndex: 3, category: "Contact" },
  { word: "number", splitIndex: 3, category: "Contact" },
  { word: "contact", splitIndex: 3, category: "Contact" },
  { word: "outside", splitIndex: 3, category: "Contact" },
  { word: "calling", splitIndex: 3, category: "Contact" },
  { word: "call", splitIndex: 2, category: "Contact" },

  // Review & Rating manipulation risks
  { word: "reviews", splitIndex: 2, category: "Review" },
  { word: "review", splitIndex: 2, category: "Review" },
  { word: "ratings", splitIndex: 2, category: "Review" },
  { word: "rating", splitIndex: 2, category: "Review" },
  { word: "feedback", splitIndex: 4, category: "Review" },
  { word: "stars", splitIndex: 2, category: "Review" },
  { word: "star", splitIndex: 2, category: "Review" },
];

export const MASK_SEPARATOR: Record<RestrictedMaskStyle, string> = {
  apostrophe: "'",
  hyphen: "-",
  dot: ".",
};

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Create a clean RestrictedWordRule for a user-supplied custom word. */
export function buildCustomRule(rawWord: string): RestrictedWordRule | null {
  const clean = rawWord.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  if (clean.length < 2) return null;
  const splitIndex = Math.max(1, Math.floor(clean.length / 2));
  return {
    word: clean,
    splitIndex,
    category: "Custom",
  };
}

/** Insert the selected mask separator into a matched word while preserving its original casing. */
export function formatMaskedWord(
  matched: string,
  splitIndex: number,
  maskStyle: RestrictedMaskStyle = "apostrophe",
): string {
  const sep = MASK_SEPARATOR[maskStyle];
  const idx = Math.min(Math.max(1, splitIndex), Math.max(1, matched.length - 1));
  return `${matched.slice(0, idx)}${sep}${matched.slice(idx)}`;
}

function getMergedRules(
  customWords: RestrictedWordRule[] = [],
  enabledCategories: RestrictedCategory[] = ALL_RESTRICTED_CATEGORIES,
): RestrictedWordRule[] {
  const allowed = new Set(enabledCategories);
  const byWord = new Map<string, RestrictedWordRule>();

  for (const rule of DEFAULT_RESTRICTED_WORDS) {
    if (allowed.has(rule.category)) {
      byWord.set(rule.word.toLowerCase(), rule);
    }
  }
  for (const rule of customWords) {
    if (allowed.has(rule.category) && rule.word.trim().length >= 2) {
      byWord.set(rule.word.toLowerCase(), rule);
    }
  }
  // Sort longest first so "payments" matches before "payment" or "pay".
  return Array.from(byWord.values()).sort(
    (a, b) => b.word.length - a.word.length,
  );
}

/** Detect all Fiverr restricted words present in a given text. */
export function detectRestrictedWords(
  text: string,
  maskStyle: RestrictedMaskStyle = "apostrophe",
  customWords: RestrictedWordRule[] = [],
  enabledCategories: RestrictedCategory[] = ALL_RESTRICTED_CATEGORIES,
): DetectedRestrictedWord[] {
  if (!text.trim()) return [];
  const rules = getMergedRules(customWords, enabledCategories);
  if (rules.length === 0) return [];

  const pattern = new RegExp(
    `\\b(${rules.map((r) => escapeRegExp(r.word)).join("|")})\\b`,
    "gi",
  );

  const ruleLookup = new Map(rules.map((r) => [r.word.toLowerCase(), r]));
  const seen = new Set<string>();
  const detected: DetectedRestrictedWord[] = [];

  for (const match of text.matchAll(pattern)) {
    const matchedWord = match[0];
    const lower = matchedWord.toLowerCase();
    if (seen.has(lower)) continue;
    seen.add(lower);

    const rule = ruleLookup.get(lower);
    if (!rule) continue;

    detected.push({
      original: matchedWord,
      converted: formatMaskedWord(matchedWord, rule.splitIndex, maskStyle),
      category: rule.category,
    });
  }

  return detected;
}

/** Convert all Fiverr restricted words inside text (e.g., "payment" -> "pay'ment"). */
export function convertRestrictedWordsInText(
  text: string,
  maskStyle: RestrictedMaskStyle = "apostrophe",
  customWords: RestrictedWordRule[] = [],
  enabledCategories: RestrictedCategory[] = ALL_RESTRICTED_CATEGORIES,
): string {
  if (!text) return text;
  const rules = getMergedRules(customWords, enabledCategories);
  if (rules.length === 0) return text;

  const pattern = new RegExp(
    `\\b(${rules.map((r) => escapeRegExp(r.word)).join("|")})\\b`,
    "gi",
  );
  const ruleLookup = new Map(rules.map((r) => [r.word.toLowerCase(), r]));

  return text.replace(pattern, (matched) => {
    const rule = ruleLookup.get(matched.toLowerCase());
    if (!rule) return matched;
    return formatMaskedWord(matched, rule.splitIndex, maskStyle);
  });
}

/** Split text into segments so UI previews can highlight masked tokens like "pay'ment". */
export function splitHighlightedSegments(
  text: string,
  maskStyle: RestrictedMaskStyle = "apostrophe",
  customWords: RestrictedWordRule[] = [],
  enabledCategories: RestrictedCategory[] = ALL_RESTRICTED_CATEGORIES,
): Array<{ text: string; isConverted: boolean }> {
  if (!text) return [];
  const rules = getMergedRules(customWords, enabledCategories);
  if (rules.length === 0) return [{ text, isConverted: false }];

  const sep = escapeRegExp(MASK_SEPARATOR[maskStyle]);
  const maskedPatterns = rules.map((r) => {
    const idx = Math.min(Math.max(1, r.splitIndex), Math.max(1, r.word.length - 1));
    return `${escapeRegExp(r.word.slice(0, idx))}${sep}${escapeRegExp(r.word.slice(idx))}`;
  });

  const regex = new RegExp(`(\\b(?:${maskedPatterns.join("|")})\\b)`, "gi");
  const segments: Array<{ text: string; isConverted: boolean }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start), isConverted: false });
    }
    segments.push({ text: match[0], isConverted: true });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), isConverted: false });
  }

  return segments;
}
