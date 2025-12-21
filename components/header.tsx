"use client"

import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4">
      <div className="w-full max-w-[1000px] bg-background/80 backdrop-blur-md border border-border shadow-lg rounded-full px-8 transition-all">
        <div className="flex items-center justify-between h-14 lg:h-16">
          
          {/* Lado Esquerdo: Home no lugar da Logo */}
          <Link 
            href="/" 
            className="text-sm font-bold text-foreground hover:opacity-70 transition-opacity"
          >
            Home
          </Link>

          {/* Navegação Desktop */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/#servicos"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Serviços
            </Link>

            <Link
              href="/products"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Produtos
            </Link>

            <Link
              href="/#portfolio"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Projetos
            </Link>

            <Link
              href="/blog"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Blog
            </Link>

            <Link
              href="/#faq"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
            </Link>

            <Button
              onClick={() => window.open("https://wa.me/5531992550454", "_blank")}
              className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-6 h-10 text-sm font-medium"
            >
              Contato
            </Button>
          </nav>

          {/* Botão Mobile */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Menu Mobile Expandido */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-6 flex flex-col gap-4 border-t border-border mt-2 animate-in fade-in slide-in-from-top-1">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-muted-foreground">Home</Link>
            <Link href="/#servicos" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-muted-foreground">Serviços</Link>
            <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-muted-foreground">Produtos</Link>
            <Link href="/#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-muted-foreground">Projetos</Link>
            <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-muted-foreground">Blog</Link>
            <Link href="/#faq" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-muted-foreground">FAQ</Link>
            <Button
              onClick={() => window.open("https://wa.me/5531992550454", "_blank")}
              className="w-full bg-accent text-accent-foreground rounded-full h-11"
            >
              Contato
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}