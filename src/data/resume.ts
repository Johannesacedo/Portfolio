/**
 * Resume details used by the downloadable PDF (scripts/generate-resume.mjs) and by
 * server-rendered sections. Only import this file from Server Components so private
 * fields (like the phone number) never end up in client JavaScript.
 */
export const resumeContact = {
  // Included in the downloadable resume PDF only — never rendered on the website.
  phone: "+63 938 835 5482",
  location: "Polanco, Zamboanga del Norte, Philippines",
};

export const resumeHeadline = "Software Engineer";

export const resumeSummary =
  "Software Engineer with 8 years of experience building scalable and secure applications across banking, SaaS, and digital industries. Experienced in designing and delivering reliable solutions, improving performance, and driving results through effective cross-functional collaboration.";

export const resumeSkills: { label: string; value: string }[] = [
  { label: "Programming & Frameworks", value: "C#, ASP.NET Core (MVC, Web API), Blazor, Razor Pages, .NET Framework" },
  { label: "Front-End", value: "React, Next.js, TypeScript, Bootstrap, Blazor, Vue.js" },
  { label: "Backend & APIs", value: "Node.js, Express.js, C#, REST API, gRPC" },
  { label: "Architecture", value: "Monolithic, Microservices" },
  { label: "Databases", value: "MSSQL, MySQL, MongoDB" },
  {
    label: "DevOps & Tools",
    value:
      "Azure DevOps, Azure Repos, Git, GitLab, SVN, Bitbucket, CI/CD, TeamCity, Octopus Deploy, Datadog, Grafana, Docker, Kafka",
  },
  {
    label: "AI & Tools",
    value: "OpenAI, Cursor, Antigravity, Gemini, Claude Code, Microsoft Agent Framework, GitHub Copilot",
  },
];

export interface TeachingRole {
  institution: string;
  location: string;
  role: string;
  period: string;
  description: string;
}

export const teaching: TeachingRole[] = [
  {
    institution: "BIT International College",
    location: "Tagbilaran City, Bohol",
    role: "IT Instructor / IT Coordinator",
    period: "Jul 2016 — Mar 2018",
    description:
      "Taught computer programming subjects to college students in computer studies programs and served as ICT advisor for Senior High School students under the ICT strand. Provided academic guidance and coordinated IT-related activities.",
  },
  {
    institution: "Cristal-e College",
    location: "Tagbilaran City, Bohol",
    role: "ComTech Instructor",
    period: "Sep 2014 — Dec 2016",
    description:
      "Conducted computer literacy training covering web development, computer animation, Microsoft Office applications (Word, PowerPoint, Excel), and introductory computer programming.",
  },
];

export const education = {
  degree: "Bachelor of Science in Information Technology",
  major: "Major in Multimedia",
  school: "Cristal-e College",
  location: "Tagbilaran City, Bohol",
  graduated: "March 2016",
};
