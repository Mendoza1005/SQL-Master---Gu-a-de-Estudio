document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Theme Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
    });

    // --- 2. Mobile Sidebar Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');

    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target) && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        }
    });

    // --- 3. Scroll Behavior & Intersection Observer ---
    const scrollContainer = document.getElementById('scroll-container');
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.nav-link');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');

    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close sidebar on mobile after click
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if(targetSection) {
                scrollContainer.scrollTo({
                    top: targetSection.offsetTop - 50,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer to trigger Section Animations and update active nav link
    const observerOptions = {
        root: scrollContainer,
        rootMargin: '0px',
        threshold: 0.3
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Animate in
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Update active link
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Trigger initial classes for sections already in view
    setTimeout(() => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if(rect.top < window.innerHeight) {
                section.classList.add('visible');
            }
        });
    }, 100);

    // --- 4. Reading Progress Bar ---
    scrollContainer.addEventListener('scroll', () => {
        const scrollTop = scrollContainer.scrollTop;
        const scrollHeight = scrollContainer.scrollHeight - scrollContainer.clientHeight;
        
        if (scrollHeight > 0) {
            const scrollPercentage = (scrollTop / scrollHeight) * 100;
            progressFill.style.width = scrollPercentage + '%';
            progressText.innerText = Math.round(scrollPercentage) + '%';
        }
    });

    // --- 5. Code Copy Functionality (Optional Enhancement) ---
    // Added a simple interactive touch to the code headers
    const codeWindows = document.querySelectorAll('.code-window');
    codeWindows.forEach(cw => {
        cw.addEventListener('mouseenter', () => {
            cw.style.boxShadow = 'inset 0 2px 10px rgba(6, 182, 212, 0.2), 0 0 20px rgba(0,0,0,0.4)';
        });
        cw.addEventListener('mouseleave', () => {
            cw.style.boxShadow = 'inset 0 2px 10px rgba(0,0,0,0.2)';
        });
    });

});
