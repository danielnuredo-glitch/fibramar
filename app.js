/**
 * FIBRAMAR - APLICATIVO E CATÁLOGO INTERATIVO
 * Lógica Vanilla JS para manipulação de estado, renderização e integração WhatsApp B2B
 */

// --- Base de Dados do Catálogo ---
const PRODUCTS = [
    // Pias
    {
        id: "pia-simples",
        name: "Pia de Cozinha Standard",
        category: "pias",
        description: "Pia em mármore sintético com cuba simples integrada e escorredor lateral canelado. Superfície tratada com Gel Coat de alta resistência para proteção extra contra impactos e manchas do dia a dia.",
        image: "./public/images/pia.png",
        sizes: ["1.00m x 0.50m", "1.20m x 0.50m", "1.40m x 0.50m"],
        colors: [
            { name: "Branco Neve", value: "#ffffff" },
            { name: "Preto Granitado", value: "#1a1a1a" },
            { name: "Cinza Mármore", value: "#a0aec0" },
            { name: "Bege Travertino", value: "#e2d1b7" }
        ],
        specs: ["Gel Coat protetor brilhante", "Cuba centralizada de 15cm de profundidade", "Escorredor de água com caimento suave", "Fácil instalação sobre gabinetes padrão"]
    },
    {
        id: "pia-premium",
        name: "Pia Gourmet Max",
        category: "pias",
        description: "Modelo premium com área de trabalho estendida e cuba profunda. Perfeita para cozinhas modernas que exigem sofisticação, alta durabilidade e facilidade de limpeza.",
        image: "./public/images/pia.png",
        sizes: ["1.50m x 0.50m", "1.60m x 0.50m", "1.80m x 0.52m", "2.00m x 0.52m"],
        colors: [
            { name: "Preto Granitado", value: "#1a1a1a" },
            { name: "Branco Neve", value: "#ffffff" },
            { name: "Cinza Mármore", value: "#a0aec0" }
        ],
        specs: ["Alta resistência a impactos térmicos", "Cuba ampla de 18cm de profundidade", "Área seca lateral para acessórios", "Bordas reforçadas anti-respingos"]
    },
    
    // Tanques
    {
        id: "tanque-simples",
        name: "Tanque Lavanderia Compacto",
        category: "tanques",
        description: "Tanque simples com esfregador inclinado canelado. Ideal para lavanderias e áreas de serviço compactas em apartamentos ou residências modernas.",
        image: "./public/images/tanque.png",
        sizes: ["40cm x 40cm (18L)", "50cm x 50cm (24L)", "60cm x 60cm (32L)"],
        colors: [
            { name: "Branco Neve", value: "#ffffff" },
            { name: "Cinza Mármore", value: "#a0aec0" },
            { name: "Bege Travertino", value: "#e2d1b7" }
        ],
        specs: ["Esfregador integrado ergonômico", "Saboneira moldada no próprio mármore", "Resistente a produtos químicos de limpeza", "Leveza estrutural facilitando a fixação"]
    },
    {
        id: "tanque-duplo",
        name: "Tanque Lavanderia Duplo",
        category: "tanques",
        description: "Praticidade em dobro com duas cubas de lavagem independentes e esfregador integrado. Ideal para famílias grandes e lavanderias espaçosas que demandam alta produtividade.",
        image: "./public/images/tanque.png",
        sizes: ["1.00m x 0.50m (45L total)", "1.10m x 0.50m (50L total)", "1.20m x 0.55m (60L total)"],
        colors: [
            { name: "Branco Neve", value: "#ffffff" },
            { name: "Cinza Mármore", value: "#a0aec0" }
        ],
        specs: ["Duas cubas independentes", "Esfregador duplo de alto relevo", "Furos prontos para instalação de torneiras", "Excelente estabilidade estrutural"]
    },
    {
        id: "tanque-triplo",
        name: "Tanque Triplo Master",
        category: "tanques",
        description: "O maior tanque da categoria com 3 cubas funcionais, projetado para construtoras em habitações coletivas, hotéis, lavanderias comerciais ou grandes propriedades residenciais.",
        image: "./public/images/tanque.png",
        sizes: ["1.40m x 0.55m (75L)", "1.50m x 0.55m (90L)"],
        colors: [
            { name: "Branco Neve", value: "#ffffff" }
        ],
        specs: ["Volume total superior a 75 litros", "Resistência estrutural ultra-reforçada", "Ideal para ambientes comerciais ou industriais", "Acabamento higiênico anti-bacteriano"]
    },
    
    // Portas de Fibra
    {
        id: "porta-fibra",
        name: "Porta Impermeável de Fibra",
        category: "portas",
        description: "Desenvolvida com tecnologia de compósitos de fibra de vidro e resina. Totalmente impermeável, imune a cupins, não estufa com a umidade e possui textura realista de madeira amadeirada.",
        image: "./public/images/porta.png",
        sizes: ["60cm x 2.10m", "70cm x 2.10m", "80cm x 2.10m"],
        colors: [
            { name: "Carvalho Texturizado", value: "#c69c6d" },
            { name: "Branco Semi-Fosco", value: "#f7fafc" },
            { name: "Cinza Grafite", value: "#4a5568" }
        ],
        specs: ["100% Resistente a água e vapor", "Livre de ataques de cupins e fungos", "Isolamento térmico e acústico superior", "Super leve e fácil de instalar"]
    }
];

