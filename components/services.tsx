import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const services = [
  {
    id: 1,
    name: "Design de Sobrancelhas",
    description: "Modelagem personalizada para realçar o formato do seu rosto.",
    price: "R$ 60,00",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1170&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Brow Lamination",
    description: "Técnica que alinha e fixa os fios para um efeito natural e volumoso.",
    price: "R$ 150,00",
    image: "https://images.unsplash.com/photo-1522337094846-8a818192de1f?q=80&w=1035&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Lash Lifting",
    description: "Curvatura natural nos cílios sem necessidade de extensões.",
    price: "R$ 180,00",
    image: "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?q=80&w=1287&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Tintura de Sobrancelhas",
    description: "Coloração profissional para sobrancelhas mais definidas e marcantes.",
    price: "R$ 45,00",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Manutenção",
    description: "Retoque e manutenção do design para manter suas sobrancelhas perfeitas.",
    price: "R$ 40,00",
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1170&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Combo Completo",
    description: "Design de sobrancelhas + Lash lifting com desconto especial.",
    price: "R$ 220,00",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1169&auto=format&fit=crop"
  }
]

export function Services() {
  return (
    <section id="servicos" className="py-16 md:py-24 bg-beige">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-caramel font-medium uppercase tracking-wider text-sm">
            Nossos
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-caramel mt-2 text-balance">
            Serviços
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Descubra nossos serviços especializados em sobrancelhas e cílios, 
            desenvolvidos para realçar sua beleza natural.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold text-dark italic">
                  {service.name}
                </h3>
                <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-dark font-bold text-lg">
                    {service.price}
                  </span>
                </div>

                <Button 
                  asChild 
                  className="w-full mt-4 bg-caramel hover:bg-caramel-dark text-white rounded-full font-medium"
                >
                  <a href="#contato">
                    Agendar Horário
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
