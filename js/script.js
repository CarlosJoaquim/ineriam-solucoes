// script.js - Ineriam Soluções
// Funções principais para o funcionamento do site

// Variáveis globais
let currentService = null;
let currentImageIndex = 0;
let currentImages = [];

// Função para carregar conteúdo das seções
function loadSection(sectionId) {
    // Mostrar spinner de carregamento
    showLoading();
    
    // Se for a página inicial
    if (sectionId === 'home') {
        document.getElementById('content').innerHTML = `
            <section id="home" class="section active">
                <div class="hero">
                    <div class="container">
                        <div class="hero-content">
                            <h1>Soluções Industriais com Excelência Angolana</h1>
                            <p>8 anos de experiência em prestação de serviços no sector industrial com elevados padrões de qualidade</p>
                            <a href="#contact" class="btn">Solicitar Orçamento</a>
                        </div>
                    </div>
                </div>
                
                <div class="highlights">
                    <div class="container">
                        <h2 class="section-title">Nossos Diferenciais</h2>
                        <div class="highlights-grid">
                            <div class="highlight-card">
                                <div class="highlight-icon">🏭</div>
                                <h3>Expertise Industrial</h3>
                                <p>8 anos de experiência no sector industrial angolano com soluções comprovadas.</p>
                            </div>
                            <div class="highlight-card">
                                <div class="highlight-icon">⭐</div>
                                <h3>Padrões de Qualidade</h3>
                                <p>Serviços alicerçados nos mais elevados padrões de qualidade e segurança.</p>
                            </div>
                            <div class="highlight-card">
                                <div class="highlight-icon">👥</div>
                                <h3>Equipa Qualificada</h3>
                                <p>Colaboradores especializados com expertise técnica reconhecida.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
        
        hideLoading();
        return;
    }

    // Carregar outras seções do arquivo
    fetch(`sections/${sectionId}.html`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao carregar a seção');
            }
            return response.text();
        })
        .then(data => {
            document.getElementById('content').innerHTML = data;
            
            // Ativar a seção
            const section = document.querySelector('.section');
            if (section) {
                section.classList.add('active');
            }
            
            // Inicializar funcionalidades específicas da seção
            if (sectionId === 'services') {
                initServices();
            }
            
            // Inicializar galeria de imagens
            initImageGallery();
            
            // Esconder spinner
            hideLoading();
        })
        .catch(error => {
            console.error('Erro ao carregar a seção:', error);
            showError();
            hideLoading();
        });
}

// Mostrar spinner de carregamento
function showLoading() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.style.display = 'flex';
    }
}

// Esconder spinner de carregamento
function hideLoading() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.style.display = 'none';
    }
}

// Mostrar erro
function showError() {
    document.getElementById('content').innerHTML = `
        <section class="section active">
            <div class="container">
                <h2>Erro ao carregar o conteúdo</h2>
                <p>Desculpe, não foi possível carregar a página solicitada.</p>
                <button onclick="loadSection('home')" class="btn">Voltar ao Início</button>
            </div>
        </section>
    `;
}

// Inicializar serviços
function initServices() {
    const serviceCards = document.querySelectorAll('.service-card');
    const serviceDetails = document.querySelector('.service-details');
    
    // Criar container para detalhes se não existir
    if (!serviceDetails) {
        const detailsContainer = document.createElement('div');
        detailsContainer.className = 'service-details';
        document.querySelector('#services .container').appendChild(detailsContainer);
    }
    
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceId = this.getAttribute('data-service');
            showServiceDetail(serviceId);
        });
        
        // Adicionar evento também para o span "Ver detalhes"
        const readMore = card.querySelector('.read-more');
        if (readMore) {
            readMore.addEventListener('click', function(e) {
                e.stopPropagation();
                const serviceId = card.getAttribute('data-service');
                showServiceDetail(serviceId);
            });
        }
    });
}

// Mostrar detalhes do serviço
function showServiceDetail(serviceId) {
    const servicesList = document.querySelector('.services-list');
    const serviceDetails = document.querySelector('.service-details');
    
    // Esconder lista de serviços
    servicesList.style.display = 'none';
    
    // Guardar o serviço atual
    currentService = serviceId;
    
    // Carregar conteúdo do serviço específico
    const serviceContent = getServiceContent(serviceId);
    
    // Mostrar detalhes do serviço
    serviceDetails.style.display = 'block';
    serviceDetails.innerHTML = serviceContent;
    
    // Adicionar evento para o botão de fechar
    const closeButton = document.querySelector('.close-detail');
    if (closeButton) {
        closeButton.addEventListener('click', backToServices);
    }
    
    // Adicionar evento para o botão voltar
    const backButton = document.querySelector('.back-button');
    if (backButton) {
        backButton.addEventListener('click', backToServices);
    }
    
    // Inicializar galeria de imagens
    initImageGallery();
    
    // Scroll para o topo dos detalhes
    serviceDetails.scrollIntoView({ behavior: 'smooth' });
}

// Voltar para a lista de serviços
function backToServices() {
    const servicesList = document.querySelector('.services-list');
    const serviceDetails = document.querySelector('.service-details');
    
    // Esconder detalhes do serviço com animação
    serviceDetails.style.opacity = '0';
    serviceDetails.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        serviceDetails.style.display = 'none';
        serviceDetails.innerHTML = '';
        
        // Mostrar lista de serviços
        servicesList.style.display = 'block';
        servicesList.style.opacity = '0';
        
        // Animar a reapparição da lista
        setTimeout(() => {
            servicesList.style.opacity = '1';
            servicesList.style.transform = 'translateY(0)';
        }, 50);
        
        // Scroll para a seção de serviços
        document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Conteúdo específico para cada serviço
function getServiceContent(serviceId) {
    const services = {
        'locacao-veiculos': {
            title: 'Locação de Veículos de Transporte de Carga',
            description: 'Na Ineriam Soluções, a locação de veículos de transporte de cargas é a solução que oferecemos para os nossos clientes que precisam movimentar mercadorias sem investir na compra e manuntenção de frota própria diminuindo custos e aumentando a eficiência.',
            details: `
                <h3>Vantagens dos Nossos Serviços</h3>
                <ul>
                    <li>Frota moderna e bem conservada</li>
                    <li>Motoristas experientes e qualificados</li>
                    <li>Manutenção preventiva regular</li>
                    <li>Seguro completo para proteção da carga</li>
                    <li>Rastreamento por GPS em tempo real</li>
                </ul>
                
                <h3>Tipos de Veículos Disponíveis</h3>
                <p>Oferecemos uma variedade de veículos para diferentes necessidades de transporte, desde camionetas para cargas menores até caminhões pesados para cargas volumosas.</p>
            `,
            images: ['locacao-veiculos-1.jpg', 'locacao-veiculos-2.jpg', 'locacao-veiculos-3.jpg']
        },
        'soldadura': {
            title: 'Soldadura Industrial',
            description: 'A Ineriam Soluções é especializada em soluções avançadas de soldadura industrial, executadas de acordo com a norma internacional ISO 3834. Dispomos de equipamentos de última geração e profissionais qualificados para atender às exigências do setor metalomecânico, petrolífero, naval e de construção civil em Angola.',
            details: `
                <h3>Técnicas de Soldadura</h3>
                <ul>
                    <li>Soldadura MIG/MAG</li>
                    <li>Soldadura TIG</li>
                    <li>Soldadura com Eletrodo Revestido</li>
                    <li>Soldadura por Resistência</li>
                </ul>
                
                <h3>Materiais de Trabalho</h3>
                <p>Trabalhamos com diversos materiais incluindo aço carbono, inox, alumínio e ligas especiais, garantindo qualidade e durabilidade em todos os projetos.</p>
                
                <h3>Controle de Qualidade</h3>
                <p>Realizamos testes não destrutivos como ultrassom, líquidos penetrantes e partículas magnéticas para garantir a qualidade das soldaduras.</p>
            `,
            images: ['soldadura-1.jpg', 'soldadura-2.jpg', 'soldadura-3.jpg']
        },
        'locacao-equipamentos': {
            title: 'Locação de Máquinas e Equipamentos para Construção',
            description: 'Na Ineriam Soluções, oferecemos soluções completas para a sua obra com equipamentos modernos seguros e eficientes, garantindo produtividade e economia.',
            details: `
                <h3>Vantagens da Locação</h3>
                <ul>
                    <li>Redução de custos de investimento</li>
                    <li>Manutenção incluída no contrato</li>
                    <li>Equipamentos modernos e atualizados</li>
                    <li>Suporte técnico especializado</li>
                    <li>Flexibilidade de prazos</li>
                </ul>
                
                <h3>Tipos de Equipamentos</h3>
                <p>Disponibilizamos escavadoras, retroescavadoras, compactadores, geradores, betoneiras e diversos outros equipamentos essenciais para construção civil.</p>
            `,
            images: ['locacao-equipamentos-1.jpg', 'locacao-equipamentos-2.jpg', 'locacao-equipamentos-3.jpg']
        },
        'epis': {
            title: 'Fornecimento de EPI\'s',
            description: 'No setor industrial, a segurança dos trabalhadores é a nossa prioridade, com isso oferecemos aos nossos clientes os melhores equipamentos de proteção individual a fim de garantir maior segurança e maior produtividade no dia-a-dia de trabalho dos nossos clientes.',
            details: `
                <h3>Categorias de EPI's</h3>
                <ul>
                    <li>Proteção da cabeça (capacetes)</li>
                    <li>Proteção auditiva (protetores auriculares)</li>
                    <li>Proteção respiratória (máscaras)</li>
                    <li>Proteção visual (óculos de segurança)</li>
                    <li>Proteção de mãos (luvas)</li>
                    <li>Proteção de pés (botas de segurança)</li>
                </ul>
                
                <h3>Normas e Certificações</h3>
                <p>Todos os nossos EPI's seguem as normas internacionais de segurança e são certificados pelos organismos competentes.</p>
            `,
            images: ['epis-1.jpg', 'epis-2.jpg', 'epis-3.jpg']
        },
        // Adicione conteúdo para os outros serviços seguindo o mesmo padrão
        'default': {
            title: 'Serviço em Destaque',
            description: 'Detalhes completos sobre este serviço serão exibidos aqui.',
            details: `<p>Informações detalhadas sobre este serviço.</p>`,
            images: ['default-1.jpg', 'default-2.jpg']
        }
    };
    
    const service = services[serviceId] || services['default'];
    
    // Construir o HTML do serviço
    return `
        <div class="service-detail active">
            <div class="close-detail">
                <i class="fas fa-times"></i>
            </div>
            <div class="service-detail-content">
                <div class="back-button">
                    <i class="fas fa-arrow-left"></i> Voltar aos serviços
                </div>
                
                <div class="service-detail-header">
                    <h2>${service.title}</h2>
                    <p>${service.description}</p>
                </div>
                
                <div class="service-detail-body">
                    ${service.details}
                </div>
                
                <div class="service-gallery">
                    <h3>Galeria do Serviço</h3>
                    <div class="gallery-grid">
                        ${service.images.map((img, index) => `
                            <div class="gallery-item">
                                <img src="assets/images/services/${img}" alt="${service.title} - Imagem ${index + 1}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Inicializar galeria de imagens
function initImageGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeModal = document.querySelector('.close-modal');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const imageCounter = document.getElementById('imageCounter');
    
    // Resetar variáveis
    currentImageIndex = 0;
    currentImages = [];
    
    // Coletar todas as imagens da galeria
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        if (img) {
            currentImages.push({
                src: img.src,
                alt: img.alt
            });
            
            item.addEventListener('click', function() {
                currentImageIndex = index;
                openModal(currentImages[currentImageIndex]);
            });
        }
    });
    
    // Abrir modal com imagem
    function openModal(image) {
        modal.style.display = 'block';
        modalImg.src = image.src;
        modalImg.alt = image.alt;
        document.body.style.overflow = 'hidden';
        
        // Atualizar contador
        updateImageCounter();
    }
    
    // Fechar modal
    function closeModalFunc() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Navegar para imagem anterior
    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
        const image = currentImages[currentImageIndex];
        modalImg.src = image.src;
        modalImg.alt = image.alt;
        updateImageCounter();
    }
    
    // Navegar para próxima imagem
    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % currentImages.length;
        const image = currentImages[currentImageIndex];
        modalImg.src = image.src;
        modalImg.alt = image.alt;
        updateImageCounter();
    }
    
    // Atualizar contador de imagens
    function updateImageCounter() {
        if (imageCounter) {
            imageCounter.textContent = `${currentImageIndex + 1} / ${currentImages.length}`;
        }
    }
    
    // Event listeners
    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevImage);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextImage);
    }
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
    
    // Navegação por teclado
    document.addEventListener('keydown', function(e) {
        if (modal.style.display === 'block') {
            if (e.key === 'Escape') {
                closeModalFunc();
            } else if (e.key === 'ArrowLeft') {
                prevImage();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            }
        }
    });
}

// Navegação do menu
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileMenu = document.querySelector('.mobile-menu');
    const nav = document.querySelector('.nav');
    
    // Navegação por clique nos links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const sectionId = this.getAttribute('href').substring(1);
            
            // Atualizar link ativo
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Atualizar URL
            window.history.pushState(null, null, `#${sectionId}`);
            
            // Carregar seção
            loadSection(sectionId);
            
            // Fechar menu mobile se aberto
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
    });
    
    // Menu mobile
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }
    
    // Fechar menu ao clicar em um item (para mobile)
    const navItems = document.querySelectorAll('.nav a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
    });
}

