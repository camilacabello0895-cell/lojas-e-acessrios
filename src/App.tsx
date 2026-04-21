import React, { useState, useMemo, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate, useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CreditCard, 
  MapPin, 
  Building2, 
  Hash, 
  PlusCircle, 
  QrCode, 
  Copy, 
  CheckCircle2,
  ArrowRight,
  Info,
  ShieldCheck,
  User,
  LogOut,
  Calendar,
  Phone,
  Wallet,
  MoreVertical,
  Banknote,
  ShoppingBag,
  ExternalLink,
  Package,
  Truck,
  ArrowLeft,
  ChevronRight,
  Star,
  Tag,
  FileText,
  Download,
  AlertCircle,
  Facebook,
  Instagram,
  MessageCircle,
  MessageSquare,
  Smartphone,
  Headphones,
  Mail,
  LifeBuoy
} from 'lucide-react';
import { cn } from './lib/utils';
import { SUPPORTED_BANKS } from './constants';
import { UserProfile, PixPaymentRequest, Product, Boleto, Cobranca } from './types';

// Mock Auth logic
const useAuth = () => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('user_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData: UserProfile) => {
    setUser(userData);
    localStorage.setItem('user_profile', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user_profile');
  };

  return { user, login, logout };
};

export default function App() {
  const auth = useAuth();
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    axios.get('/api/config').then(res => setConfig(res.data)).catch(() => {});
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-blue-100 flex flex-col">
        <AnimatePresence mode="wait">
          {!auth.user ? (
            <Routes>
              <Route path="*" element={<Login onLogin={auth.login} config={config} />} />
            </Routes>
          ) : (
            <>
              <Navbar user={auth.user} onLogout={auth.logout} config={config} />
              <main className="flex-1 p-4 md:p-8">
                <div className="max-w-6xl mx-auto">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/shop" element={<Catalog />} />
                    <Route path="/shop/:id" element={<ProductDetail config={config} />} />
                    <Route path="/profile" element={<Profile user={auth.user} />} />
                    <Route path="/support" element={<Support config={config} />} />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </div>
              </main>
              <Footer config={config} />
            </>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}

function Navbar({ user, onLogout, config }: { user: UserProfile, onLogout: () => void, config?: any }) {
  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1e2a47] rounded-lg flex items-center justify-center">
              <ShoppingBag className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block italic uppercase">
              {config?.nome || "Moda e Acessórios"}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#1e2a47] transition-colors">Cobranças</Link>
            <Link to="/shop" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#1e2a47] transition-colors flex items-center gap-2">
              Loja Virtual
              <span className="bg-[#ff7f50] text-white px-1.5 py-0.5 rounded text-[8px] font-black uppercase">Vip</span>
            </Link>
            <Link to="/support" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#1e2a47] transition-colors">Suporte</Link>
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/profile" className="flex items-center gap-2 hover:bg-gray-50 p-2 rounded-xl transition-colors">
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-500" />
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold leading-none">{user.nome}</p>
              <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-tighter">Ver Perfil</p>
            </div>
          </Link>
          <button onClick={onLogout} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

function Login({ onLogin, config }: { onLogin: (u: UserProfile) => void, config?: any }) {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: 'usuario@exemplo.com',
    senha: 'senha123',
    confirmarSenha: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister && formData.senha !== formData.confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }
    onLogin({
      email: formData.email,
      cpf: "123.456.789-09",
      nome: formData.nome || "João Silva",
      data_nascimento: "1990-01-01",
      telefone: "+55 (11) 99876-5432"
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen flex items-center justify-center p-4 bg-[#0a0f1d]"
    >
      <div className="max-w-md w-full bg-[#161b2c] rounded-[2rem] p-10 shadow-2xl shadow-black/50 border border-white/5">
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20">
            <ShoppingBag className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black tracking-tight mb-1 italic uppercase text-white">
            {config?.nome || "Moda e Acessórios"}
          </h1>
          <div className="flex gap-4 justify-center mt-6">
            <button 
              onClick={() => setIsRegister(false)}
              className={cn(
                "text-xs font-black uppercase tracking-widest pb-2 border-b-2 transition-all",
                !isRegister ? "text-blue-500 border-blue-500" : "text-gray-500 border-transparent"
              )}
            >
              Login
            </button>
            <button 
              onClick={() => setIsRegister(true)}
              className={cn(
                "text-xs font-black uppercase tracking-widest pb-2 border-b-2 transition-all",
                isRegister ? "text-blue-500 border-blue-500" : "text-gray-500 border-transparent"
              )}
            >
              Criar Conta
            </button>
          </div>
        </div>

        <div className="space-y-3 mb-8">
          <button 
            type="button"
            className="w-full py-4 bg-white rounded-xl flex items-center justify-center gap-3 text-sm font-black text-gray-700 hover:bg-gray-50 transition-all shadow-md active:scale-[0.98] uppercase tracking-widest text-[10px] border border-gray-100"
            onClick={() => alert("Login com Google realizado!")}
          >
            <img 
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
              alt="Google" 
              className="w-5 h-5 shadow-sm rounded-full" 
              referrerPolicy="no-referrer"
            />
            {isRegister ? "Registrar" : "Entrar"} com Google
          </button>
          <button 
            type="button"
            className="w-full py-4 bg-[#1877F2] rounded-xl flex items-center justify-center gap-3 text-sm font-black text-white hover:opacity-90 transition-all shadow-md active:scale-[0.98] uppercase tracking-widest text-[10px]"
            onClick={() => alert("Login com Facebook realizado!")}
          >
            <Facebook className="w-5 h-5" />
            {isRegister ? "Registrar" : "Entrar"} com Facebook
          </button>
        </div>

        <div className="relative flex items-center justify-center mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/5"></div>
          </div>
          <span className="relative px-4 bg-[#161b2c] text-[10px] font-black text-gray-500 uppercase tracking-widest italic">Ou</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest px-1">Nome Completo</label>
              <input 
                type="text"
                value={formData.nome}
                onChange={e => setFormData({...formData, nome: e.target.value})}
                className="w-full px-5 py-4 bg-[#1e253a] border border-white/5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-white placeholder:text-gray-600"
                placeholder="Ex: João Silva"
                required
              />
            </div>
          )}
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-500 uppercase tracking-widest px-1">{isRegister ? "E-mail de Cadastro" : "Seu E-mail"}</label>
            <input 
              type="email"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full px-5 py-4 bg-[#1e253a] border border-white/5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-white placeholder:text-gray-600"
              placeholder="Digite seu e-mail"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-500 uppercase tracking-widest px-1">{isRegister ? "Criar Senha" : "Sua Senha"}</label>
            <input 
              type="password"
              value={formData.senha}
              onChange={e => setFormData({...formData, senha: e.target.value})}
              className="w-full px-5 py-4 bg-[#1e253a] border border-white/5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-white placeholder:text-gray-600"
              placeholder="Digite sua senha"
              required
            />
          </div>
          {isRegister && (
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest px-1">Confirmar Senha</label>
              <input 
                type="password"
                value={formData.confirmarSenha}
                onChange={e => setFormData({...formData, confirmarSenha: e.target.value})}
                className="w-full px-5 py-4 bg-[#1e253a] border border-white/5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-white placeholder:text-gray-600"
                placeholder="Repita sua senha"
                required
              />
            </div>
          )}
          <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-xl shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] uppercase tracking-[0.2em] text-xs mt-2">
            {isRegister ? "Finalizar Cadastro" : "Entrar com Email"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <a 
            href={config?.usuario?.recuperacao_senha?.url_recuperacao || "#"} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs font-black text-blue-400 hover:underline uppercase tracking-widest italic"
          >
            {config?.usuario?.recuperacao_senha?.descricao || "Esqueci minha senha"}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Todos');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await axios.get('/api/produtos');
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => filter === 'Todos' || p.categoria === filter);

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-[#1e2a47] tracking-tight italic">Coleção Exclusiva.</h1>
          <p className="text-gray-400 font-medium mt-2">Peças selecionadas com o melhor da moda e acessórios premium.</p>
        </div>
        <div className="flex items-center gap-2 p-1 bg-white rounded-xl border border-gray-100 self-start">
          {['Todos', 'Moda', 'Acessórios'].map(cat => (
            <button 
              key={cat} 
              onClick={() => setFilter(cat)}
              className={cn(
                "px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all",
                cat === filter ? "bg-[#ff7f50] text-white shadow-lg shadow-[#ff7f50]/20" : "text-gray-400 hover:text-gray-600"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
           <div className="w-8 h-8 border-3 border-[#ff7f50] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-[#1e2a47]/5 transition-all outline outline-0 hover:outline-1 outline-[#1e2a47]/10"
            >
              <Link to={`/shop/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
                <img 
                  src={product.imagens[0]} 
                  alt={product.nome}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm text-[#1e2a47]">
                    {product.categoria}
                  </span>
                </div>
              </Link>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-[#ff7f50] transition-colors">{product.nome}</h3>
                    <p className="text-xs text-gray-400 mt-1 font-medium">{product.vendedor.nome}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-[#ff7f50]">
                      {((product.valor_final || product.preco) / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>
                  </div>
                </div>
                <Link 
                  to={`/shop/${product.id}`}
                  className="w-full py-4 mt-2 bg-gray-50 hover:bg-[#1e2a47] hover:text-white text-gray-900 font-bold text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2 transition-all"
                >
                  Ver Detalhes
                  <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductDetail({ config }: { config?: any }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await axios.get('/api/produtos');
        const found = response.data.find((p: Product) => p.id === id);
        setProduct(found || null);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="w-8 h-8 border-3 border-[#ff7f50] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!product) return (
    <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100 shadow-sm">
      <Package className="w-16 h-16 text-gray-100 mx-auto mb-6" />
      <h2 className="text-2xl font-black text-gray-900 italic tracking-tight">Produto não encontrado.</h2>
      <Link to="/shop" className="text-[#ff7f50] font-bold uppercase text-xs tracking-widest mt-4 inline-block hover:underline">Voltar para a Loja</Link>
    </div>
  );

  const handleCheckout = () => {
    const finalValor = product.valor_final || product.preco;
    navigate('/', { 
      state: { 
        prefill: {
          valor: finalValor,
          descricao: `Compra: ${product.nome}`,
          nome_banco: product.vendedor.nome,
          productId: product.id
        } 
      } 
    });
  };

  const shareProduct = (url: string) => {
    window.open(url, '_blank', 'width=600,height=400');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <Link to="/shop" className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-[#ff7f50] transition-colors uppercase tracking-widest">
        <ArrowLeft className="w-4 h-4" />
        Voltar para a Loja
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="aspect-square bg-white rounded-[3rem] overflow-hidden border border-gray-100 shadow-sm relative group cursor-zoom-in">
            <img 
              src={product.imagens[0]} 
              alt={product.nome}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
            />
            <div className="absolute bottom-6 right-6 flex gap-2">
              <div className="bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-sm border border-white/50">
                <Star className="w-5 h-5 text-[#ff7f50] fill-[#ff7f50]" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.imagens.map((img, i) => (
              <div key={i} className="aspect-square bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#ff7f50]/20 cursor-pointer transition-colors p-1">
                <img src={img} referrerPolicy="no-referrer" className="w-full h-full object-cover rounded-xl" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col h-full bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-[#ff7f50]/10 text-[#ff7f50] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                {product.condicao}
              </span>
              <span className="bg-gray-50 text-gray-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                {product.categoria}
              </span>
            </div>

            <h1 className="text-4xl font-black text-[#1e2a47] tracking-tight leading-tight mb-4">{product.nome}</h1>
            
            <div className="flex items-baseline gap-2 mb-8">
              <p className="text-3xl font-black text-[#ff7f50]">
                {((product.valor_final || product.preco) / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </p>
              { (product.preco_base || product.promocao?.ativo) && (
                <p className="text-sm text-gray-400 line-through font-medium">
                  {((product.preco_base || (product.preco * 1.2)) / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </p>
              )}
            </div>

            <p className="text-gray-500 font-medium leading-relaxed mb-10">
              {product.descricao}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {Object.entries(product.caracteristicas).map(([key, value]) => (
                <div key={key} className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                    <Tag className="w-3 h-3" /> {key}
                  </p>
                  <p className="text-sm font-bold text-gray-900">{value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 mb-12">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-[10px] font-bold text-gray-900">Frete Grátis</p>
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tighter">Entrega em {product.envio.tempo_estimado_entrega}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-500" />
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tight">Vendido por {product.vendedor.nome}</p>
              </div>
              {product.avaliacoes && (
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-[#ff7f50] fill-[#ff7f50]" />
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tight">
                    {product.avaliacoes.media} ({product.avaliacoes.quantidade} avaliações)
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <button 
              onClick={handleCheckout}
              className="w-full py-6 bg-[#1e2a47] hover:bg-[#2a3b63] text-white rounded-2xl font-black text-lg shadow-xl shadow-[#1e2a47]/30 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
            >
              Escolher Método de Pagamento
              <ArrowRight className="w-6 h-6" />
            </button>

            {config?.usuario?.compartilhar?.habilitado && (
              <div className="pt-6 border-t border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 text-center">
                  {config.usuario.compartilhar.descricao}
                </p>
                <div className="flex justify-center gap-4">
                  {config.usuario.compartilhar.redes_sociais.map((rede: any) => {
                    const Icon = rede.nome === 'Facebook' ? Facebook : Instagram;
                    return (
                      <button 
                        key={rede.nome}
                        onClick={() => shareProduct(rede.url)}
                        className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:bg-[#1e2a47] hover:text-white transition-all shadow-sm"
                        title={`Compartilhar no ${rede.nome}`}
                      >
                        <Icon className="w-5 h-5" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {product.avaliacoes && product.avaliacoes.comentarios.length > 0 && (
        <div className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm mt-12">
          <h3 className="text-xl font-black text-[#1e2a47] uppercase tracking-widest mb-8 flex items-center gap-3 italic">
            <MessageSquare className="w-6 h-6 text-[#ff7f50]" />
            Experiências da Comunidade
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.avaliacoes.comentarios.map((review: any, i: number) => (
              <div key={i} className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 italic">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">{review.usuario}</span>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, starI) => (
                      <Star key={starI} className={cn("w-3 h-3", starI < review.estrela ? "text-[#ff7f50] fill-[#ff7f50]" : "text-gray-200")} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-500 font-medium leading-relaxed">"{review.comentario}"</p>
                <p className="text-[8px] font-black text-gray-400 mt-4 uppercase tracking-[0.2em]">{review.data}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

function Dashboard() {
  const location = useLocation();
  const [paymentMode, setPaymentMode] = useState<'pix' | 'boleto' | 'cartao'>('pix');
  const [loading, setLoading] = useState(false);
  const [qrCodeData, setQrCodeData] = useState<string | null>(null);
  const [boletoData, setBoletoData] = useState<{ boleto: Boleto; cobranca: Cobranca } | null>(null);
  const [cardResponse, setCardResponse] = useState<any | null>(null);
  const [copied, setCopied] = useState(false);

  const initialData = useMemo(() => {
    return (location.state as any)?.prefill || {
      pixKey: '',
      valor: 50000,
      descricao: 'Consultoria de TI',
      nome_banco: 'Banco do Brasil',
      numero_conta: '1234567890',
      agencia: '1234',
      tipo_conta: 'Corrente',
      tipo_transacao: 'PIX',
      data_vencimento: '2023-05-20',
      cep: '',
      productId: (location.state as any)?.prefill?.productId || "123",
      cardNumber: '',
      cardHolder: '',
      expiry: '',
      cvv: ''
    };
  }, [location.state]);

  const [formData, setFormData] = useState<any>(initialData);

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const gerarPagamento = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setQrCodeData(null);
    setBoletoData(null);
    setCardResponse(null);

    try {
      if (paymentMode === 'pix') {
        const response = await axios.post('/api/gerar-pix', formData);
        setQrCodeData(response.data.qrCode);
      } else if (paymentMode === 'boleto') {
        const response = await axios.post('/api/gerar-boleto', {
          productId: formData.productId,
          buyerData: { nome: "João da Silva", cpf: "123.456.789-00" }
        });
        setBoletoData({ boleto: response.data.boleto, cobranca: response.data.cobranca });
      } else if (paymentMode === 'cartao') {
        const response = await axios.post('/api/processar-cartao', formData);
        setCardResponse(response.data);
      }
    } catch (error) {
      console.error(error);
      alert('Erro ao gerar pagamento.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-7 bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
              <Wallet className="text-[#1e2a47] w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black italic tracking-tight text-[#1e2a47]">Pagamento.</h1>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Escolha como deseja pagar</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-1 bg-gray-50 rounded-xl border border-gray-100">
            <button 
              onClick={() => setPaymentMode('pix')}
              className={cn(
                "px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all hover:scale-105 active:scale-95",
                paymentMode === 'pix' 
                  ? "bg-white text-emerald-600 shadow-sm shadow-emerald-500/10 border border-emerald-100" 
                  : "text-gray-400 hover:text-emerald-500"
              )}
            >
              <QrCode className="w-3 h-3" /> PIX
            </button>
            <button 
              onClick={() => setPaymentMode('boleto')}
              className={cn(
                "px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all hover:scale-105 active:scale-95",
                paymentMode === 'boleto' 
                  ? "bg-white text-amber-500 shadow-sm shadow-amber-500/10 border border-amber-100" 
                  : "text-gray-400 hover:text-amber-500"
              )}
            >
              <FileText className="w-3 h-3" /> Boleto
            </button>
            <button 
              onClick={() => setPaymentMode('cartao')}
              className={cn(
                "px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all hover:scale-105 active:scale-95",
                paymentMode === 'cartao' 
                  ? "bg-white text-indigo-600 shadow-sm shadow-indigo-500/10 border border-indigo-100" 
                  : "text-gray-400 hover:text-indigo-600"
              )}
            >
              <CreditCard className="w-3 h-3" /> Cartão
            </button>
          </div>
        </div>

        <form onSubmit={gerarPagamento} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2 space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Valor da Ordem (Centavos)</label>
              <div className="relative">
                <Banknote className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  name="valor"
                  value={formData.valor}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#ff7f50]/10 outline-none transition-all font-bold text-[#ff7f50]"
                />
              </div>
              <p className="text-[10px] text-gray-400 px-1 mt-1 font-medium italic">{(formData.valor / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            </div>

            {paymentMode === 'pix' && (
              <div className="col-span-1 md:col-span-2 space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Identificação / Chave PIX</label>
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    required
                    name="pixKey"
                    value={formData.pixKey}
                    onChange={handleInputChange}
                    placeholder="E-mail, CPF ou Referência"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 outline-none transition-all font-medium"
                  />
                </div>
              </div>
            )}

            {paymentMode === 'cartao' && (
              <>
                <div className="col-span-1 md:col-span-2 space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Número do Cartão</label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      required
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="0000 0000 0000 0000"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2 space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Nome no Cartão</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      required
                      name="cardHolder"
                      value={formData.cardHolder}
                      onChange={handleInputChange}
                      placeholder="NOME COMO NO CARTÃO"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 outline-none transition-all font-medium uppercase"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Validade</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      required
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      placeholder="MM/AA"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">CVV</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      required
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="000"
                      maxLength={4}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                </div>
              </>
            )}

            {paymentMode === 'boleto' && (
              <div className="col-span-1 md:col-span-2 p-6 bg-[#ff7f50]/5 rounded-[2rem] border border-[#ff7f50]/10 flex items-start gap-4">
                <Info className="w-5 h-5 text-[#ff7f50] shrink-0 mt-0.5" />
                <p className="text-xs text-[#ff7f50] font-medium leading-relaxed">
                  O boleto será gerado com vencimento em 7 dias. Você poderá visualizá-lo e baixá-lo após clicar no botão abaixo.
                </p>
              </div>
            )}
          </div>

          {paymentMode === 'pix' && (
            <>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Instituição Bancária</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    name="nome_banco"
                    value={formData.nome_banco}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none appearance-none focus:ring-2 focus:ring-blue-500/10 transition-all font-bold"
                  >
                    {SUPPORTED_BANKS.map(bank => (
                      <option key={bank.id} value={bank.nome}>{bank.nome}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Agência</label>
                  <input
                    name="agencia"
                    value={formData.agencia}
                    onChange={handleInputChange}
                    placeholder="1234"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 outline-none transition-all font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Número da Conta</label>
                  <input
                    name="numero_conta"
                    value={formData.numero_conta}
                    onChange={handleInputChange}
                    placeholder="1234567890"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 outline-none transition-all font-medium"
                  />
                </div>
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Descrição do Pagamento</label>
            <div className="relative">
              <PlusCircle className="absolute left-4 top-4 w-4 h-4 text-gray-400" />
              <input
                name="descricao"
                value={formData.descricao}
                onChange={handleInputChange}
                placeholder="Ex: Smartphone Xiaomi Mi 11"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500/10 outline-none transition-all font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={cn(
              "w-full py-6 rounded-[1.5rem] flex items-center justify-center gap-3 font-black text-xl transition-all transform active:scale-[0.98] shadow-2xl",
              loading 
                ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                : paymentMode === 'pix'
                  ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-500/20"
                  : paymentMode === 'boleto'
                    ? "bg-amber-500 text-white hover:bg-amber-600 shadow-amber-500/20"
                    : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-500/20"
            )}
          >
            {loading ? (
              <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {paymentMode === 'pix' ? 'Gerar Chave PIX' : paymentMode === 'boleto' ? 'Emitir Boleto Bancário' : 'Finalizar Pagamento'}
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </motion.div>

      <div className="lg:col-span-5 flex flex-col gap-8">
        <AnimatePresence mode="wait">
          {qrCodeData ? (
            <motion.div
              key="pix-result"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-[2.5rem] p-10 border border-blue-100 shadow-[0_40px_80px_rgba(59,130,246,0.08)]"
            >
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                  <CheckCircle2 className="w-4 h-4" />
                  PIX Gerado
                </div>
                <h2 className="text-3xl font-black tracking-tight italic">Scan / Pague.</h2>
              </div>

              <div className="flex justify-center mb-10 p-8 bg-gray-50 rounded-[2rem] border border-gray-100 relative group overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <QRCodeSVG 
                  value={qrCodeData} 
                  size={280}
                  level="H"
                  includeMargin={false}
                  className="rounded-xl relative z-10"
                />
              </div>

              <div className="space-y-4">
                <div 
                  className="bg-gray-50 rounded-3xl p-6 border border-gray-100 flex items-center justify-between group cursor-pointer active:bg-gray-100 transition-all font-mono" 
                  onClick={() => copyToClipboard(qrCodeData)}
                >
                  <div className="truncate flex-1 mr-4">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">PCop & Cola</p>
                    <p className="text-xs text-gray-500 truncate bg-white px-3 py-2 rounded-xl">{qrCodeData}</p>
                  </div>
                  <div className={cn(
                    "flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm",
                    copied ? "bg-green-500 text-white shadow-green-200" : "bg-white text-[#ff7f50] border border-gray-200"
                  )}>
                    {copied ? <CheckCircle2 className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : boletoData ? (
            <motion.div
              key="boleto-result"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-[0_40px_80px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="bg-[#1e2a47] text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">
                  {boletoData.boleto.beneficiario.conta_bancaria.banco}
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Vencimento</p>
                  <p className="text-sm font-black text-red-500">{new Date(boletoData.boleto.vencimento).toLocaleDateString('pt-BR')}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-gray-100">
                    <FileText className="w-5 h-5 text-[#ff7f50]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-black tracking-tight italic">Boleto Bancário</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{boletoData.boleto.id_boleto}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Linha Digitável</p>
                    <div 
                      className="bg-white p-4 rounded-xl border border-gray-100 group cursor-pointer flex items-center justify-between"
                      onClick={() => copyToClipboard(boletoData.boleto.linha_digitavel)}
                    >
                      <p className="text-[10px] font-mono text-gray-500 leading-relaxed max-w-[200px]">{boletoData.boleto.linha_digitavel}</p>
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                        copied ? "bg-green-500 text-white" : "bg-gray-100 text-gray-400"
                      )}>
                        {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white rounded-xl border border-gray-100">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Valor Final</p>
                      <p className="text-lg font-black text-[#ff7f50]">
                         {(boletoData.boleto.valor / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </p>
                    </div>
                    <div className="p-4 bg-white rounded-xl border border-gray-100">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Status</p>
                      <p className="text-[10px] font-black text-orange-500 uppercase flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Pendente
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <a 
                  href={boletoData.boleto.url_boleto} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#1e2a47] text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-[#1e2a47]/20 hover:bg-[#2a3b63] transition-all"
                >
                  <Download className="w-4 h-4" />
                  PDF do Boleto
                </a>
                <button className="w-full py-4 bg-gray-50 text-gray-500 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-gray-100 hover:bg-gray-100 transition-all">
                  Enviar por E-mail
                </button>
              </div>
            </motion.div>
          ) : cardResponse ? (
            <motion.div
              key="card-result"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-[2.5rem] p-10 border border-green-100 shadow-[0_40px_80px_rgba(34,197,94,0.08)]"
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                  <CheckCircle2 className="w-4 h-4" />
                  Pagamento Autorizado
                </div>
                <h2 className="text-3xl font-black tracking-tight italic">Sucesso!</h2>
              </div>

              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 mb-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">ID Transação</span>
                    <span className="font-black text-[#1e2a47]">{cardResponse.transactionId}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">Cód. Autorização</span>
                    <span className="font-black text-[#1e2a47]">{cardResponse.details.authCode}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-4 border-t border-gray-100">
                    <span className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">Valor</span>
                    <span className="font-black text-[#ff7f50] text-lg">
                      {(cardResponse.details.valor / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => window.location.reload()}
                className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all"
              >
                Voltar ao Início
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="payment-summary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-sm overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-bl-[4rem] group-hover:scale-110 transition-transform" />
              
              <div className="relative z-10 mb-8">
                <h3 className="text-xl font-black text-[#1e2a47] uppercase tracking-tighter italic mb-2">Resumo da Ordem</h3>
                <p className="text-xs text-gray-400 font-medium">Confirme os dados antes de processar.</p>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between p-5 bg-gray-50 rounded-[1.5rem] border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-gray-100">
                      <ShoppingBag className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Total</p>
                      <p className="text-lg font-black text-[#ff7f50] mt-1 italic italic">{(formData.valor / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-[#1e2a47] rounded-[1.5rem] text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Pagamento Seguro</span>
                  </div>
                  <p className="text-xs text-blue-100 leading-relaxed font-medium">
                    Sua transação é protegida por criptografia de ponta a ponta e segue os padrões de segurança PCI-DSS.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Profile({ user }: { user: UserProfile }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100">
        <div className="bg-[#1e2a47] h-40 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 flex flex-wrap gap-4 p-8 pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <ShoppingBag key={i} className="w-12 h-12 text-white rotate-12" />
            ))}
          </div>
          <div className="absolute -bottom-16 left-12 p-1.5 bg-white rounded-[2rem] shadow-xl">
            <div className="w-32 h-32 bg-gray-100 rounded-[1.75rem] flex items-center justify-center text-[#1e2a47] font-black text-4xl italic">
              {user.nome.charAt(0)}
            </div>
          </div>
        </div>
        
        <div className="pt-20 p-12">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-black tracking-tight">{user.nome}</h1>
              <ShieldCheck className="w-6 h-6 text-[#ff7f50]" />
            </div>
            <p className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Conta Boutique Premium • ID: 483-371</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0 border border-gray-100 shadow-sm">
                  <Hash className="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">CPF Fiscal</p>
                  <p className="text-lg font-black text-gray-900 leading-none">{user.cpf}</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0 border border-gray-100 shadow-sm">
                  <User className="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Portador</p>
                  <p className="text-lg font-black text-gray-900 leading-none truncate max-w-[200px]">{user.email}</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0 border border-gray-100 shadow-sm">
                  <Phone className="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Telefone Celular</p>
                  <p className="text-lg font-black text-gray-900 leading-none">{user.telefone}</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0 border border-gray-100 shadow-sm">
                  <Calendar className="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Data de Registo</p>
                  <p className="text-lg font-black text-[#ff7f50] leading-none italic">20 / 04 / 2026</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-gray-100 flex gap-4">
            <button className="flex-1 bg-gray-900 text-white font-black py-5 rounded-2xl transition-all hover:bg-black active:scale-[0.98] uppercase text-xs tracking-widest">
              Editar Dados
            </button>
            <button className="flex-1 bg-[#ff7f50]/10 text-[#ff7f50] font-black py-5 rounded-2xl transition-all hover:bg-[#ff7f50]/20 border border-[#ff7f50]/20 uppercase text-xs tracking-widest">
              Segurança
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Support({ config }: { config: any }) {
  if (!config?.suporte?.habilitado) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-12 pb-20"
    >
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-black text-[#1e2a47] tracking-tight italic">Central de Ajuda.</h1>
        <p className="text-gray-400 font-medium max-w-2xl mx-auto">Como podemos ajudar você hoje? Explore nossos canais de atendimento e base de conhecimento.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {config.suporte.metodos.map((metodo: any) => {
          const Icon = metodo.tipo === 'email' ? Mail : 
                       metodo.tipo === 'whatsapp' ? MessageCircle :
                       metodo.tipo === 'chat' ? MessageSquare : LifeBuoy;
          
          return (
            <div key={metodo.tipo} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-[#1e2a47] mb-6 group-hover:bg-[#1e2a47] group-hover:text-white transition-colors">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-black text-lg text-gray-900 mb-2">{metodo.descricao}</h3>
              <p className="text-xs text-gray-400 font-medium mb-6">{metodo.horarios_atendimento}</p>
              
              {metodo.tipo === 'email' && (
                <a href={`mailto:${metodo.email_contato}`} className="text-sm font-black text-[#ff7f50] uppercase tracking-widest hover:underline">Enviar E-mail</a>
              )}
              {metodo.tipo === 'whatsapp' && (
                <a href={`https://wa.me/${metodo.numero_whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-sm font-black text-green-600 uppercase tracking-widest hover:underline">Abrir WhatsApp</a>
              )}
              {(metodo.tipo === 'chat' || metodo.tipo === 'ticket') && (
                <a href={metodo.url_chat || metodo.url_ticket} target="_blank" rel="noopener noreferrer" className="text-sm font-black text-[#1e2a47] uppercase tracking-widest hover:underline">Acessar Agora</a>
              )}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-12">
          <div className="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm">
             <h2 className="text-2xl font-black text-[#1e2a47] mb-8 italic flex items-center gap-3">
              <Info className="w-6 h-6 text-[#ff7f50]" />
              Dúvidas Frequentes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {config.suporte.base_respostas.map((faq: any) => (
                <div key={faq.id_resposta} className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <h4 className="font-black text-gray-900 mb-4">{faq.titulo}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.resposta_padrao}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-12">
           <div className="bg-[#1e2a47] rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
            <h2 className="text-2xl font-black mb-8 italic relative z-10 flex items-center gap-3">
              <Headphones className="w-6 h-6 text-[#ff7f50]" />
              Seu Histórico de Atendimento
            </h2>
            <div className="space-y-6 relative z-10">
              {config.suporte.historico_interacoes.map((ticket: any) => (
                <div key={ticket.id_ticket} className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest",
                          ticket.status === 'Aberto' ? "bg-green-500 text-white" : "bg-gray-500 text-white"
                        )}>
                          {ticket.status}
                        </span>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Protocolo: #{ticket.id_ticket}</span>
                      </div>
                      <h4 className="font-bold text-lg">{ticket.descricao_problema}</h4>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Aberto em</p>
                      <p className="text-sm font-medium">{new Date(ticket.data_abertura).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                  
                  {ticket.respostas.map((resp: any, idx: number) => (
                    <div key={idx} className="mt-6 pt-6 border-t border-white/10 flex gap-4">
                      <div className="w-10 h-10 bg-[#ff7f50] rounded-full flex items-center justify-center shrink-0">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-black text-[#ff7f50] uppercase tracking-widest mb-1">{resp.equipe_suporte} • Suporte Especializado</p>
                        <p className="text-sm opacity-80 leading-relaxed italic">"{resp.resposta}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Footer({ config }: { config: any }) {
  if (!config) return null;

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-12 mt-auto">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-[#1e2a47] rounded-lg flex items-center justify-center">
                <ShoppingBag className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight italic uppercase">{config.nome}</span>
            </div>
            <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-sm mb-8">
              {config.descricao}
            </p>
            <div className="flex items-center gap-4">
              {Array.isArray(config.redes_sociais) ? config.redes_sociais.map((social: any) => {
                const Icon = social.nome === 'Facebook' ? Facebook : Instagram;
                return (
                  <a key={social.nome} href={social.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#1e2a47] hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                );
              }) : Object.entries(config.redes_sociais || {}).map(([name, url]) => {
                const Icon = name === 'facebook' ? Facebook : Instagram;
                return (
                  <a key={name} href={url as string} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#1e2a47] hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.2em] mb-6">Ajuda & Suporte</h4>
            <div className="space-y-4">
              <Link to="/support" className="flex items-center gap-3 text-sm text-gray-500 hover:text-[#ff7f50] transition-colors">
                <LifeBuoy className="w-4 h-4 text-gray-300" /> Central de Ajuda
              </Link>
              <Link to="/support" className="flex items-center gap-3 text-sm text-gray-500 hover:text-[#ff7f50] transition-colors">
                <Tag className="w-4 h-4 text-gray-300" /> Meus Tickets
              </Link>
              <a href={`https://wa.me/${(config.suporte?.metodos?.find((m: any) => m.tipo === 'whatsapp')?.numero_whatsapp || "").replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-500 hover:text-green-600 transition-colors">
                <MessageCircle className="w-4 h-4 text-green-500" /> WhatsApp Oficial
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.2em] mb-6">Aplicativos</h4>
            <div className="space-y-3">
              <a href={config.links?.android || config.dominio?.app_android} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100 transition-all group">
                <Smartphone className="w-5 h-5 text-gray-400 group-hover:text-gray-900" />
                <div>
                  <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-none">Get it on</p>
                  <p className="text-xs font-black text-gray-900 mt-0.5">Google Play</p>
                </div>
              </a>
              <a href={config.links?.ios || config.dominio?.app_ios} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100 transition-all group">
                <Smartphone className="w-5 h-5 text-gray-400 group-hover:text-gray-900" />
                <div>
                  <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-none">Download on the</p>
                  <p className="text-xs font-black text-gray-900 mt-0.5">App Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex flex-col items-center md:items-start gap-1">
            <p>© 2026 {config.nome}. v{config.versao}. Todos os direitos reservados.</p>
            {config.data_lancamento && <p className="text-[8px] font-medium opacity-60">Lançamento: {config.data_lancamento}</p>}
          </div>
          <div className="flex gap-6">
            <a href={config.politica_privacidade?.url || config.politica_privacidade} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black text-[#1e2a47] uppercase tracking-[0.2em] italic hover:text-[#ff7f50] transition-colors">Privacidade</a>
            <a href={config.termos_uso?.url || config.termos_de_uso} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black text-[#1e2a47] uppercase tracking-[0.2em] italic hover:text-[#ff7f50] transition-colors">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
