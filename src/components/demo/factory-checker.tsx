"use client"

import { useState, useCallback } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { TemplateSelect } from "./template-select"
import { Checklist } from "./checklist"
import { PhotoAttach } from "./photo-attach"
import { AlertPanel } from "./alert-panel"
import { ReportPreview } from "./report-preview"
import type { DemoStep, CheckItem, InspectionTemplate } from "./types"

const STEPS: DemoStep[] = ["select", "checklist", "photo", "review", "report"]

const STEP_LABELS: Record<DemoStep, string> = {
  select: "テンプレート選択",
  checklist: "チェックリスト",
  photo: "写真添付",
  review: "確認",
  report: "レポート",
}

const pageVariants = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
}

const pageTransition = {
  duration: 0.25,
  ease: [0.25, 0, 0, 1] as [number, number, number, number],
}

export function FactoryChecker() {
  const [currentStep, setCurrentStep] = useState<DemoStep>("select")
  const [selectedTemplate, setSelectedTemplate] = useState<InspectionTemplate | null>(null)
  const [items, setItems] = useState<CheckItem[]>([])
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)

  const currentIndex = STEPS.indexOf(currentStep)

  const handleSelectTemplate = useCallback((template: InspectionTemplate) => {
    const cloned: CheckItem[] = JSON.parse(JSON.stringify(template.items))
    setSelectedTemplate(template)
    setItems(cloned)
    setCurrentStep("checklist")
  }, [])

  const handleUpdateItem = useCallback(
    (id: string, value: boolean | number | "ok" | "ng" | null, comment?: string) => {
      setItems((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item
          const updated = { ...item, value } as CheckItem
          if (comment !== undefined) updated.comment = comment
          return updated
        })
      )
    },
    []
  )

  const handleReset = useCallback(() => {
    setCurrentStep("select")
    setSelectedTemplate(null)
    setItems([])
    setPhotoPreview(null)
  }, [])

  const handleBack = () => {
    if (currentIndex > 0) setCurrentStep(STEPS[currentIndex - 1])
  }

  const handleNext = () => {
    if (currentIndex < STEPS.length - 1) setCurrentStep(STEPS[currentIndex + 1])
  }

  return (
    <div className="flex flex-col gap-0">
      <div className="px-6 pt-5 pb-4 border-b border-border">
        <div className="flex items-center justify-between gap-1">
          {STEPS.map((step, i) => {
            const isDone = i < currentIndex
            const isActive = step === currentStep
            return (
              <div key={step} className="flex items-center gap-1 flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={cn(
                      "size-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 shrink-0",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/30"
                        : isDone
                          ? "bg-primary/20 text-primary"
                          : "bg-muted text-muted-foreground"
                    )}
                  >
                    {isDone ? "✓" : i + 1}
                  </div>
                  <span
                    className={cn(
                      "text-[10px] whitespace-nowrap hidden sm:block transition-colors",
                      isActive ? "text-primary font-semibold" : "text-muted-foreground"
                    )}
                  >
                    {STEP_LABELS[step]}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={cn(
                      "h-0.5 flex-1 rounded-full transition-all duration-500 mx-1",
                      i < currentIndex ? "bg-primary/40" : "bg-muted"
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="relative overflow-hidden px-6 py-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentStep}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            {currentStep === "select" && (
              <TemplateSelect onSelect={handleSelectTemplate} />
            )}

            {currentStep === "checklist" && (
              <Checklist items={items} onUpdate={handleUpdateItem} />
            )}

            {currentStep === "photo" && (
              <PhotoAttach
                onPhotoSelect={setPhotoPreview}
                onSkip={() => setCurrentStep("review")}
              />
            )}

            {currentStep === "review" && (
              <AlertPanel
                items={items}
                templateName={selectedTemplate?.name ?? ""}
              />
            )}

            {currentStep === "report" && (
              <ReportPreview
                templateName={selectedTemplate?.name ?? ""}
                items={items}
                photoPreview={photoPreview}
                onReset={handleReset}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {currentStep !== "report" && (
        <div className="px-6 pb-5 border-t border-border pt-4 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === "select"}
          >
            戻る
          </Button>

          {currentStep !== "select" && (
            <Button onClick={handleNext}>
              次へ
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
