"use client"
import { Code2, Megaphone, Server, Globe } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Sistemas Personalizados",
    description:
      "Dashboards interativos, sistemas de gestão e automação sob medida",
  },
  {
    icon: Megaphone,
    title: "Marketing Digital",
    description: "Gestão completa de redes sociais e campanhas de tráfego pago",
  },
  {
    icon: Server,
    title: "Gestão de TI Empresarial",
    description: "Suporte técnico, monitoramento 24/7 e backups, infra e mais",
  },
  {
    icon: Globe,
    title: "Sites & E-commerce",
    description:
      "Landing pages, sites e lojas virtuais responsivas, rápidas e otimizadas",
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="pt-8 py-12 md:py-16 bg-secondary/30">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-10 space-y-2">
          <h2 className="font-serif text-[32px] md:text-[40px] font-medium leading-[1.2] tracking-[-0.01em] text-foreground text-balance">
            Soluções Para Cada Desafio
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-8">
            Transformamos ideias em realidade com tecnologia de ponta
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group relative bg-card rounded-xl p-6 border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute left-0 top-4 bottom-4 w-1 bg-accent rounded-full" />

                <div className="pl-4 space-y-4">
                  <Icon className="h-6 w-6 text-accent" />
                  <h3 className="font-semibold text-foreground text-lg leading-6">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-6 line-clamp-3">{service.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
