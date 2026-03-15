"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CheckItem } from "./types"

interface ChecklistProps {
  items: CheckItem[]
  onUpdate: (
    id: string,
    value: boolean | number | "ok" | "ng" | null,
    comment?: string
  ) => void
}

function isOutOfRange(value: number | null, min?: number, max?: number): boolean {
  if (value === null) return false
  if (min !== undefined && value < min) return true
  if (max !== undefined && value > max) return true
  return false
}

function isAnomalous(item: CheckItem): boolean {
  if (item.type === "okng") return item.value === "ng"
  if (item.type === "check") return item.value === false
  if (item.type === "number") return isOutOfRange(item.value, item.min, item.max)
  return false
}

export function Checklist({ items, onUpdate }: ChecklistProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const anomalous = isAnomalous(item)

        return (
          <div
            key={item.id}
            className={cn(
              "rounded-lg border p-3 transition-colors duration-200",
              anomalous
                ? "border-red-200 bg-red-50 dark:border-red-900/40 dark:bg-red-950/20"
                : "border-border bg-card"
            )}
          >
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <span className="text-sm font-medium flex-1 min-w-0">{item.label}</span>

              {item.type === "check" && (
                <button
                  type="button"
                  onClick={() => onUpdate(item.id, item.value === true ? false : true)}
                  aria-label={item.label}
                  className={cn(
                    "size-8 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-150",
                    item.value === true
                      ? "border-green-500 bg-green-500 text-white"
                      : item.value === false
                        ? "border-red-400 bg-red-50 dark:bg-red-950/30"
                        : "border-border bg-background hover:border-primary"
                  )}
                >
                  {item.value === true && <Check className="size-4" />}
                  {item.value === false && (
                    <span className="text-red-500 text-xs font-bold">✗</span>
                  )}
                </button>
              )}

              {item.type === "number" && (
                <div className="flex items-center gap-1.5 shrink-0">
                  <input
                    type="number"
                    min={item.min}
                    max={item.max}
                    value={item.value ?? ""}
                    onChange={(e) => {
                      const raw = e.target.value
                      onUpdate(item.id, raw === "" ? null : Number(raw))
                    }}
                    placeholder="値を入力"
                    className={cn(
                      "h-8 w-28 rounded-md border px-2 text-sm bg-background outline-none transition-colors",
                      "focus:border-primary focus:ring-2 focus:ring-primary/20",
                      item.value !== null && isOutOfRange(item.value, item.min, item.max)
                        ? "border-red-400 text-red-600 focus:border-red-500 focus:ring-red-200"
                        : "border-border"
                    )}
                  />
                  {(item.min !== undefined || item.max !== undefined) && (
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {item.min !== undefined && item.max !== undefined
                        ? `${item.min}〜${item.max}`
                        : item.min !== undefined
                          ? `≥${item.min}`
                          : `≤${item.max}`}
                    </span>
                  )}
                </div>
              )}

              {item.type === "okng" && (
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdate(item.id, item.value === "ok" ? null : "ok")}
                    className={cn(
                      "h-8 px-4 rounded-md text-sm font-semibold border-2 transition-all duration-150",
                      item.value === "ok"
                        ? "border-green-500 bg-green-500 text-white shadow-sm"
                        : "border-border bg-background text-muted-foreground hover:border-green-400 hover:text-green-600"
                    )}
                  >
                    OK
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate(item.id, item.value === "ng" ? null : "ng")}
                    className={cn(
                      "h-8 px-4 rounded-md text-sm font-semibold border-2 transition-all duration-150",
                      item.value === "ng"
                        ? "border-red-500 bg-red-500 text-white shadow-sm"
                        : "border-border bg-background text-muted-foreground hover:border-red-400 hover:text-red-600"
                    )}
                  >
                    NG
                  </button>
                </div>
              )}
            </div>

            {anomalous && (
              <div className="mt-2">
                <textarea
                  value={item.comment ?? ""}
                  onChange={(e) => onUpdate(item.id, item.value as never, e.target.value)}
                  placeholder="コメントを入力（原因・対処など）"
                  rows={2}
                  className={cn(
                    "w-full rounded-md border border-red-200 bg-white dark:bg-background px-2 py-1.5",
                    "text-xs outline-none resize-none placeholder:text-muted-foreground",
                    "focus:border-red-400 focus:ring-2 focus:ring-red-200 transition-colors"
                  )}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
