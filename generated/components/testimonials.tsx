import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "Australia",
    rating: 5,
    text: "The Bromo-Ijen tour was absolutely breathtaking! Our guide was knowledgeable and the organization was perfect. Highly recommend!",
    image: "/smiling-woman-portrait.png",
  },
  {
    name: "Michael Chen",
    location: "Singapore",
    rating: 5,
    text: "Incredible experience! The sunrise at Bromo was magical. The team took care of everything, making it stress-free and enjoyable.",
    image: "/smiling-man-portrait.png",
  },
  {
    name: "Emma Williams",
    location: "United Kingdom",
    rating: 5,
    text: "Best tour I've ever been on! The waterfalls were stunning and our guide shared so much local knowledge. Will definitely come back!",
    image: "/happy-woman-portrait.png",
  },
]

export function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">What Our Travelers Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Don't just take our word for it - hear from adventurers who've explored East Java with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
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
