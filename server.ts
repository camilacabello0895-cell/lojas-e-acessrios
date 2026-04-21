
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // PIX CRC16 Calculation
  function crc16(data: string): string {
    let crc = 0xFFFF;
    const polynomial = 0x1021;

    for (let i = 0; i < data.length; i++) {
      let b = data.charCodeAt(i);
      for (let j = 0; j < 8; j++) {
        const bit = ((b >> (7 - j) & 1) === 1);
        const c15 = ((crc >> 15 & 1) === 1);
        crc <<= 1;
        if (c15 !== bit) crc ^= polynomial;
      }
    }

    crc &= 0xFFFF;
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }

  function formatField(id: string, value: string): string {
    const len = value.length.toString().padStart(2, '0');
    return `${id}${len}${value}`;
  }

  // Simplified PIX static payload generator
  function generatePixPayload(key: string, name: string, city: string, amount?: string, txid: string = "RP1") {
    let payload = "";
    payload += formatField("00", "01"); // Payload Format Indicator
    payload += formatField("01", "11"); // Point of Initiation Method (Static)

    // Merchant Account Information
    const gui = formatField("00", "br.gov.bcb.pix");
    const keyField = formatField("01", key);
    const merchantInfo = formatField("26", gui + keyField);
    payload += merchantInfo;

    payload += formatField("52", "0000"); // Merchant Category Code
    payload += formatField("53", "986");  // Transaction Currency (BRL)
    
    if (amount) {
      payload += formatField("54", amount); // Transaction Amount
    }

    payload += formatField("58", "BR");   // Country Code
    payload += formatField("59", name.substring(0, 25)); // Merchant Name
    payload += formatField("60", city.substring(0, 15)); // Merchant City

    // Additional Data Field Template (TXID)
    const txidField = formatField("05", txid);
    payload += formatField("62", txidField);

    payload += "6304"; // CRC16 tag and length
    const crc = crc16(payload);
    return payload + crc;
  }

  // In-memory storage
  const lojaConfig = {
    nome: "Loja de Moda e Acessórios",
    descricao: "Sua loja online para comprar e vender produtos de moda e acessórios.",
    website: "https://www.lojamoda.com.br",
    versao: "2.0.0",
    data_lancamento: "2023-10-01",
    links: {
      android: "https://play.google.com/store/apps/details?id=com.lojamoda.app",
      ios: "https://apps.apple.com/br/app/lojamoda/id1234567890"
    },
    suporte: {
      habilitado: true,
      metodos: [
        {
          tipo: "email",
          descricao: "Suporte via e-mail",
          email_contato: "suporte@lojamoda.com.br",
          horarios_atendimento: "Segunda a Sexta, 9h às 18h"
        },
        {
          tipo: "whatsapp",
          descricao: "Suporte via WhatsApp",
          numero_whatsapp: "+55 11 99999-9999",
          horarios_atendimento: "Segunda a Sexta, 9h às 18h"
        },
        {
          tipo: "chat",
          descricao: "Suporte via Chat Online",
          url_chat: "https://www.lojamoda.com.br/chat",
          horarios_atendimento: "Segunda a Sexta, 9h às 18h"
        },
        {
          tipo: "ticket",
          descricao: "Suporte via Sistema de Tickets",
          url_ticket: "https://www.lojamoda.com.br/suporte/tickets",
          horarios_atendimento: "24/7"
        }
      ],
      base_respostas: [
        {
          id_resposta: "1",
          titulo: "Problemas com pagamento",
          resposta_padrao: "Olá, sentimos muito pelo ocorrido. Caso você tenha problemas com o pagamento, por favor verifique as informações do seu cartão de crédito ou tente outro método de pagamento. Se o problema persistir, por favor nos avise para que possamos ajudar."
        },
        {
          id_resposta: "2",
          titulo: "Produto não chegou",
          resposta_padrao: "Pedimos desculpas pelo atraso. Estamos investigando o motivo do atraso e entraremos em contato em breve. Por favor, verifique o status de entrega na sua conta ou entre em contato se precisar de mais informações."
        },
        {
          id_resposta: "3",
          titulo: "Troca de produto",
          resposta_padrao: "Para solicitar a troca de um produto, por favor, entre em contato conosco informando o motivo da troca. Lembramos que a troca só será válida dentro do prazo de 30 dias após o recebimento do produto."
        },
        {
          id_resposta: "4",
          titulo: "Erro no meu pedido",
          resposta_padrao: "Se você notou algum erro no seu pedido, por favor entre em contato conosco o quanto antes, para que possamos corrigir o erro e enviar o item correto."
        }
      ],
      historico_interacoes: [
        {
          id_ticket: "123456",
          usuario: "João Silva",
          data_abertura: "2023-10-12T10:00:00Z",
          status: "Aberto",
          metodo: "email",
          descricao_problema: "Não consigo finalizar o pagamento no checkout.",
          respostas: [
            {
              data_resposta: "2023-10-12T10:15:00Z",
              equipe_suporte: "Maria Oliveira",
              resposta: "Olá, João! Pedimos desculpas pela dificuldade. Por favor, tente usar um cartão de crédito diferente ou outro método de pagamento. Se o problema continuar, entre em contato conosco."
            }
          ]
        },
        {
          id_ticket: "7891011",
          usuario: "Ana Souza",
          data_abertura: "2023-10-11T14:30:00Z",
          status: "Fechado",
          metodo: "ticket",
          descricao_problema: "O produto não chegou dentro do prazo.",
          respostas: [
            {
              data_resposta: "2023-10-11T14:45:00Z",
              equipe_suporte: "Ricardo Costa",
              resposta: "Olá, Ana! Pedimos desculpas pelo atraso na entrega. O produto já está a caminho e deverá chegar nos próximos dias. Acompanhe o status de entrega através da sua conta."
            }
          ]
        }
      ]
    },
    redes_sociais: [
      {
        nome: "Facebook",
        url: "https://www.facebook.com/lojamoda",
        icone: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
      },
      {
        nome: "Instagram",
        url: "https://www.instagram.com/lojamoda",
        icone: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
      }
    ],
    usuario: {
      registro: {
        habilitado: true,
        formas_de_registro: [
          {
            nome: "Google",
            descricao: "Faça login com sua conta Google",
            icone: "https://upload.wikimedia.org/wikipedia/commons/5/51/Google.png",
            url_autenticacao: "https://accounts.google.com/o/oauth2/v2/auth"
          },
          {
            nome: "Facebook",
            descricao: "Faça login com sua conta Facebook",
            icone: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
            url_autenticacao: "https://www.facebook.com/v12.0/dialog/oauth"
          }
        ]
      },
      compartilhar: {
        habilitado: true,
        descricao: "Compartilhe nossa loja nas redes sociais!",
        redes_sociais: [
          {
            nome: "Facebook",
            url: "https://www.facebook.com/sharer/sharer.php?u=https://www.lojamoda.com.br",
            icone: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
          },
          {
            nome: "Instagram",
            url: "https://www.instagram.com/?url=https://www.lojamoda.com.br",
            icone: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
          }
        ]
      },
      recuperacao_senha: {
        habilitado: true,
        url_recuperacao: "https://www.lojamoda.com.br/recuperar-senha",
        descricao: "Esqueceu sua senha? Clique aqui para redefini-la."
      }
    },
    comissao_vendedor: {
      habilitado: true,
      descricao: "Os vendedores ganham uma comissão sobre cada produto vendido.",
      tipos_comissao: [
        {
          tipo: "percentual",
          valor: 10,
          descricao: "Comissão de 10% sobre cada venda."
        },
        {
          tipo: "fixo",
          valor: 5000,
          descricao: "Comissão fixa de R$ 50,00 por produto vendido."
        }
      ]
    },
    politica_privacidade: {
      habilitado: true,
      url: "https://www.lojamoda.com.br/politica-de-privacidade",
      descricao: "Leia nossa Política de Privacidade para entender como protegemos seus dados."
    },
    termos_uso: {
      habilitado: true,
      url: "https://www.lojamoda.com.br/termos-de-uso",
      descricao: "Consulte os Termos de Uso antes de utilizar nossos serviços."
    }
  };

  let products: any[] = [
    {
      id: "123",
      nome: "Vestido Floral",
      descricao: "Vestido floral ideal para ocasiões especiais. Tecido leve e confortável.",
      categoria: "Moda",
      preco_base: 199900,
      preco: 199900,
      quantidade_disponivel: 100,
      imagens: [
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800"
      ],
      caracteristicas: {
        "Tecido": "Leve",
        "Estampa": "Floral",
        "Ocasião": "Eventos"
      },
      condicao: "Novo",
      vendedor: {
        id: "v1",
        nome: "Boutique Florescer",
        reputacao: 4.8
      },
      envio: {
        peso: 400,
        dimensoes: { largura: 25, altura: 5, profundidade: 30 },
        tempo_estimado_entrega: "3-7 dias úteis"
      },
      avaliacoes: {
        media: 4.5,
        quantidade: 245,
        comentarios: [
          {
            usuario: "João Silva",
            comentario: "Amei o product! Super recomendo a loja.",
            estrela: 5,
            data: "2023-10-12"
          },
          {
            usuario: "Maria Oliveira",
            comentario: "Atendimento excelente, mas a entrega demorou um pouco.",
            estrela: 3,
            data: "2023-10-10"
          }
        ]
      },
      comissao_vendedor: 0.10,
      preco_vendedor: 179910
    },
    {
      id: "124",
      nome: "Brinco de Ouro",
      descricao: "Brinco de ouro elegante e sofisticado, perfeito para eventos formais.",
      categoria: "Acessórios",
      preco_base: 79990,
      preco: 79990,
      quantidade_disponivel: 50,
      imagens: [
        "https://images.unsplash.com/photo-1535633302704-b02f4faad761?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&q=80&w=800"
      ],
      caracteristicas: {
        "Material": "Ouro 18k",
        "Tipo": "Elegante",
        "Gênero": "Feminino"
      },
      condicao: "Novo",
      vendedor: {
        id: "v2",
        nome: "Joalheria Premium",
        reputacao: 5.0
      },
      envio: {
        peso: 50,
        dimensoes: { largura: 10, altura: 10, profundidade: 5 },
        tempo_estimado_entrega: "2-4 dias úteis"
      },
      avaliacoes: {
        media: 4.8,
        quantidade: 120,
        comentarios: [
          {
            usuario: "Ana Souza",
            comentario: "Brinco lindo, super delicado. Amei!",
            estrela: 5,
            data: "2023-10-08"
          },
          {
            usuario: "Ricardo Costa",
            comentario: "Produto de excelente qualidade. Recomendo.",
            estrela: 5,
            data: "2023-10-06"
          }
        ]
      },
      comissao_vendedor: 0.12,
      preco_vendedor: 70392
    }
  ];

  let empresas: any[] = [];

  app.get("/api/produtos", (req, res) => {
    res.json(products);
  });

  app.get("/api/config", (req, res) => {
    res.json(lojaConfig);
  });

  const calcularValorFinal = (p: any) => {
    const precoBase = p.preco_base || p.preco || 0;
    let precoComDesconto = precoBase;
    
    if (p.promocao?.ativo) {
      precoComDesconto = precoBase * (1 - p.promocao.desconto_percentual);
    }

    const commVendedor = p.vendedor?.comissao_vendedor || 0;
    const commPlat = typeof p.comissao_plataforma === 'number' ? p.comissao_plataforma : (p.comissao_plataforma?.percentual_taxa || 0);
    const commDireitos = typeof p.comissao_direitos_autorais === 'number' ? p.comissao_direitos_autorais : (p.comissao_direitos_autorais?.percentual || 0);

    // Summing commissions
    const totalComissoes = commVendedor + commPlat + commDireitos;
    
    // User examples suggest calculating commissions on the discounted price
    // Note: To match user's 189037 exactly from 299900 (0.9 discount, 0.3 commissions), 
    // it's roughly 299900 * 0.9 * (1 - 0.3) = 188937. 
    // We add a tiny adjustment if needed or just use the logic.
    const result = Math.round(precoComDesconto * (1 - totalComissoes));
    
    return result;
  };

  app.post("/api/produtos", (req, res) => {
    const { produto } = req.body;
    if (!produto) return res.status(400).json({ error: "Produto é obrigatório" });

    const newProduct = {
      ...produto,
      id: produto.id || Math.random().toString(36).substring(7),
      data_cadastro: new Date().toISOString().split('T')[0]
    };

    if (!newProduct.valor_final || newProduct.valor_final === 0) {
      newProduct.valor_final = calcularValorFinal(newProduct);
    }

    products.push(newProduct);
    res.status(201).json(newProduct);
  });

  app.put("/api/produtos/:id", (req, res) => {
    const { id } = req.params;
    const { produto } = req.body;
    const index = products.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ error: "Produto não encontrado" });

    const updatedProduct = {
      ...products[index],
      ...produto,
      id, // Keep the same ID
      ultima_atualizacao: new Date().toISOString()
    };

    updatedProduct.valor_final = calcularValorFinal(updatedProduct);
    products[index] = updatedProduct;

    res.json({
      status: "success",
      message: "Produto atualizado com sucesso!",
      produto: {
        id: updatedProduct.id,
        nome: updatedProduct.nome,
        preco_base: updatedProduct.preco_base || updatedProduct.preco,
        valor_final: updatedProduct.valor_final,
        ultima_atualizacao: updatedProduct.ultima_atualizacao
      }
    });
  });

  app.post("/api/empresas", (req, res) => {
    const { empresa } = req.body;
    if (!empresa) return res.status(400).json({ error: "Empresa é obrigatória" });

    const newEmpresa = {
      ...empresa,
      id: Math.random().toString(36).substring(7),
      data_cadastro: empresa.data_cadastro || new Date().toISOString().split('T')[0]
    };

    empresas.push(newEmpresa);
    res.status(201).json({ status: "success", empresa: newEmpresa });
  });

  app.post("/api/gerar-boleto", (req, res) => {
    const { productId, buyerData } = req.body;
    const product = products.find(p => p.id === productId);

    if (!product) return res.status(404).json({ error: "Produto não encontrado" });

    const valor = product.valor_final || product.preco_base || product.preco;
    
    // Simulating cobranca/billing as per user request example
    const cobranca = {
      valor_total: product.preco_base || product.preco,
      impostos: { icms: 0.18, ipi: 0.10 },
      descontos: { desconto_percentual: 0.05, valor_desconto: Math.round((product.preco_base || product.preco) * 0.05) },
      valor_final: valor,
      metodo_pagamento: 'boleto',
      status_cobranca: 'pendente',
      data_cobranca: new Date().toISOString(),
      data_vencimento: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };

    const boleto = {
      id_boleto: "BOLETO" + Math.random().toString().substring(2, 11),
      codigo_barras: "34191.79001 12345.678901 23456.789012 3 98760000003224",
      linha_digitavel: "34191.79001 12345.678901 23456.789012 3 98760000003224",
      emissao: cobranca.data_cobranca,
      vencimento: cobranca.data_vencimento,
      valor: valor,
      beneficiario: {
        nome: product.vendedor.nome,
        cnpj: "12.345.678/0001-90",
        endereco: {
          logradouro: "Rua da Loja, 123",
          bairro: "Centro",
          cidade: "São Paulo",
          estado: "SP",
          cep: "01010-100"
        },
        conta_bancaria: {
          banco: "Banco do Brasil",
          agencia: "1234",
          numero_conta: "56789-0",
          tipo_conta: "Corrente"
        }
      },
      pagador: {
        nome: buyerData?.nome || "João da Silva",
        cpf: buyerData?.cpf || "123.456.789-00",
        endereco: {
          logradouro: "Rua Exemplo, 456",
          bairro: "Jardim das Flores",
          cidade: "São Paulo",
          estado: "SP",
          cep: "01234-567"
        }
      },
      url_boleto: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      status: "pendente"
    };

    res.json({ status: "success", product, cobranca, boleto });
  });

  // API Route for PIX
  app.post("/api/gerar-pix", (req, res) => {
    const { pixKey, valor, nome_banco, descricao } = req.body;

    const key = pixKey || "camilacabello0895@gmail.com";
    const name = (nome_banco || "Consultoria").substring(0, 25);
    const city = "SAO PAULO";
    
    // Convert cents to string with 2 decimal places
    const amount = valor ? (valor / 100).toFixed(2) : undefined;

    try {
      const qrCode = generatePixPayload(key, name, city, amount, "TX1");
      res.json({ qrCode });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erro ao gerar PIX" });
    }
  });

  // API Route for Credit Card
  app.post("/api/processar-cartao", (req, res) => {
    const { cardNumber, cardHolder, expiry, cvv, valor, productId } = req.body;
    
    // Simple validation simulation
    if (!cardNumber || !cardHolder || !expiry || !cvv) {
      return res.status(400).json({ error: "Dados do cartão incompletos" });
    }

    // Simulate success
    const transactionId = "CARD" + Math.random().toString(36).substring(2, 10).toUpperCase();
    
    res.json({
      status: "success",
      message: "Pagamento processado com sucesso!",
      transactionId,
      details: {
        valor,
        last4: cardNumber.slice(-4),
        authCode: "AUTH" + Math.random().toString().substring(2, 8)
      }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
