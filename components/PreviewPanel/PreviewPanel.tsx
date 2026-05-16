import type { CVData } from "@/lib/types";
import { DefaultTheme } from "./themes/DefaultTheme";

interface PreviewPanelProps {
  cvData: CVData
}

export function PreviewPanel({ cvData }: PreviewPanelProps) {
  return (
    <div className="bg-gray-100 rounded-lg p-4 lg:sticky lg:top-4">
      <div className="bg-white shadow-md mx-auto" style={{ maxWidth: "210mm" }}>
        <DefaultTheme data={cvData} />
      </div>
    </div>
  );
}
