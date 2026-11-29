const env = import.meta.env || {};

export const SITE = {
  name: env.VITE_SITE_NAME || "Manas Mendiratta",
  titleLine: env.VITE_SITE_TITLE_LINE || "Video Editor | Videographer | Cinematographer",
  tagline: env.VITE_SITE_TAGLINE || "Stories shaped frame by frame.",
  email: env.VITE_SITE_EMAIL || "",
  phone: env.VITE_SITE_PHONE || "",
  whatsapp: env.VITE_SITE_WHATSAPP || "",
  photo: env.VITE_SITE_PHOTO || "assets/images/portrait.jpeg",
  socials: {
    LinkedIn: env.VITE_SOCIAL_LINKEDIN || "",
    Instagram: env.VITE_SOCIAL_INSTAGRAM || "",
    YouTube: env.VITE_SOCIAL_YOUTUBE || "",
    Vimeo: env.VITE_SOCIAL_VIMEO || ""
  }
};

export const HERO_VIDEO = "assets/videos/hero-loop.mp4";

export const CATEGORIES = [
  "Short Films", "Commercial Advertisements", "Brand Films", "Music Videos",
  "Reels & Short-Form", "Documentaries", "Motion Graphics", "Phonk Edit", "Public"
];

export const SOFTWARE = [
  "Premiere Pro", "After Effects", "Audition", "Photoshop", "Lightroom", "OBS Studio"
];

export const PLANS = [
  {
    g: "Edit packages",
    s: "Footage in, polished content out",
    items: [
      { n: "Signature Reel", m: "Up to 60 sec", d: "Instagram Reels and YouTube Shorts", p: "4,000" },
      { n: "Feature Video", m: "Up to 10 min", d: "YouTube, recipes, chef stories", p: "8,500" },
      { n: "Feature Video plus 2 Reels", m: "Three formats", d: "One story cut across three formats", p: "10,000" }
    ]
  },
  {
    g: "Shoot packages",
    s: "Cinema-grade visuals on location",
    items: [
      { n: "Half-Day Shoot", m: "About 4 hours", d: "Camera, lighting, and on-location direction", p: "8,000" },
      { n: "Full-Day Shoot", m: "Full day", d: "Extended coverage for multiple dishes, spaces, or looks", p: "14,000" },
      { n: "Content Day", m: "Shoot plus 6 edited reels", d: "A month of posts from a single production day", p: "30,000" }
    ]
  },
  {
    g: "Monthly partnerships",
    s: "Consistent content, zero chasing",
    items: [
      { n: "Starter", m: "4 reels and 1 shoot day", d: "4 edited reels and 1 shoot day every month", p: "30,000", pm: true },
      { n: "Growth", m: "8 reels and 2 shoot days", d: "8 edited reels and 2 shoot days every month", p: "55,000", pm: true }
    ]
  }
];

export const TERMS = [
  ["Booking", "A 50% advance confirms your date. The balance is due on delivery."],
  ["Revisions", "Two rounds of revisions are included in every package."],
  ["Rush delivery", "Express turnaround is available at a flat 40% of the project fee."],
  ["Timelines", "Delivery dates are agreed together before the shoot or edit begins."]
];

