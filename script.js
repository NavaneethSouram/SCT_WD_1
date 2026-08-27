/**
 * TASK 01 - MODERN RESPONSIVE LANDING PAGE INTERACTIVE ENGINE
 * Features: Fixed navbar morphing, ScrollSpy active link observer, smooth scrolling,
 * mobile drawer menu, staggered scroll reveals, portfolio filtering, contact form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. DOM Elements Reference ---
    const navbar = document.getElementById('navbar');
    const navMenu = document.getElementById('nav-menu');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.querySelectorAll('.nav-link');
    const revealElements = document.querySelectorAll('.reveal');
    const sections = document.querySelectorAll('section[id]');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const contactForm = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');
    const backToTopBtn = document.getElementById('back-to-top');

    // --- 2. Fixed Navbar Scroll State Switch ---
    const handleNavbarScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll(); // Initial invocation

    // --- 3. ScrollSpy Active Section Observer ---
    const sectionObserverOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies main upper portion
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === currentId || link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, sectionObserverOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // --- 4. Smooth Scroll Link Handling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId.startsWith('#')) return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                if (navMenu.classList.contains('open')) {
                    toggleMobileMenu(false);
                }

                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - (navHeight - 10);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 5. Mobile Hamburger Drawer Toggle ---
    const toggleMobileMenu = (forceState) => {
        const isOpen = typeof forceState === 'boolean' ? forceState : !navMenu.classList.contains('open');
        
        navMenu.classList.toggle('open', isOpen);
        hamburgerBtn.classList.toggle('open', isOpen);
        hamburgerBtn.setAttribute('aria-expanded', isOpen);
        
        // Prevent body scroll when drawer is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    hamburgerBtn.addEventListener('click', () => toggleMobileMenu());

    // Close menu when clicking outside drawer
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && 
            !navMenu.contains(e.target) && 
            !hamburgerBtn.contains(e.target)) {
            toggleMobileMenu(false);
        }
    });

    // --- 6. Scroll Reveal Animation Engine ---
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.getAttribute('data-delay');
                
                if (delay) {
                    setTimeout(() => {
                        element.classList.add('active');
                    }, parseInt(delay, 10));
                } else {
                    element.classList.add('active');
                }
                
                // Unobserve after entrance animation
                observer.unobserve(element);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 7. Portfolio Showcase Filtering ---
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active state from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // --- 8. Interactive Contact Form Validation ---
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            // Reset errors
            document.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('error'));

            // Name check
            if (!nameInput.value.trim()) {
                nameInput.closest('.form-group').classList.add('error');
                isValid = false;
            }

            // Email check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailInput.closest('.form-group').classList.add('error');
                isValid = false;
            }

            // Message check
            if (!messageInput.value.trim()) {
                messageInput.closest('.form-group').classList.add('error');
                isValid = false;
            }

            if (isValid) {
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalBtnText = submitBtn.innerHTML;

                // Loading State
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span>SENDING...</span>`;

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                    
                    formAlert.className = 'form-response-alert success';
                    formAlert.innerHTML = `✓ Thank you! Your message has been received. We will contact you within 24 hours.`;
                    formAlert.setAttribute('aria-hidden', 'false');
                    
                    contactForm.reset();

                    setTimeout(() => {
                        formAlert.style.display = 'none';
                    }, 6000);
                }, 1200);
            }
        });
    }
});