// --- Estado Global da Aplicação ---
const STATE = {
    activeCategory: "pias",
    // Armazena as seleções atuais dos produtos. Estrutura: { [productId]: { selectedColorName, selectedSize } }
    selections: {}
};

// --- Elementos do DOM ---
const catalogGrid = document.getElementById("catalog-grid");
const tabButtons = document.querySelectorAll(".tab-btn");
const mobileNavToggle = document.getElementById("mobile-nav-toggle");
const navMenu = document.getElementById("nav-menu");
const header = document.querySelector(".header");
const b2bForm = document.getElementById("b2b-form");
const formStatusMessage = document.getElementById("form-status-message");

// --- Inicialização de Configurações Padrão de Produtos ---
function initProductSelections() {
    PRODUCTS.forEach(product => {
        STATE.selections[product.id] = {
            selectedColorName: product.colors[0].name,
            selectedSize: product.sizes[0]
        };
    });
}

// --- Renderização Dinâmica do Catálogo ---
function renderCatalog() {
    if (!catalogGrid) return;
    
    // Limpa grid atual
    catalogGrid.innerHTML = "";
    
    // Filtra produtos da categoria ativa
    const filteredProducts = PRODUCTS.filter(p => p.category === STATE.activeCategory);
    
    if (filteredProducts.length === 0) {
        catalogGrid.innerHTML = `<p class="text-center" style="grid-column: 1/-1; color: var(--text-muted);">Nenhum produto cadastrado nesta categoria no momento.</p>`;
        return;
    }
    
    filteredProducts.forEach(product => {
        const selection = STATE.selections[product.id];
        
        // Cria elemento de card
        const card = document.createElement("div");
        card.className = "product-card";
        
        // Monta a estrutura interna do card
        // Color dots HTML
        const colorDotsHTML = product.colors.map(color => {
            const isActive = color.name === selection.selectedColorName ? "active" : "";
            return `<span class="color-dot ${isActive}" 
                          style="background-color: ${color.value};" 
                          title="${color.name}" 
                          data-product-id="${product.id}" 
                          data-color-name="${color.name}"></span>`;
        }).join("");
        
        // Size select options HTML
        const sizeOptionsHTML = product.sizes.map(size => {
            const isSelected = size === selection.selectedSize ? "selected" : "";
            return `<option value="${size}" ${isSelected}>${size}</option>`;
        }).join("");
        
        // Specs bullets HTML
        const specsBulletsHTML = product.specs.map(spec => `<li>• ${spec}</li>`).join("");

        // Injeta conteúdo
        card.innerHTML = `
            <div class="product-img-wrapper">
                <span class="product-tag">${product.category}</span>
                <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                
                <div class="product-config">
                    <div class="config-item">
                        <span class="config-label">Cor disponível:</span>
                        <div class="color-dots">
                            ${colorDotsHTML}
                        </div>
                    </div>
                    <div class="config-item">
                        <span class="config-label">Medidas disponíveis:</span>
                        <select class="size-select" data-product-id="${product.id}">
                            ${sizeOptionsHTML}
                        </select>
                    </div>
                </div>
                
                <button class="btn btn-primary btn-block btn-quote" data-product-id="${product.id}">
                    <span>Solicitar Orçamento</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.907h.003c4.37 0 7.929-3.563 7.928-7.93a7.86 7.86 0 0 0-2.324-5.645zm-5.614 11.233a6.529 6.529 0 0 1-3.295-.898l-.236-.141-2.458.644.655-2.393-.155-.246a6.51 6.51 0 0 1-1.004-3.52c0-3.597 2.935-6.528 6.533-6.528 1.743 0 3.38.68 4.61 1.912a6.51 6.51 0 0 1 1.905 4.621c-.003 3.598-2.939 6.529-6.533 6.529zM11.56 9.42c-.19-.094-1.127-.556-1.301-.62-.174-.063-.3-.094-.426.094-.126.188-.488.62-.6.746-.113.127-.225.14-.415.047-.19-.094-.8-.296-1.524-.942-.563-.502-.942-1.123-1.053-1.312-.11-.19-.012-.292.083-.386.086-.085.19-.22.285-.33.095-.11.127-.188.19-.312.063-.126.031-.235-.015-.33-.046-.093-.426-1.026-.583-1.408-.154-.373-.325-.32-.426-.325-.102-.005-.22-.006-.337-.006a.65.65 0 0 0-.472.22c-.162.18-.62.607-.62 1.48 0 .873.633 1.716.721 1.838.088.122 1.246 1.902 3.018 2.668.42.182.748.29.1.378.422.087.817-.038 1.127-.127.31-.09.633-.367.721-.722.087-.354.087-.658.06-.722-.027-.064-.094-.094-.285-.188z"/>
                    </svg>
                </button>
            </div>
        `;
        
        catalogGrid.appendChild(card);
    });
    
    // Adiciona event listeners aos elementos recém renderizados do catálogo
    attachCatalogEventListeners();
}

