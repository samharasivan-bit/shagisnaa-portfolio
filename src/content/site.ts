export type SkillGroup = {
  category: string
  items: string[]
}

export type ExperienceEntry = {
  role: string
  org: string
  period: string
  description: string
}

export type Qualification = {
  level: string
  year: string
}

export const siteConfig = {
  // NOTE: resume header spells this "Shagisnaa Thevthasan", but the LinkedIn
  // URL below uses "thevathasan" — worth reconciling to one spelling.
  name: "Shagisnaa Thevthasan",
  role: "Sales Attendant",
  tagline:
    "Motivated and hardworking — passionate about learning new skills and growing my career in a dynamic environment.",
  email: "shagisnaa.t@gmail.com",
  socials: {
    linkedin:
      "https://www.linkedin.com/in/shagisnaa-thevathasan-6a896a3b4",
  },
}

export const education = {
  institution: "St. Michael's College",
  qualifications: [
    { level: "G.C.E. Advanced Level (A/L)", year: "2025" },
    { level: "G.C.E. Ordinary Level (O/L)", year: "2022 (2023)" },
  ] as Qualification[],
}

export const skills: SkillGroup[] = [
  {
    category: "Interpersonal",
    items: ["Time Management", "Leadership", "Communication"],
  },
  {
    category: "Languages",
    items: ["Tamil (Fluent)", "Sinhala (Fluent)", "English (Intermediate)"],
  },
  {
    category: "Other",
    items: ["Basic Computer Skills", "Financial Awareness", "Data Entry"],
  },
]

export const experience: ExperienceEntry[] = [
  {
    role: "Sales Attendant",
    org: "K-Hill Bok Hub",
    period: "Jan 2026 — Present",
    description:
      "Assisted customers in selecting products and provided friendly customer service. Managed product displays, handled sales transactions, and maintained store cleanliness.",
  },
]

export const navLinks = [
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]
