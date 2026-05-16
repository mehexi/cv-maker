"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RepeatableEntry, RepeatableSection } from "@/components/shared/RepeatableEntry";
import type { Project } from "@/lib/types";

interface ProjectsSectionProps {
  data: Project[]
  onAdd: () => void
  onChange: (id: string, project: Project) => void
  onRemove: (id: string) => void
}

function ProjectEntry({ entry, onChange, onRemove }: { entry: Project; onChange: (e: Project) => void; onRemove: () => void }) {
  const update = (field: keyof Project, value: string) => {
    onChange({ ...entry, [field]: value });
  };

  return (
    <RepeatableEntry onRemove={onRemove}>
      <div className="grid gap-2">
        <Label>Project Name</Label>
        <Input value={entry.name} onChange={(e) => update("name", e.target.value)} placeholder="My Project" />
      </div>
      <div className="grid gap-2">
        <Label>Description</Label>
        <Textarea value={entry.description} onChange={(e) => update("description", e.target.value)} placeholder="Short description..." className="min-h-16" />
      </div>
      <div className="grid gap-2">
        <Label>Link (optional)</Label>
        <Input value={entry.link ?? ""} onChange={(e) => update("link", e.target.value)} placeholder="github.com/user/project" />
      </div>
    </RepeatableEntry>
  );
}

export function ProjectsSection({ data, onAdd, onChange, onRemove }: ProjectsSectionProps) {
  return (
    <SectionHeader title="Projects">
      <RepeatableSection label="Project" onAdd={onAdd}>
        {data.map((entry) => (
          <ProjectEntry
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
