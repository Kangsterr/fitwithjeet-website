// All editable site content lives here. Update text, links and images in this
// file; the page components read from it.

export const site = {
  name: "FitWithJeet",
  coach: "Simranjeet Singh",
  tagline: "Helping busy women build a stronger, healthier version of themselves.",
  instagram: "https://www.instagram.com/fitwithjeet/",
  instagramHandle: "@fitwithjeet",
  bookingUrl: "https://link.roasmail.com/widget/bookings/dccc",
  // TODO: add Jeet's contact email. While empty, the contact form sends
  // people to the booking page instead of opening an email.
  email: "",
  // Hero photo of Jeet (supplied by Harkirat).
  // Set to null to show the placeholder box instead.
  heroImage: "/images/hero.jpg" as string | null,
  // Photo for the "Hi, I'm Jeet" section. Set to null to show a placeholder.
  coachImage: "/images/coach.jpg" as string | null,
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Results", href: "#results" },
  { label: "FAQ", href: "#faq" },
];

export const heroBadges = [
  "MNU Certified Nutritionist (UK)",
  "Online 1:1 coaching",
  "1500+ lives transformed",
];

export const stats = [
  { value: "1500+", label: "Lives transformed" },
  { value: "90", label: "Day programs" },
  { value: "23K", label: "Instagram community" },
];

// PLACEHOLDER: replace with real client reviews (with permission).
export const testimonials = [
  { name: "Client name", when: "Month 2026", quote: "Placeholder: paste a real client review here." },
  { name: "Client name", when: "Month 2026", quote: "Placeholder: paste a real client review here." },
  { name: "Client name", when: "Month 2026", quote: "Placeholder: paste a real client review here." },
];

// Before/after photos from @fitwithjeet client posts. Add a `caption`
// (e.g. duration or weight change) where known.
export const transformations: { image: string; caption?: string }[] = [
  { image: "/images/results/result-1.jpg" },
  { image: "/images/results/result-2.jpg" },
  { image: "/images/results/result-3.jpg", caption: "67.9 kg → 52.7 kg" },
];

export const helpPoints = [
  {
    title: "No crash diets",
    body: "A plan you can actually follow, so the weight stays off after the 90 days.",
  },
  {
    title: "Meals built around your food",
    body: "Nutrition that fits the food you already cook and enjoy at home.",
  },
  {
    title: "PCOD and thyroid support",
    body: "Guidance shaped around hormones, energy levels and your medical history.",
  },
  {
    title: "Weekly check-ins",
    body: "Regular reviews and adjustments so you always know what to do next.",
  },
];

// TODO: confirm program names, inclusions and prices with Jeet.
export const programs = [
  {
    name: "Nutrition coaching",
    price: "Price on call",
    points: ["Personalised meal plan", "Weekly check-ins", "Chat support"],
  },
  {
    name: "90-day fat loss",
    price: "Price on call",
    points: ["Nutrition and training plan", "Lose 5–10 kg and get toned", "Weekly progress reviews"],
    featured: true,
  },
  {
    name: "PCOD and thyroid care",
    price: "Price on call",
    points: ["Hormone-friendly nutrition", "Lifestyle and habit coaching", "Ongoing support"],
  },
];

export const goals = ["Fat loss", "Getting toned", "PCOD / PCOS", "Thyroid", "Other"];

export const faqs = [
  {
    q: "I'm a complete beginner. Is this for me?",
    a: "Yes. Every plan starts from where you are today, whatever your current fitness level.",
  },
  {
    q: "I have PCOD or a thyroid condition. Can you help?",
    a: "Yes. Many clients come with PCOD or thyroid concerns, and the plan is built around them.",
  },
  {
    q: "I'm busy. How much time does it take?",
    a: "The program is designed for busy women, with simple meals and workouts that fit your day.",
  },
  {
    q: "When will I see results?",
    a: "Most clients notice changes in energy and how their clothes fit within the first few weeks.",
  },
];
