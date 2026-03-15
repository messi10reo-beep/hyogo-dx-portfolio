import { MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ScrollAnimation } from "@/components/scroll-animation"

const TECH_TAGS = [
  "Next.js",
  "TypeScript",
  "Python",
  "AI/ML",
  "Supabase",
  "Tailwind CSS",
  "Vercel",
]

export function Profile() {
  return (
    <section id="profile" className="py-20">
      <ScrollAnimation>
        <div className="max-w-2xl mx-auto text-center px-4">
          <div
            className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-3xl font-bold mx-auto mb-6"
            aria-label="三河SaaSのアバター"
          >
            M
          </div>

          <h2 className="text-2xl font-bold">三河SaaS</h2>
          <p className="text-muted-foreground mt-1">
            製造業DX特化 フリーランスエンジニア
          </p>

          <p className="flex items-center justify-center gap-1 mt-2 text-sm text-muted-foreground">
            <MapPin size={14} aria-hidden="true" />
            愛知県安城市
          </p>

          <blockquote className="italic text-muted-foreground mt-6 text-lg leading-relaxed">
            「文系出身だからこそ、&ldquo;技術がわからない&rdquo;側の気持ちがわかります。」
          </blockquote>

          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {TECH_TAGS.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </ScrollAnimation>
    </section>
  )
}
