"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Mariana Silva",
    role: "Empresária",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1364&auto=format&fit=crop",
    text: "Simplesmente perfeito! A Natalia tem um dom para entender exatamente o que cada cliente precisa. Minhas sobrancelhas nunca estiveram tão lindas e naturais.",
    rating: 5
  },
  {
    id: 2,
    name: "Juliana Costa",
    role: "Advogada",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=988&auto=format&fit=crop",
    text: "O lash lifting mudou minha rotina! Acordo com os cílios perfeitos sem precisar usar maquiagem. O atendimento é impecável e o resultado dura muito tempo.",
    rating: 5
  },
  {
    id: 3,
    name: "Camila Oliveira",
    role: "Publicitária",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=987&auto=format&fit=crop",
    text: "Melhor investimento que fiz em mim mesma! A brow lamination deixou minhas sobrancelhas com muito mais volume e definição. Super recomendo!",
    rating: 5
  }
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 md:py-24 bg-nude-light">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-caramel font-medium uppercase tracking-wider text-sm">
            O que dizem
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-caramel mt-2 uppercase tracking-wide">
            Depoimentos
          </h2>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Quote Icon */}
              <Quote className="h-8 w-8 text-caramel/30 mb-4" />
              
              {/* Text */}
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-caramel/20">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-dark">{testimonial.name}</h4>
                  <p className="text-caramel text-sm">{testimonial.role}</p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-caramel text-caramel" />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="bg-card rounded-2xl p-6 shadow-sm">
                    {/* Quote Icon */}
                    <Quote className="h-8 w-8 text-caramel/30 mb-4" />
                    
                    {/* Text */}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {testimonial.text}
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-caramel/20">
                        <Image
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-dark text-sm">{testimonial.name}</h4>
                        <p className="text-caramel text-xs">{testimonial.role}</p>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mt-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-caramel text-caramel" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full border-caramel text-caramel hover:bg-caramel hover:text-white bg-transparent"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-caramel" : "bg-caramel/30"
                  }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full border-caramel text-caramel hover:bg-caramel hover:text-white bg-transparent"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