// Botão "Voltar ao Topo"
function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.style.display = 'block';
            } else {
                backToTopButton.style.display = 'none';
            }
        });
        
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Form submission
function initForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular envio do formulário
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Obrigado pela sua mensagem. Entraremos em contacto em breve!');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Carregar página inicial por padrão
    const initialSection = window.location.hash ? window.location.hash.substring(1) : 'home';
    loadSection(initialSection);
    
    // Inicializar navegação
    initNavigation();
    
    // Inicializar botão "Voltar ao Topo"
    initBackToTop();
    
    // Inicializar formulário
    initForm();
    
    // Atualizar link ativo com base no hash da URL
    if (window.location.hash) {
        const sectionId = window.location.hash.substring(1);
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (correspondingLink) {
            document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
            correspondingLink.classList.add('active');
        }
    }
    
    // Lidar com o botão de voltar/avançar do navegador
    window.addEventListener('popstate', function() {
        const sectionId = window.location.hash ? window.location.hash.substring(1) : 'home';
        loadSection(sectionId);
        
        // Atualizar link ativo
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    });
});

// Efeito de scroll no header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        header.style.padding = '5px 0';
        document.querySelector('.logo img').style.height = '10vh';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        header.style.padding = '15px 0';
        document.querySelector('.logo img').style.height = '13vh';
    }
});