/**
 * Central content configuration.
 * Edit this file to update all copy across the website without touching components.
 */

export const site = {
  name: "Ayush Shukla",
  title: "Maths Student • Brand Builder",
  description:
    "Ayush Shukla is a 16-year-old maths student in Gujarat, India, building ZevroKart and working with Vercity Growth.",
  monogram: "AS",
  email: "zevrokart@gmail.com",
  whatsapp: "https://wa.me/1234567890",
  location: "Gujarat, India",
  websites: {
    zevrokart: "https://zevrokart.com",
    vercityGrowth: "https://vercity-growth.vercel.app/",
  },
  social: {
    instagram: "https://www.instagram.com/zevro.kart?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
    facebook: "https://www.facebook.com/profile.php?id=61597108658040",
  },
  nav: [
    { label: "HOME", href: "#home" },
    { label: "ABOUT", href: "#about" },
    { label: "BUSINESS", href: "#business" },
    { label: "CREATIVE", href: "#creative" },
    { label: "ADVERTISING", href: "#advertising" },
    { label: "SEO", href: "#seo" },
    { label: "PROJECTS", href: "#projects" },
    { label: "CONTACT", href: "#contact" },
  ],
};

export const hero = {
  eyebrow: "MATHS STUDENT • BRAND BUILDER",
  headline: ["I'M AYUSH SHUKLA.", "MATHS STUDENT & BUILDER."],
  subhead:
    "I'm 16, studying maths, building ZevroKart, and working with Vercity Growth.",
  primaryCta: "EXPLORE MY WORLD",
  secondaryCta: "LET'S WORK TOGETHER",
  scrollDown: "SCROLL",
};

export const about = {
  headline: "LEARNING. BUILDING. GROWING.",
  subhead: "I'M AYUSH SHUKLA.",
  intro: {
    label: "01 — INTRODUCTION",
    title: "A student building ideas alongside his studies.",
    body:
      "I'm a 16-year-old maths student living in Gujarat, India. Alongside my studies, I run my brand ZevroKart and work with Vercity Growth. This site is where I'll share what I'm building and the work I'm doing.",
  },
  journey: {
    label: "02 — WHAT I'M DOING",
    title: "Study and work in progress.",
    items: [
      {
        year: "STUDENT",
        title: "Mathematics",
        body: "Studying maths while exploring ideas and building practical experience.",
      },
      {
        year: "MY BRAND",
        title: "ZevroKart",
        body: "Building my brand. Visit the website to see more.",
      },
      {
        year: "WORKING WITH",
        title: "Vercity Growth",
        body: "Working with the Vercity Growth team.",
      },
    ],
  },
  philosophy: {
    label: "03 — MY APPROACH",
    title: "Learn by doing.",
    body:
      "I'm early in my journey, balancing school with real-world work. I'm focused on learning, contributing, and improving through the projects I take on.",
  },
  ambitions: {
    label: "04 — NEXT",
    title: "More to come.",
    body: "I'll share more of my work and creative ads here as they're ready.",
  },
};

export const businesses = {
  label: "01 — BUSINESS",
  headline: "WHAT I'M BUILDING AND WORKING ON.",
  intro:
    "I'm building my brand, ZevroKart, and working with Vercity Growth. Visit the websites to learn more.",
  items: [
    {
      id: "zevrokart",
      name: "ZevroKart",
      role: "My brand",
      description: "A brand I'm building alongside my studies.",
      image: "/images/zevro-logo.jpg",
      link: site.websites.zevrokart,
      website: "zevrokart.com",
      category: "My brand",
    },
    {
      id: "vercity-growth",
      name: "Vercity Growth",
      role: "Company I work with",
      description: "I work with the Vercity Growth team.",
      image: "/images/vercity-growth-logo.jpg",
      link: site.websites.vercityGrowth,
      website: "vercity-growth.vercel.app",
      category: "Work",
    },
  ],
};

