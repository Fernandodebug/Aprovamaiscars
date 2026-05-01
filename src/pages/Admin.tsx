import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, Filter, X } from 'lucide-react';

interface Veiculo {
  marca: string;
  modelo: string;
  versao: string;
  ano: number;
  combustivel: string;
  preco: number;
  status: string;
  destaque: boolean;
  fotosURL?: string[];
}

// Configurações
const IMGUR_CLIENT_ID = import.meta.env.VITE_IMGUR_CLIENT_ID || ""; 

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginForm, setLoginForm] = useState({ user: '', pass: '' });
  const [loginMsg, setLoginMsg] = useState('');

  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [filteredVeiculos, setFilteredVeiculos] = useState<Veiculo[]>([]);
  const [fotosUpload, setFotosUpload] = useState<File[]>([]);
  const [fotosPreview, setFotosPreview] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  
  const [formData, setFormData] = useState({
    id: '',
    marca: '',
    modelo: '',
    versao: '',
    ano: '',
    combustivel: '',
    preco: '',
    status: 'Disponível',
    destaque: false,
  });
  const [mensagem, setMensagem] = useState('');

  // Advanced Filters State
  const [filters, setFilters] = useState({
    marca: '',
    modelo: '',
    anoMin: '',
    anoMax: '',
    precoMin: '',
    precoMax: '',
    status: '',
  });

  useEffect(() => {
    const saved = localStorage.getItem('veiculos');
    if (saved) {
      const parsed = JSON.parse(saved);
      setVeiculos(parsed);
      setFilteredVeiculos(parsed);
    } else {
      const init = [
        { marca: "Jeep", modelo: "Compass", versao: "Limited 2.0", ano: 2022, combustivel: "Diesel", preco: 139900, status: "Disponível", destaque: true },
        { marca: "BMW", modelo: "320i", versao: "M Sport", ano: 2021, combustivel: "Gasolina", preco: 189900, status: "Disponível", destaque: false },
        { marca: "Toyota", modelo: "Corolla Cross", versao: "XRE", ano: 2022, combustivel: "Flex", preco: 134900, status: "Disponível", destaque: true }
      ];
      setVeiculos(init);
      setFilteredVeiculos(init);
      localStorage.setItem('veiculos', JSON.stringify(init));
    }
  }, []);

  const hashSenha = (senha: string) => {
    let hash = 0;
    for (let i = 0; i < senha.length; i++) {
      hash = ((hash << 5) - hash) + senha.charCodeAt(i);
      hash |= 0;
    }
    return hash;
  };

  const admins = [
    { user: "admin", hash: hashSenha("12345") },
    { user: "supervisor", hash: hashSenha("senha123") }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = admins.some(a => a.user === loginForm.user && a.hash === hashSenha(loginForm.pass));
    if (ok) {
      setIsAuthenticated(true);
      setLoginMsg('');
    } else {
      setLoginMsg('Usuário ou senha incorretos!');
    }
  };

  const saveVeiculos = (newVeiculos: Veiculo[]) => {
    setVeiculos(newVeiculos);
    setFilteredVeiculos(newVeiculos);
    localStorage.setItem('veiculos', JSON.stringify(newVeiculos));
    // Disparar evento para atualizar as outras páginas na mesma aba
    window.dispatchEvent(new Event('veiculos_updated'));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [id]: val }));
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFilters(prev => ({ ...prev, [id]: value }));
  };

  const aplicarFiltros = () => {
    const res = veiculos.filter(v => {
      const condMarca = !filters.marca || v.marca.toLowerCase().includes(filters.marca.toLowerCase());
      const condModelo = !filters.modelo || v.modelo.toLowerCase().includes(filters.modelo.toLowerCase());
      const condAnoMin = !filters.anoMin || v.ano >= Number(filters.anoMin);
      const condAnoMax = !filters.anoMax || v.ano <= Number(filters.anoMax);
      const condPrecoMin = !filters.precoMin || v.preco >= Number(filters.precoMin);
      const condPrecoMax = !filters.precoMax || v.preco <= Number(filters.precoMax);
      const condStatus = !filters.status || v.status === filters.status;

      return condMarca && condModelo && condAnoMin && condAnoMax && condPrecoMin && condPrecoMax && condStatus;
    });
    setFilteredVeiculos(res);
  };

  const limparFiltros = () => {
    setFilters({ marca: '', modelo: '', anoMin: '', anoMax: '', precoMin: '', precoMax: '', status: '' });
    setFilteredVeiculos(veiculos);
  };

  const exportCSV = () => {
    let csv = "Marca,Modelo,Versão,Ano,Combustível,Preço,Status,Destaque\n";
    filteredVeiculos.forEach(v => {
      csv += `${v.marca},${v.modelo},${v.versao},${v.ano},${v.combustivel},${v.preco},${v.status},${v.destaque ? "Sim" : "Não"}\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = "estoque_veiculos.csv";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setFotosUpload(filesArray);
      
      const previews = filesArray.map(file => URL.createObjectURL(file));
      setFotosPreview(previews);
    }
  };

  const uploadImagensImgur = async (files: File[]): Promise<string[]> => {
    if (!IMGUR_CLIENT_ID) {
      // Fallback para visualização local ou alert
      alert("Por favor, configure o VITE_IMGUR_CLIENT_ID nas variáveis de ambiente na Hostinger.");
      // Retorna as URLs locais temporárias apenas para preview (irão quebrar após recarregar a menos que sejam convertidas para base64)
      return fotosPreview;
    }

    const urls: string[] = [];
    for (let i = 0; i < files.length; i++) {
       const formData = new FormData();
       formData.append("image", files[i]);
       try {
         const res = await fetch("https://api.imgur.com/3/image", {
           method: "POST",
           headers: { Authorization: "Client-ID " + IMGUR_CLIENT_ID },
           body: formData
         });
         const data = await res.json();
         if (data.success) {
           urls.push(data.data.link);
         }
       } catch (error) {
         console.error("Erro no upload:", error);
       }
    }
    return urls;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    setMensagem('Salvando veículo...');

    let urlsFotos: string[] = [];
    
    // Se estivemos em edição, mantemos as fotos existentes, e o upload pode adicionar ou sobrescrever dependendo da lógica
    // Para simplificar, uploads novos sobrescrevem ou apenas salvam as URLs antigas se não enviar nada novo.
    if (fotosUpload.length > 0) {
      urlsFotos = await uploadImagensImgur(fotosUpload);
    } else if (formData.id !== '') {
      // Se não adicionou novas fotos e está editando, reaproveita as fotos antigas
      const existing = veiculos[Number(formData.id)];
      urlsFotos = existing.fotosURL || [];
    }

    const novoVeiculo = {
      marca: formData.marca,
      modelo: formData.modelo,
      versao: formData.versao,
      ano: Number(formData.ano),
      combustivel: formData.combustivel,
      preco: Number(formData.preco),
      status: formData.status,
      destaque: Boolean(formData.destaque),
      fotosURL: urlsFotos,
    };

    let updatedList = [...veiculos];
    if (formData.id !== '') {
      updatedList[Number(formData.id)] = novoVeiculo;
      setMensagem('Veículo atualizado com sucesso!');
    } else {
      updatedList.push(novoVeiculo);
      setMensagem('Veículo adicionado com sucesso!');
    }

    saveVeiculos(updatedList);
    limparFormulario();
    setMensagem(formData.id !== '' ? 'Veículo atualizado com sucesso!' : 'Veículo adicionado com sucesso!');
    setTimeout(() => setMensagem(''), 3000);
    setIsUploading(false);
  };

  // We map the string ID back to the real index in 'veiculos' to edit/delete correctly from the source array.
  // But wait, the list shown is `filteredVeiculos`. So we need to find its index in the main `veiculos` array.
  const getOriginalIndex = (filteredIndex: number) => {
    const v = filteredVeiculos[filteredIndex];
    return veiculos.findIndex(item => item === v);
  };

  const editarVeiculo = (filteredIndex: number) => {
    const originalIndex = getOriginalIndex(filteredIndex);
    const v = veiculos[originalIndex];
    setFormData({
      id: String(originalIndex),
      marca: v.marca,
      modelo: v.modelo,
      versao: v.versao,
      ano: String(v.ano),
      combustivel: v.combustivel,
      preco: String(v.preco),
      status: v.status,
      destaque: v.destaque,
    });
    setFotosPreview(v.fotosURL || []);
    setFotosUpload([]);
  };

  const deletarVeiculo = (filteredIndex: number) => {
    if (window.confirm("Deseja realmente excluir este veículo?")) {
      const originalIndex = getOriginalIndex(filteredIndex);
      const updatedList = veiculos.filter((_, i) => i !== originalIndex);
      saveVeiculos(updatedList);
    }
  };

  const limparFormulario = () => {
    setFormData({
      id: '',
      marca: '',
      modelo: '',
      versao: '',
      ano: '',
      combustivel: '',
      preco: '',
      status: 'Disponível',
      destaque: false,
    });
    setFotosPreview([]);
    setFotosUpload([]);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="bg-surface border border-white/5 p-8 rounded-xl w-full max-w-md shadow-2xl">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-center mb-6">Acesso Administrativo</h2>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input 
              type="text" 
              placeholder="Usuário (admin)" 
              value={loginForm.user}
              onChange={(e) => setLoginForm({...loginForm, user: e.target.value})}
              className="bg-dark border border-white/10 p-3 rounded text-white focus:outline-none focus:border-primary" 
              required
            />
            <input 
              type="password" 
              placeholder="Senha (12345)" 
              value={loginForm.pass}
              onChange={(e) => setLoginForm({...loginForm, pass: e.target.value})}
              className="bg-dark border border-white/10 p-3 rounded text-white focus:outline-none focus:border-primary" 
              required
            />
            <button type="submit" className="bg-primary text-dark font-bold py-3 rounded hover:opacity-90 mt-2">Entrar</button>
          </form>
          {loginMsg && <p className="text-red-500 mt-4 text-center font-bold">{loginMsg}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Painel Administrativo Avançado</h1>
        <button onClick={() => setIsAuthenticated(false)} className="bg-white/10 text-white font-bold px-4 py-2 rounded hover:bg-white/20">Sair</button>
      </div>
      
      {/* Filters Section */}
      <div className="bg-surface border border-white/5 p-6 rounded-xl mb-8">
        <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2"><Filter size={20} /> Filtros Avançados</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 whitespace-nowrap gap-4 mb-4">
          <input type="text" id="marca" placeholder="Marca" value={filters.marca} onChange={handleFilterChange} className="bg-dark border border-white/10 p-2 rounded text-white text-sm" />
          <input type="text" id="modelo" placeholder="Modelo" value={filters.modelo} onChange={handleFilterChange} className="bg-dark border border-white/10 p-2 rounded text-white text-sm" />
          <input type="number" id="anoMin" placeholder="Ano Mín." value={filters.anoMin} onChange={handleFilterChange} className="bg-dark border border-white/10 p-2 rounded text-white text-sm" />
          <input type="number" id="anoMax" placeholder="Ano Máx." value={filters.anoMax} onChange={handleFilterChange} className="bg-dark border border-white/10 p-2 rounded text-white text-sm" />
          <input type="number" id="precoMin" placeholder="Preço Mín." value={filters.precoMin} onChange={handleFilterChange} className="bg-dark border border-white/10 p-2 rounded text-white text-sm" />
          <input type="number" id="precoMax" placeholder="Preço Máx." value={filters.precoMax} onChange={handleFilterChange} className="bg-dark border border-white/10 p-2 rounded text-white text-sm" />
          <select id="status" value={filters.status} onChange={handleFilterChange} className="bg-dark border border-white/10 p-2 rounded text-white text-sm md:col-span-2">
            <option value="">Todos os Status</option>
            <option value="Disponível">Disponível</option>
            <option value="Vendido">Vendido</option>
            <option value="Reservado">Reservado</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={aplicarFiltros} className="bg-primary text-dark font-bold px-6 py-2 rounded text-sm hover:opacity-90">Aplicar</button>
          <button onClick={limparFiltros} className="bg-white/10 text-white font-bold px-6 py-2 rounded text-sm hover:bg-white/20 flex items-center gap-1"><X size={16} /> Limpar</button>
          <button onClick={exportCSV} className="bg-blue-600 text-white font-bold px-6 py-2 rounded text-sm hover:bg-blue-500 ml-auto flex items-center gap-2"><Download size={16} /> Exportar CSV</button>
        </div>
      </div>

      <div className="bg-surface border border-white/5 p-8 rounded-xl mb-12">
        <h2 className="text-2xl font-bold text-primary mb-6">{formData.id ? 'Editar Veículo' : 'Adicionar Veículo'}</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" id="marca" placeholder="Marca" required value={formData.marca} onChange={handleInputChange} className="bg-dark border border-white/10 p-3 rounded text-white" />
          <input type="text" id="modelo" placeholder="Modelo" required value={formData.modelo} onChange={handleInputChange} className="bg-dark border border-white/10 p-3 rounded text-white" />
          <input type="text" id="versao" placeholder="Versão" value={formData.versao} onChange={handleInputChange} className="bg-dark border border-white/10 p-3 rounded text-white" />
          <input type="number" id="ano" placeholder="Ano" value={formData.ano} onChange={handleInputChange} className="bg-dark border border-white/10 p-3 rounded text-white" />
          <input type="text" id="combustivel" placeholder="Combustível" value={formData.combustivel} onChange={handleInputChange} className="bg-dark border border-white/10 p-3 rounded text-white" />
          <input type="number" id="preco" placeholder="Preço" value={formData.preco} onChange={handleInputChange} className="bg-dark border border-white/10 p-3 rounded text-white" />
          <select id="status" value={formData.status} onChange={handleInputChange} className="bg-dark border border-white/10 p-3 rounded text-white">
            <option value="Disponível">Disponível</option>
            <option value="Vendido">Vendido</option>
            <option value="Reservado">Reservado</option>
          </select>
          <div className="flex items-center gap-3 bg-dark border border-white/10 p-3 rounded">
            <input type="checkbox" id="destaque" checked={formData.destaque} onChange={handleInputChange} className="w-5 h-5 accent-primary" />
            <label htmlFor="destaque" className="text-white">Destaque</label>
          </div>
          <div className="md:col-span-2 mt-2">
            <label className="block text-white mb-2 font-bold text-sm">Fotos do Veículo</label>
            <input 
              type="file" 
              id="fotosVeiculo" 
              multiple 
              accept="image/*" 
              onChange={handleImageChange}
              className="w-full text-silver text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-dark hover:file:bg-primary-dark cursor-pointer"
            />
            {fotosPreview.length > 0 && (
              <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                {fotosPreview.map((src, idx) => (
                  <img key={idx} src={src} alt="Preview" className="h-20 w-32 object-cover rounded border border-white/20 shrink-0" />
                ))}
              </div>
            )}
          </div>
          <div className="md:col-span-2 flex gap-4 mt-4">
            <button type="submit" disabled={isUploading} className={`bg-primary text-dark font-bold px-8 py-3 rounded hover:opacity-90 ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
              {isUploading ? 'Salvando...' : formData.id ? 'Salvar Alterações' : 'Adicionar Veículo'}
            </button>
            {formData.id && <button type="button" onClick={limparFormulario} className="bg-white/10 text-white font-bold px-8 py-3 rounded hover:bg-white/20">Cancelar</button>}
          </div>
        </form>
        {mensagem && <div className="text-primary mt-4 font-bold">{mensagem}</div>}
      </div>

      <div className="bg-surface border border-white/5 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h3 className="text-xl font-bold">Lista de Veículos</h3>
          <span className="text-silver text-sm">{filteredVeiculos.length} encontrado(s)</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left" style={{ minWidth: '800px' }}>
            <thead>
              <tr className="bg-dark">
                <th className="p-4 font-bold uppercase text-xs text-silver">Fotos</th>
                <th className="p-4 font-bold uppercase text-xs text-silver">Marca</th>
                <th className="p-4 font-bold uppercase text-xs text-silver">Modelo</th>
                <th className="p-4 font-bold uppercase text-xs text-silver">Ano</th>
                <th className="p-4 font-bold uppercase text-xs text-silver">Preço</th>
                <th className="p-4 font-bold uppercase text-xs text-silver">Status</th>
                <th className="p-4 font-bold uppercase text-xs text-silver">Destaque</th>
                <th className="p-4 font-bold uppercase text-xs text-silver text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredVeiculos.map((v, filteredIndex) => (
                <tr key={filteredIndex} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4">
                    {v.fotosURL && v.fotosURL.length > 0 ? (
                      <div className="flex -space-x-4">
                        {v.fotosURL.slice(0, 3).map((img, i) => (
                          <img key={i} src={img} alt="" className="w-10 h-10 object-cover rounded-full border-2 border-dark" />
                        ))}
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-silver">
                        <ImageIcon size={16} />
                      </div>
                    )}
                  </td>
                  <td className="p-4">{v.marca}</td>
                  <td className="p-4">{v.modelo} <span className="text-silver text-xs block">{v.versao}</span></td>
                  <td className="p-4">{v.ano}</td>
                  <td className="p-4 text-primary font-bold">R$ {v.preco.toLocaleString('pt-BR')}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${v.status === 'Disponível' ? 'bg-green-500/20 text-green-500' : v.status === 'Vendido' ? 'bg-red-500/20 text-red-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="p-4">
                     {v.destaque ? <span className="px-2 py-1 text-xs rounded-full bg-primary/20 text-primary font-bold">Sim</span> : <span className="px-2 py-1 text-xs rounded-full bg-white/10 text-silver">Não</span>}
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => editarVeiculo(filteredIndex)} className="text-silver hover:text-white px-2 py-1 rounded border border-white/10 mr-2 text-sm">Editar</button>
                    <button onClick={() => deletarVeiculo(filteredIndex)} className="text-red-500 hover:text-red-400 px-2 py-1 rounded border border-red-500/20 text-sm">Excluir</button>
                  </td>
                </tr>
              ))}
              {filteredVeiculos.length === 0 && (
                <tr className="border-b border-white/5">
                  <td className="p-4 text-center text-silver" colSpan={7}>Nenhum veículo encontrado com os filtros atuais.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
