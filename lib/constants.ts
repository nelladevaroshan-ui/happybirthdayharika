/**
 * =====================================================================
 *  EASY CUSTOMIZATION CONFIG — Edit any text, date lock, or reasons here
 * =====================================================================
 */

/**
 * Optional "date lock" gate on the intro screen.
 * Set ENABLE_DATE_LOCK = true to ask Harika a sweet question before entering.
 * Accepted answers are compared case-insensitively with spaces/punctuation trimmed.
 */
export const ENABLE_DATE_LOCK = false; // Change to true to require the special date
export const DATE_LOCK_QUESTION = "Enter our special date (or her birthday) 💌";
export const DATE_LOCK_HINT = "Format: DDMM or DD/MM (e.g. 1112)";
export const SPECIAL_DATE_ANSWER = "1112"; // Change this to your special date or secret word

/**
 * Exact love letter paragraphs — rendered word/paragraph-by-paragraph on scroll.
 */
export const LOVE_LETTER_PARAGRAPHS: Array<{
  text: string;
  isGreeting?: boolean;
  isBold?: boolean;
  isHighlight?: boolean;
}> = [
  {
    text: "Happy Birthday, My Baby Harikaaaa! ❤️🥹😘🎂",
    isGreeting: true,
  },
  {
    text: "Finally, the most special day has arrived! ❤️ First of all, I want to thank God for bringing you into this beautiful world and making you a part of my life. 🥺❤️",
  },
  {
    text: "Baby, I don't know how to express everything I feel for you in words, but I want you to know that you mean so much to me. You are not just my girlfriend; you are my happiness, my peace, my favourite person, and one of the most beautiful parts of my life. ❤️🫂",
  },
  {
    text: "Your smile makes my day better, your happiness means everything to me, and even the smallest moments with you are precious to my heart. I wish I could be beside you right now, hug you tightly, look into your eyes, and tell you how much I love you. 🥹❤️",
  },
  {
    text: "On your special day, I wish you endless happiness, beautiful memories, good health, success, and everything your heart desires. May all your dreams come true, and may you always have a reason to smile. Never stop being the beautiful person you are, my love. ❤️",
  },
  {
    text: "I don't promise that every day will be perfect, but I promise that I'll always try my best to make you feel loved, valued, respected, and special. I want to create countless beautiful memories with you and celebrate many more birthdays together. 🫶🏻",
  },
  {
    text: "Once again, Happiest Birthday to my beautiful girl, my baby, my Harika! 😘❤️",
    isBold: true,
  },
  {
    text: "I LOVE YOU SO MUCHHH, BABYYYY! ♾️❤️🫂",
    isHighlight: true,
  },
  {
    text: "Enjoy your day to the fullest, my princess. You deserve all the love and happiness in this world. ❤️😘🎀",
  },
];

/**
 * Six flip-cards for Section 5: "Reasons why I love you".
 * Edit the front prompt or the heartfelt reason on the back anytime!
 */
export interface LoveReason {
  id: number;
  number: string;
  title: string;
  emoji: string;
  reason: string;
}

export const REASONS_I_LOVE_YOU: LoveReason[] = [
  {
    id: 1,
    number: "01",
    title: "Your Smile",
    emoji: "🥹",
    reason:
      "The way your smile lights up the whole room and instantly turns even my hardest days into pure sunshine.",
  },
  {
    id: 2,
    number: "02",
    title: "Your Kind Heart",
    emoji: "🫶🏻",
    reason:
      "How genuinely caring, gentle, and thoughtful you are — you make everyone around you feel safe and loved.",
  },
  {
    id: 3,
    number: "03",
    title: "The Little Moments",
    emoji: "✨",
    reason:
      "Even doing nothing at all with you feels like my favourite memory. Every call, laugh, and walk stays in my heart.",
  },
  {
    id: 4,
    number: "04",
    title: "My Peace",
    emoji: "🕊️",
    reason:
      "Talking to you feels like coming home. Whenever my mind is noisy, your voice is the calmest place in the world.",
  },
  {
    id: 5,
    number: "05",
    title: "Your Beauty",
    emoji: "🌹",
    reason:
      "Inside and out, you are breathtaking to me — whether you're dressed up like a princess or just being your cute self.",
  },
  {
    id: 6,
    number: "06",
    title: "Being Mine",
    emoji: "♾️",
    reason:
      "Thank you for choosing me, loving me, and letting me celebrate life with you. Here's to countless birthdays together.",
  },
];