// --- Listeners do Catálogo (Cor, Tamanho e Clique de Orçamento) ---
function attachCatalogEventListeners() {
    // 1. Alteração de Cor
    const dots = catalogGrid.querySelectorAll(".color-dot");
    dots.forEach(dot => {
        dot.addEventListener("click", (e) => {
            const productId = e.target.getAttribute("data-product-id");
            const colorName = e.target.getAttribute("data-color-name");
            
            // Atualiza estado
            STATE.selections[productId].selectedColorName = colorName;
            
            // Rerenderiza catálogo mantendo a posição física
            renderCatalog();
        });
    });
    
    // 2. Alteração de Tamanho
    const selects = catalogGrid.querySelectorAll(".size-select");
    selects.forEach(select => {
        select.addEventListener("change", (e) => {
            const productId = e.target.getAttribute("data-product-id");
            const sizeValue = e.target.value;
            
            // Atualiza estado
            STATE.selections[productId].selectedSize = sizeValue;
        });
    });
    
    // 3. Botão Solicitar Orçamento
    const quoteBtns = catalogGrid.querySelectorAll(".btn-quote");
    quoteBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const productId = btn.getAttribute("data-product-id");
            const product = PRODUCTS.find(p => p.id === productId);
            const selection = STATE.selections[productId];
            
            // Dispara redirecionamento WhatsApp
            triggerWhatsAppQuote(product, selection);
        });
    });
}

// --- Geração e Envio de Mensagem Personalizada WhatsApp ---
function triggerWhatsAppQuote(product, selection) {
    const phoneNumber = "5593988053445"; // Número comercial da Fibramar Mojuí dos Campos
    
    const message = `Olá, Fibramar! Gostaria de solicitar um orçamento para faturamento B2B deste produto do catálogo do site:\n\n` +
                    `*Produto:* ${product.name}\n` +
                    `*Categoria:* ${product.category.toUpperCase()}\n` +
                    `*Medida Selecionada:* ${selection.selectedSize}\n` +
                    `*Acabamento/Cor:* ${selection.selectedColorName}\n\n` +
                    `Por favor, me enviem a tabela de preços correspondente e as condições de frete. Obrigado!`;
                    
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Abre em nova janela
    window.open(waUrl, "_blank");
}

