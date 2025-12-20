"use client"

import { ArrowRight, Check, Clock, Shield } from "lucide-react"

export function CtaSection() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden bg-[#F5F5F0]">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4">
            <h2 className="font-serif text-[32px] md:text-[40px] lg:text-[48px] font-medium leading-[1.15] tracking-[-0.01em] text-gray-900">
              Tecnologia {" "}
              <span className="relative inline-block">
                <span className="relative z-10">integrada</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 10C50 2 150 2 198 10"
                    stroke="#4CAF50"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="animate-[draw_1.5s_ease-out_forwards]"
                    style={{
                      strokeDasharray: 200,
                      strokeDashoffset: 200,
                      animation: "draw 1.5s ease-out forwards",
                    }}
                  />
                </svg>
              </span>{" "}
               para o seu negócio.
            </h2>

            <p className="text-base text-gray-600 max-w-2xl mx-auto leading-7">
              Unifique TI, Marketing e Desenvolvimento em um só lugar.{" "}
              <strong className="text-green-600">Sistemas personalizados, sites e landing pages</strong> marketing digital e gestão de TI projetados para performance, segurança e escalabilidade empresarial.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <a
                href="#portfolio"
                className="group bg-green-500 hover:bg-green-600 text-white font-medium px-7 h-11 rounded-full transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 text-sm"
              >
                <span>Começar Agora</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://wa.me/5531992550454"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium px-7 h-11 rounded-full border border-gray-300 transition-all flex items-center gap-2 text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span>Falar no WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-6 pt-4 text-gray-500 text-xs">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-green-500" />
                <span>Sem burocracia</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-green-500" />
                <span>Resposta em 24h</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-green-500" />
                <span>100% Seguro</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes draw {
          from {
            stroke-dashoffset: 200;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </section>
  )
}
