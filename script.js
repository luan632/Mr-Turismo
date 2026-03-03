// ===== script.js =====
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ==================== VARIÁVEIS GLOBAIS ====================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');
    const whatsappFloat = document.querySelector('.whatsapp-float');
    
    // ==================== MENU MOBILE ====================
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        // Fechar menu ao clicar em um link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    }

    // ==================== NAVBAR SCROLL EFFECT ====================
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Back to top button
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
        
        // Atualizar link ativo
        updateActiveLink();
    });

    // ==================== ACTIVE LINK ====================
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ==================== BACK TO TOP ====================
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==================== ANIMAÇÃO DOS NÚMEROS ====================
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateNumbers() {
        if (animated) return;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            if (isNaN(target)) return;
            
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + (stat.getAttribute('data-target') === '98' ? '%' : '+');
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 30);
        });
        
        animated = true;
    }

    // Verificar quando a seção de estatísticas está visível
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumbers();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    // ==================== TABS DOS SERVIÇOS ====================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Remover active de todos
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                // Adicionar active no clicado
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }

    // ==================== SLIDER DE DEPOIMENTOS ====================
    const depoimentos = document.querySelectorAll('.depoimento-card');
    const prevBtn = document.getElementById('prevDepoimento');
    const nextBtn = document.getElementById('nextDepoimento');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentDepoimento = 0;

    if (depoimentos.length > 0 && dotsContainer) {
        // Criar dots
        depoimentos.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => showDepoimento(index));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function showDepoimento(index) {
            depoimentos.forEach(d => d.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            
            depoimentos[index].classList.add('active');
            dots[index].classList.add('active');
            currentDepoimento = index;
        }

        function nextDepoimento() {
            currentDepoimento = (currentDepoimento + 1) % depoimentos.length;
            showDepoimento(currentDepoimento);
        }

        function prevDepoimento() {
            currentDepoimento = (currentDepoimento - 1 + depoimentos.length) % depoimentos.length;
            showDepoimento(currentDepoimento);
        }

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', prevDepoimento);
            nextBtn.addEventListener('click', nextDepoimento);
        }

        // Auto slide
        setInterval(nextDepoimento, 7000);
    }

    // ==================== FORMULÁRIO DE CONTATO ====================
    const contatoForm = document.getElementById('contatoForm');
    
    if (contatoForm) {
        const inputs = contatoForm.querySelectorAll('input, select, textarea');
        
        // Adicionar máscara de telefone
        const telefoneInput = document.getElementById('telefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length <= 11) {
                    value = value.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
                    e.target.value = value;
                }
            });
        }

        // Validação em tempo real
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });

        function validateField(field) {
            const errorSpan = field.parentElement.querySelector('.error-message');
            let isValid = true;
            let message = '';

            if (!field.value.trim()) {
                isValid = false;
                message = 'Este campo é obrigatório';
            } else if (field.type === 'email' && !isValidEmail(field.value)) {
                isValid = false;
                message = 'E-mail inválido';
            } else if (field.id === 'telefone' && field.value.replace(/\D/g, '').length < 10) {
                isValid = false;
                message = 'Telefone inválido';
            }

            if (!isValid) {
                field.classList.add('error');
                if (errorSpan) errorSpan.textContent = message;
            } else {
                field.classList.remove('error');
                if (errorSpan) errorSpan.textContent = '';
            }

            return isValid;
        }

        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        contatoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });

            if (isValid) {
                // Simular envio
                const submitBtn = this.querySelector('.btn-submit');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('Mensagem enviada com sucesso! Em breve entraremos em contato.');
                    this.reset();
                    
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Remover classes de erro
                    inputs.forEach(input => input.classList.remove('error'));
                }, 1500);
            }
        });
    }

    // ==================== NEWSLETTER ====================
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]');
            
            if (email && email.value && isValidEmail(email.value)) {
                alert('Inscrição realizada com sucesso! Obrigado por assinar nossa newsletter.');
                email.value = '';
            } else {
                alert('Por favor, insira um e-mail válido.');
            }
        });
    });

    // ==================== ANIMAÇÃO SCROLL REVEAL ====================
    const revealElements = document.querySelectorAll('.card, .diferencial-item, .stat-item, .galeria-item, .depoimento-card, .sobre-content, .contato-content');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        revealObserver.observe(el);
    });

    // ==================== WHATSAPP FLOAT TOOLTIP ====================
    if (whatsappFloat) {
        whatsappFloat.setAttribute('title', 'Fale conosco no WhatsApp');
    }

    // ==================== PREVENIR CLICK EM LINKS VAZIOS ====================
    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });

    // ==================== SUAVIZAÇÃO DO SCROLL PARA LINKS INTERNOS ====================
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});