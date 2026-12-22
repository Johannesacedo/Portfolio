import type { ComponentType } from "react";
import {
  Blocks,
  BrainCircuit,
  Cloud,
  Database,
  Layers,
  LayoutTemplate,
  LayoutDashboard,
  Server,
  Workflow,
  Boxes,
  GitBranch,
  Gauge,
  ScrollText,
  Network,
  Component,
  Repeat,
  Users,
  Bot,
  Cable,
  Code2,
  Cpu,
  FileCode2,
  Orbit,
  Sparkles,
} from "lucide-react";
import {
  SiDotnet,
  SiBlazor,
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiBootstrap,
  SiTailwindcss,
  SiVuedotjs,
  SiAngular,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiGit,
  SiSubversion,
  SiGithubactions,
  SiTeamcity,
  SiDatadog,
  SiRabbitmq,
  SiCamunda,
  SiGithubcopilot,
  SiClaude,
  SiCursor,
  SiGooglegemini,
} from "react-icons/si";
import { TbBrandCSharp, TbBrandAzure, TbBrandAws, TbBrandOpenai, TbBrandWindows, TbSql } from "react-icons/tb";

export type Proficiency = "core" | "advanced" | "working";

export const proficiencyLabels: Record<Proficiency, string> = {
  core: "Core expertise",
  advanced: "Advanced",
  working: "Working knowledge",
};

export type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

export interface Skill {
  name: string;
  icon: IconComponent;
  level: Proficiency;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: IconComponent;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend Development",
    description: "Enterprise-grade services, APIs, and business logic on the .NET platform.",
    icon: Server,
    skills: [
      { name: "C#", icon: TbBrandCSharp, level: "core" },
      { name: ".NET / .NET Core / .NET Framework", icon: SiDotnet, level: "core" },
      { name: "ASP.NET Core / Web API", icon: SiDotnet, level: "core" },
      { name: "ASP.NET MVC", icon: Layers, level: "core" },
      { name: "Blazor", icon: SiBlazor, level: "advanced" },
      { name: "Entity Framework / EF Core / LINQ", icon: Database, level: "core" },
      { name: "Dapper", icon: Gauge, level: "advanced" },
      { name: "ABP Framework", icon: Blocks, level: "advanced" },
      { name: "gRPC", icon: Cable, level: "working" },
      { name: "Node.js / Express.js", icon: SiNodedotjs, level: "working" },
      { name: "Microservices", icon: Boxes, level: "advanced" },
      { name: "RabbitMQ / Kafka", icon: SiRabbitmq, level: "working" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive, accessible, and maintainable user interfaces — web and desktop.",
    icon: LayoutTemplate,
    skills: [
      { name: "React.js", icon: SiReact, level: "advanced" },
      { name: "Next.js", icon: SiNextdotjs, level: "advanced" },
      { name: "TypeScript", icon: SiTypescript, level: "advanced" },
      { name: "JavaScript", icon: SiJavascript, level: "core" },
      { name: "Angular", icon: SiAngular, level: "working" },
      { name: "Vue.js", icon: SiVuedotjs, level: "working" },
      { name: "HTML5 / CSS3", icon: SiHtml5, level: "core" },
      { name: "Bootstrap", icon: SiBootstrap, level: "core" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: "advanced" },
      { name: "Razor Pages", icon: FileCode2, level: "core" },
      { name: "Syncfusion / DevExpress", icon: LayoutDashboard, level: "advanced" },
      { name: "WinForms / WPF", icon: TbBrandWindows, level: "advanced" },
    ],
  },
  {
    id: "data",
    title: "Database & Data Management",
    description: "Relational and NoSQL data modeling, tuning, and integration.",
    icon: Database,
    skills: [
      { name: "Microsoft SQL Server", icon: TbSql, level: "core" },
      { name: "MySQL", icon: SiMysql, level: "core" },
      { name: "MongoDB", icon: SiMongodb, level: "working" },
      { name: "Redis", icon: SiRedis, level: "working" },
      { name: "Database Optimization", icon: Gauge, level: "advanced" },
      { name: "Stored Procedures", icon: ScrollText, level: "core" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description: "Shipping reliably with automated pipelines, monitoring, and cloud infrastructure.",
    icon: Cloud,
    skills: [
      { name: "Microsoft Azure", icon: TbBrandAzure, level: "advanced" },
      { name: "Azure DevOps / Azure Repos", icon: TbBrandAzure, level: "advanced" },
      { name: "CI/CD Pipelines", icon: SiGithubactions, level: "advanced" },
      { name: "TeamCity / Octopus Deploy", icon: SiTeamcity, level: "working" },
      { name: "Docker", icon: SiDocker, level: "advanced" },
      { name: "Git / GitHub / GitLab / Bitbucket", icon: SiGit, level: "core" },
      { name: "SVN", icon: SiSubversion, level: "advanced" },
      { name: "Datadog / Grafana", icon: SiDatadog, level: "working" },
      { name: "AWS", icon: TbBrandAws, level: "working" },
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Engineering",
    description: "Principles and patterns that keep large codebases healthy.",
    icon: Blocks,
    skills: [
      { name: "RESTful API Development", icon: Network, level: "core" },
      { name: "Monolithic & Microservices", icon: Boxes, level: "advanced" },
      { name: "Clean Architecture", icon: Layers, level: "core" },
      { name: "SOLID Principles", icon: Component, level: "core" },
      { name: "Object-Oriented Programming", icon: Code2, level: "core" },
      { name: "Design Patterns", icon: Workflow, level: "core" },
      { name: "Repository Pattern", icon: Database, level: "core" },
      { name: "Unit of Work", icon: Repeat, level: "core" },
      { name: "Workflow Engines (Camunda)", icon: SiCamunda, level: "working" },
      { name: "Agile / Scrum", icon: Users, level: "core" },
      { name: "System Integration", icon: GitBranch, level: "advanced" },
    ],
  },
  {
    id: "ai",
    title: "AI & Modern Development",
    description: "Using AI to ship faster — and building AI into real products.",
    icon: BrainCircuit,
    skills: [
      { name: "GitHub Copilot", icon: SiGithubcopilot, level: "core" },
      { name: "Claude / Claude Code", icon: SiClaude, level: "advanced" },
      { name: "ChatGPT / OpenAI", icon: TbBrandOpenai, level: "advanced" },
      { name: "Azure OpenAI", icon: TbBrandAzure, level: "advanced" },
      { name: "Cursor", icon: SiCursor, level: "advanced" },
      { name: "Gemini", icon: SiGooglegemini, level: "working" },
      { name: "Google Antigravity", icon: Orbit, level: "working" },
      { name: "Microsoft Agent Framework", icon: Bot, level: "working" },
      { name: "LLM Integration", icon: Cpu, level: "advanced" },
      { name: "AI-Assisted Development", icon: Sparkles, level: "core" },
    ],
  },
];
