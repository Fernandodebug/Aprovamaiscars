import { motion } from 'motion/react';
import { Target, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Nossa História</span>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight leading-tight">
            Transparência em cada <span className="text-primary italic">Negócio</span>
          </h1>
          <p className="text-silver text-lg leading-relaxed">
            A Aprova Mais Cars nasceu com o propósito de transformar a experiência de compra de veículos. Fundada com base na transparência, agilidade e atendimento personalizado, a empresa se tornou referência em Brasília e entorno.
          </p>
          <p className="text-silver text-lg leading-relaxed">
            Localizada no prestigiado Parkshopping, SIA Trecho 2, Brasília - DF, nossa loja oferece um ambiente exclusivo e um estoque rigorosamente inspecionado.
          </p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
          <img 
            src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80" 
            alt="Carro de luxo" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/90 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex gap-4">
              <div className="bg-primary text-dark p-4 rounded-lg flex-1">
                <div className="text-3xl font-bold">5+</div>
                <div className="text-xs uppercase font-bold mt-1">Anos de Mercado</div>
              </div>
              <div className="bg-surface/80 backdrop-blur border border-white/10 text-white p-4 rounded-lg flex-1">
                <div className="text-3xl font-bold">2k+</div>
                <div className="text-xs uppercase font-bold text-silver mt-1">Carros Vendidos</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="bg-surface border border-white/5 p-8 rounded-2xl text-center group hover:border-primary/50 transition-colors">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-dark text-primary transition-colors">
            <Target size={32} />
          </div>
          <h3 className="text-xl font-bold uppercase mb-4">Missão</h3>
          <p className="text-silver text-sm">Facilitar a compra do seu próximo carro, garantindo um processo seguro, rápido e sem burocracia.</p>
        </div>
        
        <div className="bg-surface border border-primary/30 shadow-[0_0_30px_rgba(255,193,7,0.1)] p-8 rounded-2xl text-center group hover:border-primary/50 transition-colors">
          <div className="w-16 h-16 bg-primary text-dark rounded-full flex items-center justify-center mx-auto mb-6">
            <Award size={32} />
          </div>
          <h3 className="text-xl font-bold uppercase mb-4 text-primary">Visão</h3>
          <p className="text-silver text-sm">Ser a maior e mais respeitada concessionária premium de Brasília, reconhecida pela excelência no atendimento e confiabilidade do nosso estoque.</p>
        </div>
        
        <div className="bg-surface border border-white/5 p-8 rounded-2xl text-center group hover:border-primary/50 transition-colors">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-dark text-primary transition-colors">
            <Users size={32} />
          </div>
          <h3 className="text-xl font-bold uppercase mb-4">Valores</h3>
          <p className="text-silver text-sm">Transparência, Agilidade, Atendimento Personalizado e Confiança.</p>
        </div>
      </div>
      
      {/* Testimonials */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold uppercase tracking-wide mb-12">O que dizem <span className="text-primary italic">nossos clientes</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {[
            { name: 'Ricardo Almeida', car: 'BMW 320i', text: 'Atendimento impecável! Facilitaram muito a aprovação do meu financiamento. O carro estava em estado de zero, exatamente como nas fotos.' },
            { name: 'Fernanda Costa', car: 'Jeep Compass', text: 'Me senti muito segura comprando na Aprova Mais. Toda a equipe é muito transparente sobre o histórico do veículo. Recomendo de olhos fechados!' },
            { name: 'Marcos Silva', car: 'Honda Civic', text: 'Experiência premium de verdade. A avaliação do meu usado foi justa e a entrega do carro novo foi emocionante. Sucesso à equipe!' }
          ].map((testimonial, i) => (
            <div key={i} className="bg-[#111] p-8 rounded-xl border border-white/5 relative">
              <div className="text-primary text-4xl font-serif absolute top-4 left-4 opacity-20">"</div>
              <p className="text-silver text-sm italic relative z-10 mb-6 mt-4">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center font-bold text-white">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{testimonial.name}</div>
                  <div className="text-primary text-xs font-semibold">{testimonial.car}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
