import { Brain, Cog, LineChart } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollAnimation } from "@/components/scroll-animation"

type ServiceItem = {
  icon: LucideIcon
  title: string
  items: string[]
  tagline: string
}

const SERVICES: ServiceItem[] = [
  {
    icon: Brain,
    title: "AI導入支援",
    items: ["画像検査AI", "需要予測", "チャットボット"],
    tagline: "「現場で使えるAIを一緒に作ります」",
  },
  {
    icon: Cog,
    title: "業務自動化",
    items: ["点検表デジタル化", "日報自動化", "データ連携"],
    tagline: "「毎日の手作業を、システムが代わりにやります」",
  },
  {
    icon: LineChart,
    title: "DXコンサルティング",
    items: ["現状分析", "ロードマップ策定", "補助金申請サポート"],
    tagline: "「何から始めればいいか、一緒に考えます」",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">できること</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            return (
              <ScrollAnimation key={service.title} delay={index * 0.15}>
                <Card className="h-full hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
                  <CardContent className="p-6 flex flex-col h-full">
                    <Icon size={32} className="mb-4 text-primary" aria-hidden="true" />
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <ul className="space-y-2 flex-1">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-muted-foreground"
                        >
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm text-muted-foreground italic mt-4 border-t border-border pt-4">
                      {service.tagline}
                    </p>
                  </CardContent>
                </Card>
              </ScrollAnimation>
            )
          })}
        </div>

        <p className="text-xs text-center text-muted-foreground mt-8">
          ※効果は導入規模・業務内容により異なります
        </p>
      </div>
    </section>
  )
}
