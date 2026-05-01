import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, MapPin, Mail, Clock } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & About */}
          <div className="space-y-6">
            <Link to="/" className="inline-block w-48 mb-4 transition-transform hover:scale-105">
              <Logo className="w-full h-auto drop-shadow-xl saturate-50 hover:saturate-100 transition-all" />
            </Link>
            <p className="text-silver text-sm leading-relaxed">
              Vendemos carros seminovos e usados de excelente qualidade, atendendo de todos os preços. São 5 anos de mercado ajudando você a realizar o seu sonho.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center text-silver hover:text-primary hover:border-primary transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center text-silver hover:text-primary hover:border-primary transition-all">
                <Facebook size={18} />
              </a>
              {/* Tiktok icon placeholder - lucide doesn't have tiktok, using simple string or svg but let's use text for now */}
              <a href="#" className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center text-silver hover:text-primary hover:border-primary transition-all font-bold text-xs">
                TK
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Links Úteis</h3>
            <ul className="space-y-4">
              <li><Link to="/veiculos" className="text-silver hover:text-primary text-sm transition-colors">Estoque</Link></li>
              <li><Link to="/contato" className="text-silver hover:text-primary text-sm transition-colors">Vender seu carro</Link></li>
              <li><Link to="/sobre" className="text-silver hover:text-primary text-sm transition-colors">Quem somos</Link></li>
              <li><Link to="/admin" className="text-silver hover:text-primary text-sm transition-colors">Painel</Link></li>
              <li><Link to="/contato" className="text-silver hover:text-primary text-sm transition-colors">Contato</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-silver text-sm">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <a href="https://share.google/RruMjSheFc8MDXaXT" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  Parkshopping, SIA Trecho 2<br />Brasília - DF, 71200-020
                </a>
              </li>
              <li className="flex items-center gap-3 text-silver text-sm">
                <Phone size={18} className="text-primary shrink-0" />
                <a href="https://wa.me/5561998641917" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  (61) 99864-1917
                </a>
              </li>
              <li className="flex items-center gap-3 text-silver text-sm">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="mailto:contato@aprovamaiscars.com.br" className="hover:text-primary transition-colors">contato@aprovamaiscars.com.br</a>
              </li>
              <li className="flex items-center gap-3 text-silver text-sm">
                <Clock size={18} className="text-primary shrink-0" />
                <span>Seg a Sáb: 9h às 19h | Dom: 10h às 16h</span>
              </li>
            </ul>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Formulário Rápido</h3>
            <p className="text-silver text-sm mb-4">Envie uma mensagem e retornaremos em breve.</p>
            <form className="flex flex-col gap-2" onSubmit={(e) => { e.preventDefault(); alert('Mensagem enviada! Obrigado.'); }}>
              <input 
                type="text" 
                placeholder="Seu nome" 
                required
                className="bg-surface border border-white/10 text-white px-4 py-2 text-sm w-full focus:outline-none focus:border-primary rounded"
              />
              <input 
                type="tel" 
                placeholder="Seu telefone" 
                required
                className="bg-surface border border-white/10 text-white px-4 py-2 text-sm w-full focus:outline-none focus:border-primary rounded"
              />
              <textarea 
                placeholder="Sua mensagem" 
                required
                rows={2}
                className="bg-surface border border-white/10 text-white px-4 py-2 text-sm w-full focus:outline-none focus:border-primary rounded resize-none"
              ></textarea>
              <button type="submit" className="bg-primary text-dark font-bold px-4 py-2 text-sm uppercase rounded hover:opacity-90 transition-opacity mt-1">
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <div className="bg-black py-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 text-center text-silver/60 text-xs">
          © {new Date().getFullYear()} Aprova Mais Cars. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
