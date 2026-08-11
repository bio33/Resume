export type CareerDistrict = {
  id: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  period: string;
  summary: string;
  skills: string[];
  focus: number;
  region: { left: number; width: number };
  landmarks: Array<{ marker: string; title: string; description: string }>;
};

export const careerDistricts: CareerDistrict[] = [
  {
    id: "foundation",
    shortTitle: "Foundation",
    title: "Foundation Fields",
    subtitle: "University District",
    period: "2012–2019",
    summary: "Computer science foundations built across Manipal University Jaipur and Dalhousie University in Canada.",
    skills: ["Computer Science", "Software Engineering", "Systems", "Problem Solving"],
    focus: 0.12,
    region: { left: 2, width: 22 },
    landmarks: [
      { marker: "01", title: "Manipal University Jaipur", description: "B.Tech in Computer Science and the start of my engineering journey." },
      { marker: "02", title: "Dalhousie University", description: "Master’s in Applied Computer Science with industry-focused learning." },
    ],
  },
  {
    id: "early-career",
    shortTitle: "Early Career",
    title: "Early Career Harbor",
    subtitle: "Blockchain + Enterprise",
    period: "2016–2020",
    summary: "The first professional chapter, combining data-heavy blockchain work with enterprise engineering and consulting.",
    skills: ["Python", "Java", "REST APIs", "AWS", "Enterprise Systems"],
    focus: 0.37,
    region: { left: 24, width: 23 },
    landmarks: [
      { marker: "01", title: "Lares Blockchain", description: "Crypto analytics, distributed data, and automation at the harbor." },
      { marker: "02", title: "IBM / Enterprise Work", description: "Structured enterprise systems, APIs, and business workflows." },
    ],
  },
  {
    id: "cloud",
    shortTitle: "Cloud",
    title: "Cloud Metropolis",
    subtitle: "AWS + Data Systems",
    period: "2020–Present",
    summary: "Enterprise analytics and integration platforms designed for high-volume data, reliable APIs, and scalable cloud operations.",
    skills: ["AWS Glue", "Lambda", "Step Functions", "Redshift", "Microservices"],
    focus: 0.61,
    region: { left: 47, width: 24 },
    landmarks: [
      { marker: "01", title: "LexisNexis Platform", description: "Cloud-native data and integration systems serving enterprise workflows." },
      { marker: "02", title: "Parallel Data Pipeline", description: "Distributed processing that reduced overall processing time by approximately 40%." },
    ],
  },
  {
    id: "consultancy",
    shortTitle: "Consultancy",
    title: "Tech Consultancy",
    subtitle: "ERP + Weighbridge + Development",
    period: "Current Chapter",
    summary: "Independent work connecting business systems, physical operations, and property development from planning through delivery.",
    skills: ["Consulting", "Frappe ERP", "Flask", "PostgreSQL", "Project Delivery"],
    focus: 0.87,
    region: { left: 71, width: 27 },
    landmarks: [
      { marker: "01", title: "ERP Business House", description: "Frappe ERP implementations across sales, purchasing, stock, and HR operations." },
      { marker: "02", title: "Twin Weighbridge Facility", description: "The flagship multi-site platform for weighing, invoicing, e-invoicing, cameras, and reporting." },
      { marker: "03", title: "Development Plot", description: "Property planning, budgeting, construction, and real-world project execution." },
    ],
  },
];
