import { mediaUrl } from "@config/storage";

export type LifeCategory = "places" | "active" | "making" | "everyday";

export interface LifeCategoryMeta {
  id: LifeCategory;
  label: string;
}

export interface CaptionLink {
  text: string;
  href: string;
}

export interface LifePhoto {
  /** Sortable/parsable date string: "YYYY-MM" or "YYYY-MM-DD" (used only for year grouping & display; display order follows array order) */
  date: string;
  src: string;
  alt: string;
  category: LifeCategory;
  city: string;
  caption: string;
  link?: CaptionLink;
  todo?: boolean;
}

export const LIFE_CATEGORIES: readonly LifeCategoryMeta[] = [
  { id: "places", label: "Places" },
  { id: "active", label: "Active" },
  { id: "making", label: "Making" },
  { id: "everyday", label: "Everyday" },
];

export interface LifeContent {
  locale: "en" | "zh";
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  intro: string;
  allYearsLabel: string;
  yearSuffix: string;
  yearHeadingSuffix: string;
  allCategoriesLabel: string;
  allCitiesLabel: string;
  byYearLabel: string;
  yearAlbumsLabel: string;
  compactGridLabel: string;
  randomPhotoLabel: string;
  selectYearAria: string;
  categoryAria: string;
  cityAria: string;
  openPhotoPrefix: string;
  loadErrorPrefix: string;
  emptyState: string;
  photoSingular: string;
  photoPlural: string;
  citySingular: string;
  cityPlural: string;
  citySeparator: string;
  months: readonly string[];
  viewerAria: string;
  closeViewerAria: string;
  prevPhotoAria: string;
  nextPhotoAria: string;
  viewSameYearLabel: string;
  categories: readonly LifeCategoryMeta[];
  photos: readonly LifePhoto[];
}

