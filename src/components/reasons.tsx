import { Factory, MapPin, BadgeJapaneseYen, Handshake } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { ScrollAnimation } from "@/components/scroll-animation"

type ReasonItem = {
  icon: LucideIcon
  title: string
  desc: string
}

const REASONS: ReasonItem[] = [
  {
    icon: Factory,
    title: "製造業特化",
    desc: "点検表、5S、ヒヤリハット...現場の言葉で話せるエンジニア",
  },
  {
    icon: MapPin,
    title: "地元密着",
    desc: "愛知県安城市拠点。現場訪問・対面打ち合わせ可能",
  },
  {
    icon: BadgeJapaneseYen,
    title: "補助金対応",
    desc: "IT導入補助金やものづくり補助金などの活用もサポートします",
  },
  {
    icon: Handshake,
    title: "継続サポート",
    desc: "作って終わりではない。運用・改善まで伴走します",
  },
]

export function Reasons() {
  return (
    <section
      id="reasons"
      className="py-20 bg-dark-section-bg text-dark-section-fg"
    >
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">選ばれる理由</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto px-4">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon
            return (
              <ScrollAnimation key={reason.title} delay={index * 0.1}>
                <div className="flex flex-col">
                  <Icon
                    size={28}
                    className="mb-3 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="text-xl font-semibold mb-2">{reason.title}</h3>
                  <p className="opacity-80 leading-relaxed">{reason.desc}</p>
                </div>
              </ScrollAnimation>
            )
          })}
        </div>
      </div>
    </section>
  )
}
