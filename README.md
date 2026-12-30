# Veste Bem — Loja de roupas demonstrativa

Exemplo de vitrine/catálogo fictício de roupas criado para portfólio, usando apenas **HTML, CSS e JavaScript puros**.

> **Aviso:** a loja, os produtos, os preços e o estoque são fictícios. Nenhuma compra é realizada neste projeto. O número de WhatsApp é um placeholder (`5500000000000`) e deve ser substituído antes de qualquer uso real.

## O que o projeto demonstra

- Catálogo com 12 produtos fictícios de roupas;
- Busca por nome, categoria e descrição, com suporte a termos com ou sem acento;
- Filtro por categoria: camisetas, calças, vestidos e moletons;
- Filtro por tamanho: P, M, G e GG;
- Ordenação por destaques, menor preço, maior preço e nome;
- Seleção de tamanho em cada produto;
- Carrinho demonstrativo com:
  - adição e remoção de itens;
  - aumento e diminuição de quantidade;
  - separação do mesmo produto por tamanho;
  - contagem de itens;
  - subtotal e total formatados em real brasileiro;
  - botão para esvaziar o carrinho;
- Geração de uma mensagem de pedido para WhatsApp a partir dos itens do carrinho;
- Layout responsivo para celulares, tablets e computadores;
- Acessibilidade com HTML semântico, rótulos, foco visível e mensagens para leitores de tela;
- Nenhuma dependência externa: sem frameworks, bibliotecas, fontes externas ou imagens externas;
- Produtos representados por cores, formas em CSS e ilustrações em SVG inline/geradas pelo JavaScript.

## Estrutura do projeto

```text
exemplo-loja-roupas/
├── index.html   # Estrutura e conteúdo da página
├── style.css    # Layout, responsividade e identidade visual
├── script.js    # Produtos, busca, filtros, ordenação e carrinho
└── README.md    # Documentação do exemplo
```

São somente esses quatro arquivos. Não há etapa de build nem pacotes para instalar.

## Como executar

### Opção 1: abrir diretamente

Abra o arquivo `index.html` em um navegador moderno.

### Opção 2: servidor local simples

Na pasta do projeto, execute um dos comandos abaixo, conforme o que estiver disponível no computador.

Com Python 3:

```bash
python3 -m http.server 8000
```

Depois, acesse:

```text
http://localhost:8000
```

Com Node.js, se o pacote `serve` já estiver disponível no ambiente:

```bash
npx serve .
```

O projeto em si não depende de Python, Node.js ou de qualquer pacote; essas são apenas formas opcionais de servir os arquivos estáticos localmente.

## Como usar a demonstração

1. Use o campo **Buscar produto** para procurar por termos como `camiseta`, `vestido` ou `moletom`.
2. Combine a busca com os filtros de **categoria** e **tamanho**.
3. Altere **Ordenar por** para ver os produtos por preço ou nome.
4. Em cada cartão, escolha o tamanho desejado.
5. Clique em **Adicionar** para colocar o item no carrinho.
6. Na seção do carrinho, ajuste as quantidades ou remova itens.
7. Confira o total demonstrativo.
8. Clique em **Enviar pedido pelo WhatsApp** para abrir o link gerado com a mensagem do pedido.

Como o número é `5500000000000`, o link final não representa uma loja real. Ele existe apenas para demonstrar como a mensagem seria montada.

## Personalização

### Produtos

Os produtos ficam no array `products`, no início de `script.js`. Cada item possui:

| Campo | Descrição |
| --- | --- |
| `id` | Identificador único do produto |
| `name` | Nome exibido no catálogo |
| `category` | `camisetas`, `calcas`, `vestidos` ou `moletons` |
| `description` | Texto curto do cartão |
| `price` | Preço numérico, por exemplo `69.9` |
| `sizes` | Tamanhos disponíveis |
| `color` | Cor principal da ilustração da peça |
| `visualBg` | Cor de fundo do cartão |
| `visualSoft` | Cor suave usada no gradiente do cartão |
| `badge` | Selo exibido sobre a ilustração |

