"use client"

import { AlertTriangle, CheckCircle, CheckCircle2, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CheckItem } from "./types"

interface AlertPanelProps {
  items: CheckItem[]
  templateName: string
}

function detectAnomaly(item: CheckItem): boolean {
  if (item.type === "okng") return item.value === "ng"
  if (item.type === "check") return item.value === false
  if (item.type === "number") {
    if (item.value === null) return false
    if (item.min !== undefined && item.value < item.min) return true
    if (item.max !== undefined && item.value > item.max) return true
  }
  return false
}

function displayValue(item: CheckItem): string {
  if (item.value === null) return "未入力"
  if (item.type === "okng") return item.value.toUpperCase()
  if (item.type === "check") return item.value ? "✓ 済" : "✗ 未実施"
  if (item.type === "number") return String(item.value)
  return "—"
}

export function AlertPanel({ items, templateName }: AlertPanelProps) {
  const anomalies = items.filter(detectAnomaly)
  const hasAnomalies = anomalies.length > 0

  return (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-center text-muted-foreground">
        {templateName} — 点検結果確認
      </h3>

      <div
        className={cn(
          "rounded-xl px-4 py-3 flex items-center gap-3",
          hasAnomalies
            ? "bg-amber-50 border border-amber-200 dark:bg-amber-950/30 dark:border-amber-800/40"
            : "bg-green-50 border border-green-200 dark:bg-green-950/30 dark:border-green-800/40"
        )}
      >
        {hasAnomalies ? (
          <AlertTriangle className="size-5 text-amber-500 shrink-0" />
        ) : (
          <CheckCircle className="size-5 text-green-500 shrink-0" />
        )}
        <span
          className={cn(
            "text-sm font-semibold",
            hasAnomalies ? "text-amber-700 dark:text-amber-400" : "text-green-700 dark:text-green-400"
          )}
        >
          {hasAnomalies ? `${anomalies.length}件の異常が検出されました` : "異常なし — 全項目正常です"}
        </span>
      </div>

      {hasAnomalies && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            異常項目
          </p>
          {anomalies.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-red-200 bg-red-50 dark:border-red-900/40 dark:bg-red-950/20 px-3 py-2.5 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-red-800 dark:text-red-300">
                  {item.label}
                </span>
                <span className="text-xs font-bold text-red-600 dark:text-red-400 shrink-0">
                  {displayValue(item)}
                </span>
              </div>
              {item.comment && (
                <p className="text-xs text-red-600/80 dark:text-red-400/80 leading-snug">
                  {item.comment}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          全項目サマリー
        </p>
        <div className="divide-y divide-border rounded-lg border border-border overflow-hidden">
          {items.map((item) => {
            const anomalous = detectAnomaly(item)
            const unanswered = item.value === null
            return (
              <div
                key={item.id}
                className="flex items-center gap-3 px-3 py-2.5 bg-card text-sm"
              >
                {unanswered ? (
                  <div className="size-4 rounded-full border-2 border-muted-foreground/40 shrink-0" />
                ) : anomalous ? (
                  <XCircle className="size-4 text-red-500 shrink-0" />
                ) : (
                  <CheckCircle2 className="size-4 text-green-500 shrink-0" />
                )}
                <span className="flex-1 text-foreground">{item.label}</span>
                <span
                  className={cn(
                    "text-xs font-medium shrink-0",
                    unanswered
                      ? "text-muted-foreground"
                      : anomalous
                        ? "text-red-600 dark:text-red-400"
                        : "text-green-600 dark:text-green-400"
                  )}
                >
                  {displayValue(item)}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
