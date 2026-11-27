import { convertRestrictedWordsInText } from "@/lib/restricted-words";
import type {
  MessagePurposeOption,
  RestrictedMaskStyle,
  RestrictedWordRule,
  RewriteConfig,
  ToneOption,
  WritingStyleOption,
} from "@/types/rewriter";

const CLEANUP_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bhi sir\b,?/gi, ""],
  [/\bhello sir\b,?/gi, ""],
  [/\bdear sir\b,?/gi, ""],
  [/\bbro\b,?/gi, ""],
  [/\bplease give me order\b/gi, "I'd love to work with you on this order"],
  [/\bgive me order\b/gi, "move forward with the order"],
  [/\bneed work\b/gi, "am available to take this on right away"],
  [/\bvery cheap\b/gi, "at a competitive rate"],
  [/\bi am finish\b/gi, "I have completed"],
  [/\bis finish now\b/gi, "is now complete"],
  [/\bfinish now\b/gi, "complete"],
  [/\btell me if need any small change\b/gi, "let me know if you'd like any adjustments"],
  [/\btell me if any issue\b/gi, "let me know if anything needs adjusting"],
  [/\bwait a little bit\b/gi, "give me a short window to wrap this up"],
  [/\bplease wait\b/gi, "thank you for your patience"],
  [/\basap\b/gi, "as soon as possible"],
  [/\bu\b/g, "you"],
  [/\bur\b/g, "your"],
  [/\bplz\b/gi, "please"],
  [/\bpls\b/gi, "please"],
  [/\bthx\b/gi, "thank you"],
  [/\bimo\b/gi, "in my view"],
  [/\bi will do best quality\b/gi, "I will ensure high-quality execution throughout"],
  [/\bgood quality\b/gi, "polished, reliable results"],
  [/\bthis take minimum\b/gi, "this requires at least"],
  [/\bi attached\b/gi, "I've attached"],
  [/\bi got your\b/gi, "I've received your"],
  [/\bno problem\b/gi, "of course"],
];

function getOpeningByTone(tone: ToneOption, variant: number): string {
  const map: Record<ToneOption, string[]> = {
    Professional: ["Hi there,", "Hello,"],
    Friendly: ["Hi!", "Hey there!"],
    Polite: ["Hello, and thank you for reaching out.", "Hi there — thank you for your message."],
    Confident: ["Hello,", "Hi there,"],
    Persuasive: ["Hi there!", "Hello — excited to help with this."],
    Casual: ["Hey!", "Hi there,"],
    Formal: ["Dear Client,", "Hello,"],
  };
  const choices = map[tone];
  return choices[variant % choices.length];
}

function getClosingByPurpose(
  purpose: MessagePurposeOption,
  tone: ToneOption,
  style: WritingStyleOption,
  variant: number,
  customPurpose?: string,
): string {
  if (style === "Short & Clear") {
    return variant % 2 === 0
      ? "Let me know how you'd like to proceed."
      : "Happy to answer any quick questions.";
  }

  const purposeClosings: Record<MessagePurposeOption, string[]> = {
    "Client Reply": [
      "Let me know if you have any questions or would like to move forward.",
      "Feel free to share any extra details so I can tailor the next steps.",
    ],
    "Project Proposal": [
      "If this scope and timeline match what you have in mind, I'm ready to get started whenever you are.",
      "Happy to send over a custom offer with clear milestones whenever you're ready.",
    ],
    "Order Update": [
      "I'll keep you posted as soon as the next milestone is ready for your check.",
      "Thank you for your patience — another update is on the way shortly.",
    ],
    "Revision Request": [
      "I'll share the updated files promptly once these adjustments are verified.",
      "Please let me know if there's anything else you'd like refined in this round.",
    ],
    "Delivery Message": [
      "Please take a look through the deliverables and let me know if anything needs a tweak.",
      "Everything is packaged and ready for you — reach out anytime if you have questions.",
    ],
    "Follow-up Message": [
      "Whenever you have a spare moment, let me know if you'd like to move forward or adjust anything.",
      "No rush at all — just wanted to make sure this didn't get buried in your inbox.",
    ],
    Custom: [
      customPurpose?.trim()
        ? `Please let me know your thoughts regarding ${customPurpose.trim()}.`
        : "Please let me know how you'd like to proceed from here.",
      "Looking forward to hearing your thoughts.",
    ],
  };

  const options = purposeClosings[purpose];
  let closing = options[variant % options.length];

  if (tone === "Formal") {
    closing = closing
      .replace("I'm", "I am")
      .replace("I'll", "I will")
      .replace("didn't", "did not")
      .replace("there's", "there is")
      .replace("you'd", "you would");
  }
  return closing;
}