Para adicionar uma peça, copie um objeto existente, altere os valores e garanta que o `id` seja único.

### Categorias

Os nomes exibidos das categorias ficam em `categoryLabels`, também em `script.js`. Se uma nova categoria for criada, também será necessário:

1. adicionar a opção correspondente no filtro em `index.html`;
2. adicionar o rótulo em `categoryLabels`;
3. adicionar uma forma em `garmentPaths`, para a ilustração SVG da nova categoria.

### Número de WhatsApp

O número fica na constante `WHATSAPP_NUMBER`, no início de `script.js`:

```js
const WHATSAPP_NUMBER = "5500000000000";
```

Para transformar o exemplo em uma loja real, substitua o placeholder pelo número comercial no formato internacional, somente com dígitos: código do país + DDD + número. Também atualize o texto do placeholder exibido no resumo do carrinho em `index.html`.

### Cores e identidade visual

As principais cores estão nas variáveis CSS no início de `style.css`, dentro de `:root`. Alterar variáveis como `--brand`, `--accent`, `--bg` e `--text` muda a identidade visual sem precisar revisar o arquivo inteiro.

### Nome da loja

O nome fictício **Veste Bem** aparece em `index.html` no título, no cabeçalho, no rodapé e nos textos de acessibilidade. A mensagem gerada para WhatsApp também cita esse nome em `script.js`.

## Acessibilidade

O exemplo inclui:

- link para pular diretamente ao catálogo;
- estrutura semântica com `header`, `nav`, `main`, `section`, `article`, `aside` e `footer`;
- `label` associado a todos os campos de busca, filtro, ordenação e tamanho;
- botões com nomes acessíveis claros;
- contador e resumo do carrinho atualizados para tecnologias assistivas;
- região de status para confirmar itens adicionados e outras ações;
- foco visível para navegação por teclado;
- contraste pensado para leitura em fundos claros e escuros;
- respeito à preferência `prefers-reduced-motion`;
- mensagem alternativa quando o JavaScript está desativado.

## Responsividade

O layout usa CSS Grid e media queries:

- em telas grandes, o catálogo exibe quatro produtos por linha;
- em telas intermediárias, passa para três produtos por linha;
- em celulares, exibe dois produtos por linha e reorganiza filtros e carrinho;
- em telas muito estreitas, os produtos ficam em uma única coluna.

## Limitações da demonstração

Este é um exemplo de front-end para portfólio. Ele intencionalmente **não** possui:

- backend ou banco de dados;
- cadastro e login de clientes;
- estoque real ou reserva de produtos;
- cálculo de frete;
- cupons de desconto;
- pagamento online;
- persistência do carrinho após recarregar a página;
- painel administrativo;
- envio automático de mensagens.

O botão de WhatsApp apenas monta um link `wa.me` com o texto do pedido. A confirmação de disponibilidade, pagamento e entrega precisaria ser feita fora desta página em um cenário real.

## Ideias de evolução

Possíveis próximos passos para transformar a vitrine em um projeto maior:

- persistir o carrinho com `localStorage`;
- adicionar página de detalhes de cada produto;
- incluir fotos reais otimizadas e textos alternativos descritivos;
- criar filtros por cor e faixa de preço;
- integrar um catálogo vindo de uma API;
- calcular frete por CEP;
- adicionar cupons e promoções;
- conectar um meio de pagamento;
- criar testes automatizados para filtros e cálculo do carrinho.

## Tecnologias

- HTML5;
- CSS3, com variáveis, Grid, Flexbox e media queries;
- JavaScript moderno, sem bibliotecas;
- SVG inline para ícones e ilustrações das peças.

## Licença e uso

Projeto fictício criado como exemplo de portfólio. Adapte livremente a estrutura para estudos e demonstrações, substituindo nome, produtos, preços e número de contato antes de qualquer uso comercial.
