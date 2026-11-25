<div align="center">

# NovaShop Checkout

<img src="./src/assets/capaNova.png" alt="Banner" width="100%" />

O **NovaShop Checkout** é uma aplicação web de finalização de compras que simula, no navegador, o fluxo de um e-commerce: revisão do carrinho, preenchimento dos dados fictícios do cartão, processamento e retorno de sucesso ou falha.

Projeto desenvolvido como atividade avaliativa da **SCtec**, utilizando React e práticas de organização de código, formulários e navegação entre páginas.

**Link do vídeo:** https://vimeo.com/1226420583?share=copy&fl=sv&fe=ci

</div>

<div align="center">
📖 Sobre a SCtec

A SCtec promove uma formação prática em desenvolvimento de software, com projetos que aplicam conceitos técnicos e práticas profissionais, como componentização, responsividade, acessibilidade, Git e GitHub.

## 🚀 Sobre o projeto

O NovaShop  apresenta um carrinho fixo com três produtos e permite que a pessoa usuária conclua uma compra simulada.

A aplicação permite:

Revisar os itens, quantidades, subtotais e total do pedido;<br>
Navegar do carrinho ao pagamento;<br>
Informar titular, número do cartão, validade e CVV fictícios;<br>
Validar o formulário com React Hook Form e Zod;<br>
Aceitar números de cartão com espaços ou hífens;<br>
Simular o processamento assíncrono da compra;<br>
Exibir uma tela de sucesso ou a mensagem **“Tentativa de Golpe”** para cartões com 16 dígitos iguais.<br>

Todo o fluxo é executado localmente no navegador. Não há back-end, persistência de dados ou integração com um serviço de pagamento.


## 🔄 Fluxo da aplicação

</div>

```text
Carrinho
   ↓
Pagamento
   ↓
Processamento da compra
   ├── Cartão válido → Sucesso
   └── 16 dígitos iguais → Falha: "Tentativa de Golpe"
```
<div align="center">
## 🏗 Arquitetura

O projeto separa páginas, componentes reutilizáveis, dados e regras de negócio.

| Local | Responsabilidade |
| --- | --- |
| `src/main.jsx` | Inicialização da aplicação React |
| `src/App.jsx` | Configuração das rotas |
| `src/pages/` | Telas de carrinho, pagamento, sucesso e falha |
| `src/components/` | Componentes reutilizáveis da interface |
| `src/data/produtos.js` | Array fixo de produtos do carrinho |
| `src/utils/pagamento.js` | Cálculos do pedido e regras de validação do cartão |
| `src/hooks/usePagamento.js` | Lógica reutilizável de processamento e navegação |
| `src/assets/styles/index.css` | Estilos responsivos da aplicação |

## ✅ Requisitos atendidos

### Carrinho e navegação

Carrinho fixo com três produtos, identificador, nome, preço e quantidade;<br>
Renderização de listas com `map()` e `key` estável;<br>
Exibição de preço unitário, quantidade, subtotal e total em reais;<br>
Navegação entre carrinho, pagamento, sucesso e falha com React Router.<br>

### Pagamento simulado

Formulário com React Hook Form e validação por Zod;<br>
Validação de titular, cartão com 16 dígitos, validade `MM/AA` e CVV de três dígitos;<br>
Normalização de espaços e hífens no número do cartão;<br>
Processamento assíncrono e bloqueio contra envios duplicados;<br>
Tela de falha com a mensagem **“Tentativa de Golpe”** para números com todos os dígitos iguais;<br>
Tela de sucesso para os demais cartões válidos.<br>

### Organização e interface

Componentes funcionais, JSX, props e custom hook;<br>
Código organizado em páginas, componentes, dados e utilitários;<br>
Interface responsiva, HTML semântico, labels e mensagens de erro acessíveis;<br>
Build de produção validado com `npm run build`.<br>

## 🛠 Tecnologias

React 18;<br>
React Router DOM;<br>
React Hook Form;<br>
Zod e `@hookform/resolvers`;<br>
Vite;<br>
JavaScript, JSX e CSS;<br>
Git e GitHub.<br>

## 🚀 Como executar

Clone o repositório após publicá-lo:

```bash
git clone <url-do-repositorio>
cd "Projeto Avaliativo SCtec - NovaShop"
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## 🧪 Roteiro de validação manual

1. Confirme os três produtos, subtotais e total na tela inicial.<br>
2. Selecione **Finalizar compra** e verifique o resumo na tela de pagamento.<br>
3. Envie o formulário vazio para conferir as mensagens de validação.<br>
4. Teste um cartão válido, como `1234 5678 9012 3456` ou `1234-5678-9012-3456`, e confirme a tela de sucesso.<br>
5. Teste `1111 1111 1111 1111` e confirme a tela de falha com a mensagem **“Tentativa de Golpe”**.<br>

## 🔮 Melhorias futuras

Integração com uma API para buscar produtos;<br>
Persistência do carrinho;<br>
Máscara visual para o número do cartão;<br>
Testes automatizados;<br>
Aplicação 100% desenvolvida (Home, produtos, compras, contatos, etc.)
Deploy da aplicação.<br>

</div>

<div align="center">

Desenvolvido por **Gabriel Carlos de Souza** para o projeto avaliativo da **SCtec**.

</div>
