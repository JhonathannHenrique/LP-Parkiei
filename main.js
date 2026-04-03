document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle icon between list and x
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('ph-list', 'ph-x');
        } else {
            icon.classList.replace('ph-x', 'ph-list');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.replace('ph-x', 'ph-list');
        });
    });

    // 3. Scroll Reveal Animation using IntersectionObserver
    const revealElements = document.querySelectorAll('.animate-on-scroll');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });
    // 4. Modal and Form Logic
    const btnConsultor = document.getElementById('btn-consultor');
    const modal = document.getElementById('contact-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const leadForm = document.getElementById('lead-form');
    const formMsg = document.getElementById('form-msg');
    const submitBtn = document.getElementById('submit-lead');

    if (btnConsultor && modal) {
        // Open Modal
        btnConsultor.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'flex';
            // Slight delay to allow display flex to apply before opacity transition
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        });

        // Close Modal via Button
        closeModalBtn.addEventListener('click', () => {
            closeModal();
        });

        // Close Modal via Click Outside
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        function closeModal() {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = 'none';
                formMsg.textContent = ''; // Reset messages
            }, 200); // Matches var(--transition-fast) approx
        }

        // Form Submit handler
        leadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Disable button during submit
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            formMsg.textContent = '';
            
            const formData = new FormData(leadForm);
            
            fetch('https://formsubmit.co/ajax/jhonathanhgeronimo@gmail.com', {
                method: 'POST',
                headers: { 
                    'Accept': 'application/json'
                },
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    formMsg.className = 'form-msg msg-success';
                    formMsg.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
                    leadForm.reset();
                    
                    // Optional: Close modal after success
                    setTimeout(() => {
                        closeModal();
                    }, 3000);
                } else {
                    throw new Error('Falha no envio.');
                }
            })
            .catch(error => {
                formMsg.className = 'form-msg msg-error';
                formMsg.textContent = 'Ocorreu um erro ao enviar. Tente novamente mais tarde.';
            })
            .finally(() => {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            });
        });
    }
});
