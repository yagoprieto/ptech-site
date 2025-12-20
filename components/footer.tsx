"use client"

import { Mail, MapPin, Instagram, Linkedin, Facebook } from "lucide-react"
import { Logo } from "@/components/logo"

export function Footer() {
  return (
    <footer className="relative bg-[#F5F5F0] overflow-hidden">
      {/* Pattern decorativo sutil */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="footer-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-grid)" />
        </svg>
      </div>

      {/* Conteúdo do Footer */}
      <div className="relative z-10">
        <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-16">
          {/* Grid Principal - 4 colunas no desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8">
            {/* Coluna 1 - Logo e Tagline */}
            <div>
              <div className="mb-4">
                <Logo size="lg" />
              </div>
              <p className="text-gray-600 text-sm leading-6 mb-4">
                Tecnologia que impulsiona seu negócio. Soluções completas em TI, Marketing e Desenvolvimento.
              </p>
              {/* Redes Sociais */}
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-9 h-9 bg-white hover:bg-green-500 text-green-600 hover:text-white rounded-lg flex items-center justify-center transition-all border border-gray-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 bg-white hover:bg-green-500 text-green-600 hover:text-white rounded-lg flex items-center justify-center transition-all border border-gray-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 bg-white hover:bg-green-500 text-green-600 hover:text-white rounded-lg flex items-center justify-center transition-all border border-gray-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Coluna 2 - Serviços */}
            <div>
              <h4 className="font-bold text-base mb-4 text-[#2C2C2C]">Serviços</h4>
              <ul className="space-y-2 text-[#4CAF50] text-sm font-medium">
                <li>
                  <a href="#servicos" className="hover:text-green-600 transition-colors">
                    Sistemas Personalizados
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="hover:text-green-600 transition-colors">
                    Marketing Digital
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="hover:text-green-600 transition-colors">
                    Gestão de TI
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="hover:text-green-600 transition-colors">
                    Sites & Landing Pages
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="hover:text-green-600 transition-colors">
                    Lojas Virtuais
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3 - Empresa */}
            <div>
              <h4 className="font-bold text-base mb-4 text-[#2C2C2C]">Empresa</h4>
              <ul className="space-y-2 text-[#4CAF50] text-sm font-medium">
                <li>
                  <a href="#" className="hover:text-green-600 transition-colors">
                    Sobre Nós
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-green-600 transition-colors">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-600 transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-600 transition-colors">
                    Carreiras
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-green-600 transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 4 - Contato */}
            <div>
              <h4 className="font-bold text-base mb-4 text-[#2C2C2C]">Contato</h4>
              <ul className="space-y-3 text-[#4CAF50] text-sm font-medium">
                <li className="flex items-start gap-2">
                  <Mail className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <a href="mailto:contato@ptech.com.br" className="hover:text-green-600 transition-colors">
                    pttechh@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  <a href="https://wa.me/5531992550454" className="hover:text-green-600 transition-colors">
                    (31) 99255-0454
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Belo Horizonte, MG</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-300 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
              <p>© {new Date().getFullYear()} P-TECH. Todos os direitos reservados.</p>
              <div className="flex gap-6 text-[#4CAF50] font-medium">
                <a href="#" className="hover:text-green-600 transition-colors">
                  Política de Privacidade
                </a>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Termos de Uso
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
