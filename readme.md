# 🎂 Resumo do Projeto: Gabi's Cakes

O projeto **Gabi's Cakes** é uma *Single Page Application* (SPA) conceitual de e-commerce para uma confeitaria fina com temática italiana. Desenvolvido com uma arquitetura modular moderna e uma abordagem de design de alto luxo, o sistema foi estruturado para simular o comportamento de uma aplicação de produção real no ecossistema front-end.

Abaixo está o resumo dos três pilares fundamentais do projeto:

---

### 🏛️ 1. Arquitetura Modular e Limpa
O código foi completamente desacoplado seguindo as melhores práticas de desenvolvimento, dividindo-se em quatro arquivos essenciais:

*   **`assets`:** Pasta destinada a todas as imagens contidas no projeto.
*   **`index.html`:** Estrutura bruta utilizando tags semânticas para melhor acessibilidade e indexação (SEO).
*   **`styles.css`:** Gerencia a tipografia refinada importada do Google Fonts e detalhes de acabamento como a personalização da barra de rolagem.
*   **`data.json`:** Funciona como a camada de dados (banco de dados NoSQL fictício), centralizando os textos, preços e caminhos das imagens dos doces de forma isolada.
*   **`app.js`:** A inteligência central do sistema, responsável pela lógica de negócios, reatividade e interações.

---

### 🧠 2. Funcionalidades e Engenharia Core
O comportamento dinâmico do site foi construído puramente com **JavaScript Vanilla (ES6+)**, sem a necessidade de frameworks pesados, destacando-se por:

*   **Consumo Assíncrono de Dados:** Utilização da *Fetch API* com `async/await` para buscar e renderizar os dados do arquivo JSON em tempo de execução.
*   **Motor de Filtros:** Manipulação dinâmica do DOM para alternar as categorias de doces instantaneamente através do método `Array.prototype.filter()`.
*   **Engine de Carrinho Reativo:** Sistema automático que calcula quantidades, atualiza o contador do cabeçalho e computa o valor total em tempo real com o método `reduce()`.
*   **Persistência de Estado:** Integração com a API do *`localStorage`* do navegador, garantindo que os itens do carrinho não sumam mesmo se a página for atualizada (F5) ou fechada.

---

### 🎨 3. Conceito Visual (UX/UI) e Usabilidade
A interface quebra o clichê das confeitarias claras e aposta em uma identidade visual pesada e imponente inspirada nas grifes de alta costura italianas:

*   **Paleta de Luxo:** Base profunda em *Preto Tartufo* e *Vinho Borgonha* (veludo) que faz o contraste primário em *Rosa Ballet* e os detalhes em *Ouro Envelhecido* saltarem aos olhos.
*   **Imagens de Alta Fidelidade:** Substituição de blocos estáticos por fotografias gourmet com iluminação dramática (*chiaroscuro*), que ganham vida com efeitos de zoom e transições suaves via aceleração de hardware do Tailwind CSS.
*   **Acessibilidade:** Controle de opacidade nos textos claros para garantir leitura confortável e navegação fluida em qualquer dispositivo (design responsivo *mobile-first*).

## 🚀 4. Protocolo de Execução do Sistema

Devido às restrições nativas de segurança aplicadas pelos navegadores modernos (*Same-Origin Policy*), requisições assíncronas utilizando a Fetch API sob o protocolo local `file://` (abrir o arquivo apenas dando dois cliques) são interceptadas e bloqueadas por erros de segurança **CORS** (*Cross-Origin Resource Sharing*). Portanto, o projeto exige um ambiente controlado de servidor local.

Abaixo está o passo a passo detalhado para rodar a aplicação em sua máquina:

### Pre-requisitos
*   Ter o **Visual Studio Code (VS Code)** instalado no computador.
*   Ter um navegador moderno instalado (Google Chrome, Microsoft Edge, Firefox, Brave ou Safari).

### Guia Passo a Passo

1. **Instalar a Extensão Live Server:**
   * Abra o seu VS Code.
   * No menu lateral esquerdo, clique no ícone de **Extensões** (o quadrado composto por blocos, ou use o atalho `Ctrl + Shift + X`).
   * Na barra de pesquisa, digite `Live Server`.
   * Localize a extensão desenvolvida por **Ritwick Dey** e clique no botão azul **Install**.

2. **Abrir a Pasta do Projeto:**
   * No menu superior do VS Code, clique em `File` (Arquivo) ➔ `Open Folder` (Abrir Pasta).
   * Navegue até o diretório onde os arquivos estão salvos e selecione a pasta raiz **`gabis_cakes`**.
   * Certifique-se de que a estrutura com os arquivos `index.html`, `styles.css`, `app.js`, `data.json` e a pasta `assets` estejam visíveis no painel Explorer do lado esquerdo.

3. **Iniciar o Servidor Local:**
   * Com a pasta aberta, localize a barra de status inferior do VS Code (uma faixa colorida na parte de baixo do editor).
   * No canto inferior direito dessa barra, clique no botão **`Go Live`** (acompanhado pelo ícone de uma antena de transmissão).

4. **Navegar e Utilizar a Aplicação:**
   * Assim que você clicar, o servidor será instanciado localmente.
   * O VS Code abrirá automaticamente uma janela no seu navegador padrão carregando o endereço de loopback seguro: `http://127.0.0.1:5500/index.html`.
   * Caso o navegador não abra sozinho, basta abrir uma aba de sua preferência, copiar o link acima, colar na barra de endereços e pressionar `Enter`.

### Como Testar as Funcionalidades na Interface

*   **Filtros Rápidos:** No topo do menu, clique em "Clássicos" ou "I Nostri Torte" para ver a vitrine ocultar e renderizar os doces em tempo real de forma fluida.
*   **Persistência do Carrinho:** Adicione alguns itens ao carrinho para que a barra lateral se abra. Em seguida, dê um `F5` ou recarregue a página no seu navegador. Note que o contador no topo e os itens da comanda permanecerão salvos na tela, comprovando o funcionamento da engine de `localStorage`.
*   **Simulação de Fechamento:** Clique em "Finalizar Pedido" na barra do carrinho para rodar a rotina de limpeza do estado e ver o alerta de encerramento simulado na tela.