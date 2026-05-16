"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { RepeatableEntry, RepeatableSection } from "@/components/shared/RepeatableEntry";
import type { Certification } from "@/lib/types";

interface CertificationsSectionProps {
  data: Certification[]
  onAdd: () => void
  onChange: (id: string, certification: Certification) => void
  onRemove: (id: string) => void
}

function CertificationEntry({ entry, onChange, onRemove }: { entry: Certification; onChange: (e: Certification) => void; onRemove: () => void }) {
  const update = (field: keyof Certification, value: string) => {
    onChange({ ...entry, [field]: value });
  };

  return (
    <RepeatableEntry onRemove={onRemove}>
      <div className="grid gap-2">
        <Label>Certification Name</Label>
        <Input value={entry.name} onChange={(e) => update("name", e.target.value)} placeholder="AWS Certified Solutions Architect" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label>Issuing Organization</Label>
          <Input value={entry.issuer} onChange={(e) => update("issuer", e.target.value)} placeholder="Amazon Web Services" />
        </div>
        <div className="grid gap-2">
          <Label>Date Issued</Label>
          <Input value={entry.date} onChange={(e) => update("date", e.target.value)} placeholder="Jun 2023" />
        </div>
      </div>
    </RepeatableEntry>
  );
}

export function CertificationsSection({ data, onAdd, onChange, onRemove }: CertificationsSectionProps) {
  return (
    <SectionHeader title="Certifications">
      <RepeatableSection label="Certification" onAdd={onAdd}>
        {data.map((entry) => (
          <CertificationEntry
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
