export type DomainCategory = "CREATIVE MEDIA" | "TECHNOLOGY SOLUTIONS";

export interface DomainServiceDetail {
  title: string;
  summary: string;
  focus: string;
}

export interface DomainItem {
  id: "creative" | "technology";
  slug: "creative-media" | "technology-solutions";
  index: string;
  label: DomainCategory;
  headline: string;
  description: string;
  cta: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  services: string[];
  serviceDetails: DomainServiceDetail[];
  philosophyNote: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  category: DomainCategory;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  trajectoryNote: string;
  angleTag: string;
}

export interface ApproachStage {
  number: string;
  title: string;
  summary: string;
  detail: string;
  degree: string;
  coordinate: string;
  image: string;
  imageAlt: string;
}

export const DOMAINS: DomainItem[] = [
  {
    id: "creative",
    slug: "creative-media",
    index: "01",
    label: "CREATIVE MEDIA",
    headline: "Shape how the world sees you",
    description:
      "We create visual experiences through storytelling, editing, production and creative execution.",
    cta: "Explore Creative Media",
    image: "/images/Domain1.png",
    imageAlt:
      "Cinematographer operating a cinema camera rig alongside a color grading and brand design workstation",
    accentColor: "#A19FA9",
    services: [
      "Professional video editing",
      "Video post-production",
      "Cinematic video production",
      "Brand and product films",
      "Short-form content",
      "Motion graphics and visual effects",
      "Creative visual storytelling",
    ],
    serviceDetails: [
      {
        title: "Professional video editing",
        summary: "Precision narrative assembly, rhythmic pacing, and structural storytelling from raw selects to final picture lock.",
        focus: "Editorial Craft",
      },
      {
        title: "Video post-production",
        summary: "End-to-end finishing including DI color grading, sound design, mixing, and theatrical or digital mastering.",
        focus: "Finishing & Grade",
      },
      {
        title: "Cinematic video production",
        summary: "Full-scale direction, lighting architecture, and camera production crafted with cinema optics.",
        focus: "Production",
      },
      {
        title: "Brand and product films",
        summary: "Flagship launch films and product reveals designed to articulate positioning and elevate perception.",
        focus: "Flagship Media",
      },
      {
        title: "Short-form content",
        summary: "Modular vertical and widescreen cuts built from master shoots for social, campaign, and launch velocity.",
        focus: "Campaign Systems",
      },
      {
        title: "Motion graphics and visual effects",
        summary: "Typographic telemetry, 2D/3D design systems, and seamless VFX compositing integrated into live footage.",
        focus: "Motion & VFX",
      },
      {
        title: "Creative visual storytelling",
        summary: "Concept development, visual treatments, and art direction turning abstract brand goals into memorable imagery.",
        focus: "Visual Direction",
      },
    ],
    philosophyNote:
      "Every frame is composed with architectural intent—pacing rhythm, tonal grading, and sound design into films that command attention.",
  },
  {
    id: "technology",
    slug: "technology-solutions",
    index: "02",
    label: "TECHNOLOGY SOLUTIONS",
    headline: "Build what moves business",
    description:
      "We design and develop websites, applications and custom software solutions around real business requirements.",
    cta: "Explore Technology Solutions",
    image: "/images/Domain 2.png",
    imageAlt:
      "Software engineers collaborating over system architecture and analytics dual monitors in a glass-walled studio",
    accentColor: "#48576D",
    services: [
      "Website design and development",
      "Custom web applications",
      "Software development",
      "Business-specific digital solutions",
      "Custom technology solutions based on client requirements",
    ],
    serviceDetails: [
      {
        title: "Website design and development",
        summary: "Editorial digital flagships and high-performance brand platforms built with custom motion and architectural precision.",
        focus: "Web Flagships",
      },
      {
        title: "Custom web applications",
        summary: "Interactive client portals, operational dashboards, and browser-native software tailored to real workflows.",
        focus: "Web Apps",
      },
      {
        title: "Software development",
        summary: "Resilient full-stack systems, APIs, and scalable architecture built cleanly for long-term maintainability.",
        focus: "Engineering",
      },
      {
        title: "Business-specific digital solutions",
        summary: "Internal tools, workflow automation, and specialized digital platforms mapped directly to company operations.",
        focus: "Operational Systems",
      },
      {
        title: "Custom technology solutions based on client requirements",
        summary: "Bespoke technical R&D, system integrations, and tailored builds engineered around exact commercial constraints.",
        focus: "Custom Architecture",
      },
    ],
    philosophyNote:
      "We architect resilient digital systems from first principles—pairing refined front-end craft with software tailored directly to operational reality.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "monolith-film",
    code: "PRJ-01",
    category: "CREATIVE MEDIA",
    title: "MONOLITH EV — LAUNCH FILM",
    subtitle: "Illustrative Concept • Brand & Product Film",
    description:
      "Cinematic studio reveal combining precision volumetric lighting, anamorphic motion control and restrained editorial pacing.",
    image: "/images/work-creative-01.jpg",
    imageAlt: "Electric concept vehicle sculpted by volumetric studio lighting",
    deliverables: [
      "Cinematic Production",
      "Color Grading",
      "Sound & Post-Production",
    ],
    trajectoryNote:
      "Built around a 45° camera reveal language that mirrors automotive silhouette tension.",
    angleTag: "45.0° / FILM",
  },
  {
    id: "meridian-architecture",
    code: "PRJ-02",
    category: "TECHNOLOGY SOLUTIONS",
    title: "MERIDIAN — DIGITAL FLAGSHIP",
    subtitle: "Illustrative Concept • Web Platform",
    description:
      "Custom editorial web system translating spatial architecture into a fluid, high-precision interactive publication.",
    image: "/images/work-tech-01.jpg",
    imageAlt: "Minimalist reflective glass architectural facade with geometric lines",
    deliverables: [
      "Design System",
      "Next.js Frontend",
      "Custom Motion Architecture",
    ],
    trajectoryNote:
      "Engineered for zero-jank scroll choreography and instant sub-second route transitions.",
    angleTag: "45.0° / WEB",
  },
  {
    id: "kinetic-study",
    code: "PRJ-03",
    category: "CREATIVE MEDIA",
    title: "KINETIC STUDY IV — MOTION",
    subtitle: "Illustrative Concept • Visual Storytelling",
    description:
      "Short-form movement film fusing live choreography with light-trail visual effects and 35mm tonal texture.",
    image: "/images/work-creative-02.jpg",
    imageAlt: "Dancer surrounded by sweeping kinetic light trails in brutalist hall",
    deliverables: [
      "Direction & Cinematography",
      "VFX Compositing",
      "Short-Form Cutdowns",
    ],
    trajectoryNote:
      "Designed as a modular campaign film delivering widescreen cinema and vertical cuts from one master shoot.",
    angleTag: "45.0° / VFX",
  },
  {
    id: "aerogrid-core",
    code: "PRJ-04",
    category: "TECHNOLOGY SOLUTIONS",
    title: "AEROGRID — INFRASTRUCTURE OS",
    subtitle: "Illustrative Concept • Custom Software",
    description:
      "Bespoke operational portal and real-time telemetry layer built around complex multi-site engineering workflows.",
    image: "/images/work-tech-02.jpg",
    imageAlt: "Dark precision data infrastructure racks and geometric fiber cabling",
    deliverables: [
      "Custom Web Application",
      "Real-Time Telemetry UI",
      "Workflow Automation",
    ],
    trajectoryNote:
      "Replaced fragmented spreadsheets with one deterministic interface tailored to operator speed.",
    angleTag: "45.0° / SYS",
  },
  {
    id: "calibre-chronicle",
    code: "PRJ-05",
    category: "CREATIVE MEDIA",
    title: "CALIBRE 09 — MACRO CHRONICLE",
    subtitle: "Illustrative Concept • Post & Motion Graphics",
    description:
      "Ultra-macro mechanical storytelling highlighting micro-tolerance engineering through crisp shadow play and rhythmic editing.",
    image: "/images/work-creative-03.jpg",
    imageAlt: "Macro photography of brushed titanium mechanical watch movement gears",
    deliverables: [
      "Macro Production",
      "Motion Graphics",
      "Editorial Post-Production",
    ],
    trajectoryNote:
      "Paired tactile optical captures with typographic telemetry callouts in post-production.",
    angleTag: "45.0° / EDIT",
  },
  {
    id: "horizon-spatial",
    code: "PRJ-06",
    category: "TECHNOLOGY SOLUTIONS",
    title: "HORIZON — SPATIAL COMMAND",
    subtitle: "Illustrative Concept • Business Digital Solution",
    description:
      "Panoramic enterprise visualization suite unifying distributed metrics, executive forecasting and custom API integrations.",
    image: "/images/work-tech-03.jpg",
    imageAlt: "Panoramic spatial command workstation displaying geometric telemetry",
    deliverables: [
      "Software Architecture",
      "Interactive Data Views",
      "Enterprise Integration",
    ],
    trajectoryNote:
      "Architected from scratch to align executive visibility with live field execution.",
    angleTag: "45.0° / APP",
  },
];

