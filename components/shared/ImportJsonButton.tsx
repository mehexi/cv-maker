"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Upload, X, Check, AlertCircle } from "lucide-react";
import type { CVData } from "@/lib/types";

interface ImportJsonButtonProps {
  onImport: (data: CVData) => void
}

export function ImportJsonButton({ onImport }: ImportJsonButtonProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [jsonText, setJsonText] = React.useState("");
  const [error, setError] = React.useState("");

  const handleParse = () => {
    setError("");

    if (!jsonText.trim()) {
      setError("Please paste some JSON first.");
      return;
    }

    try {
      const parsed = JSON.parse(jsonText.trim());

      const requiredKeys = ["personal", "summary", "experience", "education", "skills", "projects", "certifications"];
      for (const key of requiredKeys) {
        if (!(key in parsed)) {
          setError(`Missing required field: "${key}"`);
          return;
        }
      }

      if (!parsed.personal?.fullName) {
        setError('"personal.fullName" is required');
        return;
      }

      onImport(parsed as CVData);
      setIsOpen(false);
      setJsonText("");
    } catch {
      setError("Invalid JSON. Please check the syntax and try again.");
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setError("");
    setJsonText("");
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)} size="sm" variant="outline" className="gap-1.5">
        <Upload className="size-4" />
        Import JSON
      </Button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-opacity"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <div
            className="bg-background rounded-xl shadow-lg w-full max-w-lg mx-4 max-h-[80vh] flex flex-col animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h2 className="text-base font-semibold flex items-center gap-2">
                <Upload className="size-4" /> Import CV from JSON
              </h2>
              <button
                type="button"
                onClick={handleClose}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-sm text-muted-foreground">
                Paste your CV JSON data below. It must match the CVData schema.
              </p>

              <Textarea
                value={jsonText}
                onChange={(e) => {
                  setJsonText(e.target.value);
                  setError("");
                }}
                placeholder='{\n  "personal": { "fullName": "..." }, ...'
                className="min-h-[200px] font-mono text-sm"
              />

              {error && (
                <div className="flex items-start gap-2 rounded-lg bg-destructive/10 text-destructive px-4 py-3 text-sm">
                  <AlertCircle className="size-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex gap-3 justify-end">
                <Button type="button" variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
                <Button type="button" onClick={handleParse} className="gap-1.5">
                  <Check className="size-4" />
                  Parse &amp; Apply
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
