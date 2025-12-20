"use client"

import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Logo } from "@/components/logo"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Logo size="md" />

          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#servicos"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Serviços
            </a>
            <a
              href="#portfolio"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Soluções
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
            </a>
            <Button
              onClick={() => window.open("https://wa.me/5531992550454", "_blank")}
              className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-6 h-11 text-sm font-medium"
            >
              Contato
            </Button>
          </nav>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 space-y-3">
            <a
              href="#servicos"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Serviços
            </a>
            <a
              href="#como-funciona"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Como Funciona
            </a>
            <a
              href="#faq"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
            </a>
            <Button
              onClick={() => window.open("https://wa.me/5531992550454", "_blank")}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full h-11 text-sm font-medium"
            >
              Contato
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
