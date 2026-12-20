export type Publication = "draft" | "approved" | "published";
export type Product = {
  slug: string;
  name: string;
  logo: string;
  description: string;
  headline: string;
  intro: string;
  group: "Apps" | "Games";
  category: string;
  accent: string;
  platform: "Android";
  url: string;
  status: "In development" | "Early access" | "Available";
  publication: Publication;
  approvedForPublic: boolean;
  screenshots: { src: string; alt: string; width: number; height: number }[];
  features: { title: string; description: string }[];
  steps: { title: string; description: string }[];
  faq: { question: string; answer: string }[];
  privacyPath: string;
  supportEmail: string;
  note: string;
};
export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  technology: string[];
  screenshots: { src: string; alt: string }[];
  outcomes: { statement: string; evidenceReference: string }[];
  publication: Publication;
  approvedForPublic: boolean;
  confidential: boolean;
};

export const products: Product[] = [
  {
    slug: "women-fitness",
    group: "Apps",
    category: "Health & fitness",
    headline: "Your next workout starts at home.",
    description:
      "Explore home workouts, plan your routine, and follow your progress. Make movement part of your day with Women Fitness.",
    intro:
      "Choose routines for your core, arms, legs, or glutes. Follow animated demonstrations and build a workout plan around your experience, available time, and preferred training days.",
    accent: "#dbeee6",
    features: [
      {
        title: "Find your routine",
        description:
          "Explore workouts for different areas of the body and choose the experience that suits you.",
      },
      {
        title: "Follow each movement",
        description:
          "Animated demonstrations, timed exercises, and adjustable rest intervals guide your session.",
      },
      {
        title: "See your progress",
        description:
          "Review completed workouts, active minutes, and estimated calories over time.",
      },
    ],
    steps: [
      {
        title: "Plan your session",
        description: "Choose a routine and make room for it in your day.",
      },
      {
        title: "Follow the guidance",
        description: "Work through the exercises at a pace that suits you.",
      },
      {
        title: "Review your activity",
        description: "See what you completed and plan your next workout.",
      },
    ],
    faq: [
      {
        question: "Do I need an account?",
        answer:
          "Core workouts can be used without an account. Optional account and backup features are described in the privacy policy.",
      },
      {
        question: "Does the app contain ads?",
        answer:
          "The app contains ads and offers an optional Google Play purchase to remove them.",
      },
      {
        question: "Are calorie and BMI values exact?",
        answer:
          "They are estimates for general wellness. The app does not diagnose medical conditions or replace professional advice.",
      },
    ],
    note: "Fitness information and calorie or BMI estimates are for general wellness. Individual results vary.",
    name: "Women Fitness: Home Workouts",
    logo: "/products/women-fitness/icon.webp",
    url: "https://play.google.com/store/apps/details?id=com.womenfitness.womenworkout",
    status: "Available",
    publication: "published",
    approvedForPublic: true,
    platform: "Android",
    privacyPath: "/apps/women-fitness/privacy",
    supportEmail: "support@blynite.com",
    screenshots: [
      {
        src: "/products/women-fitness/screen-2.webp",
        width: 600,
        height: 1067,
        alt: "Women Fitness: Home Workouts — Google Play screenshot 2",
      },
      {
        src: "/products/women-fitness/screen-3.webp",
        width: 600,
        height: 1067,
        alt: "Women Fitness: Home Workouts — Google Play screenshot 3",
      },
      {
        src: "/products/women-fitness/screen-4.webp",
        width: 600,
        height: 1067,
        alt: "Women Fitness: Home Workouts — Google Play screenshot 4",
      },
      {
        src: "/products/women-fitness/screen-1.webp",
        width: 600,
        height: 338,
        alt: "Women Fitness: Home Workouts — Google Play screenshot 1",
      },
    ],
  },
  {
    slug: "qr-barcode-scanner",
    group: "Apps",
    category: "Everyday tools",
    headline: "Scan it. Save it. Keep moving.",
    description:
      "Read QR codes and barcodes, create your own codes, and keep useful results close with local history and favorites.",
    intro:
      "From a website link to a Wi-Fi code, bring scanning and QR creation into one simple tool. Review each result before choosing to copy, open, save, or share it.",
    accent: "#e0eee9",
    features: [
      {
        title: "Scan everyday codes",
        description:
          "Read supported QR and barcode formats with your camera, with a flashlight on supported devices.",
      },
      {
        title: "Create and share",
        description:
          "Make codes for links, text, Wi-Fi, contacts, email, or phone numbers. Save a PNG or share it.",
      },
      {
        title: "Find it again",
        description:
          "Search local history and mark favorites so useful codes are easy to return to.",
      },
    ],
    steps: [
      {
        title: "Scan or create",
        description:
          "Point your camera at a supported code or enter content to generate one.",
      },
      {
        title: "Review the result",
        description: "Check the content and choose the action you want.",
      },
      {
        title: "Keep what matters",
        description: "Save, share, or return to a record in local history.",
      },
    ],
    faq: [
      {
        question: "Is camera permission required?",
        answer:
          "Camera scanning uses camera permission. QR generation and history remain available without camera access.",
      },
      {
        question: "Does scanning automatically open a website?",
        answer:
          "No. Review the result and choose whether to open a link or take another available action.",
      },
      {
        question: "Can I save Wi-Fi codes?",
        answer:
          "You can export a live Wi-Fi QR image, which may contain a password. Recognized Wi-Fi history excludes passwords and cannot regenerate the code.",
      },
    ],
    note: "Review sensitive information before copying, saving, or sharing a code.",
    name: "QR & Barcode Scanner",
    logo: "/products/qr-barcode-scanner/icon.webp",
    url: "https://play.google.com/store/apps/details?id=com.blynite.qrtoolkit",
    status: "Available",
    publication: "published",
    approvedForPublic: true,
    platform: "Android",
    privacyPath: "/apps/qr-barcode-toolkit/privacy",
    supportEmail: "support@blynite.com",
    screenshots: [
      {
        src: "/products/qr-barcode-scanner/screen-1.webp",
        width: 600,
        height: 1067,
        alt: "QR & Barcode Scanner — Google Play screenshot 1",
      },
      {
        src: "/products/qr-barcode-scanner/screen-2.webp",
        width: 600,
        height: 1067,
        alt: "QR & Barcode Scanner — Google Play screenshot 2",
      },
      {
        src: "/products/qr-barcode-scanner/screen-3.webp",
        width: 600,
        height: 1067,
        alt: "QR & Barcode Scanner — Google Play screenshot 3",
      },
      {
        src: "/products/qr-barcode-scanner/screen-4.webp",
        width: 600,
        height: 1067,
        alt: "QR & Barcode Scanner — Google Play screenshot 4",
      },
    ],
  },
  {
    slug: "sleep-tracker",
    group: "Apps",
    category: "Sleep & wellbeing",
    headline: "Make space for a calmer night.",
    description:
      "Keep a personal sleep diary, unwind with calming sounds, and explore optional sound-event tracking on your own terms.",
    intro:
      "Choose a simple session timer or optional microphone tracking. Add morning notes, review patterns, and wind down with local sounds such as rain, moonlit water, and brown noise.",
    accent: "#e3e8f6",
    features: [
      {
        title: "Your night, your choice",
        description:
          "Use a timer without microphone access, or choose sound-event tracking when you want it.",
      },
      {
        title: "A personal sleep diary",
        description:
          "Record how rested you feel, add notes, and review weekly or monthly patterns.",
      },
      {
        title: "Sounds at your pace",
        description:
          "Choose local relaxation sounds, save favorites, and set a sleep timer.",
      },
    ],
    steps: [
      {
        title: "Choose your session",
        description:
          "Start with the timer or enable optional microphone tracking.",
      },
      {
        title: "Settle into your routine",
        description:
          "Choose a sound and the settings that feel right for tonight.",
      },
      {
        title: "Reflect in the morning",
        description: "Add a diary entry and explore your session information.",
      },
    ],
    faq: [
      {
        question: "Do I have to enable the microphone?",
        answer:
          "No. You can use the session timer without microphone permission.",
      },
      {
        question: "Are audio clips saved automatically?",
        answer:
          "Short sound-event clips are saved only when you enable clip saving. You can manage retention and delete saved clips.",
      },
      {
        question: "Does it measure sleep stages?",
        answer:
          "No. Sleep Tracker is a general wellness and journaling tool. Phone-based timing and sound events do not measure sleep stages or diagnose a medical condition.",
      },
    ],
    note: "General wellness and journaling only. Screenshots contain example data.",
    name: "Sleep Tracker",
    logo: "/products/sleep-tracker/icon.webp",
    url: "https://play.google.com/store/apps/details?id=dev.sleeptracker.coastal",
    status: "Available",
    publication: "published",
    approvedForPublic: true,
    platform: "Android",
    privacyPath: "/apps/sleep-tracker/privacy",
    supportEmail: "info@blynite.com",
    screenshots: [
      {
        src: "/products/sleep-tracker/screen-1.webp",
        width: 600,
        height: 1067,
        alt: "Sleep Tracker — Google Play screenshot 1",
      },
      {
        src: "/products/sleep-tracker/screen-2.webp",
        width: 600,
        height: 1067,
        alt: "Sleep Tracker — Google Play screenshot 2",
      },
      {
        src: "/products/sleep-tracker/screen-3.webp",
        width: 600,
        height: 1067,
        alt: "Sleep Tracker — Google Play screenshot 3",
      },
      {
        src: "/products/sleep-tracker/screen-4.webp",
        width: 600,
        height: 1067,
        alt: "Sleep Tracker — Google Play screenshot 4",
      },
    ],
  },
  {
    slug: "rickshaw-rush",
    group: "Games",
    category: "Arcade driving",
    name: "Rickshaw Rush: Rawalpindi",
    headline: "Small ride. Big Pindi energy.",
    description:
      "Dodge traffic, deliver chai, and race the Metrobus in an offline arcade driving game set in Rawalpindi, Pakistan.",
    intro:
      "Take on 17 missions across Pindi, keep your cargo safe, and earn a three-star finish. Customize your rickshaw in the garage or head out for a longer drive in Pindi Ki Sair.",
    accent: "#fff0bb",
    platform: "Android",
    logo: "/products/rickshaw-rush/icon.webp",
    url: "https://play.google.com/store/apps/details?id=com.blynite.rickshawrush",
    status: "Available",
    publication: "published",
    approvedForPublic: true,
    privacyPath: "/apps/rickshaw-rush/privacy",
    supportEmail: "support@blynite.com",
    features: [
      {
        title: "Take a ride through Pindi",
        description:
          "Deliver chai and biryani, find a gap in wedding traffic, and race the Metrobus across 17 missions.",
      },
      {
        title: "Make it your rickshaw",
        description:
          "Spend earned Coins on truck art, lights, and a custom number plate.",
      },
      {
        title: "Go a little further",
        description:
          "Collect fuel and dodge roadworks in Pindi Ki Sair, or replay a delivery for a three-star finish.",
      },
    ],
    steps: [
      {
        title: "Choose your mission",
        description:
          "Pick a delivery or challenge on the streets of Rawalpindi.",
      },
      {
        title: "Find your gap",
        description: "Dodge traffic, protect your cargo, and time your Boost.",
      },
      {
        title: "Make the next ride yours",
        description: "Earn Coins, visit the garage, and head out again.",
      },
    ],
    faq: [
      {
        question: "Can I play offline?",
        answer:
          "Yes. Missions work offline without an account. Online profiles, leaderboards, account recovery, purchases, and ads require a connection.",
      },
      {
        question: "What can I customize?",
        answer:
          "Visit the garage to add truck art, lights, and a custom number plate. Complete all four weekly challenges to unlock Festival Paint.",
      },
      {
        question: "Which languages can I play in?",
        answer: "Choose English, Urdu, or Roman Urdu in the game.",
      },
      {
        question: "Does the game contain ads or purchases?",
        answer:
          "Rickshaw Rush contains banner ads, optional rewarded ads, and Google Play in-app purchases. Removing banners leaves optional rewarded ads available.",
      },
      {
        question: "How do I manage my online profile or data?",
        answer:
          "Online features are optional. See the privacy policy and account-deletion page below for account recovery, backup removal, and profile-deletion instructions.",
      },
    ],
    note: "Core missions work offline. Optional online features, advertising, and purchase options are described in the privacy policy.",
    screenshots: [
      {
        src: "/products/rickshaw-rush/screen-1.webp",
        width: 720,
        height: 1280,
        alt: "A rickshaw approaches a wedding procession on Kashmir Road in Rickshaw Rush",
      },
      {
        src: "/products/rickshaw-rush/screen-2.webp",
        width: 720,
        height: 1280,
        alt: "A rickshaw races the Metrobus at Committee Chowk",
      },
      {
        src: "/products/rickshaw-rush/screen-3.webp",
        width: 720,
        height: 1280,
        alt: "Chai Express results showing two stars and mission goals",
      },
      {
        src: "/products/rickshaw-rush/screen-4.webp",
        width: 720,
        height: 1280,
        alt: "Classic Rickshaw garage with truck art, lights, and customization options",
      },
    ],
  },
  {
    slug: "hearth-and-hue",
    group: "Games",
    category: "Puzzle & restoration",
    headline: "A little color. A place to call home.",
    description:
      "Sort colorful bottles, solve satisfying puzzles, and bring a village back to life—one room at a time.",
    intro:
      "A winter storm has left Mara’s cottage in need of repair. Sort matching colors, earn Renovation Stars, and help restore the cottage and the village beyond.",
    accent: "#efe5d6",
    features: [
      {
        title: "Sort and solve",
        description:
          "Start with classic color sorting, then explore special vessels and connected reservoirs.",
      },
      {
        title: "Restore your surroundings",
        description:
          "Use Renovation Stars to repair shutters, lamps, furnishings, and workshop tools.",
      },
      {
        title: "Discover the next chapter",
        description:
          "Follow Mara’s story through illustrated rooms, workshops, and village spaces.",
      },
    ],
    steps: [
      {
        title: "Solve a bottle puzzle",
        description:
          "Move matching colors together and work toward a clear board.",
      },
      {
        title: "Earn Renovation Stars",
        description:
          "Turn completed puzzles into progress for your restoration.",
      },
      {
        title: "Bring a room to life",
        description: "Repair the cottage and continue into the village.",
      },
    ],
    faq: [
      {
        question: "Do I need an account to play?",
        answer: "No account is required to play.",
      },
      {
        question: "Can I adjust the game experience?",
        answer:
          "Settings include sound, reduced motion, and color-symbol options.",
      },
      {
        question: "Are there advertisements?",
        answer:
          "Advertising and optional rewards depend on the installed version and your privacy settings. The privacy policy explains the available controls.",
      },
    ],
    note: "Available features and advertising controls can vary by app version.",
    name: "Hearth & Hue: Bottle Puzzle",
    logo: "/products/hearth-and-hue/icon.webp",
    url: "https://play.google.com/store/apps/details?id=com.blynite.hearthandhue",
    status: "Available",
    publication: "published",
    approvedForPublic: true,
    platform: "Android",
    privacyPath: "/apps/hearth-and-hue/privacy",
    supportEmail: "support@blynite.com",
    screenshots: [
      {
        src: "/products/hearth-and-hue/screen-1.webp",
        width: 600,
        height: 1067,
        alt: "Hearth & Hue: Bottle Puzzle — Google Play screenshot 1",
      },
      {
        src: "/products/hearth-and-hue/screen-2.webp",
        width: 600,
        height: 1067,
        alt: "Hearth & Hue: Bottle Puzzle — Google Play screenshot 2",
      },
      {
        src: "/products/hearth-and-hue/screen-3.webp",
        width: 600,
        height: 1067,
        alt: "Hearth & Hue: Bottle Puzzle — Google Play screenshot 3",
      },
      {
        src: "/products/hearth-and-hue/screen-4.webp",
        width: 600,
        height: 1067,
        alt: "Hearth & Hue: Bottle Puzzle — Google Play screenshot 4",
      },
    ],
  },
  {
    slug: "maths-up",
    group: "Games",
    category: "Learning & numbers",
    headline: "Small challenges. Growing confidence.",
    description:
      "Make room for number practice with approachable arithmetic activities and progress you can return to.",
    intro:
      "Practice addition, subtraction, division, and multiplication tables in a straightforward Android learning game. Keep your scores and preferences on your device as you work through activities.",
    accent: "#fff0c8",
    features: [
      {
        title: "Practice the basics",
        description:
          "Explore arithmetic activities and selected multiplication tables.",
      },
      {
        title: "Build on your progress",
        description:
          "Follow levels and correct or incorrect answer counts as you practice.",
      },
      {
        title: "Make it your own",
        description: "Adjust sound and timer preferences to suit your session.",
      },
    ],
    steps: [
      {
        title: "Choose an activity",
        description: "Pick the arithmetic practice you want to work on.",
      },
      {
        title: "Try the questions",
        description: "Take your time with each challenge and keep practicing.",
      },
      {
        title: "Return to your progress",
        description: "Review scores and continue from saved local records.",
      },
    ],
    faq: [
      {
        question: "Is an account required?",
        answer:
          "No. Maths Up does not require an account or personal details to play.",
      },
      {
        question: "Does Maths Up show ads?",
        answer:
          "The current ad-free release, version 1.4.1 and later unless a later policy states otherwise, removes AdMob. Earlier installed versions may still show advertising.",
      },
      {
        question: "Where is progress saved?",
        answer:
          "Progress and preferences are saved on your device. Android backup and restore may include app data depending on your device settings.",
      },
    ],
    note: "Update to the latest available release for the current experience.",
    name: "Maths Up",
    logo: "/products/maths-up/icon.webp",
    url: "https://play.google.com/store/apps/details?id=com.creativeappshut.mathsfun",
    status: "Available",
    publication: "published",
    approvedForPublic: true,
    platform: "Android",
    privacyPath: "/apps/mathsup/privacy",
    supportEmail: "support@blynite.com",
    screenshots: [
      {
        src: "/products/maths-up/screen-1.webp",
        width: 600,
        height: 1067,
        alt: "Maths Up — Google Play screenshot 1",
      },
      {
        src: "/products/maths-up/screen-2.webp",
        width: 600,
        height: 1067,
        alt: "Maths Up — Google Play screenshot 2",
      },
      {
        src: "/products/maths-up/screen-3.webp",
        width: 600,
        height: 1067,
        alt: "Maths Up — Google Play screenshot 3",
      },
      {
        src: "/products/maths-up/screen-4.webp",
        width: 600,
        height: 1067,
        alt: "Maths Up — Google Play screenshot 4",
      },
    ],
  },
  {
    slug: "color-quest",
    group: "Games",
    category: "Puzzle & exploration",
    headline: "Bring an island back to life.",
    description:
      "Sort colorful tubes, earn stars, and discover a quiet island that changes as you progress.",
    intro:
      "Plan your pours through handcrafted color-sorting puzzles. Earn stars for your results and watch the shore, greenery, cottage, and beacon come together as you play.",
    accent: "#dceeea",
    features: [
      {
        title: "Find your next pour",
        description:
          "Work through 30 handcrafted puzzles with gradually more complex boards.",
      },
      {
        title: "Try another approach",
        description:
          "Undo a move or restart a board whenever you want a fresh start.",
      },
      {
        title: "Restore the island",
        description:
          "Reach restoration milestones and collect cosmetic tube styles along the way.",
      },
    ],
    steps: [
      {
        title: "Choose a puzzle",
        description:
          "Start gently and explore more involved boards as you progress.",
      },
      {
        title: "Sort the colors",
        description: "Move matching colors together until each tube is sorted.",
      },
      {
        title: "See the island change",
        description:
          "Use your earned stars to reach the next restoration milestone.",
      },
    ],
    faq: [
      {
        question: "Can I play offline?",
        answer:
          "Core puzzles and local progress work offline, with no account required.",
      },
      {
        question: "What happens if I close a puzzle?",
        answer:
          "An unfinished board starts over after the app closes. Completed results and saved settings remain.",
      },
      {
        question: "Are there accessibility options?",
        answer:
          "Settings include color numbers, reduced motion, and mute controls.",
      },
    ],
    note: "Progress is stored on your device. Clearing app data or uninstalling can remove it.",
    name: "Color Quest: Mystery Islands",
    logo: "/products/color-quest/icon.webp",
    url: "https://play.google.com/store/apps/details?id=org.colorquest.mysteryislands",
    status: "Available",
    publication: "published",
    approvedForPublic: true,
    platform: "Android",
    privacyPath: "/apps/color-quest/privacy",
    supportEmail: "support@blynite.com",
    screenshots: [
      {
        src: "/products/color-quest/screen-1.webp",
        width: 600,
        height: 1067,
        alt: "Color Quest: Mystery Islands — Google Play screenshot 1",
      },
      {
        src: "/products/color-quest/screen-2.webp",
        width: 600,
        height: 1067,
        alt: "Color Quest: Mystery Islands — Google Play screenshot 2",
      },
      {
        src: "/products/color-quest/screen-3.webp",
        width: 600,
        height: 1067,
        alt: "Color Quest: Mystery Islands — Google Play screenshot 3",
      },
      {
        src: "/products/color-quest/screen-4.webp",
        width: 600,
        height: 1067,
        alt: "Color Quest: Mystery Islands — Google Play screenshot 4",
      },
    ],
  },
];
export const caseStudies: CaseStudy[] = [];
export function isPublic(entry: {
  publication: Publication;
  approvedForPublic: boolean;
}) {
  return entry.publication === "published" && entry.approvedForPublic;
}
export const publicProducts = products.filter(isPublic);
export const publicCaseStudies = caseStudies.filter(
  (entry) => isPublic(entry) && !entry.confidential,
);
