"use client";

import { useState, useCallback } from "react";
import type { CVData } from "@/lib/types";

export type ModalState = "idle" | "loading" | "preview" | "error";

function formatPreviewText(data: CVData): string {
  const lines: string[] = [];

  lines.push(data.personal.fullName || "NAME");
  lines.push("");
  lines.push("CONTACT");
  const contactParts = [
    data.personal.email && `Email: ${data.personal.email}`,
    data.personal.phone && `Phone: ${data.personal.phone}`,
    data.personal.location && `Location: ${data.personal.location}`,
  ].filter(Boolean);
  lines.push(contactParts.join("  |  "));
  lines.push("");

  if (data.summary) {
    lines.push("SUMMARY");
    lines.push(data.summary);
    lines.push("");
  }

  if (data.experience.length > 0) {
    lines.push("EXPERIENCE");
    for (const exp of data.experience) {
      const title = [exp.jobTitle, exp.company].filter(Boolean).join(` \u2014 `);
      const dates = [exp.startDate, exp.endDate].filter(Boolean).join(` \u2013 `);
      lines.push(`${title}  (${dates})`);
      for (const bullet of exp.bullets.filter(Boolean)) {
        lines.push(`\u2022 ${bullet}`);
      }
      lines.push("");
    }
  }

  if (data.education.length > 0) {
    lines.push("EDUCATION");
    for (const edu of data.education) {
      const title = [edu.degree, edu.institution].filter(Boolean).join(` \u2014 `);
      lines.push(`${title}  (${edu.startDate} \u2013 ${edu.endDate})`);
      if (edu.gpa) lines.push(`GPA: ${edu.gpa}`);
    }
    lines.push("");
  }

  if (data.skills.length > 0) {
    lines.push("SKILLS");
    lines.push(data.skills.join(", "));
    lines.push("");
  }

  if (data.projects.length > 0) {
    lines.push("PROJECTS");
    for (const proj of data.projects) {
      lines.push(proj.name);
      if (proj.description) lines.push(proj.description);
      if (proj.link) lines.push(proj.link);
    }
    lines.push("");
  }

  if (data.certifications.length > 0) {
    lines.push("CERTIFICATIONS");
    for (const cert of data.certifications) {
      const title = [cert.name, cert.issuer].filter(Boolean).join(` \u2014 `);
      lines.push(`${title}  (${cert.date})`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

export function useAIModal(setCVData: (data: CVData) => void) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalState, setModalState] = useState<ModalState>("idle");
  const [description, setDescription] = useState("");
  const [generatedData, setGeneratedData] = useState<CVData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const open = useCallback(() => {
    setIsOpen(true);
    setModalState("idle");
    setErrorMessage("");
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const reset = useCallback(() => {
    setModalState("idle");
    setGeneratedData(null);
    setErrorMessage("");
  }, []);

  const generate = useCallback(async () => {
    if (!description.trim()) return;

    setModalState("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/generate-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to generate CV");
      }

      const { cvData } = await res.json();
      setGeneratedData(cvData);
      setModalState("preview");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong");
      setModalState("error");
    }
  }, [description]);

  const apply = useCallback(() => {
    if (!generatedData) return;
    setCVData(generatedData);
    close();
  }, [generatedData, setCVData, close]);

  const previewText = generatedData ? formatPreviewText(generatedData) : "";

  return {
    isOpen,
    open,
    close,
    modalState,
    description,
    setDescription,
    generatedData,
    previewText,
    errorMessage,
    generate,
    apply,
    reset,
  };
}
