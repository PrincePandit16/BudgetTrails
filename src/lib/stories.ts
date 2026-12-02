export type StorySection = {
  heading: string;
  paragraphs: string[];
  items?: string[];
};

export type ImageCredit = {
  author: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
};

export type Story = {
  slug: string;
  title: string;
  excerpt: string;
  destination: string;
  state: string;
  cost?: number;
  budgetLabel?: string;
  days?: number;
  category: string;
  image?: string;
  imageAlt?: string;
  imageCredit?: ImageCredit;
  author: string;
  authorAvatar?: string;
  date?: string;
  seoTitle?: string;
  metaDescription?: string;
  tag: string;
  content: StorySection[];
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
    slug: "gokarna-murudeshwar-honnavar-budget-backpacking",
    title: "Gokarna, Murudeshwar & Honnavar in ₹2,500: My 5-Day Budget Backpacking Trip",
    excerpt: "Five days of beaches, temples, train journeys and a boating trip along Karnataka's coast, on an approximate ₹2,500 budget.",
    destination: "Gokarna, Murudeshwar & Honnavar",
    state: "Karnataka",
    cost: 2500,
    budgetLabel: "Around ₹2,500",
    days: 5,
    category: "Budget backpacking",
    image: "/images/commons/gokarna-kudle-beach.jpg",
    imageAlt: "Sunset over the Arabian Sea at Kudle Beach in Gokarna",
    imageCredit: {
      author: "Pranabandhu Nayak",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sunset_in_the_Arabian_sea,_Kudle_Beach,_Gokarna,_Karnataka.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    author: "BudgetTrails",
    tag: "BUDGET BACKPACKING",
    expenseStatus: "estimated",
    content: [
      {
        heading: "Five days on the Karnataka coast",
        paragraphs: [
          "What if a few days by the sea, temple visits and a change of scenery didn't need a big budget? I set out with a backpack and a plan to explore Gokarna, Murudeshwar and Honnavar over five days. My total came to approximately ₹2,500.",
          "I kept costs down with trains, government buses and walking instead of relying on private transport. I also hitchhiked at several points whenever I got a chance or needed a lift. That was part of my personal experience, but a lift is never guaranteed, so keep public transport and walking options in mind when planning your own route.",
        ],
      },
      {
        heading: "Starting out in Gokarna",
        paragraphs: [
          "My journey began with a train to Gokarna Road Railway Station. From outside the station, I took a bus towards Gokarna town. Getting from there to my beach stay at Kudle Beach took a little more figuring out, and I hitchhiked for part of the way.",
          "I found a beachside stay for around ₹350 per 24 hours. I spent about four days in Gokarna, using it as a base for the beaches, temples and nearby sights. Staying simply gave me more room in the budget for the journey itself.",
        ],
      },
      {
        heading: "Temples, caves and the Gokarna coast",
        paragraphs: [
          "Gokarna was more than a beach stop for me. I visited temples and places with a very different feel from the shoreline.",
        ],
        items: [
          "Mahabaleshwar Temple and Mahaganpati Temple",
          "Parvati Temple",
          "Jatayu Tirth and Rama Tirth",
          "Gobharga Shiva Cave",
        ],
      },
      {
        heading: "Walking the five-beach trail",
        paragraphs: [
          "One of my favourite parts was exploring Gokarna's beach trail. Walking between beaches gave me wide-open views of the Arabian Sea and a chance to take the coast at my own pace. It was a memorable experience that didn't depend on booking an expensive activity.",
        ],
      },
      {
        heading: "Day five: Gokarna to Murudeshwar",
        paragraphs: [
          "After around four days in Gokarna, I set off early for Murudeshwar. At about 6 a.m., I took a bus from Gokarna bus stand to Gokarna Road Railway Station, then caught a train to Murudeshwar. From the station, I walked for a while and took a government bus towards the temple and beach area.",
          "Murudeshwar felt different from Gokarna: grand architecture and a major temple beside the coast. I had darshan at Murudeshwar Temple, then explored the Raja Gopuram and the giant Shiva statue.",
        ],
        items: [
          "The cave attraction and a viewpoint",
          "Murudeshwar Beach",
          "Nearby local markets",
        ],
      },
      {
        heading: "A boating stop in Honnavar",
        paragraphs: [
          "I continued on to Honnavar for a boating experience. It was a lovely way to finish the trip and see another part of Karnataka's coast. Between the beaches, temples, train rides and time on the water, the three destinations each brought something different to the journey.",
        ],
      },
      {
        heading: "How I kept the trip around ₹2,500",
        paragraphs: [
          "The ₹2,500 total is approximate, not a fixed or itemised trip price. Costs for a similar trip will depend on where you start, train fares, food, how long you stay and boating charges. These were the choices that helped me keep my spending low:",
        ],
        items: [
          "Used trains and government buses for longer journeys",
          "Walked where it made sense and hitchhiked at several points",
          "Stayed at a beachside place costing around ₹350 per 24 hours",
          "Spent time exploring beaches, temples and sights on foot",
          "Skipped expensive hotels and private taxis",
        ],
      },
      {
        heading: "Would I recommend this trip?",
        paragraphs: [
          "Absolutely. This journey reminded me that a memorable trip doesn't have to mean luxury hotels or premium transport. The local buses, walking, unexpected lifts and time spent exploring each place became part of the story.",
          "If you've been putting off travel because of the cost, start with a route you can plan carefully, check current fares and stay prices, and keep some extra money aside for changes. For me, Gokarna, Murudeshwar and Honnavar made five days feel full without needing a huge budget.",
          "This is based on my personal travel experience. Prices and transport availability can change, so check current fares and accommodation before you go.",
        ],
      },
    ],
  },
  {
    slug: "mysore-srirangapatna-budget-trip",
    title: "Mysore & Srirangapatna Under ₹2,000: A Budget Backpacker's Travel Story",
    excerpt: "Royal palaces, temples, local markets and riverside history across Mysore and Srirangapatna in roughly three days.",
    destination: "Mysore & Srirangapatna",
    state: "Karnataka",
    cost: 2000,
    budgetLabel: "Under ₹2,000",
    days: 3,
    category: "Budget backpacking",
    image: "/images/commons/mysore-palace.jpg",
    imageAlt: "Mysore Palace in Karnataka",
    imageCredit: {
      author: "Hari R",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mysore_Palace_(1).jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
    author: "BudgetTrails",
    tag: "BUDGET BACKPACKING",
    expenseStatus: "estimated",
    content: [
      {
        heading: "A Karnataka heritage trip on a small budget",
        paragraphs: [
          "I wanted to explore royal palaces, temples, historical monuments and local markets without spending much. Over roughly three days, I travelled around Mysore and Srirangapatna and kept my overall expenses below ₹2,000.",
          "My plan was simple: travel by train, choose an affordable dormitory, use public buses, and walk between nearby places. That left more of the trip for exploring the two historic destinations.",
        ],
      },
      {
        heading: "Day one: arriving in Mysore",
        paragraphs: [
          "After arriving in Mysore, I found a dormitory instead of booking an expensive hotel. It cost about ₹500 for two days, or around ₹250 per 24 hours, which helped keep accommodation within my budget.",
          "I started exploring the city at my own pace, including Mysore Palace, Jaganmohan Palace, the clock tower area and Ranganath Memorial. Mysore's royal heritage and historic architecture made for a full first day without needing to travel far between every stop.",
        ],
      },
      {
        heading: "Day two: Chamundi Hills and Devaraja Market",
        paragraphs: [
          "The next morning, I headed to Chamundi Hills. I took a bus from Mysore City Bus Stand; the fare was about ₹30 during my trip. After visiting Chamundeshwari Temple, I walked down the staircase route and stopped at the Nandi statue along the way.",
          "Back in the city, I explored Devaraja Market. Its flowers, garlands, spices, produce and local goods made it a lively place to wander. I also looked for Mysore Pak, the city's well-known sweet.",
        ],
      },
      {
        heading: "Day three: the history of Srirangapatna",
        paragraphs: [
          "For the next part of the trip, I took a train to Srirangapatna Railway Station. I visited Sri Ranganathaswamy Temple, where the garden nearby gave me a peaceful place to pause.",
          "I continued exploring sites connected with Tipu Sultan and the region's past, including Tipu Sultan's Palace, Daria Daulat Bagh and Gumbaz-e-Shahi. I also visited Kaveri Triveni Sangam and spent some time by the river.",
        ],
        items: [
          "Sri Ranganathaswamy Temple",
          "Tipu Sultan's Palace and Daria Daulat Bagh",
          "Kaveri Triveni Sangam",
          "Gumbaz-e-Shahi",
        ],
      },
      {
        heading: "How I kept the trip under ₹2,000",
        paragraphs: [
          "The total is based on my trip and is not a fixed package price. Your final cost will depend on where you start, train fares, food, entry tickets and other choices. These were the savings that mattered most for me:",
        ],
        items: [
          "Stayed in a dormitory for about ₹500 over two days",
          "Used trains and public buses instead of private transport",
          "Walked between nearby attractions where possible",
          "Kept food spending modest and skipped expensive restaurants",
        ],
      },
      {
        heading: "Would I recommend Mysore and Srirangapatna?",
        paragraphs: [
          "Definitely. Mysore brought together palaces, temples and the energy of its local market, while Srirangapatna offered a closer look at Karnataka's history, gardens and the Kaveri River. Travelling between them by train and using buses and walking in the cities made the trip manageable on a tight budget.",
          "This is based on my personal travel experience. Fares, entry fees and accommodation prices can change, so check current prices before travelling.",
        ],
      },
      {
        heading: "Trip at a glance",
        paragraphs: [],
        items: [
          "Destinations: Mysore and Srirangapatna",
          "Duration: approximately three days",
          "Total budget: less than ₹2,000",
          "Accommodation: dormitory, about ₹500 for two days",
          "Transport: train, public bus and walking",
          "Travel style: budget backpacking",
        ],
      },
    ],
  },
  {
    slug: "prayagraj-varanasi-budget-trip",
    title: "Prayagraj & Varanasi on a Budget: Kumbh Mela, Ghats and Street Food",
    excerpt: "Five days in Prayagraj and Varanasi, with temple visits, the Ganga ghats, local food and budget stays, for ₹3,000.",
    destination: "Prayagraj & Varanasi",
    state: "Uttar Pradesh",
    cost: 3000,
    budgetLabel: "₹3,000",
    days: 5,
    category: "Budget backpacking",
    image: "/images/commons/varanasi-munshi-ghat.jpg",
    imageAlt: "Munshi Ghat and riverfront buildings viewed from the Ganga in Varanasi",
    imageCredit: {
      author: "Marcin Białek",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Varanasi_Munshi_Ghat3.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
    author: "BudgetTrails",
    tag: "BUDGET BACKPACKING",
    expenseStatus: "estimated",
    content: [
      {
        heading: "Two spiritual cities, explored on a budget",
        paragraphs: [
          "My journey through Prayagraj and Varanasi brought together the Kumbh Mela, temples, riverfront walks, street food and a night beside the Ganga. I kept costs down with affordable accommodation, walking, local transport and a little bargaining.",
          "I spent ₹3,000 over five days on this trip. The prices below are from my visit, not current rates; check arrangements and prices before you travel.",
        ],
      },
      {
        heading: "Prayagraj during the Kumbh Mela",
        paragraphs: [
          "I reached Prayagraj during the Kumbh Mela. The gathering felt very different from an ordinary sightseeing trip: devotees, saints, visitors and travellers had come together from across India.",
          "One of the most memorable moments for me was taking a holy dip at Triveni Sangam, traditionally regarded as the meeting point of the Ganga, Yamuna and the believed-to-be-invisible Saraswati. Experiencing the devotion and scale of the gathering left a lasting impression.",
        ],
      },
      {
        heading: "Temples, bridges and local sweets",
        paragraphs: [
          "I also visited Bade Hanuman Ji Temple, known for its reclining Hanuman statue, and explored the large-scale arrangements around Bharat Mandapam. Crossing the temporary Pipa pontoon bridge was another interesting part of seeing how people moved around the Mela.",
          "I made time to try local sweets and snacks too, including gulab jamun and rasgulla. For accommodation, I found a government-run facility charging about ₹20 per day during my visit. It had basic facilities that suited a budget stay; availability, prices and rules may differ, so confirm before relying on it.",
        ],
      },
      {
        heading: "Finding an affordable stay in Varanasi",
        paragraphs: [
          "After Prayagraj, I headed to Varanasi and looked for a place to stay near Assi Ghat. I found an ashram dormitory for about ₹250 per 24 hours. I also appreciated that the accommodation fee supported teaching in a Gurukul-style educational setup.",
          "Varanasi's narrow lanes, markets, temples and ghats gave the city a character of its own. Staying nearby made it easier to explore on foot.",
        ],
      },
      {
        heading: "The temples I visited",
        paragraphs: [
          "I explored temples across the city, each with its own atmosphere and traditions. I experienced free Sparsh Darshan at Kashi Vishwanath Temple during my visit; arrangements and rules can change, so check the current guidance before going.",
        ],
        items: [
          "Kashi Vishwanath Temple",
          "Kal Bhairav Temple and Maa Annapurna Temple",
          "Sankat Mochan Hanuman Temple and Durga Temple",
          "Tulsi Manas Temple and Bharat Mata Temple",
          "Vishalakshi Temple",
          "Dhanvantari Koop and Chandra Koop",
        ],
      },
      {
        heading: "Walking Varanasi's 84 ghats",
        paragraphs: [
          "I set out to explore the 84-ghat stretch on foot. Each ghat had a different feel, from places of prayer and ritual to quieter spots beside the river. Walking along the Ganga let me take in the old city, the boats, the people and the changing atmosphere without spending on local transport.",
          "I also wanted to see the ghats from the river. After comparing prices and negotiating politely, I got a boat ride for about ₹100. The view of the temples and old buildings from the middle of the Ganga was very different. Boat prices vary by route, duration, season and boat, so agree on the details and fare before boarding.",
        ],
      },
      {
        heading: "A Varanasi food trail",
        paragraphs: [
          "Food became one of my favourite parts of the trip. Winter is the season for Malaiyo, a light, frothy dessert, and I enjoyed exploring local stalls and small shops instead of relying only on restaurants.",
        ],
        items: [
          "Malaiyo, especially in winter",
          "Kachori sabzi and tomato chaat",
          "Palwan Lassi and Banarasi paan",
          "Hing samosa from Hing Samosawala",
          "Chai, bun maska, toast and makhan toast at Lakshmi Chaiwala",
          "Other local sweets, snacks and rasvanti",
        ],
      },
      {
        heading: "Prasadam, bhandaras and spending carefully",
        paragraphs: [
          "I came across free-meal arrangements connected with Maa Annapurna Temple and bhandaras around temples and ghats. These can be useful, but they depend on timing and availability, so I would not plan a whole trip around them. Follow local rules, be respectful and take only what you need.",
        ],
      },
      {
        heading: "One night beside the Ganga",
        paragraphs: [
          "I spent an entire night at a ghat, and the city felt completely different after sunset and before morning. The quieter moments by the river became one of the memories I carried home.",
          "If you plan to stay out late, choose a safe, permitted place, respect local customs, secure your belongings and avoid restricted areas. Overnight stays may not be allowed at every ghat.",
        ],
      },
      {
        heading: "What helped me keep costs down",
        paragraphs: [
          "Affordable stays, walking and local food made it possible to experience a lot without relying on luxury accommodation or private transport. The prices below are from my visit and may no longer be available:",
        ],
        items: [
          "Prayagraj government accommodation: about ₹20 per day",
          "Varanasi ashram dormitory near Assi Ghat: about ₹250 per 24 hours",
          "Ganga boat ride after bargaining: about ₹100",
          "Walked the ghats and nearby temple areas where possible",
          "Checked local food and community meal options",
        ],
      },
      {
        heading: "Trip at a glance",
        paragraphs: [],
        items: [
          "Destinations: Prayagraj and Varanasi",
          "Highlights: Kumbh Mela, Triveni Sangam, temples and the Ganga ghats",
          "Accommodation: government facility and ashram dormitory",
          "Transport: train, walking and local transport",
          "Food: Malaiyo, kachori sabzi, tomato chaat, lassi and local snacks",
          "Duration: five days",
          "Overall trip total: ₹3,000",
        ],
      },
    ],
  },
  {
    slug: "salangpur-somnath-budget-trip",
    title: "Salangpur to Somnath in ₹2,000: A 3-Day Budget Backpacking Trip",
    excerpt: "Three days in Gujarat visiting Salangpur Hanuman Temple and Somnath, with free meals and accommodation in Salangpur and a low-cost coastal stay.",
    destination: "Salangpur & Somnath",
    state: "Gujarat",
    cost: 2000,
    budgetLabel: "Around ₹2,000",
    days: 3,
    category: "Budget backpacking",
    image: "/images/commons/somnath-temple.jpg",
    imageAlt: "Somnath Temple in Gujarat",
    imageCredit: {
      author: "Bibhas87",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%22_Somnath_Temple,_Gujarat_%22.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    author: "BudgetTrails",
    tag: "BUDGET BACKPACKING",
    expenseStatus: "estimated",
    content: [
      {
        heading: "Three days across Salangpur and Somnath",
        paragraphs: [
          "I travelled through Gujarat for three days, visiting Shri Salangpur Hanuman Temple and Somnath on an overall budget of approximately ₹2,000. I used trains, public buses, walking and hitchhiking where I could, and found simple accommodation that helped keep costs low.",
          "The facilities and prices mentioned here were available during my visit. Confirm current rules, rates and availability before making plans.",
        ],
      },
      {
        heading: "Day one: Botad and Salangpur Hanuman Temple",
        paragraphs: [
          "My journey began with a train to Botad, from where I made my way to Salangpur to visit Shri Kashtabhanjan Dev Hanumanji Temple. I had darshan and spent time exploring the peaceful temple surroundings.",
          "During my visit, I was able to use temple-provided accommodation without charge, and meals were available through the day. This made a big difference to my budget. These facilities are intended for devotees and may have specific rules, timings and availability, so check with the temple before relying on them.",
        ],
        items: [
          "Breakfast, lunch and dinner were available during my stay",
          "Accommodation cost during my visit: ₹0",
        ],
      },
      {
        heading: "Day two: continuing to Somnath",
        paragraphs: [
          "After Salangpur, I continued to Somnath, home to the famous Somnath Temple and one of the twelve Jyotirlingas. I looked for an affordable place to stay and found accommodation through the Somnath Temple Trust for about ₹90 per 24 hours. I stayed there for around two days.",
          "That rate was what I paid on my visit; room types, availability and prices may change. Check directly with the trust for current details.",
        ],
      },
      {
        heading: "Somnath Temple, beach and Baan Ganga",
        paragraphs: [
          "I visited Somnath Temple early in the morning. The architecture and quieter atmosphere made the visit memorable, and I was glad I had made time for morning darshan.",
          "Afterwards, I walked to Somnath Beach to enjoy the Arabian Sea and take a break from sightseeing. I also visited Baan Ganga, a coastal religious site connected with local traditions and legends.",
        ],
      },
      {
        heading: "Exploring the Somnath coastline",
        paragraphs: [
          "I wanted to see more than the main beach, so I explored much of the coastline and nearby viewpoints. I used local and public buses, walked where possible, and hitchhiked at some points when I had the opportunity. Hitchhiking was part of my personal trip; lifts are never guaranteed, so plan safe transport alternatives and use your judgment.",
          "Near the temple area, I found a local sightseeing bus that ran at around 10 a.m. and visited several temples and attractions for an affordable fare. Ask locally about the current route, timing and price before setting out.",
        ],
      },
      {
        heading: "How I kept the trip around ₹2,000",
        paragraphs: [
          "The overall trip cost was approximately ₹2,000. Free meals and accommodation in Salangpur helped, and in Somnath I used the low-cost trust accommodation. Trains, buses, walking and hitchhiking helped me avoid relying on private taxis.",
        ],
        items: [
          "Salangpur accommodation and meals were free during my visit",
          "Somnath Temple Trust accommodation was about ₹90 per 24 hours",
          "Used trains, public buses and local transport",
          "Walked around nearby attractions and the coast",
          "Hitchhiked at some points when I had the opportunity",
        ],
      },
      {
        heading: "Would I recommend this Gujarat trip?",
        paragraphs: [
          "Yes. Salangpur offered a welcoming place to visit and budget facilities for devotees, while Somnath brought together a major temple, beaches and coastal scenery. It was a simple three-day trip with plenty to explore without spending much.",
          "This is based on my personal experience. Temple facilities, meal arrangements, accommodation and transport can change, so check current details before travelling.",
        ],
      },
      {
        heading: "Trip at a glance",
        paragraphs: [],
        items: [
          "Destinations: Salangpur and Somnath, Gujarat",
          "Duration: three days",
          "Approximate total budget: ₹2,000",
          "Salangpur stay and meals: free during my visit",
          "Somnath accommodation: about ₹90 per 24 hours during my visit",
          "Transport: train, public buses, walking and hitchhiking",
          "Highlights: Salangpur Hanuman Temple, Somnath Temple, Somnath Beach, Baan Ganga and the coastline",
        ],
      },
    ],
  },
  {
    slug: "nashik-budget-travel-guide",
    title: "Exploring Nashik on a Budget: Temples, Forts, Treks, Waterfalls & Hidden Places",
    seoTitle: "Nashik Budget Travel Guide – Temples, Treks, Waterfalls & More",
    metaDescription: "Explore Nashik on a budget with Panchavati, Trimbakeshwar, Shirdi, Harihar Fort, Anjaneri, waterfalls, Sula Vineyards and affordable stay tips.",
    excerpt: "Stay longer and explore more in Nashik, from temples and forts to treks, waterfalls and the Gangapur Dam backwaters, with practical low-cost travel tips.",
    destination: "Nashik",
    state: "Maharashtra",
    budgetLabel: "No fixed trip total",
    category: "Budget Travel India",
    image: "/images/commons/nashik-sula-vineyards.jpg",
    imageAlt: "Vineyards at Sula in Nashik",
    imageCredit: {
      author: "Wikieditor11221",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sula_Vineyards_in_Nashik.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    author: "BudgetTrails",
    tag: "NASHIK TRAVEL GUIDE",
    content: [
      {
        heading: "Stay longer, explore more",
        paragraphs: [
          "Nashik is one of those destinations where you can spend days exploring and still find something new. It brings together temples, history, forts, trekking routes, waterfalls, vineyards and peaceful natural surroundings.",
          "I stayed in the region for an extended period, so I am not giving this story a fixed trip cost. Instead, these are places I explored and practical ways to keep a longer Nashik stay affordable.",
        ],
      },
      {
        heading: "Panchavati and the spiritual side of Nashik",
        paragraphs: [
          "Panchavati is one of Nashik's best-known areas for spirituality and history. I visited Kalaram Temple, Sita Gufa and Swaminarayan Temple, and also watched the Godavari Aarti near Panchavati. The evening rituals and devotional songs made it a memorable experience.",
          "If you visit, leave time to explore the area at a relaxed pace, especially in the evening.",
        ],
      },
      {
        heading: "Trimbakeshwar and a visit to Shirdi",
        paragraphs: [
          "Trimbakeshwar is known for Shri Trimbakeshwar Jyotirlinga Temple and is an important destination near Nashik. I explored the surrounding area and came across an affordable stay referred to as “Trimbakeshwari Maharaj.” Confirm the place's exact name, current arrangements and prices before travelling.",
          "I also visited Shirdi, home to the Sai Baba Temple. It can be planned as a separate visit or included in a longer Maharashtra itinerary.",
        ],
      },
      {
        heading: "Trekking around Nashik",
        paragraphs: [
          "Nashik makes a good base for exploring forts and mountain trails. I completed several treks during my time in the region:",
        ],
        items: [
          "Harihar Fort, known for its steep rock-cut steps",
          "Anjaneri, with natural scenery and religious significance",
          "Brahmagiri, near Trimbakeshwar",
          "Bhaskargad, another fort trek in the region",
        ],
      },
      {
        heading: "Waterfalls and time in nature",
        paragraphs: [
          "I also visited Dudhsagar Waterfall and Pine Waterfall. The waterfalls can be especially attractive during and after the monsoon, but access and conditions vary. Check local guidance, avoid strong currents and take care on slippery ground.",
        ],
      },
      {
        heading: "Sula Vineyards and Gangapur Dam backwaters",
        paragraphs: [
          "Nashik is well known for its vineyards, and I visited Sula Vineyards. I also spent time around the Gangapur Dam backwaters, a peaceful place to enjoy the surrounding views and take a break from temple visits and treks.",
        ],
      },
      {
        heading: "Pandavleni Caves",
        paragraphs: [
          "Pandavleni Caves are ancient rock-cut Buddhist caves and a worthwhile stop for anyone interested in history and architecture. I explored the caves and enjoyed the views without needing to plan an expensive outing.",
        ],
      },
      {
        heading: "How to explore Nashik on a low budget",
        paragraphs: [
          "Because I stayed for a longer period, I would rather share ways to manage costs than suggest one total that may not fit another traveller's itinerary.",
        ],
        items: [
          "Look for hostels, dormitories and shared accommodation instead of defaulting to hotels.",
          "Around Trimbakeshwar, compare affordable stays and confirm the current price and availability.",
          "Ask hostels or community spaces whether they offer volunteering in exchange for accommodation; confirm the work, terms and dates directly before arriving.",
          "Use available buses and public transport where practical, and compare the price with private taxis.",
          "Group nearby attractions together and give yourself enough time instead of rushing between distant places.",
        ],
      },
      {
        heading: "Give Nashik enough time",
        paragraphs: [
          "Nashik is more than a religious destination. From the Godavari Aarti in Panchavati to forts, waterfalls, vineyards and the Gangapur Dam backwaters, there is plenty to discover across the region.",
          "My biggest takeaway from staying here longer is simple: don't let your budget be the reason you postpone travelling. With planning, flexibility and affordable accommodation, you can explore at your own pace without needing to set one fixed trip total.",
          "For treks and waterfalls, check weather, access and local advice before setting out. Conditions can change, especially during the monsoon.",
        ],
      },
      {
        heading: "Nashik at a glance",
        paragraphs: [],
        items: [
          "Region: Nashik, Maharashtra",
          "Trip length: extended stay; no fixed duration",
          "Trip budget: no fixed total provided",
          "Highlights: Panchavati, Trimbakeshwar, Shirdi, forts, treks, waterfalls, Sula Vineyards and Gangapur Dam backwaters",
          "Budget options: dormitories, shared accommodation, volunteering opportunities and public transport",
        ],
      },
    ],
  },
];

export const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export const formatBudget = (story: Pick<Story, "cost" | "budgetLabel">) =>
  story.budgetLabel || (story.cost === undefined ? "Total not specified" : formatINR(story.cost));

export const getStoryImageSrc = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
