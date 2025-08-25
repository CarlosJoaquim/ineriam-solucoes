// Função para carregar conteúdo das seções
function loadSection(sectionId) {
    // Se for a página inicial
    if (sectionId === 'home') {
        document.getElementById('content').innerHTML = `
            <section id="home" class="section active">
                <div class="hero">
                    <div class="container">
                        <div class="hero-content">
                            <h1>Soluções Inovadoras para o seu Negócio</h1>
                            <p>Na Ineriam Soluções, transformamos desafios em oportunidades através de tecnologia e inovação.</p>
                            <a href="#contact" class="cta-button">Fale Connosco</a>
                        </div>
                    </div>
                </div>
                
                <div class="highlights">
                    <div class="container">
                        <h2 class="section-title">Nossos Destaques</h2>
                        <div class="highlights-grid">
                            <div class="highlight-card">
                                <div class="highlight-icon">🚀</div>
                                <h3>Inovação</h3>
                                <p>Soluções tecnológicas de ponta para impulsionar o seu negócio.</p>
                            </div>
                            <div class="highlight-card">
                                <div class="highlight-icon">⭐</div>
                                <h3>Qualidade</h3>
                                <p>Serviços de excelência com foco na satisfação do cliente.</p>
                            </div>
                            <div class="highlight-card">
                                <div class="highlight-icon">🤝</div>
                                <h3>Parceria</h3>
                                <p>Relacionamentos duradouros baseados em confiança e resultados.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
        return;
    }

    // Carregar outras seções do arquivo
    fetch(`sections/${sectionId}.html`)
        .then(response => response.text())
        .then(data => {
            document.getElementById('content').innerHTML = data;
            
            // Inicializar funcionalidades específicas da seção
            if (sectionId === 'services') {
                initServices();
            }
            
            // Ativar a seção
            const section = document.querySelector('.section');
            if (section) {
                section.classList.add('active');
            }
            
            // Inicializar galeria de imagens
            initImageGallery();
        })
        .catch(error => {
            console.error('Erro ao carregar a seção:', error);
            document.getElementById('content').innerHTML = `
                <section class="section active">
                    <div class="container">
                        <h2>Erro ao carregar o conteúdo</h2>
                        <p>Desculpe, não foi possível carregar a página solicitada.</p>
                    </div>
                </section>
            `;
        });
}

// Inicializar serviços
function initServices() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceId = this.getAttribute('data-service');
            showServiceDetail(serviceId);
        });
    });
}

// Mostrar detalhe do serviço
function showServiceDetail(serviceId) {
    // Esconder lista de serviços
    document.querySelector('.services-list').style.display = 'none';
    
    // Mostrar detalhe do serviço
    const serviceDetail = document.querySelector(`.service-detail[data-service="${serviceId}"]`);
    if (serviceDetail) {
        serviceDetail.classList.add('active');
        
        // Inicializar galeria de imagens para este serviço
        initImageGallery();
    }
}

// Voltar para a lista de serviços
function backToServices() {
    // Esconder todos os detalhes de serviços
    document.querySelectorAll('.service-detail').forEach(detail => {
        detail.classList.remove('active');
    });
    
    // Mostrar lista de serviços
    document.querySelector('.services-list').style.display = 'grid';
}

// Inicializar galeria de imagens
function initImageGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeModal = document.querySelector('.close-modal');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    
    let currentImageIndex = 0;
    let images = [];
    
    // Coletar todas as imagens da galeria
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        if (img) {
            images.push(img.src);
            
            item.addEventListener('click', function() {
                currentImageIndex = index;
                openModal(images[currentImageIndex]);
            });
        }
    });
    
    // Abrir modal com imagem
    function openModal(src) {
        modal.style.display = 'block';
        modalImg.src = src;
        document.body.style.overflow = 'hidden';
    }
    
    // Fechar modal
    function closeModalFunc() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Navegar para imagem anterior
    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        modalImg.src = images[currentImageIndex];
    }
    
    // Navegar para próxima imagem
    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        modalImg.src = images[currentImageIndex];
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
            
            // Carregar seção
            loadSection(sectionId);
            
            // Fechar menu mobile se aberto
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
            
            // Scroll para o topo
            window.scrollTo(0, 0);
        });
    });
    
    // Menu mobile
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Carregar página inicial por padrão
    loadSection('home');
    
    // Inicializar navegação
    initNavigation();
    
    // Verificar se há hash na URL para carregar seção específica
    if (window.location.hash) {
        const sectionId = window.location.hash.substring(1);
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (correspondingLink) {
            correspondingLink.click();
        }
    }
});

// Efeito de scroll no header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        header.style.padding = '20px 0';
        document.querySelector('.logo img').style.height = '13vh';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        header.style.padding = '20px 0';
        document.querySelector('.logo img').style.height = '13vh';
    }
});