export const PROJECTS = [
  {
    title: "Bijuka - A Suspense and Thriller Short Film",
    category: "Short Films",
    year: "2024",
    description: "A Short Film by Trilochana Productions.",
    details: "Shot on a tight schedule and taken through the edit and finishing.",
    role: "Director of Photography, Editor, Colorist",
    videoUrl: "https://youtu.be/r3uMYbaqawc?si=loU1dbRQ4hY3Areh",
    thumbnail: "",
    mediaType: "video",
    aspectRatio: "16:9",
    software: ["Premiere Pro", "After Effects"]
  },
  {
    title: "A Night At Vicoli Global Foyer",
    category: "Reels & Short-Form",
    year: "2025",
    description: "Candle Light Friday at Vicoli, a Fine Dining Restaurant at Global Foyer Mall, Golf Course Road",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795874180/Vicoli_Global_Foyer.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865359/Vicoli_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Chef Sanjeev Kapoor",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Promotional Edit of Honorable Chef Sanjeev Kapoor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798793/Chef_Sanjeev_Kapoor.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865363/Chef_Sanjeev_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Chef Ranveer Brar",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Promotional Edit of Honorable Chef Ranveer Brar",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798782/Chef_Ranveer_Brar.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865363/Chef_Ranveer_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Chef Nishant Chaubey",
    category: "Reels & Short-Form",
    year: "2026",
    description: "RakshaBandhan and Onam feature with Chef Nishant Chaubey.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798914/Chef_Nishant_Chaubey.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865362/Chef_Nishant_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Biryani Matka Magic",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Hook-driven short-form edit.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798766/Biryani_Falling_vfx_Hook.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865362/Biryani_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro", "After Effects"]
  },
  {
    title: "Super Bikes Promo",
    category: "Reels & Short-Form",
    year: "2024",
    description: "Promotional Edit for Super Bikes Dealer",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795867351/Super_Bikes_Promo.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865361/Bike_thumb.jpg",
    mediaType: "video",
    aspectRatio: "16:9",
    software: ["Premiere Pro"]
  },
  {
    title: "Mr. Honerable",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Cinematic backlit short-form edit.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798771/Backlit_Cinematic_Hook.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865361/Backlit_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "AZOOL Hookah Launch",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Product reveal edit for Azool Hookah.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798759/Azool_Hookah_Product_Shoot.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865360/Azool_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro", "After Effects"]
  },
  {
    title: "After School Journey As a Chef",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Alumni Ishaan Arora shares his industry journey as a chef.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798872/Student_after_School_Journey.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865360/After_School_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "USA Blueberry Event",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Event coverage for USA Blueberry.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798894/USA_Blueberry_Event.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865358/USA_Blueberry_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Street Food Celebrational Buffet",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Student-prepared street food buffet showcase.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798873/Street_Food_Buffet.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865358/Street_food_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Lee Kum Kee Soya Sauce",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Promotional edit for Lee Kum Kee Japanese Style Soya Sauce.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798899/Lee_Kum_Kee_Soya_Sauce.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865357/Soya_Sauce_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Birthday Party of Snowberry's Founder Piyush Aggarwal",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Event recap edit for Snowberry.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798829/Snowberry_Gelato_Party.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865357/Snowberry_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Professional Student Graduation Testimonial",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Student and internship journey testimonial.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798867/Professional_Student_Testimonial.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865355/Professional_student_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Pearl Academy and American Pecan Event",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Masterclass event coverage for Pearl Academy and American Pecan.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798815/Pecan_and_Pearl_Academy_Event.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865355/Pecan_Pearl_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Pastry vs Culinary",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Comparison piece exploring pastry/bakery and culinary dynamics.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798777/Culinary_vs_Pastry.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865354/Pastry_vs_Culinary_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Russian Model with Hookah Phonk Edit",
    category: "Phonk Edit",
    year: "2025",
    description: "High-energy promotional edit.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795865366/Russian_Hookah_Phonk.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795866347/Russian_thumb.jpg",
    mediaType: "video",
    aspectRatio: "4:5",
    software: ["Premiere Pro"]
  },
  {
    title: "Honerable Chef Satish Arora",
    category: "Documentaries",
    year: "2026",
    description: "Documentary-style feature with Chef Satish Arora.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798901/Satish_Arora_Documentry.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865356/Satish_Arora_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Lee Kum Kee Oyster Sauce",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Promotional video for Lee Kum Kee Vegetarian Oyster Flavoured Sauce.",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798877/Lee_Kum_Kee_Oyster_Sauce.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865353/Oyster_Sauce_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  }
];