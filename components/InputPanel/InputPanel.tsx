"use client";

import { PersonalInfoSection } from "./PersonalInfoSection";
import { SummarySection } from "./SummarySection";
import { ExperienceSection } from "./ExperienceSection";
import { EducationSection } from "./EducationSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { CertificationsSection } from "./CertificationsSection";
import { ModeToggle } from "./ModeToggle";
import type { CVData } from "@/lib/types";

interface InputPanelProps {
  cvData: CVData
  onOpenAI: () => void
  updatePersonal: (personal: CVData["personal"]) => void
  updateSummary: (summary: string) => void
  addExperience: () => void
  updateExperience: (id: string, experience: CVData["experience"][number]) => void
  removeExperience: (id: string) => void
  addEducation: () => void
  updateEducation: (id: string, education: CVData["education"][number]) => void
  removeEducation: (id: string) => void
  updateSkills: (skills: string[]) => void
  addProject: () => void
  updateProject: (id: string, project: CVData["projects"][number]) => void
  removeProject: (id: string) => void
  addCertification: () => void
  updateCertification: (id: string, certification: CVData["certifications"][number]) => void
  removeCertification: (id: string) => void
}

export function InputPanel({
  cvData,
  onOpenAI,
  updatePersonal,
  updateSummary,
  addExperience,
  updateExperience,
  removeExperience,
  addEducation,
  updateEducation,
  removeEducation,
  updateSkills,
  addProject,
  updateProject,
  removeProject,
  addCertification,
  updateCertification,
  removeCertification,
}: InputPanelProps) {
  return (
    <div className="space-y-4">
      <ModeToggle onOpenAI={onOpenAI} />
      <PersonalInfoSection data={cvData.personal} onChange={updatePersonal} />
      <SummarySection summary={cvData.summary} onChange={updateSummary} />
      <ExperienceSection
        data={cvData.experience}
        onAdd={addExperience}
        onChange={updateExperience}
        onRemove={removeExperience}
      />
      <EducationSection
        data={cvData.education}
        onAdd={addEducation}
        onChange={updateEducation}
        onRemove={removeEducation}
      />
      <SkillsSection skills={cvData.skills} onChange={updateSkills} />
      <ProjectsSection
        data={cvData.projects}
        onAdd={addProject}
        onChange={updateProject}
        onRemove={removeProject}
      />
      <CertificationsSection
        data={cvData.certifications}
        onAdd={addCertification}
        onChange={updateCertification}
        onRemove={removeCertification}
      />
    </div>
  );
}
