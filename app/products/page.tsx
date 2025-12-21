"use client"

import React from 'react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { 
  CheckCircle2, 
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
    videoPath: '/videos/vendas.mp4',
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
    videoPath: '/videos/sindico.mp4',
    stat: { label: 'CONDOMÍNIOS', value: '+25', icon: <LayoutDashboard className="w-4 h-4" /> },
    features: ['Despesas e cobranças', 'Saldo e fluxo de caixa', 'Relatórios em PDF', 'Reuniões e atas', 'Comunicação com moradores']
  }
];

const testimonials = [
  { 
    name: "Márcio Mendes", 
    role: "Itatiaia 304", 
    text: "O controle de vendas fiadas mudou meu jogo. Sei exatamente meu lucro no fim do mês.",
    image: "/images/itatiaia.png" 
  },
  { 
    name: "Ana Paula Souza", 
    role: "Ed. Florentina", 
    text: "Gerar o PDF das contas para os moradores nunca foi tão rápido e profissional.",
    image: "/images/rotaserra.png"
  },
  { 
    name: "Elias Junior", 
    role: "Barbearia Elias Jr.", 
    text: "Sistema leve, rápido e o suporte de 30 dias me ajudou muito na implantação.",
    image: "/images/eliasjr.png"
  },
  { 
    name: "Carla Dias", 
    role: "Empório Vó Iracema", 
    text: "A interface é muito limpa. Meus funcionários aprenderam a usar o PDV em minutos.",
    image: "/images/voiracema.png"
  }
];

export default function ProductPage() {
  const whatsappUrl = "https://wa.me/5531992550454";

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
              
              {/* VIDEO PREVIEW */}
              <div className="md:col-span-7 row-span-2 relative bg-black rounded-[1.5rem] border border-border shadow-sm overflow-hidden min-h-[400px]">
                <video 
                  autoPlay muted loop playsInline preload="auto"
                  className="w-full h-full object-contain bg-black"
                >
                  <source src={product.videoPath} type="video/mp4" />
                </video>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 to-transparent" />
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
              
              {/* COMPRA - PAGAMENTO ÚNICO */}
              <div className="md:col-span-9 bg-card rounded-[1.5rem] border-2 border-green-500/10 p-7 shadow-lg shadow-green-500/5 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <div className="inline-block bg-green-100 text-green-700 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest mb-2">
                    Pagamento Único
                  </div>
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
                  <Button onClick={() => window.open(whatsappUrl, "_blank")} className="h-12 px-8 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-500/20">
                    Invista Agora <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <p className="text-[9px] text-center text-muted-foreground uppercase tracking-tight">Sem mensalidades obrigatórias.</p>
                </div>
              </div>
            </div>
          </section>
        ))}
      </main>

      {/* SEÇÃO DE DEPOIMENTOS OTIMIZADA */}
      <section className="bg-muted/30 py-24 border-y border-border overflow-hidden">
        <div className="max-w-[1100px] mx-auto px-6 mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-2">Quem já utiliza</h2>
          <p className="text-sm text-muted-foreground">Feedback real de quem profissionalizou sua gestão.</p>
        </div>

        <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="min-w-[300px] bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
              <Quote className="w-5 h-5 text-green-500/20 mb-4" />
              <p className="text-sm text-foreground font-medium mb-6 whitespace-normal leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3">
                
                {/* BOLINHA COM LOGO PREENCHENDO TUDO */}
                <div className="w-10 h-10 rounded-full border border-border overflow-hidden bg-white flex items-center justify-center shrink-0 relative">
                  {t.image ? (
                    <img 
                      src={t.image} 
                      alt={t.name} 
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  ) : (
                    <span className="text-[11px] font-bold text-green-700">{t.name.charAt(0)}</span>
                  )}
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
      
      <style jsx global>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { display: flex; animation: marquee 40s linear infinite; width: fit-content; }
      `}</style>
    </div>
  );
}