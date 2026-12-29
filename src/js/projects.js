const env = import.meta.env || {};

export const SITE = {
  name: env.VITE_SITE_NAME || "Manas Mendiratta",
  titleLine: env.VITE_SITE_TITLE_LINE || "Video Editor | Videographer | Cinematographer",
  tagline: env.VITE_SITE_TAGLINE || "Stories shaped frame by frame.",
  email: env.VITE_SITE_EMAIL || "",
  phone: env.VITE_SITE_PHONE || "",
  whatsapp: env.VITE_SITE_WHATSAPP || "",
  photo:"https://res.cloudinary.com/v8cdtyxp/image/upload/v1795994963/3eaa80a8-1f6a-4de2-ac2d-99e7b5be2172.png",
  socials: {
    LinkedIn: env.VITE_SOCIAL_LINKEDIN || "",
    Instagram: env.VITE_SOCIAL_INSTAGRAM || "",
    YouTube: env.VITE_SOCIAL_YOUTUBE || "",
    Vimeo: env.VITE_SOCIAL_VIMEO || ""
  }
};

export const HERO_VIDEO = "assets/videos/hero-loop.mp4";

export const CATEGORIES = [
  "Short Films", "AI Generated", "Event Coverage",
  "Reels & Short-Form", "Documentaries", "Motion Graphics", "Phonk Edit", "Photography"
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
    role: "Assistant Director, Assistant Director of Photography, Editor",
    videoUrl: "https://youtu.be/r3uMYbaqawc?si=loU1dbRQ4hY3Areh",
    thumbnail: "",
    mediaType: "video",
    aspectRatio: "16:9",
    software: ["Premiere Pro", "After Effects"]
  },
   {
    title: "Perfora Electric Toothbrush (AI)",
    category: "AI Generated",
    year: "2025",
    description: "An AI Generated Video Made For Perfora's Newly Launched Electric Toothbrush",
    details: "",
    role: "Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795983144/Perfora_assignmet_2.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795983220/Toothbrush_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Google Flow", "Premiere Pro", "After Effects"]
  },
  {
    title: "Vikas Kumbh AI Summit 2026",
    category: "Event Coverage",
    year: "2026",
    description: "Coverage of Vikas Kumbh AI Summit at Pragati Maidan, exploring the evolving vision, applications, and future scope of artificial intelligence.",
    details: "Accompanied Chef Ajay Chopra at Vikas Kumbh AI Summit, Pragati Maidan, capturing his experience at the event and creating a dedicated event film around the conversations on the vision and future scope of artificial intelligence.",
    role: "Cinematography, Event Coverage & Video Editing",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1798554184/Chef_Ajay_Chopra_Vikas_Kumbh_captioned_1.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1798554357/Award_Recieving.jpg",
    mediaType: "video",
    aspectRatio: "16:9",
    software: ["Premiere Pro"]
  },
  {
    title: "Motion Graphic Podcast Trailer",
    category: "Motion Graphics",
    year: "2026",
    description: "A Motion Graphic Podcast Trailer to keep the Audience Hooked",
    details: "",
    role: "Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795983053/rontrailer2_1.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795983225/Motion_thumb.jpg",
    mediaType: "video",
    aspectRatio: "16:9",
    software: ["Premiere Pro", "After Effects"]
  },
  {
    title: "Chef Sanjeev Kapoor",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Promotional Edit of Honorable Chef Sanjeev Kapoor",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798793/Chef_Sanjeev_Kapoor.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865363/Chef_Sanjeev_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
   {
    title: "Chef Nishant Chaubey",
    category: "Reels & Short-Form",
    year: "2026",
    description: "RakshaBandhan and Onam feature with Chef Nishant Chaubey.",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798914/Chef_Nishant_Chaubey.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865362/Chef_Nishant_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Chef Ranveer Brar",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Promotional Edit of Honorable Chef Ranveer Brar",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798782/Chef_Ranveer_Brar.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865363/Chef_Ranveer_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
   {
    title: "Culinary 6 Months Journey Video",
    category: "Short Films",
    year: "2026",
    description: "Shot moments and struggles For 6 Months and Complied into ne single short film which made the students laugh and get emotional.",
    role: "Cinematographer, Editor",
    videoUrl: "https://youtu.be/pQjbdM-e_xE",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795984383/Culinary_journey_thumb.jpg",
    mediaType: "video",
    aspectRatio: "16:9",
    software: ["Premiere Pro"]
  },
  {
    title: "Honerable Chef Satish Arora",
    category: "Documentaries",
    year: "2026",
    description: "Documentary-style feature with Chef Satish Arora.",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798901/Satish_Arora_Documentry.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865356/Satish_Arora_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Mr. Honerable",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Cinematic backlit short-form edit.",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798771/Backlit_Cinematic_Hook.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865361/Backlit_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
   {
    title: "Pastry 6 Months Journey Video",
    category: "Short Films",
    year: "2026",
    description: "Shot moments and struggles For 6 Months and Complied into ne single short film which made the students laugh and get emotional",
    details: "",
    role: "Cinematographer, Editor",
    videoUrl: "https://youtu.be/JyaPVflvYv8",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865354/Pastry_thumb.jpg",
    mediaType: "video",
    aspectRatio: "16:9",
    software: ["Premiere Pro", "After Effects"]
  },
  {
    title: "Coconut Gelato",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Freshly Made and Plated Coconut Gelato",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798804/Coconut_Gelato.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865348/Coconut_Gelato_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Dark Cinematic Edit For American Pecan Struddle",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Hand Pulled American Pecan & Wild Mushroom Struddle In Making",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798773/Dark_Cinematic_Pecan_and_Wild_Mushroom_Strudel.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865348/Dark_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Biryani Matka Magic",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Hook-driven short-form edit.",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798766/Biryani_Falling_vfx_Hook.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865362/Biryani_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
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
    title: "AZOOL Hookah Launch",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Product reveal edit for Azool Hookah.",
    role: "Cinematographer, Editor",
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
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798872/Student_after_School_Journey.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865360/After_School_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Super Bikes Promo",
    category: "Reels & Short-Form",
    year: "2024",
    description: "Promotional Edit for Super Bikes Dealer",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795867351/Super_Bikes_Promo.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865361/Bike_thumb.jpg",
    mediaType: "video",
    aspectRatio: "16:9",
    software: ["Premiere Pro"]
  },
  {
    title: "USA Blueberry Event",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Event coverage for USA Blueberry.",
    role: "Cinematographer, Editor",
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
    role: "Cinematographer, Editor",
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
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798899/Lee_Kum_Kee_Soya_Sauce.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865357/Soya_Sauce_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Culinary Course Advertisment",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Scroll Stoping Course Advertisment for Marketing the Course",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795798787/Culinary_Course_Advertisment.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865348/Culinar_Ad_thumb.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: ["Premiere Pro"]
  },
  {
    title: "Birthday Party of Snowberry's Founder Piyush Aggarwal",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Event recap edit for Snowberry.",
    role: "Cinematographer, Editor",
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
    role: "Cinematographer, Editor",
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
    role: "Cinematographer, Editor",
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
    role: "Cinematographer, Editor",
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
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795865366/Russian_Hookah_Phonk.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795866347/Russian_thumb.jpg",
    mediaType: "video",
    aspectRatio: "4:5",
    software: ["Premiere Pro"]
  },
  {
    title: "OG Chevrolet Sail",
    category: "Reels & Short-Form",
    year: "2026",
    description: "Tribute To A Scarce Sedan Chevrolet Sail",
    role: "Cinematographer, Editor",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1795874170/Chevy_Sail.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795865348/Chevy_thumb.jpg",
    mediaType: "video",
    aspectRatio: "16:9",
    software: ["Premiere Pro"]
  },
  {
    title: "Sugar Showpeice",
    category: "Photography",
    year: "2026",
    description: "Chef Anil Rohira Felchlin Switzerland Represetative India, made a hand pulled molten sugar showpeice",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799731/Sugar_Showpiece.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
  {
    title: "Rice Paper Rolls",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799731/Rice_Paper_Rolls.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
  {
    title: "Pesto Sandwich",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799731/Pesto_Sandwich_Photo.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
  {
    title: "Vietnamese Pho",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799731/Vietnamese_Ph%C3%B6.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
  {
    title: "Luxe Shisha Menu Launch Photo",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799731/Menu_Launch_Photo.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
  {
    title: "Soba Noodles",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799731/Soba_Noodles.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
  {
    title: "Challah Bread",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799730/Challah_Bread.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
  {
    title: "Plated Crepe",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799730/Crepe.jpg",
    mediaType: "image",
    aspectRatio: "4:3",
    software: ["Photoshop"]
  },
   {
    title: "Chocolate and Coffee Verine",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799730/Chocolate_and_Coffe_Verine.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
   {
    title: "Lotus Biscoff Crepe",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799730/Lotus_Biscoff.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
   {
    title: "Drumsticks of Heaven",
    category: "Photography",
    year: "2026",
    description: "",
    role: "Cinematographer, Editor",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1795799730/Drumstick_of_Heaven.jpg",
    mediaType: "image",
    aspectRatio: "3:4",
    software: ["Photoshop"]
  },
];


export const TESTIMONIALS = [
  {
    title: "A Word from Chef Ajay Chopra",
    category: "Video Testimonial",
    year: "2026",
    description: "A recommendation from Chef Ajay Chopra.",
    details: "A recommendation from Chef Ajay Chopra.",
    role: "Client Testimonial",
    videoUrl: "https://res.cloudinary.com/v8cdtyxp/video/upload/v1798554335/Chef_Ajay_Chopra_Testimonial.mp4",
    thumbnail: "https://res.cloudinary.com/v8cdtyxp/image/upload/v1798554641/iZi_5cj__O3OuleRPMNYp4_F1LpxqYIRvfGisujznEl3XZ93mowcnhkAQdj6QYuOxaFYdGHurB2weaFyIqmyjuMy6fv1-3a6Wk681m-D8VrLveq60D4Fa2j5hvud_Sx0JrIu_X3Zz53cJSMml-Cs02u-8CXcaALCvN7BjrtsMJmsmzX7BpQdd4f2yl_ShD4u.jpg",
    mediaType: "video",
    aspectRatio: "9:16",
    software: []
  }
];
