"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Check, MessageCircle } from "lucide-react"
import { useEffect, useState, useRef } from "react"

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  useEffect(() => {
    if (!hasAnimated) return

    let start = 0
    const end = value
    const duration = 2000
    const increment = end / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [hasAnimated, value])

  return (
    <span ref={ref} className="font-semibold text-foreground">
      {count}
      {suffix}
    </span>
  )
}

const heroPortfolio = [
  {
    id: 1,
    size: "large",
    category: "Sistema Web",
    title: "Sistema para Síndicos",
    badge: "Sistema Completo",
    media: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/sindico-ymBU1kYATvYi38bddZIE2MXHp0eCV4.mp4",
    type: "video",
  },
  {
    id: 2,
    size: "small",
    category: "Marketing Digital",
    title: "Itatiaia 304",
    badge: "Redes Sociais",
    media: "/images/itatiaia.jpg",
    type: "image",
  },
  {
    id: 3,
    size: "small",
    category: "Tráfego Pago",
    title: "Global Tech Info",
    badge: "Google Ads",
    media: "/images/trafego.jpg",
    type: "image",
  },
  {
    id: 4,
    size: "wide",
    category: "Loja Virtual",
    title: "Adecom Mudanças",
    badge: "Alta Conversão",
    media: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/adecom-CiBd6u1E1pUbE8rFdbrKwnWziU89xz.mp4",
    type: "video",
  },
]

function MediaCard({
  item,
  className,
  showOverlay = true,
}: { item: (typeof heroPortfolio)[0]; className?: string; showOverlay?: boolean }) {
  return (
    <>
      {item.type === "video" ? (
        <video
          src={item.media}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover ${className}`}
        />
      ) : (
        <img
          src={item.media || "/placeholder.svg"}
          alt={item.title}
          className={`absolute inset-0 w-full h-full object-cover ${className}`}
        />
      )}
      {showOverlay && (
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300" />
      )}
    </>
  )
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-[85vh] pt-24 pb-32 lg:pt-32 lg:pb-32 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-4">
            <h1
              className={`font-serif text-[40px] sm:text-[48px] lg:text-[52px] font-medium leading-[1.12] tracking-[-0.01em] text-balance transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span
                style={{
                  background: "linear-gradient(180deg, #2C2C2C 0%, #4A4A4A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Tecnologia que{" "}
              </span>
              <span className="animated-word">Impulsiona</span>
              <span
                style={{
                  background: "linear-gradient(180deg, #2C2C2C 0%, #4A4A4A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {" "}
                Seu Negócio
              </span>
            </h1>

            <p
              className={`text-base lg:text-lg text-muted-foreground leading-8 text-pretty max-w-xl transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Soluções completas em TI, Marketing Digital e Desenvolvimento para empresas que querem crescer
            </p>

            <div
              className={`flex flex-col sm:flex-row gap-3 pt-2 transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Button
                onClick={() => window.open("https://wa.me/5531992550454", "_blank")}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 h-11 text-sm font-medium"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Falar com Especialista
              </Button>
              <Button
                onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
                size="lg"
                variant="outline"
                className="rounded-full px-8 border-2 bg-transparent h-11 text-sm font-medium"
              >
                Ver Projetos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div
              className={`flex flex-wrap gap-6 pt-4 transition-all duration-700 delay-[400ms] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-accent" />
                <span className="text-muted-foreground">
                  <AnimatedNumber value={50} suffix="+" /> empresas
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-accent" />
                <span className="text-muted-foreground">
                  Suporte <AnimatedNumber value={24} />
                  /7
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-accent" />
                <span className="text-muted-foreground">
                  <AnimatedNumber value={100} suffix="%" /> sob medida
                </span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="grid grid-cols-3 grid-rows-3 gap-4 h-[500px]">
              <div
                className={`col-span-2 row-span-2 relative overflow-hidden rounded-2xl group cursor-pointer transition-all duration-700 delay-100 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
              >
                <MediaCard
                  item={heroPortfolio[0]}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-primary text-xs font-medium">{heroPortfolio[0].category}</span>
                  <h4 className="text-white font-semibold text-lg">{heroPortfolio[0].title}</h4>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-accent/90 text-accent-foreground text-xs px-3 py-1 rounded-full animate-pulse">
                    {heroPortfolio[0].badge}
                  </span>
                </div>
              </div>

              <div
                className={`relative overflow-hidden rounded-2xl group cursor-pointer transition-all duration-700 delay-200 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
              >
                <MediaCard
                  item={heroPortfolio[1]}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-primary text-xs font-medium">{heroPortfolio[1].category}</span>
                  <h4 className="text-white font-semibold text-sm">{heroPortfolio[1].title}</h4>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-accent/90 text-accent-foreground text-xs px-2 py-0.5 rounded-full">
                    {heroPortfolio[1].badge}
                  </span>
                </div>
              </div>

              <div
                className={`relative overflow-hidden rounded-2xl group cursor-pointer transition-all duration-700 delay-300 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
              >
                <MediaCard
                  item={heroPortfolio[2]}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-primary text-xs font-medium">{heroPortfolio[2].category}</span>
                  <h4 className="text-white font-semibold text-sm">{heroPortfolio[2].title}</h4>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-accent/90 text-accent-foreground text-xs px-2 py-0.5 rounded-full">
                    {heroPortfolio[2].badge}
                  </span>
                </div>
              </div>

              <div
                className={`col-span-3 relative overflow-hidden rounded-2xl group cursor-pointer transition-all duration-700 delay-[400ms] ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
              >
                <MediaCard
                  item={heroPortfolio[3]}
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-primary text-xs font-medium">{heroPortfolio[3].category}</span>
                  <h4 className="text-white font-semibold">{heroPortfolio[3].title}</h4>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-accent/90 text-accent-foreground text-xs px-3 py-1 rounded-full">
                    {heroPortfolio[3].badge}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:hidden overflow-hidden -mx-6 px-6">
            <div
              ref={carouselRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {heroPortfolio.map((item, index) => (
                <div
                  key={item.id}
                  className={`flex-shrink-0 w-[80%] snap-center relative overflow-hidden rounded-2xl aspect-[4/3] group cursor-pointer transition-all duration-700 ${
                    isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                >
                  <MediaCard item={item} showOverlay={false} />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-primary text-xs font-medium">{item.category}</span>
                    <h4 className="text-white font-semibold">{item.title}</h4>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-accent/90 text-accent-foreground text-xs px-3 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-2">
              {heroPortfolio.map((_, index) => (
                <div key={index} className="w-2 h-2 rounded-full bg-muted-foreground/30" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
