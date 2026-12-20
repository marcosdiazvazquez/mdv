import {
  AmbitLogo,
  BarepapersLogo,
  BimLogo,
  CDGOLogo,
  ClevertechLogo,
  ConsultlyLogo,
  EvercastLogo,
  Howdy,
  JarockiMeLogo,
  JojoMobileLogo,
  Minimal,
  MobileVikingsLogo,
  MonitoLogo,
  NSNLogo,
  ParabolLogo,
  TastyCloudLogo,
  YearProgressLogo,
} from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import marcosPic from "@/images/logos/marcosdiazvazquez.jpg";

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  link: string;
};

export type Project = {
  title: string;
  techStack: readonly string[];
  description: string;
  logo: any; // Using any for now since it's an imported component
  link: {
    href: string;
  };
};

export const RESUME_DATA = {
  name: "Marcos Diaz Vazquez",
  initials: "mdv",
  location: "Newark, DE",
  locationLink: "https://www.google.com/maps/place/Newark,DE/",
  about:
    "CS @ University of Delaware · AI & Robotics",
  metaDescription:
    "Marcos Diaz Vazquez — Computer Science undergraduate at the University of Delaware concentrating in Artificial Intelligence and Robotics. Former Technical Marketing Intern at NVIDIA (Summer 2026) and Undergraduate Teaching Assistant in the UD Department of Computer & Information Sciences (Fall 2026).",
  avatarUrl: "/images/marcosdiazvazquez.jpg",
  personalWebsiteUrl: "https://www.marcosdiazvazquez.com/",
  contact: {
    email: "mdv@udel.edu",
    tel: "",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/marcosdiazvazquez",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/marcos-diaz-vazquez/",
        icon: LinkedInIcon,
      },
    ],
  },
  education: [
    {
      school: "University of Delaware",
      location: "Newark, DE",
      degree: "Bachelor's Degree in Computer Science (B.S.)",
      concentration: "Artificial Intelligence and Robotics Concentration",
      minor: "Philosophy Minor",
      start: "2023",
      end: "Present",
      badges: ["Data Structures","Algorithms", "Database Systems", "Artificial Intelligence", "Machine Learning", "Data Mining", "Software Engineering", "DevOps & Software Engineering", "Senior Design I", "Systems Programming", "Parallel Computing", "Computer Vision", "Computer Graphics","Machine Organization & Assembly Language","Automata Theory", "Logic for Programming", "Calculus I - III","Statistical Methods", "Discrete Mathematics", "Japanese I"
      ],
    },
  ],
  work: [
    {
      company: "University of Delaware, CIS Dept.",
      link: "https://www.cis.udel.edu/",
      title: "Undergraduate Teaching Assistant",
      location: "Newark, DE",
      start: "Aug 2026",
      end: "Dec 2026",
      description: "",
    },
    {
      company: "NVIDIA, Desktop GeForce",
      link: "https://www.nvidia.com/en-us/geforce/",
      title: "Technical Marketing Intern",
      location: "Santa Clara, CA",
      start: "May 2026",
      end: "Aug 2026",
      description: "",
    },
    {
    company: "Sussex Technical High School",
      link: "https://www.sussexvt.org/",
      title: "Information Technology Intern",
      location: "Georgetown, DE",
      start: "Sept 2022",
      end: "Aug 2023",
      description: "",
    },
  
  ],
  skills: [
    "Python",
    "TypeScript",
    "Swift",
    "C/C++",
    "SQL",
    "ARM Assembly",
    "CUDA/OpenMP/MPI",
    "React",
    "Node.js",
    "HTML/CSS",
    "OpenCV",
    "Blender",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "LLM APIs",
    "Git",
    "Unix/Linux",
    "PowerShell",
    "Docker",
    "CI/CD",
    "Benchmarking",
    "Agile Methodology",
    "Claude Code/Codex",
  ],
  certifications: [
    {
      title: "Version Control",
      issuer: "Meta",
      date: "Feb 2025",
      link: "https://www.coursera.org/account/accomplishments/verify/0BGBSDRT314T",
    },
    {
      title: "Python for Data Science, AI & Development",
      issuer: "IBM",
      date: "Jan 2025",
      link: "https://coursera.org/share/f29ad618e865b484cced9dd31880ea1e",
    },
    {
      title: "PC Professional",
      issuer: "TestOut",
      date: "Jun 2021",
      link: "https://certification.testout.com/verifycert/6-2C6-BPKF5",
    },
  ] as const,
  projects: [
    {
      title: "gloss",
      techStack: [
        "Python",
        "PySide6",
        "Anthropic API",
        "OpenAI API",
        "Gemini API",
        "First State AI Institute Ignite Challenge 2026",
      ],
      description:
        "A desktop app for taking notes during lectures with AI-powered review built in after class. Displays PDF slides alongside a note-taking editor, then uses LLMs to validate understanding, answer questions, and catch mistakes.",
      logo: EvercastLogo,
      link: {
        href: "https://github.com/marcosdiazvazquez/gloss",
      },
    },
    {
      title: "UDelaWhere??",
      techStack: [
        "TypeScript",
        "React",
        "Vite",
        "Photo Sphere Viewer",
        "Leaflet",
        "Supabase",
        "CISC498 Senior Design",
      ],
      description:
        "A GeoGuessr-style game set on the University of Delaware campus. Players explore 360° photos, drop a pin on a map, and score points based on the distance between their guess and the photo location.",
      logo: EvercastLogo,
      link: {
        href: "https://github.com/rkdhruv/udelawhere",
      },
    },
    {
      title: "hands-off",
      techStack: [
        "Python",
        "OpenCV",
        "MediaPipe",
        "NumPy",
        "AppleScript",
      ],
      description:
        "A webcam-based hand-gesture controller for macOS. Tracks hand landmarks with MediaPipe and maps swipes and poses to system actions like switching desktops, opening Mission Control, controlling music playback, and taking screenshots.",
      logo: EvercastLogo,
      link: {
        href: "https://github.com/rkdhruv/hands-off",
      },
    },
    {
      title: "orb",
      techStack: [
        "Swift",
        "SwiftUI",
        "Metal",
        "AVFoundation",
        "Core Motion",
      ],
      description:
        "An iPhone app that captures and stitches 360° panoramas entirely on the phone. Guides you through each shot, aligns the photos using gyroscope and compass data, and shows the result in an interactive 360° viewer.",
      logo: EvercastLogo,
      link: {
        href: "https://github.com/marcosdiazvazquez/orb",
      },
    },
    {
      title: "InsightBites",
      techStack: [
        "TypeScript",
        "React",
        "Tailwind CSS",
        "DE Open Data",
      ],
      description:
        "Bringing clarity to restaurant safety—InsightBites visualizes Delaware health inspections with an interactive, easy-to-use interface that helps users make informed dining choices.",
      logo: EvercastLogo,
      link: {
        href: "https://github.com/marcosdiazvazquez/InsightBites",
      },
    },
    {
      title: "LilaTrack",
      techStack: [
        "JavaScript",
        "React",
        "Gemini API",
        "Supabase", 
        "CSS",
        "JPMorganChase Code for Good 2025",
      ],
      description:
        "An interactive impact visualization platform for the Lilabean Foundation that transparently tracks pediatric brain cancer research funding. Developed during JPMorgan Chase's Code for Good 2025 hackathon.",
      logo: EvercastLogo,
      link: {
        href: "https://www.jpmorganchase.com/careers/explore-opportunities/programs/tfsg-hackathons",
      },
    },
  ] as Project[],
} as const;