export const creative = {
  label: "02 — CREATIVE",
  headline: "EVERY FRAME HAS A PURPOSE.",
  intro:
    "Cinematic editing, visual storytelling and creative direction. From brand films to social content, every cut is intentional.",
  categories: [
    "Commercials",
    "Brand Films",
    "Social Media",
    "Reels",
    "Cinematic Edits",
    "Promotional Videos",
    "Product Videos",
  ],
  tools: [
    "Adobe Premiere Pro",
    "After Effects",
    "DaVinci Resolve",
    "Final Cut Pro",
    "Photoshop",
    "Lightroom",
  ],
  projects: [
    { id:"creative-01", title:"Seasonal Campaign", client:"Apparel Brand", category:"Social Media", image:"/creative/creative-01.jpg", video:"", thumbnail:"/creative/creative-01.jpg", description:"Seasonal fashion campaign creative with a clean ecommerce presentation.", contribution:"Art Direction, Campaign Design" },
    { id:"creative-02", title:"BoonBeat Campaign", client:"BoonBeat", category:"Commercials", image:"/creative/creative-02.jpeg", video:"", thumbnail:"/creative/creative-02.jpeg", description:"Branded fashion creative for BoonBeat's lifestyle collection.", contribution:"Creative Design, Visual Direction" },
    { id:"creative-03", title:"Botanique Edit", client:"Birdien", category:"Social Media", image:"/creative/creative-03.jpg", video:"", thumbnail:"/creative/creative-03.jpg", description:"Botanical back-print tee campaign with editorial styling.", contribution:"Creative Direction, Composition" },
    { id:"creative-04", title:"Dope Black Graphic Tee", client:"LeoneWear", category:"Product Videos", image:"/creative/creative-04.png", video:"", thumbnail:"/creative/creative-04.png", description:"Premium black graphic tee product campaign for LeoneWear.", contribution:"Art Direction, Campaign Design" },
    { id:"creative-05", title:"UrbanPanther Campaign", client:"Urban Panther", category:"Commercials", image:"/creative/creative-05.png", video:"", thumbnail:"/creative/creative-05.png", description:"Lifestyle campaign creative featuring UrbanPanther apparel.", contribution:"Creative Direction, Visual Design" },
    { id:"creative-06", title:"LeoneWear Graphic Tee", client:"LeoneWear", category:"Product Videos", image:"/creative/creative-06.jpeg", video:"", thumbnail:"/creative/creative-06.jpeg", description:"Graphic tee product creative developed for LeoneWear.", contribution:"Campaign Design, Product Presentation" },
    { id:"creative-07", title:"ThinkWeird Green Tee", client:"Thinkweird", category:"Commercials", image:"/creative/creative-07.png", video:"", thumbnail:"/creative/creative-07.png", description:"Orange-studio campaign creative for ThinkWeird apparel.", contribution:"Art Direction, Campaign Design" },
    { id:"creative-08", title:"Comfort Colors Tee", client:"Brand Creative", category:"Social Media", image:"/creative/creative-08.jpeg", video:"", thumbnail:"/creative/creative-08.jpeg", description:"Lifestyle back-print tee campaign with a neutral studio mood.", contribution:"Creative Design, Styling" },
    { id:"creative-09", title:"Signature Black Sweatshirt", client:"Thinkweird", category:"Commercials", image:"/creative/creative-09.png", video:"", thumbnail:"/creative/creative-09.png", description:"Monochrome campaign creative for the ThinkWeird signature sweatshirt.", contribution:"Art Direction, Typography, Layout" },
    { id:"creative-10", title:"Spider Oversized Tee", client:"Urban Panther", category:"Commercials", image:"/creative/creative-10.jpeg", video:"", thumbnail:"/creative/creative-10.jpeg", description:"Dark campaign creative for UrbanPanther's spider oversized tee.", contribution:"Campaign Design, Visual Direction" },
    { id:"creative-11", title:"Badbee Studio Tee", client:"Badbee Studio", category:"Product Videos", image:"/creative/creative-11.jpg", video:"", thumbnail:"/creative/creative-11.jpg", description:"Minimal studio product creative for Badbee Studio.", contribution:"Creative Direction, Product Presentation" },
    { id:"creative-12", title:"Teemitra Campaign", client:"Teemitra", category:"Commercials", image:"/creative/creative-12.jpeg", video:"", thumbnail:"/creative/creative-12.jpeg", description:"Bold lifestyle campaign creative for Teemitra apparel.", contribution:"Art Direction, Campaign Design" },
    { id:"creative-13", title:"Odd Horizon Tee", client:"Thinkweird", category:"Social Media", image:"/creative/creative-13.png", video:"", thumbnail:"/creative/creative-13.png", description:"Urban streetwear campaign for ThinkWeird's Odd Horizon tee.", contribution:"Creative Direction, Layout" },
    { id:"creative-14", title:"New Year Collection", client:"Apparel Brand", category:"Social Media", image:"/creative/creative-14.jpg", video:"", thumbnail:"/creative/creative-14.jpg", description:"Color-led New Year collection campaign creative.", contribution:"Art Direction, Campaign Design" },
    { id:"creative-15", title:"UrbanPanther Collection", client:"Urban Panther", category:"Commercials", image:"/creative/creative-15.jpeg", video:"", thumbnail:"/creative/creative-15.jpeg", description:"Collection campaign featuring UrbanPanther graphic apparel.", contribution:"Creative Direction, Visual Design" },
    { id:"creative-16", title:"BoonBeat Tee", client:"BoonBeat", category:"Social Media", image:"/creative/creative-16.jpeg", video:"", thumbnail:"/creative/creative-16.jpeg", description:"Premium BonBeat shirt creative for social campaign use.", contribution:"Creative Design, Product Presentation" },
    { id:"creative-17", title:"Evil Clown Showcase", client:"LeoneWear", category:"Cinematic Edits", image:"/creative/creative-17.png", video:"", thumbnail:"/creative/creative-17.png", description:"Dark editorial showcase for LeoneWear's Evil Clown collection.", contribution:"Art Direction, Campaign Design" },
    { id:"creative-18", title:"ThinkWeird Black Friday", client:"Thinkweird", category:"Commercials", image:"/creative/creative-18.png", video:"", thumbnail:"/creative/creative-18.png", description:"Black Friday campaign poster for ThinkWeird.", contribution:"Poster Design, Art Direction" },
    { id:"creative-19", title:"Brand Tshirt Creative", client:"Apparel Brand", category:"Commercials", image:"/creative/creative-19.jpg", video:"", thumbnail:"/creative/creative-19.jpg", description:"Premium shirt and car-lifestyle campaign creative.", contribution:"Creative Direction, Composition" },
    { id:"creative-20", title:"Silent Sakura", client:"Cilaire", category:"Promotional Videos", image:"/creative/creative-20.png", video:"", thumbnail:"/creative/creative-20.png", description:"Sakura-inspired Cilaire shirt campaign under an open sky.", contribution:"Art Direction, Campaign Design" },
    { id:"creative-21", title:"Grief Heart Tee", client:"Apparel Brand", category:"Brand Films", image:"/creative/creative-21.jpg", video:"", thumbnail:"/creative/creative-21.jpg", description:"Graphic tee campaign with a dramatic blue backdrop.", contribution:"Art Direction, Visual Concept" },
    { id:"creative-22", title:"UrbanPanther Streetwear", client:"Urban Panther", category:"Commercials", image:"/creative/creative-22.jpeg", video:"", thumbnail:"/creative/creative-22.jpeg", description:"Urban streetwear campaign for an oversized graphic tee.", contribution:"Creative Direction, Campaign Design" },
    { id:"creative-23", title:"BLOOM Oversized Tee", client:"Cilaire", category:"Social Media", image:"/creative/creative-23.jpeg", video:"", thumbnail:"/creative/creative-23.jpeg", description:"Botanical BLOOM oversized tee creative for Cilaire.", contribution:"Poster Design, Campaign Layout" },
    { id:"creative-24", title:"Never Die Graffiti Tee", client:"LeoneWear", category:"Social Media", image:"/creative/creative-24.png", video:"", thumbnail:"/creative/creative-24.png", description:"Graffiti typography tee showcase for LeoneWear.", contribution:"Art Direction, Product Presentation" },
    { id:"creative-25", title:"ThinkWeird Acid Wash", client:"Thinkweird", category:"Commercials", image:"/creative/creative-25.png", video:"", thumbnail:"/creative/creative-25.png", description:"Black Friday acid-wash campaign creative.", contribution:"Campaign Design, Typography" },
    { id:"creative-26", title:"HASHTAG Street Tee", client:"Hashtag", category:"Social Media", image:"/creative/creative-26.jpg", video:"", thumbnail:"/creative/creative-26.jpg", description:"Street-style social tee creative with an underground mood.", contribution:"Art Direction, Layout" },
    { id:"creative-27", title:"Spider Tee Campaign", client:"Urban Panther", category:"Commercials", image:"/creative/creative-27.jpeg", video:"", thumbnail:"/creative/creative-27.jpeg", description:"Red spider oversized tee campaign photographed at night.", contribution:"Campaign Design, Visual Direction" },
    { id:"creative-28", title:"Testros Wholesale Collection", client:"TESTROS", category:"Commercials", image:"/creative/creative-28.png", video:"", thumbnail:"/creative/creative-28.png", description:"Wholesale graphic tee collection campaign for TESTROS.", contribution:"Art Direction, Collection Layout" },
    { id:"creative-29", title:"Teemitra Streetwear Edit", client:"Teemitra", category:"Social Media", image:"/creative/creative-29.jpeg", video:"", thumbnail:"/creative/creative-29.jpeg", description:"Editorial streetwear collection creative for Teemitra.", contribution:"Creative Direction, Campaign Design" },
    { id:"creative-30", title:"Teemitra Details", client:"Teemitra", category:"Product Videos", image:"/creative/creative-30.jpeg", video:"", thumbnail:"/creative/creative-30.jpeg", description:"Detail-focused apparel campaign for Teemitra.", contribution:"Art Direction, Product Presentation" },
    { id:"creative-31", title:"BonBeat Lifestyle Tee", client:"BoonBeat", category:"Commercials", image:"/creative/creative-31.jpeg", video:"", thumbnail:"/creative/creative-31.jpeg", description:"Lifestyle fashion creative for BoonBeat.", contribution:"Campaign Design, Visual Direction" },
    { id:"creative-32", title:"Teemitra Classic Bullet", client:"Teemitra", category:"Commercials", image:"/creative/creative-32.jpeg", video:"", thumbnail:"/creative/creative-32.jpeg", description:"Classic motorcycle-inspired apparel campaign for Teemitra.", contribution:"Art Direction, Campaign Design" },
    { id:"creative-33", title:"ThinkWeird Originals", client:"Thinkweird", category:"Brand Films", image:"/creative/creative-33.png", video:"", thumbnail:"/creative/creative-33.png", description:"Lifestyle product creative for ThinkWeird Originals.", contribution:"Creative Direction, Typography" },
    { id:"creative-34", title:"Spider Oversized Tee Red", client:"Urban Panther", category:"Commercials", image:"/creative/creative-34.jpeg", video:"", thumbnail:"/creative/creative-34.jpeg", description:"Night campaign creative for UrbanPanther's spider tee.", contribution:"Campaign Design, Visual Direction" },
    { id:"creative-35", title:"Royal Elephant Tee", client:"Teemitra", category:"Commercials", image:"/creative/creative-35.jpeg", video:"", thumbnail:"/creative/creative-35.jpeg", description:"Royal embroidered elephant tee campaign for Teemitra.", contribution:"Art Direction, Campaign Design" },
    { id:"creative-36", title:"Black Friday Capsule", client:"FEATURE", category:"Commercials", image:"/creative/creative-36.jpg", video:"", thumbnail:"/creative/creative-36.jpg", description:"Minimal apparel showcase for a premium capsule collection.", contribution:"Art Direction, Product Presentation" },
  ],
};

