// Estado global da aplicação
let docesFicticios = [];
let carrinho = JSON.parse(localStorage.getItem('gabiscakes_cart')) || [];

// Buscar os dados do arquivo JSON e iniciar o site
window.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('data.json');
        docesFicticios = await response.json();
        
        renderizarMenu(docesFicticios);
        atualizarInterfaceCarrinho();
    } catch (error) {
        console.error("Erro ao carregar o menu de doces:", error);
    }
});

// Renderizar os cards de doces no HTML com as imagens reais
function renderizarMenu(listaProdutos) {
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = '';

    listaProdutos.forEach(doce => {
        const card = `
            <div class="bg-vinhoBorgonha rounded-3xl p-6 border border-ouroEnvelhecido/10 shadow-lg flex flex-col justify-between hover:border-ouroEnvelhecido/30 transition-all duration-300 transform hover:-translate-y-1">
                <div>
                    <!-- Container da imagem com efeito de Zoom suave no Hover -->
                    <div class="w-full h-48 bg-pretoTartufo/50 border border-ouroEnvelhecido/5 rounded-2xl mb-4 overflow-hidden">
                        <img src="${doce.imagem}" alt="${doce.nome}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500">
                    </div>
                    <span class="text-[10px] uppercase font-bold tracking-widest text-ouroEnvelhecido">${doce.idCategoria}</span>
                    <h3 class="font-serifa text-xl font-bold text-rosaBallet mt-1 mb-2">${doce.nome}</h3>
                    <p class="text-white/70 text-xs leading-relaxed mb-4">${doce.descricao}</p>
                </div>
                <div class="flex justify-between items-center mt-4 pt-4 border-t border-pretoTartufo/30">
                    <span class="font-serifa font-bold text-lg text-white">R$ ${doce.preco.toFixed(2)}</span>
                    <button onclick="adicionarAoCarrinho(${doce.id})" class="bg-rosaBallet text-pretoTartufo hover:bg-white px-5 py-2 rounded-xl text-xs font-bold transition-colors uppercase tracking-wider">
                        Adicionar
                    </button>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// Filtros do menu (Todos, Clássicos, Bolos)
function filtrarMenu(categoria) {
    const botoes = document.querySelectorAll('.filter-btn');
    botoes.forEach(btn => {
        btn.classList.remove('bg-rosaBallet', 'text-pretoTartufo');
        btn.classList.add('bg-vinhoBorgonha', 'text-white', 'border');
    });

    const botaoAtivo = event.currentTarget;
    botaoAtivo.classList.add('bg-rosaBallet', 'text-pretoTartufo');
    botaoAtivo.classList.remove('bg-vinhoBorgonha', 'text-white', 'border');

    if (categoria === 'todos') {
        renderizarMenu(docesFicticios);
    } else {
        const filtrados = docesFicticios.filter(d => d.idCategoria === categoria);
        renderizarMenu(filtrados);
    }
}

// Lógica de adicionar ao carrinho
function adicionarAoCarrinho(id) {
    const produto = docesFicticios.find(p => p.id === id);
    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }

    salvarCarrinho();
    atualizarInterfaceCarrinho();
    toggleCarrinho(true);
}

// Remover um item do carrinho
function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    salvarCarrinho();
    atualizarInterfaceCarrinho();
}

// Persistir no LocalStorage
function salvarCarrinho() {
    localStorage.setItem('gabiscakes_cart', JSON.stringify(carrinho));
}

// Sincronizar dados com o HTML do carrinho lateral
function atualizarInterfaceCarrinho() {
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
    const valorTotal = carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

    if (totalItens > 0) {
        cartCount.innerText = totalItens;
        cartCount.classList.remove('hidden');
    } else {
        cartCount.classList.add('hidden');
    }

    cartItemsContainer.innerHTML = '';
    if (carrinho.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-12 text-white/30 text-sm italic">
                Il carrello è vuoto...<br>Escolha uma delícia italiana.
            </div>
        `;
    } else {
        carrinho.forEach(item => {
            cartItemsContainer.innerHTML += `
                <div class="flex justify-between items-center border-b border-vinhoBorgonha pb-3">
                    <div>
                        <h4 class="font-semibold text-sm text-rosaBallet">${item.nome}</h4>
                        <p class="text-xs text-white/60">Qtd: ${item.quantidade} x R$ ${item.preco.toFixed(2)}</p>
                    </div>
                    <button onclick="removerDoCarrinho(${item.id})" class="text-xs text-ouroEnvelhecido hover:underline">Remover</button>
                </div>
            `;
        });
    }

    cartTotal.innerText = `R$ ${valorTotal.toFixed(2)}`;
}

// Abrir e fechar o carrinho lateral
function toggleCarrinho(forcarAbertura = false) {
    const modal = document.getElementById('carrinho-lateral');
    if (forcarAbertura) {
        modal.classList.remove('hidden');
    } else {
        modal.classList.toggle('hidden');
    }
}

// Simular encerramento do pedido
function limparCarrinho() {
    if (carrinho.length === 0) return alert('Seu carrinho está vazio!');
    alert('Grazie mille! Seu pedido foi processado na nossa confeitaria fictícia.');
    carrinho = [];
    salvarCarrinho();
    atualizarInterfaceCarrinho();
    toggleCarrinho();
}