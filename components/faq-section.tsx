"use client"

import { Plus } from "lucide-react"

const faqs = [
  {
    question: "Quais serviços vocês oferecem?",
    answer:
      "Oferecemos desenvolvimento de sistemas personalizados, marketing digital (gestão de redes sociais e tráfego pago), gestão de TI empresarial com suporte 24/7, criação de sites e landing pages, e desenvolvimento de lojas virtuais completas.",
  },
  {
    question: "Quanto tempo leva para desenvolver um projeto?",
    answer:
      "O prazo varia conforme a complexidade: landing pages podem ficar prontas em 7-10 dias, sistemas personalizados levam de 4-12 semanas, e campanhas de marketing começam a rodar em 3-5 dias úteis após aprovação do conteúdo.",
  },
  {
    question: "Vocês oferecem suporte após a entrega do projeto?",
    answer:
      "Sim! Todos os projetos incluem garantia de 30 dias para correções. Além disso, oferecemos planos de manutenção mensal com suporte prioritário, atualizações e monitoramento contínuo.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "Trabalhamos com parcelamento flexível: 50% no início do projeto e 50% na entrega. Aceitamos PIX, transferência bancária e cartão de crédito em até 12x. Para contratos mensais (suporte e marketing), o pagamento é recorrente.",
  },
  {
    question: "Posso contratar apenas um serviço ou preciso de um pacote completo?",
    answer:
      "Pode contratar serviços individuais sem problema! Criamos soluções sob medida para cada necessidade. Muitos clientes começam com um serviço e depois expandem para outros conforme veem os resultados.",
  },
  {
    question: "Minha empresa é pequena, vocês atendem?",
    answer:
      "Com certeza! Atendemos desde pequenos empreendedores até empresas consolidadas. Nossas soluções são escaláveis e se adaptam ao tamanho e orçamento do seu negócio, sempre priorizando o melhor custo-benefício.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-12 md:py-16 bg-[#F5F5F0]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[40%_60%] gap-12 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-24">
              <h2 className="font-serif text-[32px] md:text-[40px] font-medium leading-[1.2] tracking-[-0.01em] text-gray-900 mb-4 text-balance">
                Tem dúvidas? Relaxa, nós temos as respostas.
              </h2>
              <p className="text-gray-600 text-base leading-7">
                Selecionamos algumas dúvidas que recebemos com frequência sobre nossos serviços, elas podem ser úteis
                para você!
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group border border-gray-200 rounded-xl overflow-hidden hover:border-green-300 transition-colors"
                >
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                    <span className="font-semibold text-gray-900 pr-4 text-base">{faq.question}</span>
                    <Plus className="w-5 h-5 text-green-500 transform group-open:rotate-45 transition-transform flex-shrink-0" />
                  </summary>
                  <div className="px-5 pb-5 text-gray-600 leading-7 text-base">{faq.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
