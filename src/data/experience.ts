/**
 * Professional experience — most recent first. Sourced from the resume; also used
 * to build the downloadable PDF (scripts/generate-resume.mjs).
 */
export interface ExperienceProject {
  name: string;
  description: string;
}

export interface Experience {
  company: string;
  client?: string;
  role: string;
  period: string;
  location: string;
  international?: boolean;
  summary: string;
  highlights?: string[];
  projects?: ExperienceProject[];
  responsibilities?: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    company: "Kinetic Innovative Staffing",
    client: "Maise Technology",
    role: "C#.NET Developer",
    period: "Sep 2025 — Nov 2026",
    location: "Wyoming, USA · Remote",
    international: true,
    summary:
      "Designed, developed, and maintained scalable applications for a SaaS client, collaborating with teams to deliver efficient solutions, ensuring code quality, and contributing to system architecture for improved performance and maintainability.",
    highlights: [
      "Enhanced the CLUB MS platform, streamlining club membership workflows and improving end-to-end digital solutions.",
      "Developed scalable backend services, integrated microservices, and ensured system reliability and performance.",
    ],
    technologies: [
      "C#",
      "ASP.NET MVC",
      "REST API",
      "Camunda Workflow",
      "Microservices",
      "RabbitMQ",
      "Docker",
      "Blazor",
      "SQL",
      "Azure",
      "SonarCloud",
      "Bitbucket CI/CD",
      "Angular",
      "Ionic",
      "React",
      "Bootstrap",
      "Syncfusion",
      "View Components",
      "HTML / CSS",
      "Visual Studio",
      "JetBrains Rider",
    ],
  },
  {
    company: "Starshot Software",
    client: "OneBright Development",
    role: "C#.NET Developer",
    period: "May 2023 — Sep 2025",
    location: "Lleida, Spain · Remote",
    international: true,
    summary:
      "Designed, developed, and maintained scalable applications for a UK healthcare client, collaborating with teams to deliver efficient solutions, ensuring code quality, and contributing to system architecture for improved performance and maintainability.",
    highlights: [
      "Enhanced the UK's leading outpatient mental health platform, streamlining patient referral workflows and improving end-to-end digital care solutions.",
      "Developed scalable backend services, integrated microservices, and ensured system reliability and performance.",
    ],
    technologies: [
      "C#",
      "ASP.NET MVC",
      "REST API",
      "ABP Framework",
      "Entity Framework",
      "LINQ",
      "SQL",
      "Azure",
      "Angular",
      "React",
      "Material UI",
      "Syncfusion",
      "JavaScript",
      "HTML / CSS",
      "Bitbucket",
      "Jira",
    ],
  },
  {
    company: "Sprobe Inc.",
    role: "Senior Software Engineer",
    period: "Aug 2021 — May 2023",
    location: "Cebu City, Philippines",
    summary:
      "Designed and delivered software solutions by analyzing system flows, optimizing work processes, and collaborating with stakeholders, following the complete software development lifecycle.",
    projects: [
      { name: "Alphax Food System", description: "Restaurant management system for streamlined operations." },
      { name: "AI&EYE — openWSI", description: "Whole slide image library and viewer for Ventana medical images." },
      { name: "AI&EYE — CU-CYTO Viewer", description: "C# desktop application built on the openWSI library." },
      { name: "SprobeUAT Tool", description: "Automated testing tool for QA engineers (React front-end development)." },
      {
        name: "Open8 Office API",
        description: "Microservice for Video BRAIN built with .NET 5 Web API and C#, enabling PowerPoint-to-video conversion.",
      },
      {
        name: "EnzanWeb Monitoring System",
        description: "ASP.NET MVC 6 and MSSQL system for monitoring construction sites and compound mixtures.",
      },
    ],
    technologies: ["C#", "WPF", "ASP.NET", "SQL", "MySQL", "React", "Azure", "Microservices", "Visual Studio"],
  },
  {
    company: "Katipunan Banking Corporation",
    role: "Software Engineer (C# / .NET)",
    period: "Aug 2018 — Jun 2021",
    location: "Dipolog City, Zamboanga del Norte",
    summary:
      "Supported and enhanced the bank's core applications while developing new software solutions to improve operations.",
    projects: [
      { name: "File Management Web Application System (FMS)", description: "Streamlined document tracking and storage." },
      {
        name: "Loss Event Database Management System (LEDBMS)",
        description: "Web-based system for monitoring and managing loss events.",
      },
      { name: "User Management System", description: "Desktop application for managing employee access and roles." },
    ],
    responsibilities: [
      "Full software development lifecycle for new systems",
      "ATM support",
      "Network and technical support",
      "Database management",
    ],
    technologies: ["C#", "ASP.NET", "WinForms", "DevExpress", "SQL", "MySQL"],
  },
  {
    company: "Bohol Information Communications Technology Unit (BICTU)",
    role: "C# Software Developer",
    period: "Sep 2016 — Apr 2018",
    location: "Tagbilaran City, Bohol",
    summary: "Developed and maintained enterprise applications using C#, MySQL, and DevExpress UI components.",
    projects: [
      {
        name: "Provincial Government of Bohol Unified System (PGBH-US)",
        description:
          "A centralized system designed to unify and streamline government operations across provincial departments.",
      },
    ],
    responsibilities: [
      "Collaborated with front-end developers for full-stack integration",
      "Used SVN for version control",
    ],
    technologies: ["C#", "WinForms", "DevExpress", "MySQL", "SVN", "Visual Studio"],
  },
];
