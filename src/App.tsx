import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Handshake, ChevronRight, Calendar, Fuel, Gauge, Award, Facebook, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';
import Logo from './components/Logo';

const FALLBACK_FEATURED_CARS = [
  { id: 1, name: 'Porsche 911 Carrera', price: 'R$ 850.000', year: '2023', km: '12.000', fuel: 'Gasolina', image: 'https://images.unsplash.com/photo-1503376713356-1a80d5dd6877?w=800&q=80', brand: 'Porsche' },
  { id: 2, name: 'Mercedes-Benz AMG GT', price: 'R$ 920.000', year: '2022', km: '18.000', fuel: 'Gasolina', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80', brand: 'Mercedes' },
  { id: 3, name: 'Honda Civic Touring G10', price: 'R$ 135.000', year: '2020', km: '42.000', fuel: 'Flex', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80', brand: 'Honda' },
];

export default function App() {
  const [featuredCars, setFeaturedCars] = useState<any[]>([]);

  useEffect(() => {
    const loadVeiculos = () => {
      const saved = localStorage.getItem('veiculos');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const formatted = parsed
             .filter((v: any) => v.destaque && v.status === 'Disponível')
             .map((v: any, index: number) => ({
                id: index + 1,
                name: `${v.marca} ${v.modelo} ${v.versao || ''}`.trim(),
                brand: v.marca,
                year: String(v.ano),
                price: `R$ ${Number(v.preco).toLocaleString('pt-BR')}`,
                km: v.km || '0',
                fuel: v.combustivel,
                image: (v.fotosURL && v.fotosURL.length > 0) ? v.fotosURL[0] : (v.image || 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80'),
                ...v
             }));
          
          if (formatted.length > 0) {
             setFeaturedCars(formatted.slice(0, 3)); // max 3 on home
          } else {
             setFeaturedCars(FALLBACK_FEATURED_CARS);
          }
        } catch (e) {
          setFeaturedCars(FALLBACK_FEATURED_CARS);
        }
      } else {
        setFeaturedCars(FALLBACK_FEATURED_CARS);
      }
    };

    loadVeiculos();
    window.addEventListener('veiculos_updated', loadVeiculos);
    return () => window.removeEventListener('veiculos_updated', loadVeiculos);
  }, []);

  return (
    <div className="flex flex-col -mt-32 md:-mt-40">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] md:min-h-[100vh] pt-32 md:pt-40 flex flex-col justify-between overflow-hidden bg-black">
        {/* Background effects */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1592853625511-bdc285918ba0?auto=format&fit=crop&w=1600&q=80" 
            alt="Ferrari Background" 
            className="w-full h-full object-cover grayscale opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
          {/* Subtle golden glow behind the right side */}
          <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col md:flex-row items-center flex-grow pt-12 pb-24 md:pb-0">
          {/* Left Side - Logo and Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-30"
          >
            {/* Logo replacement from real component */}
            <div className="w-full max-w-[400px] mb-2 lg:mb-0 lg:-mt-10">
              <Logo className="w-full h-auto drop-shadow-2xl" />
            </div>
            
            <p className="text-white text-sm md:text-lg font-medium tracking-widest uppercase md:pl-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] w-full lg:-mt-4 relative z-10 whitespace-nowrap">
              Seu próximo carro, <span className="text-[#40ff07] font-bold">aprovado aqui!</span>
            </p>
          </motion.div>

          {/* Right Side - Quote and Car Image */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2 flex flex-col items-end justify-center mt-12 md:mt-0 relative h-full min-h-[300px] z-20"
          >
            <div className="text-right w-full mb-8 z-30 absolute top-0 right-0">
              <h2 className="text-sm md:text-lg lg:text-xl text-white font-bold tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                Mais que vender carros,
              </h2>
              <h1 className="text-2xl md:text-3xl lg:text-[40px] font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFD700] to-[#B8860B] italic uppercase tracking-wider mt-2 drop-shadow-[0_2px_10px_rgba(255,193,7,0.3)] whitespace-nowrap">
                Realizamos Sonhos!
              </h1>
              <div className="h-0.5 w-48 lg:w-64 bg-primary ml-auto mt-4 shadow-[0_0_10px_rgba(255,193,7,0.5)]"></div>
            </div>

            {/* Civic Image overlaying background */}
            <div className="absolute bottom-0 right-0 md:-right-10 w-full md:w-[130%] max-w-[700px] z-10 pointer-events-none flex items-end justify-end pb-8">
              <img 
                src="https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80" 
                alt="Honda Civic G10 Front View"
                className="w-full h-auto max-h-[400px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                style={{ 
                  filter: 'contrast(1.1) brightness(0.9) saturate(1.2)',
                  maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)'
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Features Banner */}
        <div className="w-full relative z-30 border-t-2 border-primary bg-black">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">
            {/* Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 p-4 lg:py-6 lg:px-0 lg:w-3/4">
              {/* Feature 1 */}
              <div className="flex items-center gap-2 lg:pr-4 lg:border-r border-white/20">
                <div className="text-primary shrink-0"><ShieldCheck className="w-8 h-8 md:w-9 md:h-9" strokeWidth={1.5} /></div>
                <div>
                  <h4 className="text-white text-[10px] sm:text-xs md:text-sm font-bold uppercase leading-tight mb-0.5">Qualidade<br className="hidden sm:block"/> Garantida</h4>
                  <p className="text-silver text-[10px] md:text-[11px] leading-tight hidden xl:block mt-1">5 anos no mercado trazendo o melhor.</p>
                </div>
              </div>
              {/* Feature 2 */}
              <div className="flex items-center gap-2 lg:pr-4 lg:border-r border-white/20">
                <div className="text-primary shrink-0"><Award className="w-8 h-8 md:w-9 md:h-9" strokeWidth={1.5} /></div>
                <div>
                  <h4 className="text-white text-[10px] sm:text-xs md:text-sm font-bold uppercase leading-tight mb-0.5">Atendimento<br className="hidden sm:block"/> Especializado</h4>
                  <p className="text-silver text-[10px] md:text-[11px] leading-tight hidden xl:block mt-1">Aqui você recebe o suporte que merece.</p>
                </div>
              </div>
              {/* Feature 3 */}
              <div className="flex items-center gap-2 lg:pr-4 lg:border-r border-white/20">
                <div className="text-primary shrink-0"><Handshake className="w-8 h-8 md:w-9 md:h-9" strokeWidth={1.5} /></div>
                <div>
                  <h4 className="text-white text-[10px] sm:text-xs md:text-sm font-bold uppercase leading-tight mb-0.5">Negociação<br className="hidden sm:block"/> Transparente</h4>
                  <p className="text-silver text-[10px] md:text-[11px] leading-tight hidden xl:block mt-1">Condições justas e sem complicação.</p>
                </div>
              </div>
              {/* Feature 4 */}
              <div className="flex items-center gap-2 lg:pr-4">
                <div className="text-primary shrink-0"><Gauge className="w-8 h-8 md:w-9 md:h-9" strokeWidth={1.5} /></div>
                <div>
                  <h4 className="text-white text-[10px] sm:text-xs md:text-sm font-bold uppercase leading-tight mb-0.5">Agilidade e<br className="hidden sm:block"/> Segurança</h4>
                  <p className="text-silver text-[10px] md:text-[11px] leading-tight hidden xl:block mt-1">Do primeiro contato à entrega do seu carro.</p>
                </div>
              </div>
            </div>
            
            {/* Social Media Block */}
            <div className="bg-gradient-to-r from-[#FFC107] to-[#F59E0B] p-4 lg:py-6 lg:w-1/4 flex flex-col justify-center items-center lg:items-start lg:pl-10 relative overflow-hidden" 
                 style={{
                   clipPath: 'polygon(0 0, 100% 0, 100% 100%, 15% 100%)'
                 }}>
              <span className="text-dark font-black text-xs md:text-sm uppercase mb-3 lg:ml-6">Siga nossas redes sociais</span>
              <div className="flex items-center gap-2 lg:ml-6 text-dark">
                <a href="#" className="bg-dark text-primary p-2 rounded-full hover:scale-110 transition-transform"><Facebook size={18} fill="currentColor" /></a>
                <a href="#" className="bg-dark text-primary p-2 rounded-full hover:scale-110 transition-transform"><Instagram size={18} /></a>
                <a href="#" className="bg-dark text-primary rounded-full hover:scale-110 transition-transform font-black text-[10px] flex items-center justify-center w-[34px] h-[34px]">TK</a>
                <span className="font-bold text-sm ml-2">/ aprova mais cars</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentials Section (Hidden, replaced by banner features, but keeping structure if needed for SEO/content, or removed. Removing since banner covers it.) */}
      
      {/* Featured Vehicles */}
      <section className="py-24 bg-dark relative overflow-hidden">
        {/* Subtle Ferrari background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1600&q=80" 
            alt="Ferrari Detail" 
            className="w-full h-full object-cover grayscale opacity-[0.03]"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Nossa Seleção</span>
              <h2 className="text-4xl font-bold text-white uppercase tracking-tight mt-2">Destaques</h2>
            </div>
            <Link to="/veiculos" className="hidden sm:flex text-silver hover:text-primary font-bold uppercase tracking-wider text-sm items-center gap-2 transition-colors">
              Ver todos <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredCars.map(car => (
              <div key={car.id} className="group bg-surface rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={car.image} 
                    alt={car.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-dark text-xs font-bold uppercase px-3 py-1 rounded">
                    Destaque
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-silver text-xs font-bold uppercase tracking-wider mb-1">{car.brand}</div>
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{car.name}</h3>
                    </div>
                  </div>
                  
                  <div className="text-2xl font-bold text-white mb-6 tracking-tight">
                    {car.price}
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6 pt-4 border-t border-white/10">
                    <div className="flex flex-col items-center justify-center gap-1">
                      <Calendar size={18} className="text-silver" />
                      <span className="text-xs text-silver font-semibold">{car.year}</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1 border-x border-white/10">
                      <Gauge size={18} className="text-silver" />
                      <span className="text-xs text-silver font-semibold">{car.km} km</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1">
                      <Fuel size={18} className="text-silver" />
                      <span className="text-xs text-silver font-semibold">{car.fuel}</span>
                    </div>
                  </div>
                  
                  <Link to={`/veiculos/${car.id}`} className="block w-full py-3 text-center bg-white/5 hover:bg-primary text-white hover:text-dark font-bold uppercase tracking-wider rounded transition-colors duration-300">
                    Saber Mais
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 sm:hidden">
            <Link to="/veiculos" className="block w-full py-4 text-center bg-surface border border-white/10 text-white font-bold uppercase tracking-wider rounded">
              Ver todo o estoque
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden text-center mx-4 md:mx-auto max-w-7xl rounded-2xl mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-[#e3a600] to-[#FFC107]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 py-12">
          <h2 className="text-4xl md:text-5xl font-black text-dark italic uppercase tracking-tight mb-6">
            Não encontrou o carro dos seus sonhos?
          </h2>
          <p className="text-dark/80 font-bold text-lg mb-10 max-w-2xl mx-auto">
            Nossa equipe usa nossa rede de parceiros premium para encontrar o carro exato da sua preferência. Nós buscamos para você!
          </p>
          <a href="https://wa.me/5561998641917" target="_blank" rel="noopener noreferrer" className="inline-block bg-dark text-primary font-black px-10 py-5 uppercase tracking-wider hover:bg-black transition-colors rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)] transform hover:-translate-y-1">
            Fale com um Consultor
          </a>
        </div>
      </section>
    </div>
  );
}
