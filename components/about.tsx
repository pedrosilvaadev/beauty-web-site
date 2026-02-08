import Image from "next/image"
import { UserCheck, Sparkles, Award, Leaf } from "lucide-react"

const features = [
  {
    icon: UserCheck,
    title: "Atendimento personalizado",
    description: "Cada cliente é única. Analisamos seu rosto para criar o design perfeito."
  },
  {
    icon: Sparkles,
    title: "Produtos profissionais",
    description: "Utilizamos apenas produtos de alta qualidade e marcas reconhecidas."
  },
  {
    icon: Award,
    title: "Técnica certificada",
    description: "Profissional certificada com formação internacional e atualização constante."
  },
  {
    icon: Leaf,
    title: "Resultados naturais",
    description: "Realçamos sua beleza natural mantendo a harmonia do seu rosto."
  }
]

export function About() {
  return (
    <section id="sobre" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main image */}
              <div className="col-span-2 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop"
                  alt="Profissional realizando design de sobrancelhas"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              
              {/* Secondary images */}
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1522337094846-8a818192de1f?q=80&w=1035&auto=format&fit=crop"
                  alt="Detalhes do procedimento de sobrancelhas"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1170&auto=format&fit=crop"
                  alt="Ambiente elegante do salão de beleza"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-nude rounded-full -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-caramel/30 rounded-full -z-10" />
          </div>

          {/* Content */}
          <div>
            <span className="text-caramel font-medium uppercase tracking-wider text-sm">
              Sobre a
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-2 mb-6 text-balance">
              Natalia Souza Beauty
            </h2>
            
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              Com mais de 5 anos de experiência em design de sobrancelhas e lash lifting, 
              a Natalia Souza Beauty nasceu do sonho de transformar o olhar das mulheres, 
              realçando sua beleza natural com técnicas avançadas e atendimento exclusivo. 
              Nosso compromisso é entregar resultados que superem suas expectativas.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-nude-light rounded-xl flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-caramel" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark text-sm md:text-base">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
