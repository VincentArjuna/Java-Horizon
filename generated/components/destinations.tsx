import { Card, CardContent } from "@/components/ui/card"
import { MapPin } from "lucide-react"

const destinations = [
  {
    name: "Mount Bromo",
    description: "Watch the sunrise over an active volcano with stunning panoramic views",
    image: "/mount-bromo-sunrise-volcanic-crater-indonesia.jpg",
    highlights: ["Sunrise Tour", "Volcanic Crater", "Sea of Sand"],
  },
  {
    name: "Ijen Crater",
    description: "Experience the mesmerizing blue flames and turquoise crater lake",
    image: "/ijen-crater-blue-flames-turquoise-lake-indonesia.jpg",
    highlights: ["Blue Flames", "Crater Lake", "Sulfur Mining"],
  },
  {
    name: "Malang City",
    description: "Explore colonial architecture and vibrant cultural attractions",
    image: "/malang-city-colonial-architecture-indonesia.jpg",
    highlights: ["Historical Sites", "Local Markets", "Coffee Plantations"],
  },
  {
    name: "Tumpak Sewu Waterfall",
    description: "Marvel at one of the most beautiful waterfalls in Indonesia",
    image: "/tumpak-sewu-waterfall-cascading-indonesia.jpg",
    highlights: ["Hiking Trail", "Photography", "Natural Beauty"],
  },
]

export function Destinations() {
  return (
    <section id="destinations" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Popular Destinations</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore the most breathtaking locations in East Java, from volcanic peaks to pristine waterfalls
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {destinations.map((destination, index) => (
            <Card key={index} className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.image || "/placeholder.svg"}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-5 w-5 text-white" />
                    <h3 className="text-2xl font-bold text-white">{destination.name}</h3>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">{destination.description}</p>
                <div className="flex flex-wrap gap-2">
                  {destination.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
