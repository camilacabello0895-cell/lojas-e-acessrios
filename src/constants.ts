import { Bank, Product } from './types';

export const SUPPORTED_BANKS: Bank[] = [
  { id: 1, nome: "Banco do Brasil", codigo_banco: "001" },
  { id: 2, nome: "Bradesco", codigo_banco: "237" },
  { id: 3, nome: "Itaú", codigo_banco: "341" },
  { id: 4, nome: "Santander", codigo_banco: "033" },
  { id: 5, nome: "Caixa Econômica Federal", codigo_banco: "104" },
  { id: 6, nome: "XP Investimentos", codigo_banco: "292" },
  { id: 7, nome: "Banco Inter", codigo_banco: "077" }
];

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "001",
    nome: "Tênis Nike Air Max",
    descricao: "Tênis confortável e durável, ideal para corrida e uso diário. Design moderno e materiais de alta qualidade.",
    categoria: "Calçados",
    preco: 39990,
    quantidade_disponivel: 50,
    imagens: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800"
    ],
    caracteristicas: {
      cor: "Preto",
      tamanho: "42",
      material: "Malha, borracha e sintético"
    },
    envio: {
      peso: 500,
      dimensoes: {
        largura: 30,
        altura: 15,
        profundidade: 10
      },
      tempo_estimado_entrega: "5-7 dias úteis"
    },
    condicao: "Novo",
    data_cadastro: "2023-04-20",
    vendedor: {
      id: "vendedor_123",
      nome: "Loja Nike Online",
      telefone: "+55119987654321",
      email: "vendedor@nikeonline.com"
    }
  },
  {
    id: "002",
    nome: "Creme Anti-Idade Luminance",
    descricao: "Creme hidratante anti-idade, combate rugas e melhora a elasticidade da pele. Fórmula exclusiva com ingredientes naturais.",
    categoria: "Beleza",
    preco: 14990,
    quantidade_disponivel: 100,
    imagens: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800"
    ],
    caracteristicas: {
      "Volume": "50ml",
      "Tipo de Pele": "Todos os tipos",
      "Ingredientes": "Ácido Hialurônico, Aloe Vera, Vitaminas C e E"
    },
    envio: {
      peso: 200,
      dimensoes: {
        largura: 10,
        altura: 5,
        profundidade: 5
      },
      tempo_estimado_entrega: "3-5 dias úteis"
    },
    condicao: "Novo",
    data_cadastro: "2023-04-20",
    vendedor: {
      id: "vendedor_456",
      nome: "Loja Beleza Total",
      telefone: "+55119987654321",
      email: "vendedor@belezatotal.com",
      comissao_vendedor: 0.20
    },
    comissao_plataforma: {
      percentual_taxa: 0.10,
      descricao: "Taxa de venda da plataforma"
    },
    comissao_direitos_autorais: {
      percentual: 0.05,
      descricao: "Direitos autorais sobre a fórmula do produto"
    },
    valor_final: 17239 // Calculated: 149.90 + 10% (14.99) + 5% (7.50)
  }
];
