// Главный компонент приложения
class NumerologyApp extends HTMLElement {
    constructor() {
        super();
    }

    async connectedCallback() {
        await this.loadComponents();
        this.render();
        this.initApp();
    }

    async loadComponents() {
        try {
            // Динамически загружаем все компоненты
            await Promise.all([
                import('./components/Header.js'),
                import('./components/Hero.js'),
                import('./components/Features.js'),
                import('./components/Calculators.js'),
                import('./components/Blog.js'),
                import('./components/Footer.js')
            ]);
        } catch (error) {
            console.error('Error loading components:', error);
        }
    }

    render() {
        this.innerHTML = `
            <app-header></app-header>
            <main>
                <hero-section></hero-section>
                <features-section></features-section>
                <calculators-section></calculators-section>
                <blog-section></blog-section>
            </main>
            <app-footer></app-footer>
        `;
    }

    initApp() {
        this.initSmoothScroll();
        this.initScrollAnimations();
        console.log('NumerologyLab application started successfully');
    }

    initSmoothScroll() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (link) {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'start' 
                    });
                }
            }
        });
    }

    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { 
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Наблюдаем за всеми элементами с классом fade-in
        document.addEventListener('DOMContentLoaded', () => {
            document.querySelectorAll('.fade-in').forEach(el => {
                observer.observe(el);
            });
        });
    }
}

customElements.define('numerology-app', NumerologyApp);

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing NumerologyLab...');
});