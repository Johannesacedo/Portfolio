/**
 * Central site configuration. Update these values with your real details —
 * every section of the portfolio reads from here.
 */
export const siteConfig = {
  name: "Johannes Acedo",
  fullName: "Johannes M. Acedo",
  shortName: "JA",
  title: "Senior Full-Stack .NET Developer",
  roles: ["Senior Full-Stack .NET Developer", "Software Engineer", "AI-Driven Developer"],
  tagline:
    "Building scalable, secure, and high-performance applications through modern software engineering, clean architecture, and intelligent technology.",
  description:
    "Johannes Acedo is a Senior Full-Stack .NET Developer with 8 years of experience building scalable, secure applications across banking, SaaS, healthcare, and government with C#, ASP.NET, React, and Azure for international teams.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://johannesacedo-dev.vercel.app",
  email: "johannesacedofreelance@gmail.com",
  location: "Philippines",
  timezone: "GMT+8 (PHT)",
  availability: "Open to New Opportunities",
  yearsOfExperience: "8",
  resume: {
    href: "/resume/Johannes-Acedo-Resume.pdf",
    fileName: "Johannes-Acedo-Resume.pdf",
  },
  // Set to a path under /public (e.g. "/images/profile.jpg") to replace the monogram placeholder.
  profileImage: "/images/profile.jpg" as string | null,
  // Placeholder profile URLs — replace with your real ones.
  socials: {
    github: "https://github.com/johannesacedo",
    linkedin: "https://www.linkedin.com/in/johannes-acedo-6305661bb",
  },
  keywords: [
    "Johannes Acedo",
    "Senior .NET Developer",
    "Full-Stack .NET Developer",
    "C# Developer",
    "ASP.NET Core",
    "React",
    "Next.js",
    "Azure",
    "Software Engineer Philippines",
    "Remote .NET Developer",
    "AI-Assisted Development",
  ],
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
] as const;
