"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RepeatableEntry, RepeatableSection } from "@/components/shared/RepeatableEntry";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import type { Experience } from "@/lib/types";

interface ExperienceSectionProps {
  data: Experience[]
  onAdd: () => void
  onChange: (id: string, experience: Experience) => void
  onRemove: (id: string) => void
}

function ExperienceEntry({ entry, onChange, onRemove }: { entry: Experience; onChange: (e: Experience) => void; onRemove: () => void }) {
  const update = (field: keyof Experience, value: string | boolean | string[]) => {
    onChange({ ...entry, [field]: value });
  };

  const addBullet = () => {
    update("bullets", [...entry.bullets, ""]);
  };

  const updateBullet = (index: number, value: string) => {
    const bullets = [...entry.bullets];
    bullets[index] = value;
    update("bullets", bullets);
  };

  const removeBullet = (index: number) => {
    update("bullets", entry.bullets.filter((_, i) => i !== index));
  };

  return (
    <RepeatableEntry onRemove={onRemove}>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label>Job Title</Label>
          <Input value={entry.jobTitle} onChange={(e) => update("jobTitle", e.target.value)} placeholder="Software Engineer" />
        </div>
        <div className="grid gap-2">
          <Label>Company</Label>
          <Input value={entry.company} onChange={(e) => update("company", e.target.value)} placeholder="Company Inc." />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label>Location</Label>
          <Input value={entry.location} onChange={(e) => update("location", e.target.value)} placeholder="City, State" />
        </div>
        <div className="grid gap-2">
          <Label>Start Date</Label>
          <Input value={entry.startDate} onChange={(e) => update("startDate", e.target.value)} placeholder="Jan 2022" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label>End Date</Label>
          <Input
            value={entry.endDate}
            onChange={(e) => update("endDate", e.target.value)}
            placeholder="Mar 2024"
            disabled={entry.current}
          />
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={entry.current}
              onChange={(e) => {
                update("current", e.target.checked);
                if (e.target.checked) update("endDate", "Present");
              }}
              className="size-4"
            />
            Currently working here
          </label>
        </div>
      </div>
      <div className="space-y-2">
        <Label>Achievement Bullets</Label>
        {entry.bullets.map((bullet, i) => (
          <div key={i} className="flex gap-2 items-start">
            <Textarea
              value={bullet}
              onChange={(e) => updateBullet(i, e.target.value)}
              placeholder="Describe an achievement or responsibility..."
              className="min-h-10 field-sizing-content"
              rows={1}
            />
            {entry.bullets.length > 1 && (
              <button
                type="button"
                onClick={() => removeBullet(i)}
                className="mt-2 text-muted-foreground hover:text-destructive shrink-0"
                aria-label="Remove bullet"
              >
                <Trash2 className="size-4" />
              </button>
            )}
          </div>
        ))}
        <Button type="button" variant="ghost" size="sm" onClick={addBullet} className="gap-1">
          <Plus className="size-3" />
          Add bullet
        </Button>
      </div>
    </RepeatableEntry>
  );
}

export function ExperienceSection({ data, onAdd, onChange, onRemove }: ExperienceSectionProps) {
  return (
    <SectionHeader title="Work Experience">
      <RepeatableSection label="Experience" onAdd={onAdd}>
        {data.map((entry) => (
          <ExperienceEntry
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
