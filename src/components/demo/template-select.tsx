"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { templates } from "./data"
import type { InspectionTemplate } from "./types"

interface TemplateSelectProps {
  onSelect: (template: InspectionTemplate) => void
}

export function TemplateSelect({ onSelect }: TemplateSelectProps) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground text-center">
        点検したいテンプレートを選択してください
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {templates.map((template, i) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08, ease: [0.25, 0, 0, 1] }}
          >
            <Card
              className="cursor-pointer hover:border-primary hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              onClick={() => onSelect(template)}
            >
              <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
                <span className="text-4xl" role="img" aria-label={template.name}>
                  {template.icon}
                </span>
                <div className="space-y-1">
                  <p className="font-semibold text-sm">{template.name}</p>
                  <p className="text-xs text-muted-foreground leading-snug">
                    {template.description}
                  </p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {template.items.length}項目
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