export const LIFE_CONTENT: LifeContent = {
  locale: "en",
  metaTitle: "Life — Owen Li Murphy",
  metaDescription:
    "Photos from outside the lab: places, athletics, projects, and everyday life.",
  title: "Life",
  subtitle:
    "Photos from outside the lab: places I've been, how I stay active, what I build, and the people around me.",
  intro:
    "Outside of work and coursework, I spend most weekends running with Move Crew along the riverfront in Shanghai, riding my road bike, or tinkering with hardware and 3D-printed builds. These snapshots are a small record of the cities, training routines, and friends along the way.",
  allYearsLabel: "All years",
  yearSuffix: "",
  yearHeadingSuffix: "",
  allCategoriesLabel: "All categories",
  allCitiesLabel: "All cities",
  byYearLabel: "By year",
  yearAlbumsLabel: "Year albums",
  compactGridLabel: "Compact grid",
  randomPhotoLabel: "Random photo",
  selectYearAria: "Select year",
  categoryAria: "Category",
  cityAria: "City",
  openPhotoPrefix: "Open photo: ",
  loadErrorPrefix: "Photo unavailable: ",
  emptyState:
    "No photos match both filters. Reset category or city back to “All”.",
  photoSingular: "photo",
  photoPlural: "photos",
  citySingular: "city",
  cityPlural: "cities",
  citySeparator: ", ",
  months: [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
  viewerAria: "Photo viewer",
  closeViewerAria: "Close",
  prevPhotoAria: "Previous photo",
  nextPhotoAria: "Next photo",
  viewSameYearLabel: "View photos from this year",
  categories: LIFE_CATEGORIES,
  // Display order strictly follows the order of items in this array (no automatic sorting).
  photos: [
    {
      date: "2026-12",
      src: mediaUrl(
        "life/everyday/last-meal-in-shanghai-with-friends-before-masters-start-in-gatech-2026-12.webp",
      ),
      alt: "Farewell dinner at Yeli Xiali with friends from Move Crew before leaving Shanghai for Georgia Tech in Atlanta",
      category: "everyday",
      city: "Shanghai",
      caption:
        "Farewell dinner at Yeli Xiali with friends from Move Crew before leaving Shanghai to head back to Atlanta for my master's at Georgia Tech",
    },

    {
      date: "2026-12",
      src: mediaUrl("life/everyday/chris-bday-ye-shanghai-december-2026.webp"),
      alt: "Celebrating Chris's birthday over dinner at Ye Shanghai in Shanghai",
      category: "everyday",
      city: "Shanghai",
      caption:
        "Birthday dinner at Ye Shanghai for Chris, a friend from Move Crew who came to Shanghai for the marathon",
    },
    {
      date: "2026-11",
      src: mediaUrl("life/places/guanzhou-tower-2026-november.webp"),
      alt: "Standing in front of Canton Tower in Guangzhou",
      category: "places",
      city: "Guangzhou",
      caption: "In front of Canton Tower in Guangzhou",
    },
    {
      date: "2026-11",
      src: mediaUrl("life/everyday/li_kun_family_guangzhou_2026.webp"),
      alt: "Spending time with Li Kun and his family in Guangzhou",
      category: "everyday",
      city: "Guangzhou",
      caption: "Visiting Li Kun and his family in Guangzhou",
      link: {
        text: "Li Kun",
        href: "https://www.linkedin.com/in/mac-li-16789b175/",
      },
    },
    {
      date: "2026-10",
      src: mediaUrl("life/places/three-gorges-dam-october-2026.webp"),
      alt: "View of the Three Gorges Dam spanning the Yangtze River in Hubei, China",
      category: "places",
      city: "Yichang",
      caption:
        "Three Gorges Dam — the world's largest power station at 22,500 MW across 32 main turbines",
    },
    {
      date: "2026-06",
      src: mediaUrl("life/active/running-move-crew-june-2026.webp"),
      alt: "Group photo after a Sunday morning run with Move Crew run club in Shanghai",
      category: "active",
      city: "Shanghai",
      caption: "Sunday run with Move Crew",
    },
    {
      date: "2026-03",
      src: mediaUrl("life/places/shanghai-bund-daniel-iris.webp"),
      alt: "Evening skyline view along the Bund in Shanghai with Daniel Kaijzer and Iris",
      category: "places",
      city: "Shanghai",
      caption: "Evening along the Bund with Daniel Kaijzer and Iris",
      link: {
        text: "Daniel Kaijzer",
        href: "https://www.linkedin.com/in/danielkaijzer/",
      },
    },
    {
      date: "2026-01",
      src: mediaUrl("life/everyday/lafrench-tech-hackathon-jan-2026.webp"),
      alt: "Building BetterMe at the La French Tech Shanghai Hackathon in Shanghai",
      category: "everyday",
      city: "Shanghai",
      caption:
        "Building BetterMe, an AI avatar master trainer for L'Oréal, at the La French Tech Shanghai Hackathon",
      link: {
        text: "La French Tech Shanghai Hackathon",
        href: "https://www.frenchtechshanghai.com/upcoming-events/grow-ft-hackathon-2026/",
      },
    },
    {
      date: "2026-01",
      src: mediaUrl(
        "life/places/gavin-family-friends-jan-2026-shanghai-bund.webp",
      ),
      alt: "Along the Bund in Shanghai with Gavin, his family, and friends",
      category: "places",
      city: "Shanghai",
      caption: "Along the Bund in Shanghai with Gavin, his family, and friends",
    },
    {
      date: "2025-07",
      src: mediaUrl("life/everyday/toronto-2025-july-bda-celebration.webp"),
      alt: "Celebrating my birthday at a restaurant in Toronto",
      category: "everyday",
      city: "Toronto",
      caption: "Birthday dinner at a restaurant in Toronto",
    },
    {
      date: "2025-05",
      src: mediaUrl("life/places/stanford-dev-stanford-2025-may.webp"),
      alt: "Visiting Stanford University campus with Dev",
      category: "places",
      city: "Stanford",
      caption: "Visiting Stanford University campus with Dev",
      link: {
        text: "Dev",
        href: "https://www.linkedin.com/in/dev-kumar-409164134/",
      },
    },
    {
      date: "2025-04",
      src: mediaUrl(
        "life/everyday/brother-bachelor-celebration-2025-april.webp",
      ),
      alt: "Celebrating my older brother's bachelor party in Dallas",
      category: "everyday",
      city: "Dallas",
      caption: "Celebrating my older brother's bachelor party in Dallas",
    },
    {
      date: "2025-04",
      src: mediaUrl(
        "life/everyday/dinner-friends-old-town-arlington-2025-04.webp",
      ),
      alt: "Dinner with friends in Old Town near Arlington",
      category: "everyday",
      city: "Arlington",
      caption: "Dinner with friends in Old Town",
    },
    {
      date: "2024-09",
      src: mediaUrl("life/places/two-tower-taiyuan-2024-sept-with-yiran.webp"),
      alt: "Visiting Yongzuo Temple (Twin Pagoda Temple) in Taiyuan with Yiran Xu",
      category: "places",
      city: "Taiyuan",
      caption:
        "Visiting Yongzuo Temple (Twin Pagoda Temple) — featuring the Wenfeng and Xuanwen Pagodas, Taiyuan's iconic landmarks — with Yiran Xu",
    },
    {
      date: "2024-08",
      src: mediaUrl("life/places/great-wall-of-china-aug-2025.webp"),
      alt: "View along the Great Wall of China winding over green mountain ridges near Beijing",
      category: "places",
      city: "Beijing",
      caption: "Hiking the Great Wall during language immersion",
    },
    {
      date: "2024-08",
      src: mediaUrl("life/places/temple-of-heaven-2025.webp"),
      alt: "Hall of Prayer for Good Harvests at the Temple of Heaven in Beijing",
      category: "places",
      city: "Beijing",
      caption: "Visiting the Temple of Heaven during language immersion",
    },
    {
      date: "2024-05",
      src: mediaUrl("life/everyday/friends-nyc-hendry-2024.webp"),
      alt: "Celebrating Hendry's birthday in New York City",
      category: "everyday",
      city: "New York City",
      caption: "Birthday celebration for Hendry in NYC",
      link: {
        text: "Hendry",
        href: "https://www.linkedin.com/in/hendrychendrawan/",
      },
    },
    {
      date: "2023-12",
      src: mediaUrl("life/places/vegas-superkarts-gocart-2023-dec.webp"),
      alt: "Go-karting at Las Vegas Superkarts",
      category: "active",
      city: "Las Vegas",
      caption: "Go-karting at Las Vegas Superkarts",
    },
    {
      date: "2023-10",
      src: mediaUrl(
        "life/places/ship-ride-to-bainbridge-island-from-seattle-2023-oct.webp",
      ),
      alt: "Taking the Washington State Ferry from Seattle to Bainbridge Island across Puget Sound",
      category: "places",
      city: "Seattle",
      caption:
        "Crossing Puget Sound on Seattle's iconic Washington State Ferry route to Bainbridge Island",
    },
    {
      date: "2023-07",
      src: mediaUrl(
        "life/everyday/shiki-omakase-nyc-work-friends-2023-july.webp",
      ),
      alt: "First omakase sushi dinner at Shiki Omakase in New York City with work friends",
      category: "everyday",
      city: "New York City",
      caption:
        "My very first omakase sushi experience at Shiki Omakase in NYC with work friends — an incredible meal of about 8 pieces for roughly $70",
    },
    {
      date: "2023-04",
      src: mediaUrl("life/places/friends-trip-dc-2023-april.webp"),
      alt: "Trip to Washington, D.C. with friends",
      category: "places",
      city: "Washington, D.C.",
      caption: "Trip to Washington, D.C. with friends",
    },
    {
      date: "2023-01",
      src: mediaUrl(
        "life/everyday/team-secret-santa-astor-office-2023-jan.webp",
      ),
      alt: "Team Secret Santa gift exchange at the Astor Place office in New York City",
      category: "everyday",
      city: "New York City",
      caption:
        "Team Secret Santa gift exchange at the Astor Place office in NYC",
    },
    {
      date: "2022-12",
      src: mediaUrl("life/places/ice-skating-rockefeller-2022-dec.webp"),
      alt: "Ice skating at Rockefeller Center in New York City",
      category: "active",
      city: "New York City",
      caption: "Ice skating at Rockefeller Center in NYC",
    },
    {
      date: "2022-06",
      src: mediaUrl("life/places/one-world-trace-center-2022-jun.webp"),
      alt: "Visiting One World Trade Center while exploring New York City with roommates",
      category: "places",
      city: "New York City",
      caption:
        "Exploring New York City around One World Trade Center with my roommates shortly after moving to the city",
    },
    {
      date: "2020-08",
      src: mediaUrl("life/everyday/ar-15-hallsville-texas-2020-august.webp"),
      alt: "Shooting an AR-15 for the first time in Hallsville, Texas with my college roommate and his dad",
      category: "everyday",
      city: "Hallsville",
      caption:
        "Shooting an AR-15 for the very first time while visiting my college roommate's hometown of Hallsville, Texas — taught by him and his dad, and an unforgettable adrenaline rush",
    },
  ] satisfies readonly LifePhoto[],
} as const;
