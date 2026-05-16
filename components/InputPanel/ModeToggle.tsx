"use client";

interface ModeToggleProps {
  onOpenAI: () => void
}

export function ModeToggle({ onOpenAI }: ModeToggleProps) {
  return (
    <div className="flex gap-2">
      <button
        type="button"
        onClick={onOpenAI}
        className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-1.5 text-sm font-medium hover:bg-primary/80 transition-colors"
      >
        <span className="text-yellow-400">✦</span> Fill with AI
      </button>
      <button
        type="button"
        disabled
        className="inline-flex items-center gap-1.5 rounded-full border border-input bg-background px-4 py-1.5 text-sm font-medium text-muted-foreground"
      >
        ✎ Manual
      </button>
    </div>
  );
}
