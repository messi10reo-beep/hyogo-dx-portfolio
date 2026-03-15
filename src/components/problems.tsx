import { Card, CardContent } from "@/components/ui/card"
import { ScrollAnimation } from "@/components/scroll-animation"

const PROBLEMS = [
  {
    icon: "📋",
    title: "紙の点検表",
    desc: "毎日の点検が紙。記入漏れ、紛失、集計に時間がかかる",
  },
  {
    icon: "📊",
    title: "Excel地獄",
    desc: "在庫・生産・品質データがExcelバラバラ。最新版がわからない",
  },
  {
    icon: "👤",
    title: "属人化",
    desc: "ベテランの頭の中にしかないノウハウ。引き継ぎが不安",
  },
  {
    icon: "🏢",
    title: "IT人材不在",
    desc: "専任のIT担当がいない。外注も何を頼めばいいかわからない",
  },
]

export function Problems() {
  return (
    <section id="problems" className="py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          こんな課題、ありませんか？
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto px-4">
          {PROBLEMS.map((problem, index) => (
            <ScrollAnimation key={problem.title} delay={index * 0.1}>
              <Card className="h-full hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-default">
                <CardContent className="p-6">
                  <p className="text-4xl mb-3" role="img" aria-label={problem.title}>
                    {problem.icon}
                  </p>
                  <h3 className="font-semibold text-lg mb-2">{problem.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{problem.desc}</p>
                </CardContent>
              </Card>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
