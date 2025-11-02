class BlogSection extends HTMLElement {
    connectedCallback() {
        this.render();
    }

    render() {
        this.innerHTML = `
            <section class="blog" id="blog">
                <div class="container">
                    <div class="section-title">
                        <h2>Полезные статьи о нумерологии</h2>
                        <p>Углубите свои знания с помощью наших экспертных материалов</p>
                    </div>
                    <div class="blog-grid">
                        ${this.renderBlogCards()}
                    </div>
                </div>
            </section>
        `;
    }

    renderBlogCards() {
        const articles = [
            {
                image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
                title: 'Мастер-числа 11, 22, 33: сила и ответственность',
                description: 'Узнайте о особых вибрациях мастер-чисел и их влиянии на вашу жизнь',
                link: '#'
            },
            {
                image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
                title: 'Кармические числа: уроки прошлых жизней',
                description: 'Как распознать и работать с кармическими числами 13, 14, 16 и 19',
                link: '#'
            },
            {
                image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
                title: 'Личный год: как планировать жизнь по циклам',
                description: 'Определите свой текущий личный год и используйте его энергию для достижения целей',
                link: '#'
            }
        ];

        return articles.map(article => `
            <div class="blog-card fade-in">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
                <div class="blog-card-content">
                    <h3>${article.title}</h3>
                    <p>${article.description}</p>
                    <a href="${article.link}">Читать далее →</a>
                </div>
            </div>
        `).join('');
    }
}

customElements.define('blog-section', BlogSection);