export const advertising = {
  label: "03 — ADVERTISING",
  headline: "ATTENTION IS EARNED.",
  subhead: "IMPACT IS CREATED.",
  intro:
    "High-converting advertisements, social media ad creatives, commercial production and brand campaigns. Creative strategy backed by performance thinking.",
  caseStudies: [
    {
      id: "ad-1",
      brand: "YogyaTees",
      objective: "Build a clear, memorable visual presence for the brand.",
      concept: "Fashion-forward brand creatives developed for the target audience.",
      execution: "Creative assets designed for advertising and social content.",
      creative: "",
      results: "Brand-focused creative delivered.",
    },
    {
      id: "ad-2",
      brand: "TESTROS",
      objective: "Create distinctive visuals for a fashion label.",
      concept: "Campaign creative designed to communicate the brand's style.",
      execution: "Visual assets adapted for digital advertising and social media.",
      creative: "",
      results: "Campaign-ready creative delivered.",
    },
    {
      id: "ad-3",
      brand: "GRESCLE",
      objective: "Present the brand consistently across digital touchpoints.",
      concept: "Clean, recognisable branded content for campaign use.",
      execution: "Creative assets developed for advertising and online channels.",
      creative: "",
      results: "Brand creative delivered.",
    },
  ],
};

export const seo = {
  label: "04 — DIGITAL GROWTH",
  headline: "VISIBILITY IS THE BEGINNING OF GROWTH.",
  intro:
    "Technical SEO, on-page optimisation, keyword research, content strategy and organic growth engineering for ambitious brands.",
  process: [
    {
      step: "01",
      title: "DISCOVER",
      body: "Understand the business, the audience and the competition. Audit the current digital footprint.",
    },
    {
      step: "02",
      title: "STRATEGISE",
      body: "Build a keyword and content strategy aligned with business goals and search intent.",
    },
    {
      step: "03",
      title: "OPTIMISE",
      body: "Improve technical structure, page speed, content and on-page SEO across the site.",
    },
    {
      step: "04",
      title: "GROW",
      body: "Measure performance, track rankings and continuously improve for sustainable organic growth.",
    },
  ],
  services: [
    "Technical SEO",
    "On-page SEO",
    "Keyword Research",
    "Competitor Analysis",
    "Content Strategy",
    "Website Optimisation",
    "Organic Growth",
  ],
};

