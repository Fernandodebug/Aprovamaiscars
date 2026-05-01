import { motion } from 'motion/react';
import { Search, Filter, Fuel, Calendar, Gauge } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const FALLBACK_CARS = [
  { id: 1, name: 'Jeep Compass Limited 2.0', price: 'R$ 139.900', year: '2022', km: '34.000', fuel: 'Diesel', image: 'https://images.unsplash.com/photo-1627042079203-8d4afca80373?w=800&q=80', brand: 'Jeep' },
  { id: 2, name: 'BMW 320i M Sport', price: 'R$ 189.900', year: '2021', km: '28.000', fuel: 'Gasolina', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80', brand: 'BMW' },
  { id: 3, name: 'Toyota Corolla Cross XRE', price: 'R$ 134.900', year: '2022', km: '41.000', fuel: 'Flex', image: 'https://images.unsplash.com/photo-1623869687981-80f089602c38?w=800&q=80', brand: 'Toyota' },
  { id: 4, name: 'Porsche 911 Carrera', price: 'R$ 850.000', year: '2023', km: '12.000', fuel: 'Gasolina', image: 'https://images.unsplash.com/photo-1503376713356-1a80d5dd6877?w=800&q=80', brand: 'Porsche' },
  { id: 5, name: 'Mercedes-Benz AMG GT', price: 'R$ 920.000', year: '2022', km: '18.000', fuel: 'Gasolina', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80', brand: 'Mercedes' },
  { id: 6, name: 'Honda Civic Touring G10', price: 'R$ 135.000', year: '2020', km: '42.000', fuel: 'Flex', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80', brand: 'Honda' },
];

interface Veiculo {
  id?: number;
  marca: string;
  modelo: string;
  versao: string;
  ano: number;
  preco: number;
  combustivel: string;
  status: string;
  destaque: boolean;
  fotosURL?: string[];
  image?: string;
  km?: string;
  name?: string;
  brand?: string;
}

export default function Vehicles() {
  const [cars, setCars] = useState<Veiculo[]>([]);
  const [filteredCars, setFilteredCars] = useState<Veiculo[]>([]);

  const [filters, setFilters] = useState({
    marca: '',
    anoMin: '',
    anoMax: '',
    precoMax: ''
  });

  useEffect(() => {
    const loadVeiculos = () => {
      const saved = localStorage.getItem('veiculos');
      let loadedCars = [];
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          loadedCars = parsed.filter((v: any) => v.status === 'Disponível').map((v: any, index: number) => ({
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
        } catch (e) {
          loadedCars = FALLBACK_CARS as any;
        }
      } else {
        loadedCars = FALLBACK_CARS as any;
      }
      
      if (loadedCars.length === 0) loadedCars = FALLBACK_CARS as any;
      
      setCars(loadedCars);
      setFilteredCars(loadedCars);
    };

    loadVeiculos();
    window.addEventListener('veiculos_updated', loadVeiculos);
    return () => window.removeEventListener('veiculos_updated', loadVeiculos);
  }, []);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const aplicarFiltros = () => {
    const res = cars.filter(c => {
      const condMarca = !filters.marca || (c.brand && c.brand.toLowerCase() === filters.marca.toLowerCase());
      const condAnoMin = !filters.anoMin || Number(c.year) >= Number(filters.anoMin);
      const condAnoMax = !filters.anoMax || Number(c.year) <= Number(filters.anoMax);
      // c.preco comes from Admin as a number if we check `c.preco` instead of formatted `price` string
      const precoRaw = c.preco || 0; 
      const condPrecoMax = !filters.precoMax || precoRaw <= Number(filters.precoMax);

      return condMarca && condAnoMin && condAnoMax && condPrecoMax;
    });
    setFilteredCars(res);
  };


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
          Nossos <span className="text-primary italic">Veículos</span>
        </h1>
        <p className="text-silver max-w-2xl text-lg">
          Encontre o carro dos seus sonhos no nosso estoque selecionado a dedo para garantir qualidade e procedência.
        </p>
      </motion.div>

      {/* Filters */}
      <div className="bg-surface rounded-xl p-6 mb-12 border border-white/5 flex flex-col items-center">
        <div className="w-full flex flex-wrap gap-4 pb-2 md:pb-0 justify-between items-center">
          <select name="marca" value={filters.marca} onChange={handleFilterChange} className="bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary flex-1 min-w-[140px]">
            <option value="">Todas as marcas</option>
            {Array.from(new Set(cars.map(c => c.brand).filter(Boolean))).map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
          <select name="anoMin" value={filters.anoMin} onChange={handleFilterChange} className="bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary flex-1 min-w-[140px]">
            <option value="">Ano mínimo</option>
            <option value="2018">2018</option>
            <option value="2020">2020</option>
            <option value="2022">2022</option>
            <option value="2023">2023</option>
          </select>
          <select name="anoMax" value={filters.anoMax} onChange={handleFilterChange} className="bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary flex-1 min-w-[140px]">
            <option value="">Ano máximo</option>
            <option value="2020">2020</option>
            <option value="2022">2022</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
          </select>
          <select name="precoMax" value={filters.precoMax} onChange={handleFilterChange} className="bg-[#111] border border-white/10 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary flex-1 min-w-[140px]">
            <option value="">Preço máximo</option>
            <option value="100000">Até R$ 100 Mil</option>
            <option value="150000">Até R$ 150 Mil</option>
            <option value="200000">Até R$ 200 Mil</option>
            <option value="500000">Até R$ 500 Mil</option>
            <option value="1000000">Até R$ 1 Milhão</option>
          </select>
          <button className="bg-primary text-dark font-bold uppercase tracking-wider px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 flex-1 min-w-[140px]" onClick={aplicarFiltros}>
            <Filter size={18} /> Buscar
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCars.map((car, idx) => (
          <motion.div 
            key={car.id} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-surface rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img 
                src={car.image} 
                alt={car.name} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              {car.destaque && (
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold uppercase px-3 py-1 rounded">
                  Destaque
                </div>
              )}
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-primary text-xs font-bold uppercase tracking-wider mb-1">{car.brand}</div>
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
                Ver Detalhes
              </Link>
            </div>
          </motion.div>
        ))}
        {filteredCars.length === 0 && (
          <div className="col-span-full py-12 text-center text-silver">
            Nenhum veículo encontrado com os filtros selecionados.
          </div>
        )}
      </div>
    </div>
  );
}
