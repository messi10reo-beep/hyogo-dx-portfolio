"use client"

import { motion, type Variants } from "framer-motion"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0, 0, 1] },
  },
}

/**
 * ファーストビューのヒーローセクション。
 * 背景のブラー装飾・スタッガードアニメーション・CTAボタンを含む。
 */
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-primary opacity-20 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[5%] right-[-8%] w-[35vw] h-[35vw] rounded-full bg-accent opacity-20 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-[40%] left-[55%] w-[20vw] h-[20vw] rounded-full bg-primary opacity-10 blur-3xl pointer-events-none"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto"
      >
        <motion.p
          variants={itemVariants}
          className="text-sm font-semibold tracking-widest text-primary uppercase mb-4"
        >
          製造業DX特化 フリーランスエンジニア
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl font-bold tracking-tight leading-tight"
        >
          製造業のDX、
          <br />
          現場から変える。
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
        >
          愛知県安城市拠点。AIと自動化で、現場の&ldquo;困った&rdquo;を解決するフリーランスエンジニア。
        </motion.p>

        <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#demo"
            className={cn(buttonVariants({ variant: "default", size: "lg" }), "text-base px-8")}
          >
            デモを体験する →
          </a>
          <a
            href="#problems"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "text-base px-8")}
          >
            課題を確認する
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
