"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RepeatableEntry, RepeatableSection } from "@/components/shared/RepeatableEntry";
import type { Education } from "@/lib/types";

interface EducationSectionProps {
  data: Education[]
  onAdd: () => void
  onChange: (id: string, education: Education) => void
  onRemove: (id: string) => void
}

function EducationEntry({ entry, onChange, onRemove }: { entry: Education; onChange: (e: Education) => void; onRemove: () => void }) {
  const update = (field: keyof Education, value: string) => {
    onChange({ ...entry, [field]: value });
  };

  return (
    <RepeatableEntry onRemove={onRemove}>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label>Degree & Field of Study</Label>
          <Input value={entry.degree} onChange={(e) => update("degree", e.target.value)} placeholder="B.S. Computer Science" />
        </div>
        <div className="grid gap-2">
          <Label>Institution</Label>
          <Input value={entry.institution} onChange={(e) => update("institution", e.target.value)} placeholder="University" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label>Location</Label>
          <Input value={entry.location} onChange={(e) => update("location", e.target.value)} placeholder="City, State" />
        </div>
        <div className="grid gap-2">
          <Label>Start Date</Label>
          <Input value={entry.startDate} onChange={(e) => update("startDate", e.target.value)} placeholder="Sep 2018" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label>End Date</Label>
          <Input value={entry.endDate} onChange={(e) => update("endDate", e.target.value)} placeholder="Jun 2022" />
        </div>
        <div className="grid gap-2">
          <Label>GPA (optional)</Label>
          <Input value={entry.gpa ?? ""} onChange={(e) => update("gpa", e.target.value)} placeholder="3.8" />
        </div>
      </div>
    </RepeatableEntry>
  );
}

export function EducationSection({ data, onAdd, onChange, onRemove }: EducationSectionProps) {
  return (
    <SectionHeader title="Education">
      <RepeatableSection label="Education" onAdd={onAdd}>
        {data.map((entry) => (
          <EducationEntry
            key={entry.id}
            entry={entry}
            onChange={(e) => onChange(entry.id, e)}
            onRemove={() => onRemove(entry.id)}
          />
        ))}
      </RepeatableSection>
    </SectionHeader>
  );
}
