import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Content Creator",
    avatar: "/professional-woman-portrait.png",
    content:
      "Nano Banana has completely transformed my workflow. The natural language editing is incredibly intuitive and saves me hours every day.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Digital Artist",
    avatar: "/professional-man-portrait.png",
    content:
      "The character consistency feature is a game-changer. I can finally create cohesive AI influencer content without spending hours on manual editing.",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Marketing Director",
    avatar: "/confident-businesswoman.png",
    content:
      "Our team productivity has increased 10x since adopting Nano Banana. The multi-image support is perfect for our campaigns.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="container py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-accent text-accent-foreground">
            Testimonials
          </Badge>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Loved by Creators Worldwide
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Join thousands of satisfied users transforming their creative workflow
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-6 text-card-foreground leading-relaxed">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
