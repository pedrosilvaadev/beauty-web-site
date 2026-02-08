import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="min-h-screen bg-beige pt-24 md:pt-32 lg:pt-0 lg:flex lg:items-center">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image - Mobile First */}
          <div className="relative lg:order-1 order-first">
            <div className="relative w-full aspect-[4/5] lg:aspect-[3/4] max-w-md mx-auto lg:max-w-none">
              {/* Decorative background shape */}
              <div className="absolute inset-0 bg-caramel/20 rounded-[40%_60%_60%_40%/60%_40%_60%_40%] transform translate-x-4 translate-y-4" />
              
              {/* Main image */}
              <div className="relative w-full h-full overflow-hidden rounded-[40%_60%_60%_40%/60%_40%_60%_40%]">
                <Image
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1169&auto=format&fit=crop"
                  alt="Mulher com sobrancelhas perfeitas - Design de sobrancelhas profissional"
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 768px) 90vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:order-2 text-center lg:text-left py-8 lg:py-0">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight text-balance">
              <span className="text-caramel">Realce seu olhar</span> com design de sobrancelhas e lash lifting profissional
            </h1>
            
            <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Descubra a beleza natural do seu olhar com técnicas exclusivas e atendimento personalizado. 
              Sobrancelhas perfeitas e cílios deslumbrantes que realçam sua expressão.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-dark hover:bg-dark-soft text-white font-medium px-8 py-6 rounded-full text-base">
                <a href="#contato">
                  Agendar agora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-caramel text-caramel hover:bg-caramel hover:text-white font-medium px-8 py-6 rounded-full text-base bg-transparent">
                <a href="#servicos">
                  Ver serviços
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
