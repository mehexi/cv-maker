"use client";

import React from "react";
import { useCVData } from "@/hooks/useCVData";
import { useAIModal } from "@/hooks/useAIModal";
import { InputPanel } from "@/components/InputPanel/InputPanel";
import { PreviewPanel } from "@/components/PreviewPanel/PreviewPanel";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { ImportJsonButton } from "@/components/shared/ImportJsonButton";
import { ExportPromptButton } from "@/components/shared/ExportPromptButton";
import { AIModal } from "@/components/AIModal/AIModal";
import { Button } from "@/components/ui/button";

type MobileTab = "form" | "preview";

export default function Home() {
  const {
    cvData,
    setCvData,
    updatePersonal,
    updateSummary,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    updateSkills,
    addProject,
    updateProject,
    removeProject,
    addCertification,
    updateCertification,
    removeCertification,
  } = useCVData();

  const aiModal = useAIModal(setCvData);
  const [mobileTab, setMobileTab] = React.useState<MobileTab>("form");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="flex items-center justify-between px-4 h-14 max-w-7xl mx-auto">
          <h1 className="font-semibold text-lg">CV Builder</h1>
          <div className="flex items-center gap-2">
            <Button
              onClick={aiModal.open}
              size="sm"
              variant="outline"
              className="gap-1.5"
            >
              <span className="text-yellow-500">✦</span> Fill with AI
            </Button>
            <ImportJsonButton onImport={setCvData} />
            <ExportPromptButton />
            <DownloadButton fileName={cvData.personal.fullName || undefined} />
          </div>
        </div>
      </header>

      {/* Mobile Tab Bar */}
      <div className="lg:hidden sticky top-14 z-10 border-b bg-background">
        <div className="flex">
          <Button
            variant="ghost"
            onClick={() => setMobileTab("form")}
            className={`flex-1 rounded-none h-10 ${mobileTab === "form" ? "border-b-2 border-primary" : ""}`}
          >
            Form
          </Button>
          <Button
            variant="ghost"
            onClick={() => setMobileTab("preview")}
            className={`flex-1 rounded-none h-10 ${mobileTab === "preview" ? "border-b-2 border-primary" : ""}`}
          >
            Preview
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6">
          {/* Input Panel */}
          <div className={`min-h-0 ${mobileTab === "preview" ? "hidden lg:block" : ""}`}>
            <InputPanel
              cvData={cvData}
              onOpenAI={aiModal.open}
              updatePersonal={updatePersonal}
              updateSummary={updateSummary}
              addExperience={addExperience}
              updateExperience={updateExperience}
              removeExperience={removeExperience}
              addEducation={addEducation}
              updateEducation={updateEducation}
              removeEducation={removeEducation}
              updateSkills={updateSkills}
              addProject={addProject}
              updateProject={updateProject}
              removeProject={removeProject}
              addCertification={addCertification}
              updateCertification={updateCertification}
              removeCertification={removeCertification}
            />
          </div>

          {/* Preview Panel */}
          <div className={`min-h-0 ${mobileTab === "form" ? "hidden lg:block" : ""}`}>
            <PreviewPanel cvData={cvData} />
          </div>
        </div>
      </main>

      {/* AI Modal */}
      <AIModal
        isOpen={aiModal.isOpen}
        onClose={aiModal.close}
        modalState={aiModal.modalState}
        description={aiModal.description}
        onDescriptionChange={aiModal.setDescription}
        previewText={aiModal.previewText}
        errorMessage={aiModal.errorMessage}
        onGenerate={aiModal.generate}
        onApply={aiModal.apply}
        onReset={aiModal.reset}
      />
    </div>
  );
}
