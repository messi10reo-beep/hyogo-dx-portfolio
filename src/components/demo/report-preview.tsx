"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { CheckItem } from "./types"

interface ReportPreviewProps {
  templateName: string
  items: CheckItem[]
  photoPreview: string | null
  onReset: () => void
}

function resultText(item: CheckItem): string {
  if (item.value === null) return "—"
  if (item.type === "check") return item.value ? "✓済" : "✗未実施"
  if (item.type === "okng") return item.value === "ok" ? "OK" : "NG"
  if (item.type === "number") return String(item.value)
  return "—"
}

function isNormal(item: CheckItem): boolean {
  if (item.value === null) return true
  if (item.type === "okng") return item.value === "ok"
  if (item.type === "check") return item.value === true
  if (item.type === "number") {
    if (item.min !== undefined && item.value < item.min) return false
    if (item.max !== undefined && item.value > item.max) return false
  }
  return true
}

function formatToday(): string {
  const d = new Date()
  return `${d.getFullYear()}年${String(d.getMonth() + 1).padStart(2, "0")}月${String(d.getDate()).padStart(2, "0")}日`
}

export function ReportPreview({ templateName, items, photoPreview, onReset }: ReportPreviewProps) {
  const anomalyCount = items.filter((item) => !isNormal(item) && item.value !== null).length

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border shadow-lg bg-white dark:bg-card p-6 space-y-5">
        <div className="space-y-0.5">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h2 className="text-xl font-bold text-foreground">{templateName} 点検レポート</h2>
            <span className="text-xs text-muted-foreground shrink-0 pt-1">
              {formatToday()}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">点検者: デモユーザー</p>
        </div>

        <hr className="border-border" />

        <div>
          <div className="grid grid-cols-[1fr_auto_1fr] gap-x-3 pb-2 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            <span>項目</span>
            <span className="text-center min-w-[48px]">結果</span>
            <span>コメント</span>
          </div>
          <div className="divide-y divide-border/60">
            {items.map((item) => {
              const normal = isNormal(item)
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-[1fr_auto_1fr] gap-x-3 py-2.5 text-sm items-start"
                >
                  <span className="text-foreground leading-snug">{item.label}</span>
                  <span
                    className={cn(
                      "text-center min-w-[48px] font-semibold shrink-0",
                      item.value === null
                        ? "text-muted-foreground"
                        : normal
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-600 dark:text-red-400"
                    )}
                  >
                    {resultText(item)}
                  </span>
                  <span className="text-xs text-muted-foreground leading-snug">
                    {item.comment ?? "—"}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {photoPreview && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              添付写真
            </p>
            <div className="rounded-lg overflow-hidden border border-border w-32 h-24 flex items-center justify-center bg-muted/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoPreview}
                alt="点検写真"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <p className="text-xs text-muted-foreground">現場写真</p>
          </div>
        )}

        <div className="rounded-lg bg-muted/40 px-4 py-3 flex items-center justify-between gap-4 text-sm">
          <span className="text-muted-foreground">点検項目数</span>
          <span className="font-bold">{items.length}件</span>
          <span className="text-muted-foreground">異常件数</span>
          <span
            className={cn(
              "font-bold",
              anomalyCount > 0 ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"
            )}
          >
            {anomalyCount}件
          </span>
        </div>

        <hr className="border-border" />

        <div className="rounded-xl bg-primary/5 border border-primary/20 px-6 py-5 text-center space-y-3">
          <p className="text-base font-semibold text-primary leading-snug">
            このようなアプリを、御社の業務に合わせて開発します。
          </p>
          <p className="text-xs text-muted-foreground">
            点検表のデジタル化から始め、データ分析・予知保全まで一貫してサポートします。
          </p>
        </div>
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={onReset}>
          もう一度試す
        </Button>
      </div>
    </div>
  )
}
