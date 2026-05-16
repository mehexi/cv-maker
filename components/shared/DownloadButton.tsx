"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface DownloadButtonProps {
  fileName?: string
}

export function DownloadButton({ fileName = "cv" }: DownloadButtonProps) {
  const handleDownload = async () => {
    const element = document.getElementById("cv-preview");
    if (!element) {
      console.error("Preview element not found");
      return;
    }

    try {
      const sanitized = fileName.replace(/\s+/g, "-").toLowerCase();
      const html2pdf = (await import("html2pdf.js")).default;

      await html2pdf()
        .set({
          margin: [15, 15, 15, 15] as [number, number, number, number],
          filename: `${sanitized}-CV.pdf`,
          image: { type: "jpeg" as const, quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true, letterRendering: true },
          jsPDF: { unit: "mm" as const, format: "a4", orientation: "portrait" as const },
        })
        .from(element)
        .save();
    } catch (err) {
      console.error("PDF download failed:", err);
    }
  };

  return (
    <Button onClick={handleDownload} size="sm" className="gap-1.5">
      <Download className="size-4" />
      Download PDF
    </Button>
  );
}
