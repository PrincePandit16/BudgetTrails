export type Story = {
  slug: string;
  title: string;
  excerpt: string;
  destination: string;
  state: string;
  cost: number;
  days: number;
  category: string;
  image: string;
  author: string;
  authorAvatar?: string;
  date: string;
  tag: string;
  content: string[];
  isSample?: boolean;
  expenseStatus?: "actual" | "estimated" | "partially_estimated";
  expenses?: {
    transportation: number;
    accommodation: number;
    food: number;
    local_transport: number;
    activities: number;
    miscellaneous: number;
  };
};

export const stories: Story[] = [
  {
    slug: "slow-days-in-mcleodganj",
    title: "Slow days in the mountains: McLeod Ganj on a small budget",
    excerpt: "A peaceful four-day escape with pine-scented trails, warm momos and a room with a view.",
    destination: "McLeod Ganj",
    state: "Himachal Pradesh",
    cost: 4850,
    days: 4,
    category: "Mountain escapes",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
    author: "BudgetTrails",
    date: "Oct 18, 2025",
    tag: "MOUNTAINS",
    content: [
      "I took the overnight bus from Delhi with no grand itinerary—just four days to walk slowly, eat well and let the mountains set the pace. The bus was the biggest single expense, but booking a few days ahead kept it manageable.",
      "Most mornings began with chai near the square before the trail got busy. The walk to Bhagsu Falls is free, and the longer path toward Triund is worth setting aside a full day for. Check local trail conditions before you go, especially after rain.",
      "I stayed in a simple family-run guesthouse a short walk from the main road. Ask about the room in person if you're flexible; I found a clean room with a balcony for less than the first price I saw online.",
    ],
    isSample: true,
    expenseStatus: "estimated",
    expenses: { transportation: 1650, accommodation: 1600, food: 800, local_transport: 250, activities: 350, miscellaneous: 200 },
  },
  {
    slug: "jaipur-for-less",
    title: "Jaipur for less: pink streets, early mornings and ₹150 thalis",
    excerpt: "How I spent a long weekend finding the quieter corners of Rajasthan's Pink City.",
    destination: "Jaipur",
    state: "Rajasthan",
    cost: 3200,
    days: 3,
    category: "City breaks",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85",
    author: "BudgetTrails",
    date: "Sep 29, 2025",
    tag: "CITY BREAK",
    content: [
      "Jaipur rewards early starts. I reached Hawa Mahal just after sunrise, when the lanes were still quiet and the soft light made the old walls glow.",
      "The city bus and shared autos made it easy to get around without booking a cab for every stop. I planned one paid fort visit each day and filled the rest with walks through the old city and local markets.",
      "For lunch, I followed the office crowds to a small thali place away from the busiest tourist lanes. Simple, filling, and a lovely reminder that the best travel advice often comes from asking someone local.",
    ],
    isSample: true,
    expenseStatus: "estimated",
    expenses: { transportation: 900, accommodation: 800, food: 600, local_transport: 350, activities: 450, miscellaneous: 100 },
  },
  {
    slug: "konkan-coast-local",
    title: "The Konkan coast by local train and shared auto",
    excerpt: "A three-day coastal ramble, travelling slowly between quiet beaches and fishing villages.",
    destination: "Ganpatipule",
    state: "Maharashtra",
    cost: 2750,
    days: 3,
    category: "Beach days",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85",
    author: "BudgetTrails",
    date: "Sep 12, 2025",
    tag: "COASTAL",
    content: [
      "The slow train south is part of the trip. Window seats fill quickly, so I booked ahead and packed snacks for the ride through the green Konkan countryside.",
      "I kept the plan loose: one beach in the morning, a long lunch, and a walk at sunset. Shared autos run between the village and the shore, though it's worth asking about the return trip before heading out.",
      "This sample budget is an illustration, not a verified expense report. It includes a line for the small costs that are easy to forget when planning.",
    ],
    isSample: true,
    expenseStatus: "estimated",
    expenses: { transportation: 900, accommodation: 700, food: 600, local_transport: 150, activities: 200, miscellaneous: 200 },
  },
  {
    slug: "rishikesh-on-foot",
    title: "Rishikesh without a checklist: riverside walks and chai stops",
    excerpt: "A gentle two-day reset, mostly on foot, with room in the budget for an extra cup of chai.",
    destination: "Rishikesh",
    state: "Uttarakhand",
    cost: 1850,
    days: 2,
    category: "Slow travel",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=85",
    author: "BudgetTrails",
    date: "Aug 22, 2025",
    tag: "SLOW TRAVEL",
    content: [
      "Rishikesh can be as full or as quiet as you want it to be. I left my phone in my room for one morning and wandered along the river instead of racing between landmarks.",
      "Crossing the bridges on foot costs nothing, and some of my favourite moments came from sitting by the water with a cup of chai. Keep an eye on the current and follow local safety advice near the river.",
      "I chose a small stay close to the walkable centre and used local buses for the longer rides. The best savings came from slowing down, not from trying to squeeze in more.",
    ],
    isSample: true,
    expenseStatus: "estimated",
    expenses: { transportation: 600, accommodation: 550, food: 400, local_transport: 100, activities: 150, miscellaneous: 50 },
  },
];

export const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
