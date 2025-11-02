class Footer extends HTMLElement {
    connectedCallback() {
        this.render();
    }

    render() {
        this.innerHTML = `
            <footer id="contacts">
                <div class="container">
                    <div class="footer-content">
                        <div class="footer-column">
                            <h3>Космос Чисел</h3>
                            <p>NumerologyLab - ваш проводник в мире нумерологии. Мы превращаем сложные расчеты в простые инструменты для самопознания.</p>
                        </div>
                        <div class="footer-column">
                            <h3>Калькуляторы</h3>
                            <ul>
                                <li><a href="#calculators">Число Жизненного Пути</a></li>
                                <li><a href="#calculators">Число Судьбы</a></li>
                                <li><a href="#calculators">Число Души</a></li>
                                <li><a href="#calculators">Совместимость</a></li>
                                <li><a href="#calculators">Матрица Судьбы</a></li>
                            </ul>
                        </div>
                        <div class="footer-column">
                            <h3>Ресурсы</h3>
                            <ul>
                                <li><a href="#blog">Блог</a></li>
                                <li><a href="#about">О нумерологии</a></li>
                                <li><a href="#">Словарь терминов</a></li>
                                <li><a href="#">Частые вопросы</a></li>
                            </ul>
                        </div>
                        <div class="footer-column">
                            <h3>Контакты</h3>
                            <ul>
                                <li>Email: info@numerologylab.ru</li>
                                <li>Телефон: +7 (999) 123-45-67</li>
                                <li>Социальные сети:</li>
                                <li>
                                    <a href="#">VK</a> | 
                                    <a href="#">Telegram</a> | 
                                    <a href="#">YouTube</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="copyright">
                        <p>&copy; 2024 NumerologyLab "Космос Чисел". Все права защищены.</p>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('app-footer', Footer);