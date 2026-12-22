import {
  AppWindow,
  Server,
  Plug,
  Database,
  Boxes,
  RefreshCcw,
  CloudCog,
  BrainCircuit,
  Target,
  DraftingCompass,
  Code2,
  FlaskConical,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import type { IconComponent } from "./skills";

export interface Service {
  title: string;
  description: string;
  icon: IconComponent;
  highlights: string[];
}

export const services: Service[] = [
  {
    title: "Full-Stack Web Application Development",
    description:
      "End-to-end web applications — from database and API to a polished, responsive interface.",
    icon: AppWindow,
    highlights: ["ASP.NET Core + React / Next.js", "Responsive, accessible UI"],
  },
  {
    title: ".NET Backend Development",
    description:
      "Robust, testable backend systems in C# and ASP.NET Core following Clean Architecture.",
    icon: Server,
    highlights: ["Clean Architecture & SOLID", "Background jobs & services"],
  },
  {
    title: "REST API Development & Integration",
    description:
      "Well-documented, versioned APIs and reliable integrations with third-party platforms.",
    icon: Plug,
    highlights: ["OpenAPI documentation", "Payments, messaging & webhooks"],
  },
  {
    title: "Database Design & Optimization",
    description:
      "Data models that scale, plus tuning of slow queries, indexes, and stored procedures.",
    icon: Database,
    highlights: ["SQL Server, MySQL, MongoDB", "Query & index tuning"],
  },
  {
    title: "Microservices Architecture",
    description:
      "Breaking down monoliths into maintainable, independently deployable services.",
    icon: Boxes,
    highlights: ["Service boundaries & messaging", "Containerized with Docker"],
  },
  {
    title: "Legacy Application Modernization",
    description:
      "Incremental migration of .NET Framework and WebForms/MVC apps to modern .NET.",
    icon: RefreshCcw,
    highlights: [".NET Framework → modern .NET", "Low-risk, incremental rollout"],
  },
  {
    title: "Cloud Application Development",
    description:
      "Cloud-native applications and automated delivery on Azure and AWS.",
    icon: CloudCog,
    highlights: ["Azure App Service & Functions", "CI/CD with Azure DevOps"],
  },
  {
    title: "AI Integration & Automation",
    description:
      "Practical AI features — document processing, summarization, and workflow automation.",
    icon: BrainCircuit,
    highlights: ["Azure OpenAI & LLM APIs", "OCR & intelligent extraction"],
  },
];

export interface ApproachStep {
  title: string;
  description: string;
  icon: IconComponent;
}

export const approachSteps: ApproachStep[] = [
  {
    title: "Understand the Business",
    description:
      "Clarify goals, users, constraints, and success metrics before writing a line of code.",
    icon: Target,
  },
  {
    title: "Design the Architecture",
    description:
      "Choose a scalable, maintainable structure that fits the problem — not the hype.",
    icon: DraftingCompass,
  },
  {
    title: "Build Clean Code",
    description:
      "Write readable, reusable, and efficient code guided by SOLID and proven patterns.",
    icon: Code2,
  },
  {
    title: "Test & Validate",
    description:
      "Unit, integration, and acceptance testing so changes ship with confidence.",
    icon: FlaskConical,
  },
  {
    title: "Review Quality & Security",
    description:
      "Code reviews, performance profiling, and security checks before every release.",
    icon: ShieldCheck,
  },
  {
    title: "Deploy & Improve",
    description:
      "Automated deployments, monitoring, and continuous iteration based on real feedback.",
    icon: Rocket,
  },
];