function normalizeSentences(raw: string, fixGrammar: boolean): string {
  let cleaned = raw.trim();

  for (const [pattern, replacement] of CLEANUP_REPLACEMENTS) {
    cleaned = cleaned.replace(pattern, replacement);
  }

  cleaned = cleaned
    .replace(/^(hi|hello|hey)[,!.\s]*/i, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.!?])/g, "$1")
    .trim();

  if (!cleaned) return "";

  if (fixGrammar) {
    cleaned = cleaned.replace(/\bi\b/g, "I");
    cleaned = cleaned.replace(/\bi'm\b/gi, "I'm");
    cleaned = cleaned.replace(/\bi've\b/gi, "I've");
    cleaned = cleaned.replace(/\bi'll\b/gi, "I'll");
    cleaned = cleaned.replace(/\bi'd\b/gi, "I'd");
  }

  const parts = cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((sentence) => {
      const capitalized = sentence.charAt(0).toUpperCase() + sentence.slice(1);
      return /[.!?]$/.test(capitalized) ? capitalized : `${capitalized}.`;
    });

  return parts.join(" ");
}

/**
 * Rewrites Fiverr messages naturally and converts any restricted words
 * (e.g., "payment" -> "pay'ment") when enabled.
 */
export function rewriteFiverrMessage(
  input: string,
  config: RewriteConfig,
  variant = 0,
): string {
  const trimmed = input.trim();
  if (!trimmed) return "";

  // Mode 1: Keep user's exact message and only mask Fiverr restricted words.
  if (config.settings.onlyConvertRestrictedWords) {
    return convertRestrictedWordsInText(
      trimmed,
      config.settings.maskStyle,
      config.customWords,
      config.enabledCategories,
    );
  }

  const normalizedBody = normalizeSentences(trimmed, config.settings.fixGrammar);
  const opening = getOpeningByTone(config.tone, variant);
  const closing = getClosingByPurpose(
    config.purpose,
    config.tone,
    config.style,
    variant,
    config.customPurpose,
  );

  let body = normalizedBody;

  if (config.settings.improveStructure && body.length > 0) {
    if (config.tone === "Persuasive" && !/confident|value|help/i.test(body)) {
      body = `${body} My focus is delivering clean results that meet your exact goals on schedule.`;
    } else if (config.tone === "Polite" && !/thank|appreciate/i.test(body)) {
      body = `I appreciate the clarity here. ${body}`;
    } else if (config.tone === "Confident" && !/ready|experience/i.test(body)) {
      body = `${body} I can handle this smoothly from end to end.`;
    }
  }

  if (config.style === "Short & Clear" || config.advanced?.sentenceLength === "Concise") {
    const firstTwo = body.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");
    body = firstTwo || body;
  } else if (
    config.style === "Detailed & Professional" ||
    config.advanced?.sentenceLength === "Elaborate"
  ) {
    body = `${body} Everything will be structured clearly so you can check each deliverable without guesswork.`;
  }

  if (config.advanced?.formalityLevel && config.advanced.formalityLevel >= 4) {
    body = body
      .replace(/\bI'm\b/g, "I am")
      .replace(/\bI've\b/g, "I have")
      .replace(/\bI'll\b/g, "I will")
      .replace(/\bI'd\b/g, "I would")
      .replace(/\bcan't\b/gi, "cannot");
  }

  const customNote = config.advanced?.customInstructions?.trim();
  const instructionLine = customNote
    ? `\n\n(${customNote.charAt(0).toUpperCase() + customNote.slice(1).replace(/\.$/, "")}.)`
    : "";

  const britishNote =
    config.language === "English (UK)"
      ? (text: string) =>
          text
            .replace(/\boptimize\b/gi, "optimise")
            .replace(/\bcolor\b/gi, "colour")
            .replace(/\bcustomized\b/gi, "customised")
      : (text: string) => text;

  let result = britishNote(`${opening}\n\n${body}\n\n${closing}${instructionLine}`).trim();

  if (config.settings.convertRestrictedWords) {
    result = convertRestrictedWordsInText(
      result,
      config.settings.maskStyle,
      config.customWords,
      config.enabledCategories,
    );
  }

  return result;
}

/**
 * Generate a complete Fiverr message from a prompt in AI Text Generator.
 */
export function generateFiverrMessage(params: {
  prompt: string;
  category: MessagePurposeOption;
  tone: ToneOption;
  length: "Short" | "Medium" | "Detailed";
  variant?: number;
  maskStyle?: RestrictedMaskStyle;
  customWords?: RestrictedWordRule[];
}): string {
  const {
    prompt,
    category,
    tone,
    length,
    variant = 0,
    maskStyle = "apostrophe",
    customWords = [],
  } = params;
  const cleanPrompt = prompt.trim();
  if (!cleanPrompt) return "";

  const opening = getOpeningByTone(tone, variant);
  const topic =
    cleanPrompt.charAt(0).toLowerCase() +
    cleanPrompt.slice(1).replace(/[.!?]+$/, "");

  const coreLine =
    category === "Project Proposal"
      ? `Thank you for sharing the project brief. Regarding your request to ${topic}, I can take care of the full implementation cleanly and keep communication transparent at every stage.`
      : category === "Delivery Message"
        ? `I'm excited to share your completed work. To summarize: ${topic}. All requested files are attached and organized cleanly.`
        : category === "Revision Request"
          ? `Thank you for the update! I've noted your notes to ${topic} and am making those refinements carefully so everything matches your expectations.`
          : category === "Order Update"
            ? `Wanted to share a quick progress update — ${topic}. Everything is moving along on schedule.`
            : `Thank you for reaching out! Regarding ${topic}, I'd be glad to help and make sure everything is set up smoothly for you.`;

  const extraDetail =
    length === "Detailed"
      ? "\n\nHere is how we can keep things streamlined:\n• Clear milestone check-ins before final delivery\n• Clean, organized handoff files ready for immediate use\n• Prompt responses if any small adjustments are needed"
      : length === "Medium"
        ? "\n\nI'll make sure every detail is checked carefully before sharing the final version with you."
        : "";

  const closing = getClosingByPurpose(
    category,
    tone,
    length === "Short" ? "Short & Clear" : "Natural Human English",
    variant,
  );

  return convertRestrictedWordsInText(
    `${opening}\n\n${coreLine}${extraDetail}\n\n${closing}`,
    maskStyle,
    customWords,
  );
}
