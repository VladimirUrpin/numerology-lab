class FeaturesSection extends HTMLElement {
    connectedCallback() {
        this.render();
        this.initEventListeners();
    }

    render() {
        this.innerHTML = `
            <section class="features" id="about">
                <div class="container">
                    <div class="section-title">
                        <h2>Наши возможности</h2>
                        <p>Откройте для себя полный спектр нумерологических инструментов для самопознания</p>
                    </div>
                    <div class="features-grid">
                        ${this.renderFeatureCards()}
                    </div>
                </div>
            </section>
        `;
    }

    renderFeatureCards() {
        const features = [
            {
                icon: '🌌',
                title: 'Число Жизненного Пути',
                description: 'Узнайте свое основное число, которое определяет ваш жизненный путь и предназначение',
                tab: 'life-path'
            },
            {
                icon: '💫',
                title: 'Совместимость',
                description: 'Проанализируйте совместимость с партнером, друзьями или коллегами по числам',
                tab: 'compatibility'
            },
			{
            icon: '💍', 
            title: 'Дата Свадьбы',
            description: 'Подберите идеальную дату для бракосочетания на основе нумерологии',
            tab: 'wedding'
			},
            {
                icon: '📅',
                title: 'Планирование',
                description: 'Определите благоприятные дни для важных событий с помощью нумерологии',
                tab: 'planning'
            },
            {
                icon: '📊',
                title: 'Матрица Судьбы',
                description: 'Получите полный нумерологический портрет с помощью современной матрицы',
                tab: 'matrix'
            },
            {
                icon: '👤',
                title: 'Нумерологический портрет',
                description: 'Полный анализ личности по Ф.И.О. с детальной расшифровкой',
                tab: 'portrait'
            }
        ];

        return features.map(feature => `
            <div class="feature-card fade-in" data-tab="${feature.tab}">
                <div class="feature-icon">${feature.icon}</div>
                <h3>${feature.title}</h3>
                <p>${feature.description}</p>
            </div>
        `).join('');
    }

    initEventListeners() {
        this.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('click', () => {
                const tabName = card.dataset.tab;
                this.switchToCalculatorTab(tabName);
            });
        });
    }

    switchToCalculatorTab(tabName) {
        // Находим компонент calculators-section и переключаем таб
        const calculatorsSection = document.querySelector('calculators-section');
        if (calculatorsSection) {
            calculatorsSection.switchToTab(tabName);
        }
        
        // Прокручиваем к калькуляторам
        document.getElementById('calculators').scrollIntoView({ 
            behavior: 'smooth' 
        });
    }
}

customElements.define('features-section', FeaturesSection);