document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // 2. Mobile Menu Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 3. Highlight current page in nav menu
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentPath.includes(href) && href !== 'index.html' && href !== '#') {
            link.classList.add('active');
        } else if (href === 'index.html' && (currentPath.endsWith('/') || currentPath.endsWith('index.html'))) {
            link.classList.add('active');
        }
    });

    // 4. Testimonials / Reviews Slider
    const reviewCards = document.querySelectorAll('.review-card');
    const dotsContainer = document.querySelector('.carousel-indicators');

    if (reviewCards.length > 0 && dotsContainer) {
        let currentSlide = 0;
        const totalSlides = reviewCards.length;

        // Clear placeholder dots
        dotsContainer.innerHTML = '';

        // Generate dots dynamically
        reviewCards.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('indicator-dot');
            if (index === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Go to review slide ${index + 1}`);
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.indicator-dot');
        const slider = document.querySelector('.reviews-container');

        function goToSlide(slideIndex) {
            currentSlide = slideIndex;
            slider.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            dots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        // Auto play reviews every 6 seconds
        let autoPlay = setInterval(() => {
            let nextSlide = (currentSlide + 1) % totalSlides;
            goToSlide(nextSlide);
        }, 6000);

        // Reset auto play on manual dot click
        dotsContainer.addEventListener('click', () => {
            clearInterval(autoPlay);
            autoPlay = setInterval(() => {
                let nextSlide = (currentSlide + 1) % totalSlides;
                goToSlide(nextSlide);
            }, 6000);
        });
    }

    // 5. Menu Tabs (Only executes on menu.html)
    const tabButtons = document.querySelectorAll('.menu-category-btn');
    const menuPanels = document.querySelectorAll('.menu-items-panel');

    if (tabButtons.length > 0 && menuPanels.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetPanelId = button.getAttribute('data-tab');

                // Remove active class from all buttons and panels
                tabButtons.forEach(btn => btn.classList.remove('active'));
                menuPanels.forEach(panel => panel.classList.remove('active'));

                // Add active class to target button and panel
                button.classList.add('active');
                const targetPanel = document.getElementById(targetPanelId);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                }
            });
        });
    }
});
