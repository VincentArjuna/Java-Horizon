import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Clock, Users } from "lucide-react"

const packages = [
  {
    title: "Bromo Sunrise Experience",
    description: "Perfect for photography enthusiasts and nature lovers",
    duration: "1 Day",
    groupSize: "2-8 people",
    price: "$75",
    features: [
      "Hotel pick-up & drop-off",
      "Professional guide",
      "Sunrise viewpoint access",
      "Jeep transportation",
      "Breakfast included",
    ],
  },
  {
    title: "Bromo-Ijen Adventure",
    description: "Complete volcanic experience with two iconic destinations",
    duration: "2 Days",
    groupSize: "2-12 people",
    price: "$195",
    features: [
      "Accommodation included",
      "All meals provided",
      "Expert local guides",
      "Transportation",
      "Blue flame trek",
      "Crater lake visit",
    ],
    popular: true,
  },
  {
    title: "East Java Explorer",
    description: "Comprehensive tour of East Java's best attractions",
    duration: "4 Days",
    groupSize: "2-10 people",
    price: "$450",
    features: [
      "3 nights accommodation",
      "All meals included",
      "Multiple destinations",
      "Cultural experiences",
      "Waterfall visits",
      "City tours",
    ],
  },
]

export function TourPackages() {
  return (
    <section id="packages" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Tour Packages</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Choose from our carefully curated tour packages designed to give you the best East Java experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg, index) => (
            <Card key={index} className={`flex flex-col ${pkg.popular ? "border-primary shadow-lg scale-105" : ""}`}>
              {pkg.popular && (
                <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{pkg.title}</CardTitle>
                <CardDescription className="text-base">{pkg.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-5 w-5" />
                    <span className="text-sm">{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-5 w-5" />
                    <span className="text-sm">{pkg.groupSize}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="text-3xl font-bold text-primary">
                  {pkg.price}
                  <span className="text-base text-muted-foreground font-normal"> /person</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Book This Tour
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
