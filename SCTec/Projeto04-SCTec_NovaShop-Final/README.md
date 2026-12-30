<img src="./src/assets/img/capaProjeto" alt="Banner" width="100%" />

<div align="center">
  
# NovaShop

Loja virtual demonstrativa desenvolvida em React para demonstração acadêmica do Módulo 02 do SCTec.
O projeto apresenta um catálogo integrado a uma API local, busca de produtos, detalhes, carrinho compartilhado e checkout fictício. Nenhum pagamento real é processado e os dados do cartão não são armazenados, o objetivo é demonstrar em prática como aplicar os conhecimentos estudados em React, num case de aplicação real.

 Vídeo explicativo: https://vimeo.com/1241979984 </br>
 Trello: https://trello.com/b/AVDVzMK7/projeto-avaliativo-novashop </br>
 Vercel: https://novashopfinal.vercel.app/produtos </br>
  
</div>

<div align="center">

  ## Funcionalidades
  
</div>

<div align="center">
  
 Catálogo responsivo com busca por nome, categoria e descrição; </br>
 Cinco produtos exclusivos para cada estilo de vida (gamer, corporate e cotidiano); </br>
 Busca, estilo de vida, categoria e ordenação de preço sincronizados com a URL; busca com debounce; </br>
 Tema claro/escuro, com preferência salva no navegador e tema escuro como padrão; </br>
 Atalho flutuante do carrinho no canto inferior direito, com quantidade de itens e acesso em todas as páginas; </br>
 Abertura cinematográfica com carrossel automático de cinco vídeos Pexels, cenas por perfil e navegação manual; </br>
 Landing page com destaques em trilho horizontal e coleções por estilo de vida (gamer, corporate e cotidiano); </br>
 Interface disponível em português, inglês e espanhol pelo seletor de idioma; </br>
 Detalhes carregados por identificador a partir da API; </br>
 Carrinho compartilhado entre páginas, com quantidades limitadas ao estoque, remoção pelo card ou ao reduzir a quantidade a zero e opção   para limpar o carrinho; </br>
 Resumo do pedido e proteção da rota de pagamento quando o carrinho está vazio; </br>
 Checkout de demonstração com validação de titular, cartão, validade e CVV; </br>
 Simulação assíncrona de aprovação e recusa, mantendo o carrinho na falha e limpando-o no sucesso; </br>
 Estados de carregamento, erro, catálogo vazio, busca sem resultados e rota 404. </br>

</div>

<div align="center">

## Tecnologias

React 18, Vite, React Router DOM, React Hook Form, Zod, PropTypes, Material UI, CSS Modules, json-server, Vitest e React Testing Library.


A interface combina os tokens globais e regras responsivas em CSS com estilos isolados por CSS Modules nos componentes `Layout`, `ProdutoCard` e `ItemCarrinho`. Botões e controles de interação utilizam componentes do Material UI sem alterar a fonte dos dados do catálogo.
</div>

<div align="center">

## Pré-requisitos

</div>

- Node.js 20 ou superior;
- npm.

<div align="center">

## Instalação e execução

Instale as dependências:

</div>
  
```bash
npm install
```

<div align="center">

Inicie a API e a aplicação juntas, na raiz do projeto:

</div>

```bash
npm run dev
```

<div align="center">

O comando aguarda a API local estar disponível antes de iniciar o frontend; os dois processos são encerrados juntos com `Ctrl+C`. Abra o endereço exibido pelo Vite. Para executar os processos separadamente, use `npm run api` e `npm run dev:web`.

O carrinho e o idioma selecionado são restaurados após recarregar a aplicação. Uma compra aprovada limpa o carrinho; uma compra recusada mantém os itens. A tela de recusa oferece nova tentativa e retorno ao catálogo.

</div>

<div align="center">

### Publicação

No Vercel, a configuração em `vercel.json` executa `npm test` antes de `npm run build`, publica a pasta `dist` e encaminha rotas da aplicação React para `index.html`, permitindo recarregar páginas como `/produtos/1`.

Em desenvolvimento, o frontend usa o `json-server` local na porta 3001. No Vercel, a aplicação usa funções serverless em `/api/produtos` e `/api/produtos/:id`, que leem os produtos de `db.json`; não é necessário hospedar o `json-server` separadamente nem configurar `VITE_API_URL`. Se for usar outra API compatível, configure `VITE_API_URL` com a URL base dela nas variáveis de ambiente do projeto Vercel e faça um novo deploy.

Para publicar, importe este repositório no Vercel e mantenha os valores de build/output definidos em `vercel.json`. Depois do deploy, valide a listagem, um detalhe de produto, uma rota direta recarregada e os resultados de compra. O pagamento continua sendo apenas uma simulação no navegador.

</div>

<div align="center">

## Testes e build

</div>

```bash
npm test
npm run test:coverage
npm run build
```

<div align="center">

O relatório de cobertura é gerado em `coverage/` nos formatos texto e HTML.

Para servir localmente a versão gerada:

</div>

```bash
npm run preview
```
<div align="center">
 
## Estrutura principal

</div>

| Caminho | Responsabilidade |
| --- | --- |
| `db.json` | Produtos servidos pelo json-server |
| `src/App.jsx` | Rotas e proteção do pagamento |
| `src/contexts/CarrinhoContext.jsx` | Estado compartilhado, estoque e totais |
| `src/contexts/TemaContext.jsx` | Alternância e persistência dos temas claro/escuro |
| `src/services/produtos.js` | Requisições e validação da resposta da API |
| `src/pages/` | Catálogo, detalhes, carrinho, pagamento e resultados |
| `src/components/` | Layout, cards, resumo, carrossel cinematográfico e controles compartilhados |
| `src/hooks/useDebounce.js` | Debounce reutilizável para valores que atualizam filtros |
| `src/components/CinematicHero.jsx` | Carrossel com vídeos e capas carregados do Pexels |
| `src/utils/` | Busca, formatação monetária e cálculos testáveis |
| `src/assets/styles/index.css` | Tokens visuais, componentes e responsividade |

<div align="center">

O carrossel usa vídeos e capas remotas do Pexels para gameplay, escritório, smartwatch, criação em tablet e notebook. A transição automática percorre as cinco cenas em loop, com navegação manual pelas miniaturas, setas laterais e indicadores. A preferência do sistema por movimento reduzido reduz as animações visuais.

</div>

<div align="center">

## Projeto acadêmico

Desenvolvido para a atividade avaliativa da **SCtec** por Gabriel Carlos de Souza.

</div>


