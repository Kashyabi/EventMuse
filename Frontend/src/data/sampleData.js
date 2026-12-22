// Sample values from the Figma design. Replace each with an API call once the backend has it.
export const PLATFORM_STATS = { activeEvents: 64, templates: 18, inspiration: 42 };

export const RECENT_HOSTS = [
  { name: "Maya Rivera", email: "maya.rivera@studio.co", events: 3, seen: "Today, 7:53 PM" },
  { name: "Liam Chen", email: "liam@northstar.events", events: 5, seen: "Today, 4:18 PM" },
  { name: "Sofia Alvarez", email: "sofia@bloomgatherings.com", events: 2, seen: "Yesterday" },
  { name: "Noah Brooks", email: "noah@harborcreative.io", events: 4, seen: "Dec 14, 2026" },
];

export const PLATFORM_ACTIVITY = [
  { icon: "userAdd", title: "New event created by Maya Rivera", text: "Summer Garden Gala · Conservatory Hall (96 guests)", when: "12m ago" },
  { icon: "templates", title: "Template “Garden Soiree” updated", text: "Added default 10% contingency line to budget preset", when: "2h ago" },
  { icon: "tips", title: "Planning tip published", text: "“Backup venue plan” is now visible on user dashboards", when: "1d ago" },
];

export const TOP_TEMPLATES = [
  { name: "Garden Soiree", type: "Social & Galas", uses: 24 },
  { name: "Product Launch", type: "Corporate", uses: 19 },
  { name: "Studio Retreat", type: "Offsites", uses: 14 },
];

export const UPCOMING_EVENTS = [
  { name: "Summer Garden Gala", meta: "Aug 14, 2026 · Conservatory Hall · 96/110 guests confirmed", score: 92 },
  { name: "Product Launch Brunch", meta: "Sep 09, 2026 · Atrium Loft · 54/65 guests confirmed", score: 74 },
  { name: "Annual Studio Retreat", meta: "Oct 22, 2026 · Cedar Ridge Lodge · 34/40 guests confirmed", score: 68 },
];

export const TASKS = [
  { title: "Confirm catering headcount for Summer Garden Gala", due: "Due Aug 07", done: false },
  { title: "Send reminder invites for Product Launch Brunch", due: "Due Aug 19", done: false },
  { title: "Finalize floral moodboard in AI Vibe Generator", due: "", done: true },
];

export const RECENT_ACTIVITY = [
  { title: "12 new RSVPs received", text: "Summer Garden Gala · 25m ago" },
  { title: "Florist quote approved", text: "$1,850 logged in Budget Planner · 3h ago" },
  { title: "Menu tasting scheduled", text: "Atrium Loft · Yesterday" },
];

export const PLANNING_TIPS = [
  { title: "Set a buffer", text: "Keep 10% of the budget for surprises." },
  { title: "Invite early", text: "Send invitations 3 weeks ahead to improve RSVPs." },
];
