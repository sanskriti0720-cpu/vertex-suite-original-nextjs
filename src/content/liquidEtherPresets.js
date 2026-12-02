// Per-product LiquidEther settings for the product hero sections.
// Colours are chosen per product (brand colour first, then contrasting accents).
// Keys are the slugs in src/content/reference-products/index.json.

const base = {
  lightMode: true,
  autoDemo: true,
  autoSpeed: 0.5,
  autoIntensity: 3.5,
  mouseForce: 20,
  cursorSize: 100,
  persistence: 0.75,
  intro: true,
};

const whatsapp = (accent) => [accent, "#25D366", "#F5C542"];

export const liquidEtherPresets = {
  "agentic-ai-suite": { ...base, colors: ["#10B957", "#38BDF8", "#7C5CFF"], intensity: 2.75, persistence: 0.8 },
  "click-to-whatsapp-ads": { ...base, colors: ["#1877F2", "#25D366", "#F5C542"], intensity: 2.5 },
  "email-api": { ...base, colors: ["#EF4444", "#2563EB", "#F59E0B"], intensity: 2.5, mouseForce: 24 },
  "facebook-messenger": { ...base, colors: ["#0084FF", "#A855F7", "#F472B6"], intensity: 2.75 },
  "instagram-dm-automation": { ...base, colors: ["#E1306C", "#F77737", "#833AB4"], intensity: 3, mouseForce: 24 },
  "messaging-api": { ...base, colors: ["#4F46E5", "#06B6D4", "#F472B6"], intensity: 2.5 },
  "rcs-business-messaging": { ...base, colors: ["#1A73E8", "#34A853", "#FBBC04"], intensity: 2.5 },
  "sms-otp-api": { ...base, colors: ["#F59E0B", "#2563EB", "#EC4899"], intensity: 2.25 },
  "telegram-bot": { ...base, colors: ["#2AABEE", "#F59E0B", "#A855F7"], intensity: 2.75 },
  "verification-api": { ...base, colors: ["#EA580C", "#0EA5E9", "#22C55E"], intensity: 2.5 },
  "voice-api": { ...base, colors: ["#7C5CFF", "#EC4899", "#06B6D4"], intensity: 2.75, cursorSize: 120 },
  "voice-ivr": { ...base, colors: ["#7C5CFF", "#06B6D4", "#F59E0B"], intensity: 2.5 },
  "whatsapp-broadcast": { ...base, colors: whatsapp("#128C7E"), intensity: 3, mouseForce: 24 },
  "whatsapp-business-api": { ...base, colors: whatsapp("#128C7E"), intensity: 2.5 },
  "whatsapp-button": { ...base, colors: whatsapp("#128C7E"), intensity: 2.5 },
  "whatsapp-chatbot": { ...base, colors: whatsapp("#128C7E"), intensity: 2.5 },
  "whatsapp-forms": { ...base, colors: whatsapp("#128C7E"), intensity: 2.5 },
  "whatsapp-marketing": { ...base, colors: whatsapp("#128C7E"), intensity: 2.88, mouseForce: 24 },
  "whatsapp-payment": { ...base, colors: ["#128C7E", "#F5C542", "#2563EB"], intensity: 2.75 },
};
