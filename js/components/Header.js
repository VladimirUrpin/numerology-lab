class Header extends HTMLElement {
    constructor() {
        super();
        this.isMobileMenuOpen = false;
    }

    connectedCallback() {
        this.render();
        this.initEventListeners();
    }

    render() {
        this.innerHTML = `
            <header>
                <div class="container">
                    <div class="header-content">
                        <div class="logo">
                            <span class="logo-icon">🔢</span>
                            <h1>Космос Чисел</h1>
                        </div>
                        <button class="mobile-menu-btn" aria-label="Открыть меню">
                            <i class="fas fa-bars"></i>
                        </button>
                        <nav>
                            <ul>
                                <li><a href="#home" class="nav-link active">Главная</a></li>
                                <li><a href="#about" class="nav-link">О нумерологии</a></li>
                                <li><a href="#calculators" class="nav-link">Калькуляторы</a></li>
                                <li><a href="#compatibility" class="nav-link">Совместимость</a></li>
                                <li><a href="#blog" class="nav-link">Блог</a></li>
                                <li><a href="#contacts" class="nav-link">Контакты</a></li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </header>
        `;
    }

    initEventListeners() {
        const menuBtn = this.querySelector('.mobile-menu-btn');
        const nav = this.querySelector('nav');
        const navLinks = this.querySelectorAll('.nav-link');

        // Мобильное меню
        menuBtn.addEventListener('click', () => this.toggleMobileMenu(menuBtn, nav));
        
        // Закрытие меню при клике на ссылку
        navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu(menuBtn, nav));
        });

        // Активное меню при скролле
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Закрытие меню при клике вне области
        document.addEventListener('click', (e) => this.handleClickOutside(e, nav, menuBtn));
    }

    toggleMobileMenu(menuBtn, nav) {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
        nav.classList.toggle('active');
        
        const icon = menuBtn.querySelector('i');
        icon.className = this.isMobileMenuOpen ? 'fas fa-times' : 'fas fa-bars';
        
        // Блокировка скролла при открытом меню
        document.body.style.overflow = this.isMobileMenuOpen ? 'hidden' : '';
    }

    closeMobileMenu(menuBtn, nav) {
        this.isMobileMenuOpen = false;
        nav.classList.remove('active');
        menuBtn.querySelector('i').className = 'fas fa-bars';
        document.body.style.overflow = '';
    }

    handleClickOutside(e, nav, menuBtn) {
        if (this.isMobileMenuOpen && 
            !nav.contains(e.target) && 
            !menuBtn.contains(e.target)) {
            this.closeMobileMenu(menuBtn, nav);
        }
    }

    handleScroll() {
        const header = this.querySelector('header');
        const scrolled = window.scrollY > 100;
        header.classList.toggle('scrolled', scrolled);
        
        // Обновление активных ссылок при скролле
        this.updateActiveNavLink();
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = this.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}

customElements.define('app-header', Header);