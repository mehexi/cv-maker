"use client";

import { Textarea } from "@/components/ui/textarea";
import { SectionHeader } from "@/components/shared/SectionHeader";

interface SummarySectionProps {
  summary: string
  onChange: (summary: string) => void
}

const SOFT_LIMIT = 600;

export function SummarySection({ summary, onChange }: SummarySectionProps) {
  return (
    <SectionHeader title="Professional Summary">
      <div className="space-y-2">
        <Textarea
          value={summary}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write a brief professional summary (4-5 lines recommended)..."
          className="min-h-24"
        />
        <p className={`text-xs text-right ${summary.length > SOFT_LIMIT ? "text-destructive" : "text-muted-foreground"}`}>
          {summary.length}/{SOFT_LIMIT}
        </p>
      </div>
    </SectionHeader>
  );
}
