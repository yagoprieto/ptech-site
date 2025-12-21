"use client"

import React from 'react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { 
  CheckCircle2, 
  Play, 
  ShieldCheck, 
  ArrowRight, 
  Activity, 
  LayoutDashboard, 
  CreditCard, 
  QrCode,
  Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: 'lucro-agora',
    name: 'Lucro Agora',
    tagline: 'PDV e estoque ágil para pequenos negócios',
    description: 'Sistema completo para gerenciar estoque com alertas e preços em tempo real. Solução ideal para organizar o financeiro e fidelizar clientes com facilidade.',
    primaryColor: 'text-emerald-500',
    accentBg: 'bg-emerald-50/50',
    stat: { label: 'LUCRO REAL', value: '100%', icon: <Activity className="w-4 h-4" /> },
    features: ['Frente de Caixa intuitiva', 'Controle de estoque com alertas', 'Preços em tempo real', 'Vendas fiadas', 'Faturamento vs. Gastos']
  },
  {
    id: 'sindico-livre',
    name: 'Síndico Livre',
    tagline: 'Gestão moderna para pequenos condomínios',
    description: 'Interface limpa para registrar despesas, acompanhar fluxo de caixa e gerar relatórios em PDF. Organize reuniões e atas com praticidade.',
    primaryColor: 'text-blue-500', 
    accentBg: 'bg-blue-50/50',
    stat: { label: 'CONDOMÍNIOS', value: '+500', icon: <LayoutDashboard className="w-4 h-4" /> },
    features: ['Despesas e cobranças', 'Saldo e fluxo de caixa', 'Relatórios em PDF', 'Reuniões e atas', 'Comunicação com moradores']
  }
];

const testimonials = [
  { name: "Ricardo Mendes", role: "Varejo", text: "O controle de vendas fiadas mudou meu jogo. Sei exatamente meu lucro no fim do mês." },
  { name: "Ana Paula Souza", role: "Síndica", text: "Gerar o PDF das contas para os moradores nunca foi tão rápido e profissional." },
  { name: "Marcos Silva", role: "Comércio", text: "Sistema leve, rápido e o suporte de 30 dias me ajudou muito na implantação." },
  { name: "Carla Dias", role: "Administradora", text: "A interface é muito limpa. Meus funcionários aprenderam a usar o PDV em minutos." }
];

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-green-100">
      <Header />

      <section className="pt-40 pb-20 px-6 text-center max-w-[1000px] mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight">
          Soluções de gestão <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">
            sob medida para você.
          </span>
        </h1>
      </section>

      <main className="px-6 max-w-[1100px] mx-auto pb-20 space-y-32">
        {products.map((product, index) => (
          <section key={product.id} className="scroll-mt-32">
            <div className="flex items-center gap-3 mb-6">
              <div className={`h-6 w-1 ${index === 0 ? 'bg-emerald-500' : 'bg-blue-500'} rounded-full`}></div>
              <h2 className="text-2xl font-bold text-foreground">{product.name}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* VIDEO */}
              <div className="md:col-span-7 row-span-2 group relative bg-card rounded-[1.5rem] border border-border shadow-sm overflow-hidden min-h-[400px]">
                <div className="absolute inset-0 bg-muted/20 flex items-center justify-center">
                  <div className="bg-background/90 backdrop-blur-sm p-5 rounded-full shadow-sm border border-border group-hover:bg-green-500 group-hover:text-white transition-all">
                    <Play className="w-6 h-6 fill-current" />
                  </div>
                </div>
              </div>

              {/* RESUMO */}
              <div className="md:col-span-5 bg-card rounded-[1.5rem] p-7 border border-border shadow-sm flex flex-col justify-center">
                 <h3 className="text-xl font-bold text-foreground mb-3">{product.tagline}</h3>
                 <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
              </div>

              {/* FEATURES */}
              <div className="md:col-span-5 bg-[#0f172a] rounded-[1.5rem] p-7 text-white shadow-md">
                <h4 className="text-[10px] font-black text-slate-500 mb-5 uppercase tracking-widest">Funcionalidades Inclusas</h4>
                <ul className="space-y-3">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-[13px] text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* MÉTRICA */}
              <div className={`md:col-span-3 ${product.accentBg} rounded-[1.5rem] border border-border/50 p-6 flex flex-col items-center justify-center text-center`}>
                <div className={`${product.primaryColor} mb-2`}>{product.stat.icon}</div>
                <span className="text-3xl font-black text-foreground tracking-tighter">{product.stat.value}</span>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-1">{product.stat.label}</span>
              </div>
              
              {/* COMPRA (REFINADO) */}
              <div className="md:col-span-9 bg-card rounded-[1.5rem] border-2 border-green-500/10 p-7 shadow-lg shadow-green-500/5 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-bold text-muted-foreground">R$</span>
                    <span className="text-4xl font-black text-foreground tracking-tighter">699,90</span>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground"><QrCode className="w-3 h-3" /> PIX</div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground"><CreditCard className="w-3 h-3" /> CARTÃO</div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-green-600"><ShieldCheck className="w-3 h-3" /> 30 DIAS SUPORTE GRÁTIS</div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full md:w-auto">
                  <Button onClick={() => window.open("https://wa.me/5531992550454", "_blank")} className="h-12 px-8 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all">
                    Invista Agora <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <p className="text-[9px] text-center text-muted-foreground">Opcional: Suporte mensal por R$ 29,90 após 30 dias.</p>
                </div>
              </div>
            </div>
          </section>
        ))}
      </main>

      {/* --- NOVA SEÇÃO DE DEPOIMENTOS (ESTILO ABACATEPAY) --- */}
      <section className="bg-muted/30 py-24 border-y border-border overflow-hidden">
        <div className="max-w-[1100px] mx-auto px-6 mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-2">Quem já utiliza</h2>
          <p className="text-sm text-muted-foreground">Feedback real de quem profissionalizou sua gestão com nossos sistemas.</p>
        </div>

        {/* Marquee effect container */}
        <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="min-w-[300px] bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
              <Quote className="w-5 h-5 text-green-500/20 mb-4" />
              <p className="text-sm text-foreground font-medium mb-6 whitespace-normal leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-[10px] font-bold text-green-700">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-[11px] font-bold text-foreground">{t.name}</p>
                  <p className="text-[10px] text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      
      {/* CSS para a Marquee no globals.css ou via Style Tag */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 30s linear infinite;
          width: fit-content;
        }
      `}</style>
    </div>
  );
}