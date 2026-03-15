"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type ScrollAnimationProps = {
  children: React.ReactNode
  className?: string
  delay?: number
}

/**
 * スクロール連動フェードイン・スライドアップラッパー。
 * `viewport={{ once: true }}` で一度だけ再生し、パフォーマンスを保つ。
 */
export function ScrollAnimation({
  children,
  className,
  delay = 0,
}: ScrollAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0, 0, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
