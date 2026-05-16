"use client";

import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";

interface RepeatableEntryProps {
  children: React.ReactNode
  onRemove?: () => void
}

export function RepeatableEntry({ children, onRemove }: RepeatableEntryProps) {
  return (
    <div className="relative border rounded-md p-4 pt-6 space-y-3">
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="absolute top-2 right-2 text-muted-foreground hover:text-destructive transition-colors"
          aria-label="Remove entry"
        >
          <Trash2 className="size-4" />
        </button>
      )}
      {children}
    </div>
  );
}

interface RepeatableSectionProps {
  label: string
  onAdd: () => void
  children: React.ReactNode
}

export function RepeatableSection({ label, onAdd, children }: RepeatableSectionProps) {
  return (
    <div className="space-y-3">
      {children}
      <Button variant="outline" size="sm" onClick={onAdd} className="w-full gap-1.5">
        <Plus className="size-4" />
        Add {label}
      </Button>
    </div>
  );
}
