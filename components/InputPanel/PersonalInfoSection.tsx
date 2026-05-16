"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeader } from "@/components/shared/SectionHeader";
import type { PersonalInfo } from "@/lib/types";

interface PersonalInfoSectionProps {
  data: PersonalInfo
  onChange: (data: PersonalInfo) => void
}

export function PersonalInfoSection({ data, onChange }: PersonalInfoSectionProps) {
  const update = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <SectionHeader title="Personal Information">
      <div className="space-y-3">
        <div className="grid gap-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" value={data.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="John Doe" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={data.email} onChange={(e) => update("email", e.target.value)} placeholder="john@email.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" type="tel" value={data.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+1 (555) 123-4567" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="location">Location</Label>
          <Input id="location" value={data.location} onChange={(e) => update("location", e.target.value)} placeholder="City, Country" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="linkedin">LinkedIn URL</Label>
          <Input id="linkedin" type="url" value={data.linkedin} onChange={(e) => update("linkedin", e.target.value)} placeholder="linkedin.com/in/username" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="website">Website / Portfolio</Label>
          <Input id="website" type="url" value={data.website} onChange={(e) => update("website", e.target.value)} placeholder="yourwebsite.com" />
        </div>
      </div>
    </SectionHeader>
  );
}