export const projects = {
  label: "BRANDS & WEBSITES",
  headline: "WORK WITH BRANDS.",
  filters: ["ALL", "CREATIVE", "WEBSITE"],
  items: [
    {
      id: "proj-1",
      title: "BoonBeat",
      category: "CREATIVE",
      link: "https://www.bonnbeat.com/",
      madeWebsite: false,
      thumbnail: "",
      description: "Creative work for BoonBeat, including visual assets developed for the brand.",
    },
    {
      id: "proj-2",
      title: "Urban Panther",
      category: "CREATIVE",
      link: "https://urbanpanther.in/",
      madeWebsite: false,
      thumbnail: "",
      description: "Creative work for Urban Panther, with brand-focused visual content.",
    },
    {
      id: "proj-3",
      title: "LeoneWear",
      category: "CREATIVE",
      link: "https://www.leonewear.com/",
      madeWebsite: false,
      thumbnail: "",
      description: "Creative assets and campaign visuals created for LeoneWear.",
    },
    {
      id: "proj-4",
      title: "Threads of India",
      category: "CREATIVE",
      link: "https://threadsofindia.vercel.app/",
      madeWebsite: true,
      thumbnail: "",
      description: "Website designed and developed by Ayush, alongside creative work for Threads of India.",
    },
    {
      id: "proj-5",
      title: "Teemitra",
      category: "CREATIVE",
      link: "https://www.teemitra.com/",
      madeWebsite: false,
      thumbnail: "",
      description: "Creative work and branded visual content developed for Teemitra.",
    },
    {
      id: "proj-6",
      title: "Dezyns",
      category: "CREATIVE",
      link: "https://dezyns.in/",
      madeWebsite: false,
      thumbnail: "",
      description: "Creative and campaign content produced for Dezyns.",
    },
    {
      id: "proj-7",
      title: "YogyaTees",
      category: "CREATIVE",
      link: "https://yogyatees.com/",
      madeWebsite: false,
      thumbnail: "",
      description: "Brand creatives and visual assets created for YogyaTees.",
    },
    {
      id: "proj-8",
      title: "GBROS",
      category: "CREATIVE",
      link: "https://gbros.in/",
      madeWebsite: false,
      thumbnail: "",
      description: "Creative assets and visual campaign work developed for GBROS.",
    },
    {
      id: "proj-9",
      title: "Cilaire",
      category: "CREATIVE",
      link: "https://cilaire.com/",
      madeWebsite: false,
      thumbnail: "",
      description: "Brand-focused creative work produced for Cilaire.",
    },
    {
      id: "proj-10",
      title: "VedaShiva",
      category: "CREATIVE",
      link: "https://vedashiva.vercel.app/",
      madeWebsite: true,
      thumbnail: "",
      description: "Website designed and developed by Ayush, with creative support for VedaShiva.",
    },
    {
      id: "proj-11",
      title: "Rentrelay",
      category: "CREATIVE",
      link: "https://www.rentrelay.in/",
      madeWebsite: false,
      thumbnail: "",
      description: "Creative campaign assets and visual content created for Rentrelay.",
    },
    {
      id: "proj-12",
      title: "Thinkweird",
      category: "CREATIVE",
      link: "https://thinkweird.in/",
      madeWebsite: false,
      thumbnail: "",
      description: "Brand creatives and visual storytelling work developed for Thinkweird.",
    },
    {
      id: "proj-13",
      title: "RBS Studio",
      category: "CREATIVE",
      link: "https://rbs-studio.vercel.app/",
      madeWebsite: true,
      thumbnail: "",
      description: "Website designed and developed by Ayush, alongside creative work for RBS Studio.",
    },
    {
      id: "proj-14",
      title: "TESTROS",
      category: "CREATIVE",
      link: "https://www.testrosclothing.com/",
      madeWebsite: false,
      thumbnail: "",
      description: "Creative assets and fashion-focused visual content produced for TESTROS.",
    },
    {
      id: "proj-15",
      title: "GRESCLE",
      category: "CREATIVE",
      link: "https://grescle.co.in/",
      madeWebsite: false,
      thumbnail: "",
      description: "Creative work and branded visual assets developed for GRESCLE.",
    },
  ],
};

export const contact = {
  headline: "LET'S CREATE SOMETHING THAT MATTERS.",
  subhead:
    "Have an idea, a business challenge or a project in mind? Let's make it happen.",
  formFields: [
    { name: "name", label: "Name", type: "text", required: true, placeholder: "Your name" },
    { name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" },
    { name: "company", label: "Company", type: "text", required: false, placeholder: "Company name (optional)" },
    { name: "service", label: "Service Required", type: "select", required: true, placeholder: "Select a service", options: ["Business Strategy", "Video Editing & Creative Direction", "Advertising & Campaigns", "SEO & Digital Growth", "Full Brand Partnership"] },
    { name: "details", label: "Project Details", type: "textarea", required: true, placeholder: "Tell me about your project..." },
  ],
  submitLabel: "SEND MESSAGE",
  note: "I work with a limited number of partners each year. Please allow up to three business days for a response.",
};

export const footer = {
  credits: "© AYUSH SHUKLA. ALL RIGHTS RESERVED.",
  note: "Designed and built with intention.",
};
