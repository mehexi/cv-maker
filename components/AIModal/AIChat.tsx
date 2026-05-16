"use client";

interface AIChatProps {
  value: string
  onChange: (value: string) => void
  onGenerate: () => void
  disabled?: boolean
}

export function AIChat({ value, onChange, onGenerate, disabled }: AIChatProps) {
  return (
    <div className="space-y-3">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={`Tell me about yourself \u2014 your name, job, experience, education, and skills.\n\nExample: "I'm Sarah, a software engineer with 5 years of experience at Google and Meta. I studied Computer Science at MIT. I'm skilled in React, Python, and system design..."`}
        className="w-full min-h-[160px] resize-y rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {value.length} chars
        </span>
        <button
          type="button"
          onClick={onGenerate}
          disabled={!value.trim() || disabled}
          className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium transition-all hover:bg-primary/80 disabled:pointer-events-none disabled:opacity-50"
        >
          Generate CV \u2192
        </button>
      </div>
    </div>
  );
}
