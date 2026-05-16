"use client";

import React from "react";
import { AIChat } from "./AIChat";
import { AIPreviewPane } from "./AIPreviewPane";
import { Loader2, X } from "lucide-react";

interface AIModalProps {
  isOpen: boolean
  onClose: () => void
  modalState: "idle" | "loading" | "preview" | "error"
  description: string
  onDescriptionChange: (value: string) => void
  previewText: string
  errorMessage: string
  onGenerate: () => void
  onApply: () => void
  onReset: () => void
}

export function AIModal({
  isOpen,
  onClose,
  modalState,
  description,
  onDescriptionChange,
  previewText,
  errorMessage,
  onGenerate,
  onApply,
  onReset,
}: AIModalProps) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-opacity"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="bg-background rounded-xl shadow-lg w-full max-w-lg mx-4 max-h-[80vh] flex flex-col animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-base font-semibold flex items-center gap-2">
            <span className="text-yellow-500">✦</span> Fill with AI
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close modal"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto">
          {modalState === "idle" && (
            <AIChat
              value={description}
              onChange={onDescriptionChange}
              onGenerate={onGenerate}
            />
          )}

          {modalState === "loading" && (
            <div className="flex flex-col items-center justify-center py-12 gap-3">
              <Loader2 className="size-8 animate-spin text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Generating your CV...</p>
            </div>
          )}

          {modalState === "preview" && (
            <div className="space-y-4">
              <AIPreviewPane text={previewText} />
              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                >
                  ✎ Edit description
                </button>
                <button
                  type="button"
                  onClick={onApply}
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary/80 transition-colors"
                >
                  ✓ Looks good \u2014 Apply
                </button>
              </div>
            </div>
          )}

          {modalState === "error" && (
            <div className="space-y-4 py-4">
              <div className="rounded-lg bg-destructive/10 text-destructive px-4 py-3 text-sm">
                {errorMessage || "Failed to generate CV. Please try again."}
              </div>
              <AIChat
                value={description}
                onChange={onDescriptionChange}
                onGenerate={onGenerate}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
