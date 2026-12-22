/**
 * Featured projects. Real projects come from the resume. Source code for client work
 * is proprietary, so case studies describe architecture and outcomes instead.
 * Entries marked `confidentiality: "anonymized"` are representative placeholders —
 * replace or remove them as needed.
 *
 * To add a screenshot, place an anonymized image in /public/images/projects and
 * set `image`. Otherwise an architecture diagram is rendered from `architecture`.
 */
export type ProjectCategory = "enterprise" | "healthcare" | "ai" | "integration";

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "enterprise", label: "Enterprise" },
  { id: "healthcare", label: "Healthcare" },
  { id: "ai", label: "AI-Powered" },
  { id: "integration", label: "API & Integration" },
];

export interface Project {
  id: string;
  category: ProjectCategory;
  title: string;
  /** Client, employer, and timeframe shown above the title. Omit for anonymized work. */
  context?: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string[];
  features: string[];
  role: string;
  contributions: string[];
  stack: string[];
  architecture: string[];
  image?: string;
  links?: { github?: string; live?: string };
  /** "proprietary": client-owned code; "anonymized": NDA, client details withheld; "public": open source. */
  confidentiality: "proprietary" | "anonymized" | "public";
}

export const projects: Project[] = [
  // Enterprise Applications
  {
    id: "club-ms",
    category: "enterprise",
    title: "CLUB MS — Club Membership Platform",
    context: "Maise Technology · via Kinetic Innovative Staffing · 2025–2026",
    summary:
      "Enhancements to CLUB MS, a club membership management platform — streamlining membership workflows on a scalable, microservices-based backend.",
    problem:
      "Clubs rely on CLUB MS to run membership end to end, so rigid workflows or backend bottlenecks directly affect both staff and members.",
    solution:
      "Streamlined club membership workflows using Camunda and built scalable ASP.NET backend services, integrating microservices through RabbitMQ and shipping them in Docker containers.",
    impact: [
      "Streamlined club membership workflows",
      "Scalable, maintainable backend services",
      "Improved system reliability and performance",
    ],
    features: [
      "Membership workflows orchestrated with Camunda",
      "Microservices integrated through RabbitMQ",
      "Blazor and Angular web front ends",
      "SonarCloud quality gates in Bitbucket CI/CD",
    ],
    role: "C#.NET Developer",
    contributions: [
      "Designed, developed, and maintained platform features",
      "Built scalable backend services and integrated microservices",
      "Contributed to system architecture for performance and maintainability",
      "Ensured code quality with SonarCloud checks",
    ],
    stack: ["C#", "ASP.NET MVC", "Camunda", "RabbitMQ", "Docker", "Blazor", "Angular", "Ionic", "SQL", "Azure", "SonarCloud"],
    architecture: ["Blazor / Angular UI", "ASP.NET Services", "Camunda Workflows", "RabbitMQ + SQL"],
    confidentiality: "proprietary",
  },
  {
    id: "banking-systems",
    category: "enterprise",
    title: "Banking Operations Systems (FMS, LEDBMS, UMS)",
    context: "Katipunan Banking Corporation · 2018–2021",
    summary: "Internal bank systems for document tracking, loss-event monitoring, and employee access management.",
    problem:
      "The bank needed dependable internal tools to track and store documents, monitor operational loss events, and control employee access to its systems.",
    solution:
      "Built a File Management web application, a web-based Loss Event Database Management System, and a desktop User Management System — while supporting and enhancing the bank's core applications.",
    impact: [
      "Streamlined document tracking and storage",
      "Centralized monitoring of loss events",
      "Controlled employee access and roles",
    ],
    features: [
      "Document tracking and storage (FMS)",
      "Loss event recording and monitoring (LEDBMS)",
      "Employee access and role management (UMS)",
      "Web and desktop clients",
    ],
    role: "Software Engineer",
    contributions: [
      "Delivered new systems across the full SDLC",
      "Supported and enhanced the bank's core applications",
      "Managed databases",
      "Provided ATM, network, and technical support",
    ],
    stack: ["C#", "ASP.NET", "WinForms", "DevExpress", "SQL", "MySQL"],
    architecture: ["Bank Staff", "ASP.NET & WinForms Apps", "Business Logic", "SQL Database"],
    confidentiality: "proprietary",
  },
  {
    id: "pgbh-us",
    category: "enterprise",
    title: "Provincial Government of Bohol Unified System (PGBH-US)",
    context: "BICTU · Provincial Government of Bohol · 2016–2018",
    summary:
      "A centralized system designed to unify and streamline government operations across provincial departments.",
    problem:
      "Provincial departments ran their operations separately, which made cross-department processes harder to coordinate and keep consistent.",
    solution:
      "Developed and maintained a unified C# enterprise application with DevExpress UI components and a MySQL database, collaborating with front-end developers for full-stack integration.",
    impact: [
      "Unified operations across provincial departments",
      "Streamlined government processes",
      "Centralized data and workflows",
    ],
    features: [
      "Shared platform for provincial departments",
      "Rich desktop UI with DevExpress",
      "Centralized MySQL database",
      "Version-controlled delivery with SVN",
    ],
    role: "C# Software Developer",
    contributions: [
      "Developed and maintained application modules",
      "Integrated with front-end developers for full-stack delivery",
      "Managed source control with SVN",
    ],
    stack: ["C#", "WinForms", "DevExpress", "MySQL", "SVN"],
    architecture: ["Provincial Departments", "WinForms + DevExpress", "Unified Modules", "MySQL"],
    confidentiality: "proprietary",
  },
  {
    id: "enzanweb",
    category: "enterprise",
    title: "EnzanWeb Monitoring System",
    context: "Sprobe Inc. · 2021–2023",
    summary:
      "A web-based system for monitoring construction sites and compound mixtures, built with ASP.NET MVC 6 and SQL Server.",
    problem:
      "Teams needed a central, web-based way to monitor construction sites and the compound mixtures used on them.",
    solution:
      "Developed a monitoring system on ASP.NET MVC 6 backed by SQL Server, giving teams a single web view of site and mixture data.",
    impact: ["Centralized monitoring of construction sites", "Structured tracking of compound mixtures"],
    features: ["Construction site monitoring", "Compound mixture tracking", "Web-based access for teams"],
    role: "Senior Software Engineer",
    contributions: ["Developed monitoring features with ASP.NET MVC 6", "Implemented the SQL Server data layer"],
    stack: ["C#", "ASP.NET MVC 6", "SQL Server"],
    architecture: ["Web UI", "ASP.NET MVC 6", "Monitoring Services", "SQL Server"],
    confidentiality: "proprietary",
  },
  // Healthcare Technology
  {
    id: "outpatient-mental-health",
    category: "healthcare",
    title: "Outpatient Mental Health Platform",
    context: "OneBright Development · via Starshot Software (Spain) · 2023–2025",
    summary:
      "Enhancements to the UK's leading outpatient mental health platform — streamlining patient referral workflows and improving end-to-end digital care.",
    problem:
      "Referrals pass through several steps and teams before a patient starts treatment, so every inefficiency in the referral workflow delays access to care.",
    solution:
      "Streamlined patient referral workflows and built scalable backend services on ASP.NET MVC and the ABP framework, using Entity Framework and LINQ for data access and integrating microservices behind Angular and React front ends.",
    impact: [
      "Streamlined patient referral workflows",
      "Improved end-to-end digital care solutions",
      "Reliable, high-performing backend services",
    ],
    features: [
      "Patient referral workflow management",
      "Modular backend on the ABP framework",
      "Data-rich UIs with Syncfusion and Material UI",
      "REST APIs and microservice integrations",
    ],
    role: "C#.NET Developer",
    contributions: [
      "Developed scalable backend services",
      "Integrated microservices across the platform",
      "Ensured system reliability and performance",
      "Collaborated with a distributed team through Jira and Bitbucket",
    ],
    stack: [
      "C#",
      "ASP.NET MVC",
      "ABP Framework",
      "Entity Framework",
      "LINQ",
      "SQL",
      "Azure",
      "Angular",
      "React",
      "Material UI",
      "Syncfusion",
    ],
    architecture: ["Angular / React UI", "ASP.NET MVC + ABP", "Entity Framework", "SQL + Azure"],
    confidentiality: "proprietary",
  },
  {
    id: "ai-eye-imaging",
    category: "healthcare",
    title: "AI&EYE Medical Imaging — openWSI & CU-CYTO Viewer",
    context: "AI&EYE · Sprobe Inc. · 2021–2023",
    summary:
      "openWSI, a whole slide image library and viewer for Ventana medical images, and CU-CYTO Viewer — a C# desktop application built on top of it.",
    problem:
      "Whole slide images used in digital pathology are very large, multi-resolution files that ordinary image viewers can't open or navigate efficiently.",
    solution:
      "Built openWSI as a reusable library and viewer for Ventana medical images, then delivered CU-CYTO Viewer — a C# desktop application built on the openWSI library.",
    impact: ["Reusable imaging library powering CU-CYTO Viewer", "Dedicated viewer for Ventana slide images"],
    features: [
      "Whole slide image loading",
      "Zoom and pan across image resolutions",
      "Reusable C# imaging library",
      "Desktop viewer application",
    ],
    role: "Senior Software Engineer",
    contributions: [
      "Developed the openWSI image library and viewer",
      "Built the CU-CYTO desktop viewer on top of openWSI",
    ],
    stack: ["C#", ".NET", "WPF", "Whole Slide Imaging"],
    architecture: ["Ventana WSI Files", "openWSI Library", "Tile Rendering", "CU-CYTO Viewer"],
    confidentiality: "proprietary",
  },
  // AI-Powered Solutions (representative placeholders)
  {
    id: "ocr-processing",
    category: "ai",
    title: "OCR-Based Document Processing",
    summary:
      "Automated extraction of structured data from scanned forms and invoices using OCR and AI-assisted field detection.",
    problem:
      "Staff manually typed data from scanned documents into business systems — slow, repetitive, and prone to typos.",
    solution:
      "Built a processing pipeline that runs OCR, uses AI models to identify fields, validates results, and routes low-confidence items to a human review queue.",
    impact: [
      "Significantly reduced manual data entry",
      "Human-in-the-loop review for low-confidence fields",
      "Faster document turnaround",
    ],
    features: [
      "Batch document upload",
      "OCR and AI field extraction",
      "Confidence scoring and review queue",
      "Export to downstream systems",
    ],
    role: "Lead Developer",
    contributions: [
      "Designed the extraction and review pipeline",
      "Integrated OCR and Azure OpenAI services",
      "Built the review UI",
    ],
    stack: [".NET", "C#", "Azure AI Document Intelligence", "Azure OpenAI", "React", "SQL Server"],
    architecture: ["Upload", "OCR Service", "LLM Extraction", "Review Queue"],
    confidentiality: "anonymized",
  },
  {
    id: "data-matching",
    category: "ai",
    title: "Automated Data Extraction & Matching",
    summary:
      "A matching engine that reconciles extracted records against existing data using rules plus AI-assisted fuzzy matching.",
    problem:
      "Reconciling incoming records against existing data required hours of manual comparison, especially when names and formats didn't match exactly.",
    solution:
      "Combined deterministic rules with fuzzy and LLM-assisted matching, surfacing match confidence and explanations so reviewers could approve quickly.",
    impact: [
      "Automated the majority of straightforward matches",
      "Reviewers focus only on ambiguous cases",
      "Transparent match explanations",
    ],
    features: [
      "Rule-based and fuzzy matching",
      "LLM-assisted match suggestions",
      "Confidence scores with explanations",
      "Bulk approve and reject",
    ],
    role: "Backend Developer",
    contributions: [
      "Implemented the matching algorithms",
      "Integrated LLM-based suggestions",
      "Built matching APIs",
    ],
    stack: [".NET", "C#", "Azure OpenAI", "Dapper", "SQL Server", "Redis"],
    architecture: ["Extracted Data", "Rules Engine", "LLM Matcher", "Review API"],
    confidentiality: "anonymized",
  },
  {
    id: "ai-workflow",
    category: "ai",
    title: "AI-Assisted Business Workflow Automation",
    summary:
      "AI capabilities embedded into business workflows: summarization, classification, and drafting responses inside existing tools.",
    problem:
      "Teams spent significant time reading, categorizing, and responding to repetitive requests.",
    solution:
      "Integrated LLMs behind a secure .NET API with prompt templates, guardrails, and logging — classifying requests, summarizing context, and drafting replies for human approval.",
    impact: [
      "Faster triage of incoming requests",
      "Consistent, reviewable AI-drafted responses",
      "Governed AI usage with logging and guardrails",
    ],
    features: [
      "Request classification and routing",
      "Context summarization",
      "Drafted responses with human approval",
      "Prompt templates and usage logging",
    ],
    role: "Full-Stack Developer",
    contributions: [
      "Designed the AI integration layer",
      "Built prompt templates and guardrails",
      "Integrated with existing workflow UI",
    ],
    stack: ["ASP.NET Core", "Azure OpenAI", "Microsoft Agent Framework", "Next.js", "TypeScript"],
    architecture: ["Workflow UI", "AI Gateway API", "Azure OpenAI", "Audit Log"],
    confidentiality: "anonymized",
  },
  // API & Integration Solutions
  {
    id: "open8-office-api",
    category: "integration",
    title: "Open8 Office API — PowerPoint-to-Video Microservice",
    context: "Open8 · Video BRAIN · Sprobe Inc. · 2021–2023",
    summary: "A .NET 5 Web API microservice for Video BRAIN that enables PowerPoint-to-video conversion.",
    problem:
      "Video BRAIN needed a way to turn existing PowerPoint presentations into video content without users rebuilding their slides by hand.",
    solution:
      "Built a dedicated microservice with .NET 5 Web API and C# that processes PowerPoint files for video conversion and exposes the capability to the Video BRAIN platform over REST.",
    impact: [
      "Enabled PowerPoint-to-video conversion in Video BRAIN",
      "Independently deployable microservice",
      "Clean REST integration with the main platform",
    ],
    features: ["PowerPoint upload and processing", "Slide-to-video conversion pipeline", "REST API for the Video BRAIN platform"],
    role: "Senior Software Engineer",
    contributions: [
      "Developed the Office API microservice in C#",
      "Implemented REST endpoints with .NET 5 Web API",
      "Integrated the service with Video BRAIN",
    ],
    stack: ["C#", ".NET 5", "ASP.NET Web API", "Microservices", "REST API"],
    architecture: ["Video BRAIN", "Office API (.NET 5)", "Slide Processing", "Video Output"],
    confidentiality: "proprietary",
  },
  {
    id: "payment-integrations",
    category: "integration",
    title: "Payment & Communication Integrations",
    summary:
      "Integrations with third-party payment gateways, SMS, and email providers behind a unified, resilient service layer.",
    problem:
      "Direct, scattered calls to external providers caused inconsistent error handling and made it hard to switch vendors.",
    solution:
      "Built an integration layer with provider abstractions, webhook handling, retries, and idempotency keys so transactions are processed exactly once.",
    impact: [
      "Fewer failed or duplicated transactions",
      "Swappable providers behind a common interface",
      "Centralized monitoring of external calls",
    ],
    features: [
      "Payment gateway integrations",
      "SMS and email notifications",
      "Webhook processing",
      "Retries, idempotency, and logging",
    ],
    role: "Integration Developer",
    contributions: [
      "Designed provider abstractions",
      "Implemented webhook handling and retry policies",
    ],
    stack: ["C#", ".NET", "Web API", "RabbitMQ", "SQL Server", "Azure"],
    architecture: ["App Services", "Integration Layer", "Message Queue", "Providers"],
    confidentiality: "anonymized",
  },
];
