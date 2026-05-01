import { motion } from 'motion/react';
import { Calculator, CreditCard, ShieldCheck, Clock } from 'lucide-react';
import { useState } from 'react';

export default function Financing() {
  const [carValue, setCarValue] = useState('100000');
  const [downPayment, setDownPayment] = useState('30000');
  const [installments, setInstallments] = useState(48);

  // Simplified calculation for visual purposes
  const amountToFinance = parseInt(carValue) - parseInt(downPayment);
  const monthlyRate = 0.015; // 1.5% simulated
  const monthlyPayment = amountToFinance > 0 
    ? (amountToFinance * monthlyRate * Math.pow(1 + monthlyRate, installments)) / (Math.pow(1 + monthlyRate, installments) - 1)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-6">
          Financiamento <span className="text-primary italic">Fácil</span>
        </h1>
        <p className="text-silver text-lg">
          Trabalhamos com os melhores bancos para garantir taxas exclusivas, parcelemento flexível e aprovação rápida para o seu novo carro.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-surface p-8 rounded-2xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Calculator className="text-primary" /> Simulador de Parcelas
          </h2>

          <div className="space-y-6 relative z-10">
            <div>
              <label className="block text-sm font-bold uppercase text-silver mb-2">Valor do Veículo (R$)</label>
              <input 
                type="number" 
                value={carValue}
                onChange={(e) => setCarValue(e.target.value)}
                className="w-full bg-[#111] border border-white/10 text-white text-xl rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold uppercase text-silver mb-2">Valor da Entrada (R$)</label>
              <input 
                type="number" 
                value={downPayment}
                onChange={(e) => setDownPayment(e.target.value)}
                className="w-full bg-[#111] border border-white/10 text-white text-xl rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                max={carValue}
              />
              <div className="mt-2 text-xs text-silver/60 flex justify-between">
                <span>Mínimo sugerido: 20%</span>
                <span>Restante a financiar: R$ {Math.max(0, amountToFinance).toLocaleString('pt-BR')}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold uppercase text-silver mb-2">Número de Parcelas</label>
              <select 
                value={installments}
                onChange={(e) => setInstallments(Number(e.target.value))}
                className="w-full bg-[#111] border border-white/10 text-white text-xl rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors appearance-none"
              >
                <option value={12}>12 vezes</option>
                <option value={24}>24 vezes</option>
                <option value={36}>36 vezes</option>
                <option value={48}>48 vezes</option>
                <option value={60}>60 vezes</option>
              </select>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="text-center">
                <p className="text-silver text-sm uppercase font-bold tracking-wider mb-2">Estimativa da Parcela</p>
                <div className="text-5xl font-bold text-primary mb-2 tracking-tighter">
                  <span className="text-2xl mr-1">R$</span>
                  {monthlyPayment > 0 ? monthlyPayment.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0,00'}
                </div>
                <p className="text-xs text-silver/50">*Valores sujeitos à análise de crédito e variações diárias das taxas dos bancos.</p>
              </div>
            </div>

            <button className="w-full bg-primary text-dark font-bold text-lg uppercase tracking-wider py-4 rounded-lg hover:bg-primary-dark transition-colors mt-4">
              Solicitar Pré-Aprovação
            </button>
          </div>
        </motion.div>

        <div className="space-y-8">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="flex gap-4">
            <div className="w-16 h-16 shrink-0 bg-surface rounded-2xl flex items-center justify-center border border-white/5 text-primary">
              <Clock size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Aprovação Super Rápida</h3>
              <p className="text-silver text-sm leading-relaxed">Em até 15 minutos você recebe a resposta da sua pré-aprovação. Processo 100% digital e sem burocracia.</p>
            </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="flex gap-4">
            <div className="w-16 h-16 shrink-0 bg-surface rounded-2xl flex items-center justify-center border border-white/5 text-primary">
              <CreditCard size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Entrada Facilitada</h3>
              <p className="text-silver text-sm leading-relaxed">Parcele a sua entrada no cartão de crédito em até 18x. Aceitamos o seu carro ou moto usado como parte do pagamento.</p>
            </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="flex gap-4">
            <div className="w-16 h-16 shrink-0 bg-surface rounded-2xl flex items-center justify-center border border-white/5 text-primary">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Segurança Garantida</h3>
              <p className="text-silver text-sm leading-relaxed">Trabalhamos apenas com bancos e instituições financeiras de primeira linha, garantindo total segurança na sua transação.</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto mt-20">
        <h2 className="text-3xl font-bold text-center mb-10 uppercase tracking-wide">Perguntas Frequentes</h2>
        
        <div className="space-y-4">
          {[
            { q: "Autônomo consegue financiamento?", a: "Sim! Trabalhamos com linhas de crédito especiais onde a comprovação de renda é facilitada via extrato bancário." },
            { q: "Qual a entrada mínima exigida?", a: "Depende da financeira e do seu score, mas em muitos casos conseguimos aprovação com 10% a 20% de entrada." },
            { q: "Posso usar meu FGTS?", a: "Atualmente as financeiras não aceitam FGTS para veículos, mas aceitamos seu usado ou cartão para facilitar a entrada." }
          ].map((faq, i) => (
            <div key={i} className="bg-surface border border-white/5 rounded-lg p-6 hover:border-white/20 transition-colors">
              <h4 className="text-lg font-bold text-white mb-2">{faq.q}</h4>
              <p className="text-silver text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
