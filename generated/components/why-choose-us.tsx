import { Card, CardContent } from "@/components/ui/card"
import { Award, Shield, Users, Heart } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Expert Guides",
    description: "Experienced local guides with deep knowledge of East Java's history and culture",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your safety is our priority with comprehensive insurance and safety protocols",
  },
  {
    icon: Users,
    title: "Small Groups",
    description: "Intimate group sizes ensure personalized attention and better experiences",
  },
  {
    icon: Heart,
    title: "Sustainable Tourism",
    description: "We practice responsible tourism that benefits local communities",
  },
]

export function WhyChooseUs() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We're committed to providing unforgettable experiences while respecting nature and local communities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="text-center border-none shadow-none bg-transparent">
                <CardContent className="pt-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
