import { describe, expect, it } from 'vitest';
import { adicionarProduto, alterarQuantidadeProduto, removerProduto } from './carrinho';
import {
  calcularTotal,
  filtrarPorCategoria,
  filtrarPorPerfil,
  filtrarProdutos,
  formatarMoeda,
  ordenarPorPreco,
} from './produtos';
import { isRepeatedCardNumber } from './pagamento';

const produtos = [
  {
    id: 1,
    nome: 'Fone Pulse',
    descricao: 'Fone bluetooth sem fio',
    preco: 199.9,
    categoria: 'Áudio',
    imagem: '/fone.jpg',
    estoque: 4,
    quantidade: 2,
  },
  {
    id: 2,
    nome: 'Teclado Atlas',
    descricao: 'Teclado mecânico',
    preco: 349.9,
    categoria: 'Acessórios',
    imagem: '/teclado.jpg',
    estoque: 2,
    quantidade: 1,
  },
];

describe('formatarMoeda', () => {
  it('formata valores como reais brasileiros', () => {
    expect(formatarMoeda(1234.56)).toBe('R$\u00a01.234,56');
  });

  it('formata zero sem produzir valores ausentes', () => {
    expect(formatarMoeda(0)).toBe('R$\u00a00,00');
  });

  it('mantém BRL com separadores localizados em inglês e espanhol', () => {
    expect(formatarMoeda(199.9, 'en')).toContain('R$');
    expect(formatarMoeda(199.9, 'es')).toContain('BRL');
  });
});

describe('calcularTotal', () => {
  it('soma preço vezes quantidade para todos os itens', () => {
    expect(calcularTotal(produtos)).toBeCloseTo(749.7);
  });

  it('retorna zero para um carrinho vazio', () => {
    expect(calcularTotal([])).toBe(0);
  });
});

describe('filtrarProdutos', () => {
  it('busca por nome sem diferenciar maiúsculas', () => {
    expect(filtrarProdutos(produtos, 'PULSE')).toEqual([produtos[0]]);
  });

  it('retorna lista vazia quando não há correspondência', () => {
    expect(filtrarProdutos(produtos, 'câmera')).toEqual([]);
  });
});

describe('filtrarPorPerfil', () => {
  const lifestyleProducts = [
    { ...produtos[0], perfis: ['everyday'] },
    { ...produtos[1], perfis: ['corporate'] },
    { id: 3, perfis: ['gamer'] },
  ];

  it('retorna somente produtos do perfil selecionado', () => {
    expect(filtrarPorPerfil(lifestyleProducts, 'corporate')).toEqual([lifestyleProducts[1]]);
  });

  it('retorna todos os produtos para todos os estilos', () => {
    expect(filtrarPorPerfil(lifestyleProducts, 'all')).toEqual(lifestyleProducts);
  });
});

describe('filtros e ordenação do catálogo', () => {
  it('filtra produtos por categoria e retorna todos sem filtro', () => {
    expect(filtrarPorCategoria(produtos, 'Áudio')).toEqual([produtos[0]]);
    expect(filtrarPorCategoria(produtos, 'all')).toEqual(produtos);
  });

  it('ordena por preço sem alterar a lista original e ignora a ordenação padrão', () => {
    expect(ordenarPorPreco(produtos, 'price-asc')).toEqual([produtos[0], produtos[1]]);
    expect(ordenarPorPreco(produtos, 'price-desc')).toEqual([produtos[1], produtos[0]]);
    expect(ordenarPorPreco(produtos)).toBe(produtos);
    expect(produtos[0].id).toBe(1);
  });
});

describe('isRepeatedCardNumber', () => {
  it('reconhece os 16 dígitos iguais usados na simulação', () => {
    expect(isRepeatedCardNumber('1111111111111111')).toBe(true);
  });

  it('não classifica um cartão fictício regular como tentativa de golpe', () => {
    expect(isRepeatedCardNumber('1234567890123456')).toBe(false);
  });
});

describe('regras do carrinho', () => {
  it('adiciona e incrementa sem ultrapassar o estoque', () => {
    const umaUnidade = adicionarProduto([], produtos[0]);
    const duasUnidades = adicionarProduto(umaUnidade, produtos[0], 3);

    expect(duasUnidades[0].quantidade).toBe(4);
  });

  it('não adiciona quando não há estoque ou quantidade válida', () => {
    expect(adicionarProduto([], { ...produtos[0], estoque: 0 })).toEqual([]);
    expect(adicionarProduto([], produtos[0], 0)).toEqual([]);
  });

  it('remove o item ao reduzir a quantidade a zero', () => {
    expect(alterarQuantidadeProduto([produtos[0]], 1, 0)).toEqual([]);
  });

  it('respeita limite de estoque ao alterar quantidade', () => {
    expect(alterarQuantidadeProduto([produtos[0]], 1, 8)[0].quantidade).toBe(4);
  });

  it('remove o produto solicitado do carrinho', () => {
    expect(removerProduto(produtos, 1)).toEqual([produtos[1]]);
  });
});
