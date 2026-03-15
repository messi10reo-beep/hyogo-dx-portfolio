import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Problems } from "@/components/problems"
import { Services } from "@/components/services"
import { DemoSection } from "@/components/demo-section"
import { Reasons } from "@/components/reasons"
import { Profile } from "@/components/profile"
import { Footer } from "@/components/footer"

/**
 * 製造業DX特化ポートフォリオのルートページ。
 * 各セクションコンポーネントを縦積みで構成する。
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Services />
        <DemoSection />
        <Reasons />
        <Profile />
      </main>
      <Footer />
    </>
  )
}
