export type WorldId = "career" | "life";

export type PortfolioStop = {
  id: string;
  world: WorldId;
  shortLabel: string;
  title: string;
  period: string;
  eyebrow: string;
  summary: string;
  mission: string;
  impact: string;
  skills: string[];
  accent: number;
  x: number;
};

export const stops: PortfolioStop[] = [
  {
    id: "education",
    world: "career",
    shortLabel: "EDU",
    title: "Education Station",
    period: "2012–2019",
    eyebrow: "Manipal · Dalhousie",
    summary: "Computer science foundations across India and Canada.",
    mission: "Build a strong base in software engineering and applied computer science.",
    impact: "B.Tech in Computer Science and a Master’s in Applied Computer Science.",
    skills: ["Computer Science", "Java", "Systems", "Problem Solving"],
    accent: 0x74c69d,
    x: 360,
  },
  {
    id: "early-career",
    world: "career",
    shortLabel: "API",
    title: "Early Career Station",
    period: "2018–2020",
    eyebrow: "Lares Blockchain · IBM",
    summary: "Data platforms, APIs, automation, and enterprise integration.",
    mission: "Turn large datasets and legacy workflows into usable, connected services.",
    impact: "Built crypto analytics capabilities and automated recurring enterprise support work.",
    skills: ["Python", "AWS", "REST APIs", "Java", "DynamoDB"],
    accent: 0x6bd5e1,
    x: 850,
  },
  {
    id: "cloud",
    world: "career",
    shortLabel: "AWS",
    title: "Cloud Metropolis",
    period: "2020–Present",
    eyebrow: "LexisNexis",
    summary: "Enterprise analytics and integration systems on AWS.",
    mission: "Modernize high-volume data processing and expose trusted services across teams.",
    impact: "Parallel cloud workflows reduced overall processing time by approximately 40%.",
    skills: ["AWS Glue", "Lambda", "Step Functions", "Redshift", "Microservices"],
    accent: 0xffd166,
    x: 1370,
  },
  {
    id: "consultancy",
    world: "career",
    shortLabel: "BUILD",
    title: "Tech Consultancy & Ventures",
    period: "Current chapter",
    eyebrow: "ERP · Weighbridge · Property",
    summary: "Digital systems and real-world projects built from the ground up.",
    mission: "Connect business operations, automate physical workflows, and execute projects end to end.",
    impact: "Implemented Frappe ERP, deployed twin weighbridge platforms, and entered property development.",
    skills: ["Consulting", "Frappe ERP", "Flask", "PostgreSQL", "Project Delivery"],
    accent: 0xf28482,
    x: 1900,
  },
  {
    id: "sport",
    world: "life",
    shortLabel: "PLAY",
    title: "Sports Arena",
    period: "Beyond work",
    eyebrow: "Tennis · Future football slot",
    summary: "Practice, movement, and a healthy competitive streak.",
    mission: "Keep improving through repetition, patience, and play.",
    impact: "This location is deliberately modular and can become a football arena later.",
    skills: ["Consistency", "Focus", "Fitness"],
    accent: 0x8ac926,
    x: 450,
  },
  {
    id: "music",
    world: "life",
    shortLabel: "MUSIC",
    title: "Piano Room",
    period: "Learning in progress",
    eyebrow: "Recreation",
    summary: "A quiet place for learning music one phrase at a time.",
    mission: "Learn a creative skill without turning it into another deadline.",
    impact: "A living progress space for songs, milestones, and experiments.",
    skills: ["Curiosity", "Practice", "Creativity"],
    accent: 0xc77dff,
    x: 1080,
  },
  {
    id: "community",
    world: "life",
    shortLabel: "NGO",
    title: "Community Centre",
    period: "Beyond work",
    eyebrow: "NGO and community work",
    summary: "The people, causes, and communities that matter outside work.",
    mission: "Contribute time and skills to useful community efforts.",
    impact: "Details will be added as the final portfolio story is refined.",
    skills: ["Community", "Collaboration", "Service"],
    accent: 0xffca3a,
    x: 1710,
  },
];

export const careerStops = stops.filter((stop) => stop.world === "career");
export const lifeStops = stops.filter((stop) => stop.world === "life");

export function getStops(world: WorldId) {
  return stops.filter((stop) => stop.world === world);
}
