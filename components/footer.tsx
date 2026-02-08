import Link from "next/link"
import { Phone, Instagram } from "lucide-react"

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const footerLinks = {
  empresa: [
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Profissionais", href: "#sobre" },
    { label: "Trabalhe Conosco", href: "#contato" }
  ],
  servicos: [
    { label: "Design de Sobrancelhas", href: "#servicos" },
    { label: "Brow Lamination", href: "#servicos" },
    { label: "Lash Lifting", href: "#servicos" },
    { label: "Tintura", href: "#servicos" },
    { label: "Mais Serviços", href: "#servicos" }
  ],
  contato: [
    { label: "Fale Conosco", href: "#contato" },
    { label: "Agendar Horário", href: "#contato" }
  ]
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white/80">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Link href="#home" className="inline-block mb-6">
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-white tracking-wide">
                  NATALIA <span className="text-caramel">SOUZA</span>
                </span>
                <span className="text-[10px] tracking-[0.3em] text-white/60 -mt-1">
                  BEAUTY
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Especialista em design de sobrancelhas e lash lifting. 
              Realçando a beleza natural do seu olhar com técnicas exclusivas 
              e atendimento personalizado.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a 
                href="https://instagram.com/nataliasouzabeauty" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-caramel transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/5511999999999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-caramel transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-caramel mb-4">
              Empresa
            </h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-sm hover:text-caramel transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-caramel mb-4">
              Serviços
            </h4>
            <ul className="space-y-3">
              {footerLinks.servicos.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-sm hover:text-caramel transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-caramel mb-4">
              Contato
            </h4>
            <ul className="space-y-3">
              {footerLinks.contato.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-sm hover:text-caramel transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a 
                  href="tel:+5511999999999"
                  className="flex items-center gap-2 text-sm hover:text-caramel transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  (11) 9999-9999
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/5511999999999"
                  className="flex items-center gap-2 text-sm hover:text-caramel transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  (11) 99999-9999
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>
              Natalia Souza Beauty &copy; {currentYear} Todos Direitos Reservados
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-caramel transition-colors">
                Termos de Uso
              </Link>
              <span className="text-white/30">e</span>
              <Link href="#" className="hover:text-caramel transition-colors">
                Política de Privacidade
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
