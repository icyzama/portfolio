import smartFloodImage from "../../public/projects/smartflood.png";
import daloImage from "../../public/projects/dalo.png";
import ecoBridgeImage from "../../public/projects/ecobridge.png";
import kuryentechImage from "../../public/projects/kuryentech-team.jpg";
import moodForThoughtImage from "../../public/projects/mood-for-thought.png";
import moodForThoughtMotion from "../../public/projects/mood-for-thought-preview.webp";
import upturnLogo from "../../public/experiences/upturn-logo.jpg";
import nexVisionLogo from "../../public/experiences/nexvision-logo.png";
import awsStudentGroupImage from "../../public/experiences/aws-sug-ph-day-one-banner.jpg";
import awsClubCeoImage from "../../public/experiences/aws-legarda-ceo-banner.jpg";
import awsClubOfficerImage from "../../public/experiences/aws-legarda-cloud-officer-banner.jpg";
import wizardsImage from "../../public/experiences/nu-wizards-circle.png";
import blockchainImage from "../../public/experiences/jbecp-nu-manila-banner.jpg";
import studentCouncilImage from "../../public/experiences/nu-ccit-student-council-banner.jpg";
import googleExternalImage from "../../public/experiences/gdsc-nu-manila-teamwork.jpg";
import googleCreativeImage from "../../public/experiences/gdsc-nu-manila-talagahay.jpg";

export { profile } from "./profile";
export { navigation } from "./navigation";

export type ProjectCategory =
  "Hackathon" | "Research" | "Side Project" | "Personal" | "University Project";
export type Project = {
  slug: string;
  name: string;
  fullTitle?: string;
  subtitle?: string;
  description: string;
  recognition: string;
  tags: string[];
  year: string;
  category: ProjectCategory;
  status?: "In Progress";
  tone: string;
  icon?: string;
  liveUrl?: string;
  sourceUrl?: string;
  preview?: { src: string; alt: string; blurDataURL?: string; motionSrc?: string; zoom?: boolean; cropTop?: boolean };
  /** Shown only for the project spotlighted on the Projects page. */
  spotlight?: {
    pitch: string;
    steps: readonly { title: string; text: string }[];
    results: readonly { value: string; label: string }[];
  };
};

