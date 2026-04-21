
export interface Seller {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  comissao_vendedor?: number;
  empresa_id?: string;
}

export interface Product {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  preco: number; // in cents (legacy)
  preco_base?: number; // in cents (new version)
  quantidade_disponivel: number;
  imagens: string[];
  caracteristicas: Record<string, string>;
  envio: {
    peso: number;
    dimensoes: {
      largura: number;
      altura: number;
      profundidade: number;
    };
    tempo_estimado_entrega: string;
  };
  condicao: string;
  data_cadastro: string;
  vendedor: Seller;
  comissao_plataforma?: number | {
    percentual_taxa: number;
    descricao: string;
  };
  comissao_direitos_autorais?: number | {
    percentual: number;
    descricao: string;
  };
  valor_final?: number;
  ultima_atualizacao?: string;
  promocao?: {
    ativo: boolean;
    desconto_percentual: number;
    nova_data_final: string;
  };
}

export interface Empresa {
  id?: string;
  nome: string;
  cnpj: string;
  endereco: {
    logradouro: string;
    numero: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
  };
  telefone: string;
  email: string;
  site?: string;
  descricao?: string;
  data_cadastro: string;
  responsavel: {
    nome: string;
    telefone: string;
    email: string;
  };
}

export interface Bank {
  id: number;
  nome: string;
  codigo_banco: string;
}

export interface UserProfile {
  email: string;
  senha?: string;
  cpf: string;
  nome: string;
  data_nascimento: string;
  telefone: string;
}

export interface PixPaymentRequest {
  pixKey: string;
  valor: number; // in cents
  descricao: string;
  nome_banco: string;
  numero_conta: string;
  agencia: string;
  tipo_conta: string;
  tipo_transacao: string;
  data_vencimento: string;
  cep: string;
}

export interface Boleto {
  id_boleto: string;
  codigo_barras: string;
  linha_digitavel: string;
  emissao: string;
  vencimento: string;
  valor: number;
  beneficiario: {
    nome: string;
    cnpj: string;
    endereco: {
      logradouro: string;
      bairro: string;
      cidade: string;
      estado: string;
      cep: string;
    };
    conta_bancaria: {
      banco: string;
      agencia: string;
      numero_conta: string;
      tipo_conta: string;
    };
  };
  pagador: {
    nome: string;
    cpf: string;
    endereco: {
      logradouro: string;
      bairro: string;
      cidade: string;
      estado: string;
      cep: string;
    };
  };
  url_boleto: string;
  status: 'pendente' | 'pago';
}

export interface Cobranca {
  valor_total: number;
  impostos: {
    icms: number;
    ipi: number;
  };
  descontos: {
    desconto_percentual: number;
    valor_desconto: number;
  };
  valor_final: number;
  metodo_pagamento: 'pix' | 'boleto' | 'cartao';
  status_cobranca: 'pendente' | 'pago' | 'cancelado';
  data_cobranca: string;
  data_vencimento: string;
}
