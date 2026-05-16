"use client";

import React from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

interface SectionHeaderProps {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}

export function SectionHeader({ title, defaultOpen = true, children }: SectionHeaderProps) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div className="border rounded-lg">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 w-full px-4 py-3 text-left font-semibold text-sm bg-muted/50 hover:bg-muted transition-colors rounded-t-lg [&:not([open])]:rounded-lg"
      >
        {open ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
        {title}
      </button>
      {open && <div className="p-4 pt-3 space-y-4">{children}</div>}
    </div>
  );
}
