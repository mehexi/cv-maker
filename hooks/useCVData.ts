"use client";

import { useState, useCallback } from "react";
import type { CVData, PersonalInfo, Experience, Education, Project, Certification } from "@/lib/types";
import { defaultCVData } from "@/lib/defaultData";

export function useCVData() {
  const [cvData, setCvData] = useState<CVData>(defaultCVData);

  const updatePersonal = useCallback((personal: PersonalInfo) => {
    setCvData((prev) => ({ ...prev, personal }));
  }, []);

  const updateSummary = useCallback((summary: string) => {
    setCvData((prev) => ({ ...prev, summary }));
  }, []);

  const addExperience = useCallback(() => {
    setCvData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: crypto.randomUUID(),
          jobTitle: "",
          company: "",
          location: "",
          startDate: "",
          endDate: "",
          current: false,
          bullets: [""],
        },
      ],
    }));
  }, []);

  const updateExperience = useCallback((id: string, experience: Experience) => {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => (e.id === id ? experience : e)),
    }));
  }, []);

  const removeExperience = useCallback((id: string) => {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.filter((e) => e.id !== id),
    }));
  }, []);

  const addEducation = useCallback(() => {
    setCvData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: crypto.randomUUID(),
          degree: "",
          institution: "",
          location: "",
          startDate: "",
          endDate: "",
        },
      ],
    }));
  }, []);

  const updateEducation = useCallback((id: string, education: Education) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? education : e)),
    }));
  }, []);

  const removeEducation = useCallback((id: string) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  }, []);

  const updateSkills = useCallback((skills: string[]) => {
    setCvData((prev) => ({ ...prev, skills }));
  }, []);

  const addProject = useCallback(() => {
    setCvData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: crypto.randomUUID(),
          name: "",
          description: "",
        },
      ],
    }));
  }, []);

  const updateProject = useCallback((id: string, project: Project) => {
    setCvData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? project : p)),
    }));
  }, []);

  const removeProject = useCallback((id: string) => {
    setCvData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const addCertification = useCallback(() => {
    setCvData((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        {
          id: crypto.randomUUID(),
          name: "",
          issuer: "",
          date: "",
        },
      ],
    }));
  }, []);

  const updateCertification = useCallback((id: string, certification: Certification) => {
    setCvData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? certification : c)),
    }));
  }, []);

  const removeCertification = useCallback((id: string) => {
    setCvData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  }, []);

  return {
    cvData,
    setCvData,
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
  };
}
