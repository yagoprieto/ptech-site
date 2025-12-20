const projects = [
  {
    media: "/images/voiracema.jpg",
    type: "image",
    category: "Marketing Digital",
    title: "Empório Vó Iracema",
    result: "Gestão completa de redes sociais",
  },
  {
    media: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/skin-yYxHgVhlt9yqtc9kxH9rh4QIAgJoPk.mp4",
    type: "video",
    category: "Landing Page",
    title: "Skin Care",
    result: "Design moderno e conversão alta",
  },
  {
    media: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vendas-zwEUXODJI5gam6GtMYqaYr4qrPxuSw.mp4",
    type: "video",
    category: "Sistema Web",
    title: "Dashboard de Vendas",
    result: "Controle total das métricas de vendas",
  },
  {
    media: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/lucro-9RoweMAf0p35FlzqrMaVewQ7Yccfb4.mp4",
    type: "video",
    category: "Site de espera",
    title: "Análise de Lucro",
    result: "Visualização em tempo real dos resultados",
  },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-12 md:py-16 bg-background">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-10 space-y-2">
          <h2 className="font-serif text-[32px] md:text-[40px] font-medium leading-[1.2] tracking-[-0.01em] text-foreground text-balance">
            Projetos que Entregamos Resultados
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-7">
            Cases reais de transformação digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl aspect-[16/10]">
              {project.type === "video" ? (
                <video
                  src={project.media}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <img
                  src={project.media || "/placeholder.svg"}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 flex flex-col justify-end">
                <span className="inline-flex self-start px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full mb-2">
                  {project.category}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-1">{project.title}</h3>
                <p className="text-sm text-white/80">{project.result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
