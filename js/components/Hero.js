class HeroSection extends HTMLElement {
    connectedCallback() {
        this.render();
    }

    render() {
        this.innerHTML = `
            <section class="hero" id="home">
                <div class="container">
                    <h2>Раскройте тайны вашей судьбы с помощью чисел</h2>
                    <p>NumerologyLab превращает сложные нумерологические расчеты в простые инструменты для самопознания и планирования жизни</p>
                    <a href="#calculators" class="btn">
                        <i class="fas fa-calculator"></i>
                        Рассчитайте свое Число Жизненного Пути
                    </a>
                </div>
            </section>
        `;
    }
}

customElements.define('hero-section', HeroSection);