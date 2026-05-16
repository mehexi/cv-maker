"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { exportToPDF } from "@/lib/pdfExport";

interface DownloadButtonProps {
  fileName?: string
}

export function DownloadButton({ fileName = "cv" }: DownloadButtonProps) {
  return (
    <Button onClick={() => exportToPDF(fileName)} size="sm" className="gap-1.5">
      <Download className="size-4" />
      Download PDF
    </Button>
  );
}
