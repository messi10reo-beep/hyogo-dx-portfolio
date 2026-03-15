import { Card } from "@/components/ui/card"
import { ScrollAnimation } from "@/components/scroll-animation"
import { FactoryChecker } from "@/components/demo/factory-checker"

export function DemoSection() {
  return (
    <section id="demo" className="py-20 px-4 bg-muted/20">
      <ScrollAnimation>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">触って、体感してください。</h2>
          <p className="text-muted-foreground">
            Factory Checker — 点検表デジタル化デモ
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-lg overflow-hidden">
            <FactoryChecker />
          </Card>
        </div>
      </ScrollAnimation>
    </section>
  )
}
