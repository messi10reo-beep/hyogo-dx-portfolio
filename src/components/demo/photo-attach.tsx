"use client"

import { useRef, useState, useCallback } from "react"
import { Camera, ImageIcon, X, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PhotoAttachProps {
  onPhotoSelect: (preview: string | null) => void
  onSkip: () => void
}

export function PhotoAttach({ onPhotoSelect, onSkip }: PhotoAttachProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const processFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setPreview(result)
        onPhotoSelect(result)
      }
      reader.readAsDataURL(file)
    },
    [onPhotoSelect]
  )

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => setIsDragging(false)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) processFile(file)
  }

  const handleRemove = () => {
    setPreview(null)
    onPhotoSelect(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        aria-label="画像ファイルを選択"
      />

      {preview ? (
        <div className="space-y-3">
          <div className="relative rounded-lg overflow-hidden border border-border bg-muted/30 aspect-video flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="点検写真プレビュー"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <div className="flex gap-2 justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <RefreshCw className="size-3.5" />
              変更
            </Button>
            <Button variant="destructive" size="sm" onClick={handleRemove}>
              <X className="size-3.5" />
              削除
            </Button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "border-2 border-dashed rounded-xl p-10 flex flex-col items-center gap-4 transition-all duration-200",
            isDragging
              ? "border-primary bg-primary/5 scale-[1.01]"
              : "border-border hover:border-primary/50 hover:bg-muted/30"
          )}
        >
          <div className="rounded-full bg-muted p-4">
            {isDragging ? (
              <ImageIcon className="size-8 text-primary" />
            ) : (
              <Camera className="size-8 text-muted-foreground" />
            )}
          </div>
          <div className="text-center space-y-1">
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
            >
              写真を添付
            </Button>
            <p className="text-xs text-muted-foreground pt-1">
              または画像をドラッグ&ドロップ
            </p>
          </div>
        </div>
      )}

      <div className="text-center">
        <button
          type="button"
          onClick={onSkip}
          className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
        >
          スキップ
        </button>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        ※デモのため、画像はサーバーに送信されません
      </p>
    </div>
  )
}
