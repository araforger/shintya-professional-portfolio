export type SkillCategory =
  | "All"
  | "Logistics & Warehouse"
  | "Inventory & Data"
  | "Systems & Tools"
  | "Production & Quality";

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  description: string;
  icon:
    | "truck"
    | "warehouse"
    | "boxes"
    | "clipboardCheck"
    | "scanBarcode"
    | "refreshCw"
    | "fileSpreadsheet"
    | "package"
    | "database"
    | "table"
    | "cpu"
    | "factory"
    | "eye"
    | "shieldCheck"
    | "fileText";
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export interface TimelineItem {
  id: string;
  type: "education" | "career";
  title: string;
  institution: string;
  period: string;
  badge?: string;
  description: string;
  highlights?: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
  category: string;
  isPlaceholder?: boolean;
}

export const PORTFOLIO_DATA = {
  profile: {
    greeting: "Welcome to my portfolio",
    name: "Shintya Asmarany",
    shortName: "Shintya.",
    role: "Logistics & Warehouse Operations Professional",
    summary:
      "Detail-oriented Logistics & Warehouse Operations Professional and Cum Laude graduate in D4 Multimedia and Network Engineering from Batam State Polytechnic. Experienced in inventory control, stock opname, cycle counting, material handling, data administration, and quality-focused production operations.",
    graduationPhoto: "/images/graduation-photo.jpg",
    graduationPhotoAlt: "Shintya Asmarany graduation portrait",
    // Replace with your actual CV PDF at public/cv/Shintya-Asmarany-CV.pdf
    cvUrl: "/cv/Shintya-Asmarany-CV.pdf",
    cvAvailable: false, // Set to true once you place your PDF in public/cv/Shintya-Asmarany-CV.pdf
    // Editable contact & social placeholders
    email: "[your.email@example.com]",
    linkedinUrl: "https://www.linkedin.com/in/your-linkedin-profile",
    linkedinLabel: "[linkedin.com/in/your-profile]",
    location: "Batam, Indonesia",
    availability: "Open to Logistics & Warehouse Operations Opportunities",
  },

  about: {
    heading: "Precision in every movement, clarity in every record.",
    paragraphs: [
      "I am a dedicated Logistics & Warehouse Operations Professional with hands-on experience supporting smooth material flow, accurate inventory records, and disciplined production environments. My work bridges physical warehouse execution with structured data administration so stock levels remain reliable and traceable.",
      "With a strong foundation in stock control, routine stock opname, cycle counting, inventory reporting, and SOP-driven quality inspection, I focus on minimizing discrepancies and maintaining operational consistency across every shift.",
      "Holding a D4 degree in Multimedia and Network Engineering from Batam State Polytechnic (GPA 3.64/4.00, Cum Laude), I combine analytical problem-solving and systems literacy with practical floor experience in logistics, warehousing, and production processes.",
    ],
    highlights: [
      {
        label: "Core Focus",
        value: "Logistics & Warehouse Operations",
        detail: "Material handling, inventory accuracy, and stock control",
      },
      {
        label: "Academic Distinction",
        value: "GPA 3.64 / 4.00 (Cum Laude)",
        detail: "D4 Multimedia & Network Engineering, Batam State Polytechnic",
      },
      {
        label: "Data & Systems",
        value: "Inventory Administration",
        detail: "Microsoft Excel, SAP/ERP Systems, and structured reporting",
      },
      {
        label: "Operational Standard",
        value: "SOP & Quality Discipline",
        detail: "Visual inspection, conformity checks, and discrepancy tracking",
      },
    ],
  },

  skillCategories: [
    "All",
    "Logistics & Warehouse",
    "Inventory & Data",
    "Systems & Tools",
    "Production & Quality",
  ] as SkillCategory[],

  skills: [
    {
      name: "Logistics Operations",
      category: "Logistics & Warehouse",
      description: "Coordinating inbound, internal, and production material flow reliably.",
      icon: "truck",
    },
    {
      name: "Warehouse Operations",
      category: "Logistics & Warehouse",
      description: "Maintaining organized storage, staging, and daily warehouse routines.",
      icon: "warehouse",
    },
    {
      name: "Material Handling",
      category: "Logistics & Warehouse",
      description: "Safe, timely handling and supply of materials for production lines.",
      icon: "package",
    },
    {
      name: "Inventory Management",
      category: "Inventory & Data",
      description: "Tracking stock movement, balances, and availability across locations.",
      icon: "boxes",
    },
    {
      name: "Stock Control",
      category: "Inventory & Data",
      description: "Monitoring stock accuracy and identifying discrepancies promptly.",
      icon: "clipboardCheck",
    },
    {
      name: "Stock Opname",
      category: "Inventory & Data",
      description: "Conducting routine physical inventory counts against system records.",
      icon: "scanBarcode",
    },
    {
      name: "Cycle Counting",
      category: "Inventory & Data",
      description: "Performing scheduled recurring counts to sustain inventory integrity.",
      icon: "refreshCw",
    },
    {
      name: "Inventory Reporting",
      category: "Inventory & Data",
      description: "Preparing clear, accurate stock and discrepancy reports.",
      icon: "fileSpreadsheet",
    },
    {
      name: "Data Administration",
      category: "Inventory & Data",
      description: "Structured record-keeping, documentation, and operational data entry.",
      icon: "database",
    },
    {
      name: "Microsoft Excel",
      category: "Systems & Tools",
      description: "Organizing inventory logs, reconciliations, and operational spreadsheets.",
      icon: "table",
    },
    {
      name: "SAP/ERP Systems",
      category: "Systems & Tools",
      description: "Working with enterprise inventory systems for stock updates and tracking.",
      icon: "cpu",
    },
    {
      name: "Production Operations",
      category: "Production & Quality",
      description: "Supporting structured manufacturing workflows and daily output targets.",
      icon: "factory",
    },
    {
      name: "Visual Inspection",
      category: "Production & Quality",
      description: "Inspecting finished and in-process items for visual defects and conformity.",
      icon: "eye",
    },
    {
      name: "Quality Control",
      category: "Production & Quality",
      description: "Verifying product conformity against established quality standards.",
      icon: "shieldCheck",
    },
    {
      name: "SOP",
      category: "Production & Quality",
      description: "Adhering strictly to Standard Operating Procedures and work instructions.",
      icon: "fileText",
    },
  ] as SkillItem[],

  experiences: [
    {
      id: "alcon",
      company: "ALCON",
      role: "Logistics Operator",
      period: "[Start Date – End Date]", // Editable placeholder
      location: "[Location — Editable]",
      summary:
        "Responsible for daily inventory accuracy, stock verification, system reporting, and material handling supporting production operations.",
      responsibilities: [
        "Executed daily inventory and stock control to maintain accurate stock balances.",
        "Conducted routine stock opname and cycle counting to reconcile physical stock with system records.",
        "Prepared inventory reporting and performed ongoing discrepancy monitoring.",
        "Operated inventory systems to record material movements and stock updates.",
        "Handled production material handling to ensure timely and organized supply to operations.",
      ],
      tags: [
        "Inventory Control",
        "Stock Opname",
        "Cycle Counting",
        "Inventory Reporting",
        "Inventory Systems",
        "Material Handling",
      ],
    },
    {
      id: "pega",
      company: "PEGA",
      role: "Packing Operator / Visual Inspection",
      period: "[Start Date – End Date]", // Editable placeholder
      location: "[Location — Editable]",
      summary:
        "Focused on precision packing, visual quality inspection, and strict adherence to work instructions and SOP to meet production targets.",
      responsibilities: [
        "Performed product packing in accordance with operational standards and packaging requirements.",
        "Conducted thorough visual inspection and product conformity checks prior to release.",
        "Followed work instructions and Standard Operating Procedures (SOP) consistently.",
        "Supported daily production targets while upholding quality and accuracy standards.",
      ],
      tags: [
        "Packing",
        "Visual Inspection",
        "Product Conformity",
        "Work Instructions",
        "SOP",
        "Production Targets",
      ],
    },
  ] as ExperienceItem[],

  timeline: [
    {
      id: "edu-polibatam",
      type: "education",
      title: "D4 Multimedia and Network Engineering",
      institution: "Batam State Polytechnic",
      period: "[Start Year – Graduation Year]", // Editable placeholder
      badge: "GPA 3.64 / 4.00 • Cum Laude",
      description:
        "Completed an applied bachelor's degree (Diploma 4) in Multimedia and Network Engineering with Cum Laude honors, building strong analytical, technical, and data administration capabilities.",
      highlights: [
        "Graduated with Cum Laude honors (GPA 3.64 / 4.00)",
        "Developed structured problem-solving, systems literacy, and documentation discipline",
      ],
    },
    {
      id: "journey-alcon",
      type: "career",
      title: "Logistics Operator",
      institution: "ALCON",
      period: "[Start Date – End Date]", // Editable placeholder
      badge: "Logistics & Inventory",
      description:
        "Managed inventory and stock control, routine stock opname, cycle counting, discrepancy monitoring, inventory reporting, inventory systems, and production material handling.",
    },
    {
      id: "journey-pega",
      type: "career",
      title: "Packing Operator / Visual Inspection",
      institution: "PEGA",
      period: "[Start Date – End Date]", // Editable placeholder
      badge: "Production & Quality",
      description:
        "Executed packing, visual inspection, and product conformity checks following work instructions and SOP to support production targets.",
    },
  ] as TimelineItem[],

  certificates: [
    {
      id: "cert-1",
      title: "[Certificate Title 1 — Editable Placeholder]",
      issuer: "[Issuing Organization]",
      date: "[Month Year]",
      credentialId: "[Credential ID — Optional]",
      credentialUrl: "#",
      category: "Logistics & Operations",
      isPlaceholder: true,
    },
    {
      id: "cert-2",
      title: "[Certificate Title 2 — Editable Placeholder]",
      issuer: "[Issuing Organization]",
      date: "[Month Year]",
      credentialId: "[Credential ID — Optional]",
      credentialUrl: "#",
      category: "Inventory & Systems",
      isPlaceholder: true,
    },
    {
      id: "cert-3",
      title: "[Certificate Title 3 — Editable Placeholder]",
      issuer: "[Issuing Organization]",
      date: "[Month Year]",
      credentialId: "[Credential ID — Optional]",
      credentialUrl: "#",
      category: "Quality & SOP",
      isPlaceholder: true,
    },
  ] as CertificateItem[],
};