export const projects: Project[] = [
  {
    slug: "mood-for-thought",
    name: "Mood for Thought",
    fullTitle: "Mood for Thought: AI-Assisted Creative Direction",
    subtitle: "AI-Assisted Creative Direction for Students and Creators",
    sourceUrl: "https://github.com/icyzama/mood-for-thought",
    preview: {
      src: moodForThoughtImage.src,
      blurDataURL: moodForThoughtImage.blurDataURL,
      motionSrc: moodForThoughtMotion.src,
      alt: "Mood for Thought showing three creative directions for a bakery, each with its own colors and style",
    },
    recognition: "Personal Project",
    description:
      "A web app that turns a rough idea into three creative directions to compare, refine, and grow into a moodboard. I built it with Next.js and the OpenAI API, using structured outputs.",
    tags: ["OpenAI API", "Next.js", "TypeScript"],
    year: "2026",
    category: "Personal",
    status: "In Progress",
    tone: "pink",
    spotlight: {
      pitch: "Type a messy idea and get three creative directions to compare, refine, and grow into a moodboard of real photos.",
      steps: [
        { title: "Brief", text: "AI turns a rough idea into a clear brief, with a live mood preview as you type." },
        { title: "Directions", text: "Three directions, each with a mood, palette, type style, and the reason it works." },
        { title: "Refine", text: "Describe a change and get a new version. Earlier versions stay." },
        { title: "Moodboard", text: "Find real Unsplash photos that fit, add notes, and arrange the board." },
      ],
      // From the Mood for Thought repository, December 2026.
      results: [
        { value: "93", label: "commits" },
        { value: "29", label: "pull requests merged" },
        { value: "21", label: "issues closed" },
      ],
    },
  },
  {
    slug: "smartflood",
    name: "SmartFlood",
    fullTitle: "SmartFlood: AI-Optimized Relief Allocation with Near-Real-Time Flood Monitoring for Flood-Affected Communities",
    subtitle: "AI-Optimized Relief Allocation with Near-Real-Time Flood Monitoring for Flood-Affected Communities",
    liveUrl: "https://smart-flood-landing-page-hb6z.vercel.app",
    sourceUrl: "https://github.com/wendev27/SmartFlood-V4",
    preview: {
      src: smartFloodImage.src,
      blurDataURL: smartFloodImage.blurDataURL,
      alt: "SmartFlood landing page showing flood alerts and a solar-powered monitoring device",
      zoom: true,
    },
    recognition: "Capstone Project",
    description:
      "AI-optimized relief allocation and near-real-time flood monitoring for flood-affected communities. Led project planning, task coordination, documentation, frontend development, UI/UX prototyping, and quality assurance.",
    tags: ["Next.js", "TypeScript", "UI/UX", "Quality Assurance"],
    year: "2026",
    category: "University Project",
    tone: "yellow",
    icon: "/figma/projects-icontrophy.svg",
  },
  {
    slug: "kuryentech",
    name: "Kuryentech",
    sourceUrl: "https://github.com/0CottonBuds/KuryenTech",
    preview: {
      src: kuryentechImage.src,
      blurDataURL: kuryentechImage.blurDataURL,
      alt: "The four-member Kuryentech team holding certificates at the IDOL hackathon",
    },
    recognition: "Top 15 Nationally - Philippines",
    description:
      "A web application that helps households manage energy use by tracking appliance costs, visualizing consumption trends, and setting targets. It also offers AI-driven recommendations to reduce costs and support more sustainable practices.",
    tags: ["Frontend", "UI Design", "Research", "Pitching"],
    year: "2024",
    category: "Hackathon",
    tone: "blue",
    icon: "/figma/projects-iconmedal1.svg",
  },
  {
    slug: "ecobridge",
    name: "EcoBridge",
    fullTitle: "EcoBridge: Sustainable Resource Redistribution System",
    subtitle: "Sustainable Resource Redistribution System",
    sourceUrl: "https://github.com/DDoS-Depressed-Devs-on-Site/EcoBridge-Full",
    preview: {
      src: ecoBridgeImage.src,
      blurDataURL: ecoBridgeImage.blurDataURL,
      alt: "EcoBridge homepage with its forest-themed design and AI-assisted donation matching message",
    },
    recognition: "GDSC-L Hackfest 2025 Entry",
    description:
      "A platform that helps communities redistribute surplus food, clothing, and other supplies. In a five-person team, I designed the UI and prototypes in Figma and built frontend features with React.",
    tags: ["React", "Figma", "UI/UX", "Team Project"],
    year: "2025",
    category: "Hackathon",
    tone: "blue",
  },
  {
    slug: "dalo",
    name: "DALO",
    fullTitle: "DALO: Where Every Event Becomes an Experience",
    subtitle: "Where Every Event Becomes an Experience",
    sourceUrl: "https://github.com/jamenggay/Event-Registration-System",
    preview: {
      src: daloImage.src,
      blurDataURL: daloImage.blurDataURL,
      alt: "DALO event platform login page with a colorful logo and sign-in form",
      zoom: true,
      cropTop: true,
    },
    recognition: "Best Website",
    description:
      "An event platform project focused on making every event an experience. Designed the interfaces and interactive Figma prototypes, then contributed to frontend development.",
    tags: ["Figma", "Prototyping", "Frontend"],
    year: "2025",
    category: "University Project",
    tone: "cream",
    icon: "/figma/projects-iconmedal.svg",
  },
];

export type Organization = {
  name: string;
  shortName: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
  highlights?: string[];
  photo?: string;
  photoAlt?: string;
  photoFit?: "cover" | "contain";
  link?: string;
};

export const workExperience = [
  {
    company: "Upturn Business Solutions",
    logo: upturnLogo,
    logoFill: true,
    role: "IT Intern",
    start: "November 2026",
    end: "Present",
    current: true,
    summary:
      "Developing and maintaining EODRS, Upturn's end-of-day reporting and compliance system for employees, supervisors, and admins. Now also building two new internal systems, Nexus and IEI.",
    // From the owner's commits, pull requests, and issues in the EODRS repository, December 2026.
    results: [
      { value: "30", label: "pages rebuilt in React" },
      { value: "83", label: "pull requests merged" },
      { value: "182", label: "commits, the most of anyone" },
    ],
    highlights: [
      "Rebuilt 30 pages of EODRS in React and TypeScript, on a Laravel and PostgreSQL backend.",
      "Refreshed the design with a light and dark theme, loading states, error pages, and consistent dashboards.",
      "Strengthened security with framework updates, shorter sign-in sessions, and stricter review and editing rules.",
      "Moved the app's email to Resend, and worked with its Docker development setup and Railway hosting.",
      "Troubleshoot hardware, software, account, and network problems.",
      "Find and fix bugs, test changes, and improve accessibility and dark mode.",
    ],
    tags: ["React", "TypeScript", "Laravel", "PostgreSQL", "Docker", "Railway", "Resend", "IT Support"],
  },
  {
    company: "NexVision Innovations Inc.",
    logo: nexVisionLogo,
    logoFill: false,
    role: "Full Stack Developer Intern",
    start: "September 2026",
    end: "December 2026",
    current: false,
    summary:
      "A 300-hour voluntary internship on NexVision's products: NexCRM, an AI-powered CRM for clients, and NexHRIS, a human resources SaaS.",
    // NexHRIS is counted from the owner's issues in its repository. NexCRM is no longer accessible, so its count is the owner's own estimate.
    results: [
      { value: "300", label: "internship hours" },
      { value: "300+", label: "NexCRM issues reported" },
      { value: "56", label: "NexHRIS issues reported" },
    ],
    highlights: [
      "Developed and maintained full-stack NexCRM features, and reported and fixed bugs across more than 300 issues, using PostgreSQL, Express.js, React, Node.js, and TypeScript.",
      "Tested NexHRIS manually and with Playwright, and reported bugs and UI, accessibility, performance, and security issues.",
      "Collaborated with the development team to debug, test, and improve application components.",
    ],
    tags: ["PostgreSQL", "Express.js", "React", "Node.js", "TypeScript", "Playwright", "Manual Testing"],
  },
];

