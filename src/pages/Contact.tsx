import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
          Fale <span className="text-primary italic">Conosco</span>
        </h1>
        <p className="text-silver max-w-2xl mx-auto text-lg">
          Estamos prontos para te ajudar a encontrar o seu próximo carro. Entre em contato por telefone, email ou venha tomar um café conosco.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
        
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-surface p-8 rounded-2xl border border-white/5">
            <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">Informações</h3>
            
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Endereço</h4>
                  <p className="text-silver text-sm">ParkShopping - SMAS Trecho 1<br />Brasília – DF, 71219-900<br />Brasil</p>
                </div>
              </li>
              
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Telefone / WhatsApp</h4>
                  <p className="text-silver text-sm">(61) 99864-1917</p>
                </div>
              </li>
              
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">E-mail</h4>
                  <p className="text-silver text-sm">Aprovamaiscars@gmail.com</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Horário de Funcionamento</h4>
                  <p className="text-silver text-sm">Segunda a Sexta: 09:00 às 17:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-3">
          <div className="bg-surface p-8 rounded-2xl border border-white/5 relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            
            <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wider relative z-10">Envie uma mensagem</h3>
            <p className="text-silver text-sm mb-8 relative z-10">Preencha o formulário abaixo e um de nossos consultores entrará em contato rapidamente.</p>
            
            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-silver mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    placeholder="Seu nome" 
                    className="w-full bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-silver mb-2">Telefone</label>
                  <input 
                    type="tel" 
                    placeholder="(00) 00000-0000" 
                    className="w-full bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase text-silver mb-2">E-mail</label>
                <input 
                  type="email" 
                  placeholder="seu@email.com.br" 
                  className="w-full bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase text-silver mb-2">Mensagem / Interesse</label>
                <textarea 
                  rows={4}
                  placeholder="Qual veículo você tem interesse ou qual a sua dúvida?" 
                  className="w-full bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                ></textarea>
              </div>
              
              <button 
                type="button" 
                className="bg-primary text-dark font-bold px-8 py-4 rounded-lg uppercase tracking-wider hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 group w-full md:w-auto"
              >
                Enviar Mensagem
                <Send size={18} className="transform group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
