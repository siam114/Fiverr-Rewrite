import type {
  GeneratorPreset,
  HistoryItem,
  LanguageOption,
  MessagePurposeOption,
  NotificationItem,
  SampleConversation,
  ToneOption,
  WritingStyleOption,
} from "@/types/rewriter";

export const TONE_OPTIONS: ToneOption[] = [
  "Professional",
  "Friendly",
  "Polite",
  "Confident",
  "Persuasive",
  "Casual",
  "Formal",
];

export const WRITING_STYLES: WritingStyleOption[] = [
  "Natural Human English",
  "Short & Clear",
  "Detailed & Professional",
  "Client-Friendly",
];

export const MESSAGE_PURPOSES: MessagePurposeOption[] = [
  "Client Reply",
  "Project Proposal",
  "Order Update",
  "Revision Request",
  "Delivery Message",
  "Follow-up Message",
  "Custom",
];

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  "English (US)",
  "English (UK)",
  "Auto-Detect",
  "Banglish / Informal",
  "Spanish",
  "French",
  "German",
];

export const SAMPLE_CONVERSATIONS: SampleConversation[] = [
  {
    id: "sample-1",
    label: "Payment & Email",
    purpose: "Client Reply",
    tone: "Professional",
    text: "Hi! Please complete the payment on Fiverr and share your email or whatsapp number if needed for project access.",
  },
  {
    id: "sample-2",
    label: "Delivery + Review",
    purpose: "Delivery Message",
    tone: "Friendly",
    text: "Your order is complete! Please check all files and leave a 5 star review and positive feedback if you liked the work.",
  },
  {
    id: "sample-3",
    label: "PayPal / Outside",
    purpose: "Client Reply",
    tone: "Polite",
    text: "Sorry, I cannot accept paypal, payoneer, or outside money transfer. All payment must stay inside Fiverr.",
  },
  {
    id: "sample-4",
    label: "Zoom / Contact",
    purpose: "Project Proposal",
    tone: "Confident",
    text: "We can do a quick zoom call to discuss the scope, timeline, and budget. Feel free to contact me before placing the order.",
  },
];

export const GENERATOR_PRESETS: GeneratorPreset[] = [
  {
    id: "preset-1",
    title: "Reply to a new client",
    category: "Client Reply",
    tone: "Friendly",
    length: "Medium",
    prompt:
      "Thank a prospective client for reaching out about a Shopify speed optimization project, confirm I checked their store link, and ask for collaborator access.",
  },
  {
    id: "preset-2",
    title: "Ask for project requirements",
    category: "Client Reply",
    tone: "Polite",
    length: "Medium",
    prompt:
      "Ask a client for brand colors, target audience, reference websites, and copy before starting their SaaS landing page design.",
  },
  {
    id: "preset-3",
    title: "Send a project proposal",
    category: "Project Proposal",
    tone: "Persuasive",
    length: "Detailed",
    prompt:
      "Pitch a 5-day Next.js + Tailwind web app build for $350 including responsive layout, SEO basics, and two revision rounds.",
  },
  {
    id: "preset-4",
    title: "Request additional information",
    category: "Order Update",
    tone: "Professional",
    length: "Short",
    prompt:
      "Let the buyer know I completed the initial wireframes and need their API endpoint details to hook up the checkout flow.",
  },
  {
    id: "preset-5",
    title: "Respond to a revision request",
    category: "Revision Request",
    tone: "Polite",
    length: "Short",
    prompt:
      "Acknowledge the client's request to adjust typography spacing and button contrast on mobile, and confirm delivery by tomorrow evening.",
  },
  {
    id: "preset-6",
    title: "Send a delivery notification",
    category: "Delivery Message",
    tone: "Friendly",
    length: "Medium",
    prompt:
      "Deliver the final logo package (SVG, PNG, PDF, and brand guidelines), summarize what is inside, and invite thoughts calmly.",
  },
];

export const INITIAL_HISTORY: HistoryItem[] = [
  {
    id: "hist-1",
    original:
      "hi sir please complete the payment on Fiverr and send your email for dashboard login access.",
    rewritten:
      "Hi there,\n\nPlease complete the pay'ment directly on Fiverr and share the temporary e'mail details needed for dashboard setup.\n\nLet me know if you have any questions or would like to move forward.",
    tone: "Professional",
    style: "Natural Human English",
    purpose: "Client Reply",
    createdAt: "2026-11-26T18:40:00.000Z",
    source: "Rewriter",
  },
  {
    id: "hist-2",
    original:
      "hello, your video editing is complete now. please check attachment and leave 5 star review.",
    rewritten:
      "Hi!\n\nYour video editing is complete. Please check the attachment and share your re'view when you have a moment.\n\nEverything is packaged and ready for you — reach out anytime if you have questions.",
    tone: "Friendly",
    style: "Client-Friendly",
    purpose: "Delivery Message",
    createdAt: "2026-11-26T16:15:00.000Z",
    source: "Rewriter",
  },
  {
    id: "hist-3",
    original:
      "sorry bro i cannot take paypal or whatsapp call, we have to keep everything inside fiverr.",
    rewritten:
      "Hello, and thank you for reaching out.\n\nI cannot accept pay'pal or a whats'app ca'll, as we need to keep all communication and orders directly inside Fiverr.\n\nLet me know if you have any questions or would like to move forward.",
    tone: "Polite",
    style: "Natural Human English",
    purpose: "Client Reply",
    createdAt: "2026-11-25T20:10:00.000Z",
    source: "Rewriter",
  },
  {
    id: "hist-4",
    original:
      "your money budget $30 is too low for full backend api + stripe integration. minimum is $180.",
    rewritten:
      "Hello,\n\nBecause the project requires a full backend API and st'ripe integration, a $30 mon'ey budget wouldn't cover the scope. I can deliver the complete build reliably for $180.\n\nIf this scope and timeline match what you have in mind, I'm ready to get started whenever you are.",
    tone: "Confident",
    style: "Short & Clear",
    purpose: "Project Proposal",
    createdAt: "2026-11-25T14:05:00.000Z",
    source: "Advanced Mode",
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Restricted Word Converter Active",
    description:
      "Flagged terms like payment, email, whatsapp, and review are automatically converted (e.g. pay'ment).",
    timeAgo: "12m ago",
    read: false,
  },
  {
    id: "notif-2",
    title: "Custom Words Supported",
    description:
      "Add your own Fiverr restricted keywords directly from the Original Message panel.",
    timeAgo: "2h ago",
    read: false,
  },
];

export const HELP_FAQS = [
  {
    question: "How does the Fiverr restricted word converter work?",
    answer:
      "Any flagged word in your message (such as payment, paypal, email, whatsapp, contact, or review) is automatically detected and converted using your chosen mask separator — by default an apostrophe, like payment → pay'ment.",
  },
  {
    question: "Can I convert ONLY restricted words without changing my sentence?",
    answer:
      "Yes! Enable 'Convert restricted words only' in Rewriting Controls (or click 'Convert Words Only' below the workspace) to preserve your exact message wording while converting flagged words.",
  },
  {
    question: "Can I add my own restricted words?",
    answer:
      "Yes. Click 'Custom Words' in the Original Message panel to add or remove any custom keyword you want automatically masked.",
  },
  {
    question: "Which separator style works best?",
    answer:
      "The default apostrophe format (pay'ment, e'mail, whats'app) is clean and readable. You can switch between apostrophe (pay'ment), hyphen (pay-ment), or dot (pay.ment) anytime.",
  },
];