export interface IntersectionTrack {
  id: string;
  index: string;
  title: string;
  summary: string;
  creativeOutputs: string[];
  techOutputs: string[];
  outcome: string;
}

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export const INTERSECTION_TRACKS: IntersectionTrack[] = [
  {
    id: "film-flagship",
    index: "01",
    title: "LAUNCH FILM × DIGITAL FLAGSHIP",
    summary:
      "Story-led brand films and custom websites planned from one shared idea—so the look and feel on screen carry right into your website.",
    creativeOutputs: [
      "Brand & Product Films",
      "Color Grading & Sound Mixing",
      "Motion Graphics & VFX",
    ],
    techOutputs: [
      "Website Design & Development",
      "Smooth Scroll Experience",
      "Fast Modern Frontend",
    ],
    outcome: "A strong, consistent brand look across every screen.",
  },
  {
    id: "story-application",
    index: "02",
    title: "PRODUCT STORY × CUSTOM APPLICATION",
    summary:
      "Clear product videos paired directly with interactive websites, custom web apps, and tools built for your customers.",
    creativeOutputs: [
      "Cinematic Video Production",
      "Creative Visual Storytelling",
      "Product & Studio Shoots",
    ],
    techOutputs: [
      "Custom Web Applications",
      "Interactive Product Views",
      "User-Friendly Experience",
    ],
    outcome: "Complex products made simple, clear, and easy to remember.",
  },
  {
    id: "campaign-software",
    index: "03",
    title: "CAMPAIGN ENGINE × BUSINESS SOFTWARE",
    summary:
      "Steady short-form video content built alongside custom software and everyday digital tools tailored to how your team works.",
    creativeOutputs: [
      "Short-Form Video Content",
      "Professional Video Editing",
      "Multi-Format Finishing",
    ],
    techOutputs: [
      "Software Development",
      "Business-Specific Solutions",
      "Custom Technical Setup",
    ],
    outcome: "Ongoing marketing momentum backed by reliable tools.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    index: "01",
    question: "Can we work with 45° for only Creative Media or only Technology Solutions?",
    answer:
      "Yes. While many projects combine both, clients often work with 45° just for video production, editing, and post-production—or only for websites, web apps, and custom software.",
  },
  {
    index: "02",
    question: "What is the benefit of combining Creative Media and Technology under one roof?",
    answer:
      "When video, motion design, and software are made by one team, nothing gets lost between separate agencies. The look, timing, and feel stay connected from start to finish.",
  },
  {
    index: "03",
    question: "How do you build custom software and business digital solutions?",
    answer:
      "We do not force one-size-fits-all templates onto unique businesses. In Study and Shape, we learn how your team works and what your users need before building custom web apps or software.",
  },
  {
    index: "04",
    question: "What does your video editing and post-production service include?",
    answer:
      "We handle everything from raw footage editing and pacing to color work, sound mixing, motion graphics, visual effects, and ready-to-post short videos—either on their own or as part of a full shoot.",
  },
  {
    index: "05",
    question: "How do projects move through Study, Shape, Create, and Deliver?",
    answer:
      "Every project follows four simple steps: studying your problem and goals, shaping a clear creative and tech plan, creating the media or software together, and testing everything closely before launch.",
  },
  {
    index: "06",
    question: "What should we prepare before starting a conversation?",
    answer:
      "Just a quick note about what you want to make, your main goal, and your timeline is enough. Even if your plan is still rough, our first step is helping you find the right path.",
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    number: "01",
    title: "STUDY",
    summary: "Understand the challenge.",
    detail:
      "We look at your business goals, your audience, technical limits, and creative ideas from every angle before we begin.",
    degree: "11.25°",
    coordinate: "Stage 01 / Discovery",
    image: "/images/approach-01-study.jpg",
    imageAlt:
      "Two strategists collaborating at an oak studio table with handwritten discovery notes, printed research sheets, camera lens, and laptop in natural window light",
  },
  {
    number: "02",
    title: "SHAPE",
    summary: "Find the right direction.",
    detail:
      "We plan the story, visual style, and software structure together—removing extra noise until one clear path stands out.",
    degree: "22.50°",
    coordinate: "Stage 02 / Direction",
    image: "/images/approach-02-shape.jpg",
    imageAlt:
      "Warm oak studio desk and linen moodboard featuring printed storyboard frames, tactile fabric swatches, and a hand-drawn system architecture flow diagram",
  },
  {
    number: "03",
    title: "CREATE",
    summary: "Turn ideas into reality.",
    detail:
      "Our directors, editors, designers, and developers work side by side—making quality films and custom software together.",
    degree: "33.75°",
    coordinate: "Stage 03 / Creation",
    image: "/images/approach-03-create.jpg",
    imageAlt:
      "Daylight brick studio behind-the-scenes production with crew calibrating a cinema camera beside creatives reviewing film edits on a laptop",
  },
  {
    number: "04",
    title: "DELIVER",
    summary: "Polish and launch with care.",
    detail:
      "Every video frame, interaction, and launch step is checked carefully for quality, speed, and lasting business value.",
    degree: "45.00°",
    coordinate: "Stage 04 / Launch",
    image: "/images/approach-04-deliver.jpg",
    imageAlt:
      "Sunlit studio workspace with a calibrated monitor presenting a launched brand website, laptop interface wireframes, and finished print lookbooks",
  },
];