export const organizations: Organization[] = [
  {
    name: "AWS Student User Group Philippines",
    shortName: "AWS Student User Group PH",
    role: "Director for Marketing",
    period: "Dec 2025 - Present",
    photo: awsStudentGroupImage.src,
    photoAlt: "AWS Student User Group Philippines It's Always Day One banner",
    photoFit: "contain",
    link: "https://www.facebook.com/AWSCloudClubsPhilippines",
    description:
      "Lead nationwide marketing for AWS Student User Group Philippines, managing the organization's brand identity, creative direction, and promotional output for its community and events across the country.",
    tags: ["Leadership", "Events", "Tech", "Marketing"],
    highlights: [
      "Manage the organization's brand identity and visual standards across digital and physical marketing channels.",
      "Keep creative outputs and communication strategies aligned with AWS learning objectives and professional standards.",
      "Oversee end-to-end production of graphic design and promotional assets.",
    ],
  },
  {
    name: "AWS Learning Club - Legarda",
    shortName: "AWS Learning Club - Legarda",
    role: "Chief Executive Officer and Lead",
    period: "Jul 2025 - Aug 2026",
    photo: awsClubCeoImage.src,
    photoAlt: "Reynald Quijano, Chief Executive Officer of AWS Learning Club Legarda",
    photoFit: "contain",
    link: "https://www.facebook.com/awslclegarda",
    description:
      "Led a 90+ member community focused on building students' technical and cloud-computing skills. Organized 5+ workshops attended by 80+ participants.",
    tags: ["Community Leadership", "Cloud", "Workshops"],
    highlights: [
      "Set the organization's strategic direction in line with AWS learning objectives.",
      "Coordinated and promoted workshops, supporting smooth event delivery and strong participant engagement.",
      "Built opportunities for students to learn technical and cloud-computing skills.",
    ],
  },
  {
    name: "AWS Learning Club - Legarda",
    shortName: "AWS Learning Club - Legarda",
    role: "Cloud Computing and Infrastructure Officer",
    period: "Aug 2024 - Jul 2025",
    photo: awsClubOfficerImage.src,
    photoAlt: "Reynald Quijano, Cloud Computing and Infrastructure Officer of AWS Learning Club Legarda",
    photoFit: "contain",
    link: "https://www.facebook.com/awslclegarda",
    description:
      "Supported the club's cloud-learning program as a resource speaker and technical officer.",
    tags: ["AWS", "Cloud Fundamentals", "Technical Events"],
    highlights: [
      "Delivered workshops on AWS services and cloud fundamentals as a resource speaker.",
      "Supported technical setup for organization events, training, and cloud-related activities.",
    ],
  },
  {
    name: "NU Wizards' Circle",
    shortName: "NU Wizards' Circle",
    role: "Communications Coordinator",
    period: "Jul 2025 - Nov 2025",
    photo: wizardsImage.src,
    photoAlt: "NU Wizards' Circle Revert organization banner",
    link: "https://www.facebook.com/nuwizardscircle",
    description:
      "Coordinated communications and partnership outreach for NU Wizards' Circle and its four houses.",
    tags: ["Communications", "Partnerships", "External Relations"],
    highlights: [
      "Helped the organization secure community partnerships and sponsors for the organization and its four houses.",
      "Coordinated communication between the Office of the Vice President for Linkages (OVP-Linkages), partners, and sponsors.",
      "Managed the official organization email and served as the primary contact for speakers, sponsors, and partners.",
    ],
  },
  {
    name: "Junior Blockchain Education Consortium of the Philippines - NU Manila",
    shortName: "JBECP - NU Manila",
    role: "Operations Committee Member",
    period: "Aug 2024 - Jul 2025",
    photo: blockchainImage.src,
    photoAlt: "JBECP NU Manila organization banner",
    link: "https://www.facebook.com/jbecpnuph",
    description:
      "Supported the planning and delivery of blockchain education events and activities at NU Manila.",
    tags: ["Event Operations", "Documentation", "Budget Support"],
    highlights: [
      "Assisted with event logistics, documentation, and coordination for blockchain education initiatives.",
      "Supported event operations to help deliver organized activities.",
      "Verified reimbursements, liquidation forms, and budget requests for accuracy and proper allocation.",
    ],
  },
  {
    name: "NU CCIT Student Council",
    shortName: "NU CCIT Student Council",
    role: "Director Auditor for Bookkeeping and Budgeting",
    period: "Aug 2024 - Jul 2025",
    photo: studentCouncilImage.src,
    photoAlt: "NU CCIT Student Council Connect, Empower, Achieve banner",
    link: "https://www.facebook.com/ccitsc",
    description:
      "Oversaw financial records, budgets, and expense checks for the NU CCIT Student Council.",
    tags: ["Auditing", "Financial Records", "Budgeting"],
    highlights: [
      "Audited and maintained accurate, up-to-date financial records.",
      "Monitored budgets, expenses, and financial compliance to support transparency and accountability.",
      "Verified reimbursements, liquidation forms, and budget requests for accuracy and proper allocation.",
    ],
  },
  {
    name: "Google Developers on Campus - National University Manila",
    shortName: "Google Developers on Campus - NU Manila",
    role: "Office of the Vice President - Externals Officer",
    period: "Aug 2024 - Jul 2025",
    photo: googleExternalImage.src,
    photoAlt: "Google Developer Student Clubs NU Manila Teamwork banner",
    link: "https://www.facebook.com/gdgoc.numanila",
    description:
      "Coordinated with external organizations, industry professionals, and student communities to support GDG on Campus initiatives.",
    tags: ["External Relations", "Partnerships", "Event Coordination"],
    highlights: [
      "Assisted in establishing partnerships and facilitating collaborations for technical workshops, events, and community-driven programs.",
      "Supported external communications, partnership outreach, and event coordination to strengthen organizational relationships and expand community engagement.",
    ],
  },
  {
    name: "Google Developers on Campus - NU Manila",
    shortName: "Google Developers on Campus - NU Manila",
    role: "Creative Committee Member",
    period: "Aug 2023 - Jul 2024",
    photo: googleCreativeImage.src,
    photoAlt: "Google Developer Student Clubs NU Manila Talaghay creative banner",
    link: "https://www.facebook.com/gdgoc.numanila",
    description:
      "Created visual and promotional materials for Google Developers on Campus events and initiatives.",
    tags: ["Graphic Design", "Video", "Campaigns"],
    highlights: [
      "Produced six graphic posters and two videos for developer community events.",
      "Helped plan and execute visual campaigns for activities and initiatives.",
      "Designed layouts, presentations, and other digital assets for event preparation.",
    ],
  },
];