// --- Tratamento das Abas de Categorias ---
function handleTabClicks() {
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove ativa de todas
            tabButtons.forEach(b => b.classList.remove("active"));
            
            // Adiciona na clicada
            btn.classList.add("active");
            
            // Atualiza estado e renderiza
            STATE.activeCategory = btn.getAttribute("data-category");
            renderCatalog();
        });
    });
}

// --- Menu Mobile e Transições ---
function initNavigation() {
    if (!mobileNavToggle || !navMenu) return;
    
    mobileNavToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        mobileNavToggle.classList.toggle("active");
        
        // Efeito visual no botão sanduíche
        const bars = mobileNavToggle.querySelectorAll(".bar");
        if (navMenu.classList.contains("open")) {
            bars[0].style.transform = "rotate(45deg) translateY(6px)";
            bars[1].style.opacity = "0";
            bars[2].style.transform = "rotate(-45deg) translateY(-6px)";
        } else {
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
        }
    });
    
    // Fecha o menu ao clicar em algum link interno
    const navLinks = navMenu.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            navMenu.classList.remove("open");
            mobileNavToggle.classList.remove("active");
            
            const bars = mobileNavToggle.querySelectorAll(".bar");
            bars[0].style.transform = "none";
            bars[1].style.opacity = "1";
            bars[2].style.transform = "none";
            
            // Gerencia classe ativa visualmente nos links do menu
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });
    
    // Efeito de rolagem para fixação da navegação
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// --- Tratamento do Formulário B2B de Captação ---
function initContactForm() {
    if (!b2bForm) return;
    
    b2bForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Captura valores do formulário
        const name = document.getElementById("form-name").value;
        const company = document.getElementById("form-company").value;
        const email = document.getElementById("form-email").value;
        const phone = document.getElementById("form-phone").value;
        const interest = document.getElementById("form-message").value;
        
        const submitBtn = document.getElementById("form-submit-btn");
        const originalText = submitBtn.innerHTML;
        
        // Efeito visual de carregamento
        submitBtn.innerHTML = `<span>Processando solicitação...</span>`;
        submitBtn.disabled = true;
        
        // Simulação de envio industrial
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Limpa form
            b2bForm.reset();
            
            // Exibe mensagem de sucesso premium
            formStatusMessage.innerHTML = `Solicitação comercial enviada com sucesso! Um consultor especializado da Fibramar entrará em contato pelo WhatsApp cadastrado nas próximas horas.`;
            formStatusMessage.className = "form-status success";
            
            // Sumir mensagem após 8 segundos
            setTimeout(() => {
                formStatusMessage.className = "form-status";
                formStatusMessage.innerHTML = "";
            }, 8000);
            
            // Opcional: Abre conversa no WhatsApp do consultor com os dados inseridos
            const message = `Olá, equipe comercial Fibramar!\n\n` +
                            `Acabei de me cadastrar no formulário do site e gostaria de solicitar a tabela de preços B2B:\n` +
                            `*Nome comercial:* ${name}\n` +
                            `*Empresa / CNPJ:* ${company}\n` +
                            `*E-mail:* ${email}\n` +
                            `*WhatsApp:* ${phone}\n` +
                            `*Segmento de interesse:* ${interest}`;
                            
            const waUrl = `https://wa.me/5593988053445?text=${encodeURIComponent(message)}`;
            
            // Abre o whatsapp após uma breve pausa para o usuário ler a mensagem de sucesso
            setTimeout(() => {
                window.open(waUrl, "_blank");
            }, 1000);
            
        }, 1500);
    });
}

// --- Inicialização ao Carregar a Página ---
document.addEventListener("DOMContentLoaded", () => {
    initProductSelections();
    renderCatalog();
    handleTabClicks();
    initNavigation();
    initContactForm();
});
