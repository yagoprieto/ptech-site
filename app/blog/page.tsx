"use client"

import React from 'react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Search, ArrowUpRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const articles = [
  {
    title: "Tendências que moldam o mercado em 2024",
    excerpt: "Explore as inovações tecnológicas e mudanças de comportamento que estão definindo o sucesso das empresas este ano.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    category: "Inovação",
    readTime: "8 min"
  },
  {
    title: "Como otimizar a gestão do seu condomínio",
    excerpt: "Dicas práticas e ferramentas essenciais para síndicos que buscam profissionalizar a administração e reduzir custos.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop",
    category: "Gestão",
    readTime: "5 min"
  },
  {
    title: "O futuro do PDV: Agilidade e Inteligência",
    excerpt: "Saiba como sistemas modernos de frente de caixa podem transformar a experiência do cliente no varejo físico.",
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=800&auto=format&fit=crop",
    category: "Varejo",
    readTime: "6 min"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-green-100">
      <Header />

      <main className="pt-32 pb-20 px-6 max-w-[1100px] mx-auto">
        {/* HERO SECTION DO BLOG (ESTILO PREMIUM CLEAN) */}
        <section className="relative rounded-[2rem] overflow-hidden min-h-[400px] flex items-center justify-center text-center p-8 mb-20 shadow-xl border border-border">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105" 
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop')` }}
          />
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />
          
          <div className="relative z-10 max-w-2xl px-4">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight tracking-tighter">
              Check out Articles <br/> we've written for you.
            </h1>
            <p className="text-white/70 text-[10px] tracking-[0.2em] uppercase font-bold">Scroll to explore</p>
          </div>
        </section>

        {/* BARRA DE BUSCA E TÍTULO REFINADOS */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-border pb-8">
          <div>
            <h2 className="text-3xl font-black text-foreground tracking-tighter mb-2">Our Articles</h2>
            <p className="text-sm text-muted-foreground">Conteúdo técnico e insights para o seu negócio.</p>
          </div>
          
          <div className="relative w-full md:w-[380px] group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-green-600" />
            <Input 
              placeholder="Search your blog" 
              className="pl-11 h-12 rounded-full border-border bg-card/50 focus:bg-background transition-all text-sm"
            />
            <Button className="absolute right-1 top-1 h-10 rounded-full px-6 bg-[#d4a017] hover:bg-[#b8860b] text-white font-bold text-[10px] uppercase tracking-widest transition-colors">
              SEARCH
            </Button>
          </div>
        </div>

        {/* GRID DE ARTIGOS COM UX MODERNA */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <article key={index} className="group cursor-pointer flex flex-col">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5 shadow-sm border border-border">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter text-foreground border border-border">
                  {article.category}
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-muted-foreground text-[10px] font-bold uppercase tracking-widest mb-3">
                <Clock className="w-3 h-3" />
                {article.readTime}
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3 leading-tight group-hover:text-green-600 transition-colors flex items-start justify-between">
                <span className="line-clamp-2">{article.title}</span>
                <ArrowUpRight className="w-5 h-5 shrink-0 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all text-green-600 ml-2" />
              </h3>
              
              <p className="text-muted-foreground text-[13px] leading-relaxed line-clamp-2">
                {article.excerpt}
              </p>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}