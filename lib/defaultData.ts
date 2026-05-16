import type { CVData } from "./types";

export const defaultCVData: CVData = {
  personal: {
    fullName: "Alexandra Chen",
    email: "alex.chen@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexchen",
    website: "alexchen.dev",
  },
  summary:
    "Results-driven software engineer with 5+ years of experience building scalable web applications. Proficient in React, TypeScript, and Node.js. Passionate about developer tooling and creating seamless user experiences.",
  experience: [
    {
      id: "exp-1",
      jobTitle: "Senior Software Engineer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      startDate: "Jan 2022",
      endDate: "Present",
      current: true,
      bullets: [
        "Led a team of 4 engineers to redesign the core platform, improving page load times by 40%",
        "Architected and implemented a real-time collaboration feature serving 50K+ daily active users",
        "Established code review standards and mentoring program for junior engineers",
      ],
    },
    {
      id: "exp-2",
      jobTitle: "Software Engineer",
      company: "StartupXYZ",
      location: "Oakland, CA",
      startDate: "Mar 2019",
      endDate: "Dec 2021",
      current: false,
      bullets: [
        "Built and maintained RESTful APIs handling 1M+ requests per day",
        "Migrated legacy jQuery codebase to React, reducing technical debt by 60%",
        "Implemented CI/CD pipelines using GitHub Actions, cutting deployment time by 70%",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "B.S. Computer Science",
      institution: "University of California, Berkeley",
      location: "Berkeley, CA",
      startDate: "Aug 2015",
      endDate: "May 2019",
      gpa: "3.8",
    },
  ],
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "GraphQL",
    "Docker",
    "AWS",
    "Git",
    "TailwindCSS",
  ],
  projects: [
    {
      id: "proj-1",
      name: "OpenDash",
      description:
        "Open-source dashboard framework for quickly building internal tools with drag-and-drop widgets.",
      link: "github.com/alexchen/opendash",
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "Jun 2023",
    },
  ],
};