export const services = [
  {
    name: "Business Websites",
    audience: "Small businesses, shops, and personal brands",
    description: "A website that makes a good first impression and helps people reach you.",
    includes: ["Looks great on phones, tablets, and laptops", "Pages for your services, story, and contact", "A contact form that sends messages to your email"],
    tags: ["Responsive", "Multi-page", "Portfolio"],
  },
  {
    name: "Full-Stack Web Apps",
    audience: "Founders with an idea for an app or a SaaS MVP",
    description: "From landing page to working product, built with React, TypeScript, and Node.js.",
    includes: ["Frontend, backend, and database", "Sign-in and user accounts", "Deployed online and ready to share"],
    tags: ["React", "TypeScript", "Node.js", "Tailwind"],
  },
  {
    name: "Custom Tools & Dashboards",
    audience: "Teams stuck with spreadsheets or manual work",
    description: "Interfaces, dashboards, and API integrations shaped around how your team works.",
    includes: ["Dashboards with the numbers you need", "Roles for staff, managers, and admins", "Connections to the tools you already use"],
    tags: ["Interfaces", "APIs", "Dashboards"],
  },
];

export const upcomingPosts = [
  { category: "Life", title: "[Project lessons and hackathon notes]" },
  { category: "Dev", title: "[Development notes and open-source stories]" },
  { category: "Leadership", title: "[Community and leadership reflections]" },
  { category: "Dev", title: "[Tools, techniques, and things I’m learning]" },
];
