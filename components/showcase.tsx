import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const showcaseItems = [
  {
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
    image: "/majestic-mountain-range-at-golden-hour.jpg",
    badge: "Lightning Speed Result",
  },
  {
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
    image: "/beautiful-japanese-garden-with-cherry-blossoms.jpg",
    badge: "Real-time Generation",
  },
  {
    title: "Tropical Paradise Render",
    description: "Photorealistic beach scene generated instantly",
    image: "/tropical-beach-paradise.png",
    badge: "Instant Processing",
  },
  {
    title: "Aurora Borealis Magic",
    description: "Stunning northern lights created with advanced AI",
    image: "/northern-lights-aurora-borealis-over-snowy-landsca.jpg",
    badge: "AI-Powered Beauty",
  },
]

export function Showcase() {
  return (
    <section id="showcase" className="container py-20 bg-muted/30">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-accent text-accent-foreground">
            Showcase
          </Badge>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Lightning-Fast AI Creations
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            See what Nano Banana generates in milliseconds
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden border-border bg-card transition-all hover:shadow-xl">
              <div className="relative">
                <img src={item.image || "/placeholder.svg"} alt={item.title} className="h-64 w-full object-cover" />
                <Badge className="absolute right-4 top-4 bg-primary text-primary-foreground">{item.badge}</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="mb-2 text-xl font-semibold text-card-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
