"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { FileText, Check } from "lucide-react";
import { SYSTEM_PROMPT } from "@/lib/prompts";

export function ExportPromptButton() {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SYSTEM_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = SYSTEM_PROMPT;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Button onClick={handleCopy} size="sm" variant="ghost" className="gap-1.5">
      {copied ? (
        <>
          <Check className="size-4 text-green-500" />
          Copied!
        </>
      ) : (
        <>
          <FileText className="size-4" />
          Export Prompt
        </>
      )}
    </Button>
  );
}
