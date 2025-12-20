"use client"

const clients = [
  { name: "Adecom", logo: "https://i.postimg.cc/c1zcyt82/adecom-removebg-preview.png" },
  { name: "Elias", logo: "https://i.postimg.cc/8Prm1kh4/elias-removebg-preview.png" },
  { name: "Global", logo: "https://i.postimg.cc/vH6tQ8Wv/global-removebg-preview.png" },
  { name: "Itatiaia", logo: "https://i.postimg.cc/tCVNXRh5/itatiaia-removebg-preview.png" },
  { name: "Rota", logo: "https://i.postimg.cc/3JDFKrg9/rota-removebg-preview.png" },
  { name: "Vó", logo: "https://i.postimg.cc/X7ykVNws/vo-removebg-preview.png" },
]

export function ClientsCarousel() {
  return (
    <section className="py-12 bg-gradient-to-b from-background to-secondary/20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <h2 className="text-sm md:text-base font-medium text-muted-foreground mb-10 tracking-wide uppercase">
          Empresas que Confiam 
        </h2>
      </div>

      <div className="relative">
        {/* Sombras nas laterais para efeito de suavidade */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Container da Animação */}
        <div className="flex overflow-hidden group">
          {/* Primeira fila de logos */}
          <div className="flex animate-marquee group-hover:[animation-play-state:paused] py-4">
            {[...clients, ...clients].map((client, index) => (
              <div key={`first-${index}`} className="flex items-center justify-center mx-12 md:mx-16 shrink-0">
                <img 
                  src={client.logo} 
                  alt={client.name} 
                  className="h-12 md:h-16 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Segunda fila (cópia para o loop infinito ser perfeito) */}
          <div className="flex animate-marquee group-hover:[animation-play-state:paused] py-4" aria-hidden="true">
            {[...clients, ...clients].map((client, index) => (
              <div key={`second-${index}`} className="flex items-center justify-center mx-12 md:mx-16 shrink-0">
                <img 
                  src={client.logo} 
                  alt={client.name} 
                  className="h-12 md:h-16 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
