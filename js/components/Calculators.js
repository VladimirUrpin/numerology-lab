import { NumerologyCalculator } from '../services/NumerologyCalculator.js';

class CalculatorsSection extends HTMLElement {
    constructor() {
        super();
        this.currentTab = 'life-path';
        this.currentMethod = 'names';
    }

    connectedCallback() {
        this.render();
        this.initEventListeners();
    }

    render() {
        this.innerHTML = `
            <section class="calculators" id="calculators">
                <div class="container">
                    <div class="section-title">
                        <h2>Нумерологические калькуляторы</h2>
                        <p>Выберите нужный калькулятор и получите персональную расшифровку</p>
                    </div>
                    
                    <div class="calculator-tabs">
                        ${this.renderTabs()}
                    </div>
                    
                    <div class="calculator-content">
                        ${this.renderCurrentCalculator()}
                    </div>
                </div>
            </section>
        `;
    }

    renderTabs() {
        const tabs = [
            { id: 'life-path', icon: 'fas fa-user', label: 'Число Жизненного Пути' },
            { id: 'compatibility', icon: 'fas fa-heart', label: 'Совместимость' },
			{ id: 'wedding', icon: 'fas fa-ring', label: 'Дата Свадьбы' }, 
            { id: 'planning', icon: 'fas fa-calendar-alt', label: 'Планирование' },
            { id: 'matrix', icon: 'fas fa-th', label: 'Матрица Судьбы' },
            { id: 'portrait', icon: 'fas fa-id-card', label: 'Нумерологический портрет' }
        ];

        return tabs.map(tab => `
            <div class="calculator-tab ${this.currentTab === tab.id ? 'active' : ''}" 
                 data-tab="${tab.id}">
                <i class="${tab.icon}"></i> ${tab.label}
            </div>
        `).join('');
    }

    renderCurrentCalculator() {
        switch (this.currentTab) {
			case 'life-path':
				return this.renderLifePathCalculator();
			case 'compatibility':
				return this.renderCompatibilityCalculator();
			case 'wedding': // НОВЫЙ CASE
				return this.renderWeddingCalculator();
			case 'planning':
				return this.renderPlanningCalculator();
			case 'matrix':
				return this.renderMatrixCalculator();
			case 'portrait':
				return this.renderPortraitCalculator();
            default:
                return '<div>Калькулятор в разработке</div>';
        }
    }

    renderLifePathCalculator() {
        return `
            <form class="calculator-form" id="life-path-form">
                <h3>Расчет Числа Жизненного Пути</h3>
                <p>Введите вашу дату рождения, чтобы узнать основное число вашей жизни</p>
                
                <div class="form-group">
                    <label for="birth-date">Дата рождения</label>
                    <input type="date" id="birth-date" required max="${this.getMaxDate()}">
                </div>
                
                <button type="submit" class="btn">
                    <i class="fas fa-calculator"></i> Рассчитать
                </button>
                
                <div class="calculator-result" id="life-path-result">
                    <h3>Ваше Число Жизненного Пути</h3>
                    <div class="result-number" id="life-path-number"></div>
                    <p id="life-path-description"></p>
                    
                    <div class="strengths">
                        <h4><i class="fas fa-star"></i> Сильные стороны</h4>
                        <p id="life-path-strengths"></p>
                    </div>
                    
                    <div class="weaknesses">
                        <h4><i class="fas fa-exclamation-triangle"></i> Слабые стороны</h4>
                        <p id="life-path-weaknesses"></p>
                    </div>
                    
                    <div class="advice">
                        <h4><i class="fas fa-lightbulb"></i> Советы по развитию</h4>
                        <p id="life-path-advice"></p>
                    </div>
                </div>
            </form>
        `;
    }

    renderCompatibilityCalculator() {
        return `
            <form class="calculator-form" id="compatibility-form">
                <h3>Расчет совместимости по числам судьбы</h3>
                <p>Выберите метод расчета и введите данные двух людей для анализа их совместимости</p>
                
                <div class="method-selector">
                    <div class="method-option active" data-method="names">
                        <div class="method-icon"><i class="fas fa-user-friends"></i></div>
                        <div>По именам</div>
                    </div>
                    <div class="method-option" data-method="birthdates">
                        <div class="method-icon"><i class="fas fa-birthday-cake"></i></div>
                        <div>По датам рождения</div>
                    </div>
                    <div class="method-option" data-method="combined">
                        <div class="method-icon"><i class="fas fa-random"></i></div>
                        <div>Комбинированный</div>
                    </div>
                </div>
                
                <div class="form-group" id="person1-name-group">
                    <label for="person1-name">Имя первого человека</label>
                    <input type="text" id="person1-name" placeholder="Введите полное имя">
                </div>
                
                <div class="form-group" id="person1-birthdate-group" style="display: none;">
                    <label for="person1-birthdate">Дата рождения первого человека</label>
                    <input type="date" id="person1-birthdate" max="${this.getMaxDate()}">
                </div>
                
                <div class="form-group" id="person2-name-group">
                    <label for="person2-name">Имя второго человека</label>
                    <input type="text" id="person2-name" placeholder="Введите полное имя">
                </div>
                
                <div class="form-group" id="person2-birthdate-group" style="display: none;">
                    <label for="person2-birthdate">Дата рождения второго человека</label>
                    <input type="date" id="person2-birthdate" max="${this.getMaxDate()}">
                </div>
                
                <button type="submit" class="btn">
                    <i class="fas fa-heart"></i> Рассчитать совместимость
                </button>
                
                <div class="calculator-result" id="compatibility-result">
                    <h3>Результат совместимости</h3>
                    <div class="compatibility-result">
                        <div class="compatibility-score" id="compatibility-percentage">0%</div>
                        <div class="compatibility-bar">
                            <div class="compatibility-fill" id="compatibility-fill" style="width: 0%"></div>
                        </div>
                        <p id="compatibility-description"></p>
                        
                        <div class="strengths">
                            <h4><i class="fas fa-star"></i> Сильные стороны отношений</h4>
                            <p id="compatibility-strengths"></p>
                        </div>
                        
                        <div class="weaknesses">
                            <h4><i class="fas fa-exclamation-triangle"></i> Проблемные зоны</h4>
                            <p id="compatibility-weaknesses"></p>
                        </div>
                        
                        <div class="advice">
                            <h4><i class="fas fa-lightbulb"></i> Советы для гармонии</h4>
                            <p id="compatibility-advice"></p>
                        </div>
                    </div>
                </div>
            </form>
        `;
    }

// ДОБАВЛЯЕМ НОВЫЙ МЕТОД:
renderWeddingCalculator() {
    const currentYear = new Date().getFullYear();
    const nextYear = currentYear + 1;
    
    return `
        <form class="calculator-form" id="wedding-form">
            <h3><i class="fas fa-ring"></i> Расчет благоприятной даты свадьбы</h3>
            <p>Подберите идеальную дату для бракосочетания на основе нумерологической совместимости</p>
            
            <div class="form-group">
                <label for="wedding-person1-name">Имя жениха</label>
                <input type="text" id="wedding-person1-name" placeholder="Введите полное имя" required>
            </div>
            
            <div class="form-group">
                <label for="wedding-person1-birthdate">Дата рождения жениха</label>
                <input type="date" id="wedding-person1-birthdate" required max="${this.getMaxDate()}">
            </div>
            
            <div class="form-group">
                <label for="wedding-person2-name">Имя невесты</label>
                <input type="text" id="wedding-person2-name" placeholder="Введите полное имя" required>
            </div>
            
            <div class="form-group">
                <label for="wedding-person2-birthdate">Дата рождения невесты</label>
                <input type="date" id="wedding-person2-birthdate" required max="${this.getMaxDate()}">
            </div>
            
            <div class="form-group">
                <label for="wedding-year">Предпочтительный год для свадьбы</label>
                <select id="wedding-year">
                    <option value="${currentYear}">${currentYear} год</option>
                    <option value="${nextYear}" selected>${nextYear} год</option>
                    <option value="${nextYear + 1}">${nextYear + 1} год</option>
                </select>
            </div>
            
            <button type="submit" class="btn">
                <i class="fas fa-heart"></i> Найти идеальную дату
            </button>
            
            <div class="calculator-result" id="wedding-result">
                <h3>Результаты подбора даты свадьбы</h3>
                
                <div class="compatibility-overview" id="wedding-compatibility">
                    <!-- Общая совместимость будет здесь -->
                </div>
                
                <div class="wedding-dates-list" id="wedding-dates">
                    <!-- Список дат будет здесь -->
                </div>
                
                <div class="advice">
                    <h4><i class="fas fa-lightbulb"></i> Рекомендации для вашего союза</h4>
                    <p id="wedding-advice"></p>
                </div>
            </div>
        </form>
    `;
}

    renderPlanningCalculator() {
        return `
            <form class="calculator-form" id="planning-form">
                <h3>Нумерологическое планирование</h3>
                <p>Определите благоприятные и опасные дни для важных событий на основе вашего числа жизненного пути</p>
                
                <div class="form-group">
                    <label for="user-birthdate-planning">Ваша дата рождения</label>
                    <input type="date" id="user-birthdate-planning" required max="${this.getMaxDate()}">
                </div>
                
                <div class="form-group">
                    <label for="event-type">Тип события</label>
                    <select id="event-type">
                        <option value="business">Бизнес/Карьера</option>
                        <option value="love">Любовь/Отношения</option>
                        <option value="health">Здоровье</option>
                        <option value="travel">Путешествия</option>
                        <option value="creativity">Творчество</option>
                        <option value="family">Семья/Дом</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="planning-period">Период планирования</label>
                    <select id="planning-period">
                        <option value="week">Следующая неделя</option>
                        <option value="month">Следующий месяц</option>
                        <option value="quarter">Следующий квартал</option>
                        <option value="year">Следующий год</option>
                    </select>
                </div>
                
                <button type="submit" class="btn">
                    <i class="fas fa-calendar-check"></i> Найти благоприятные дни
                </button>
                
                <div class="calculator-result" id="planning-result">
                    <h3>Рекомендации по планированию</h3>
                    
                    <div class="days-list" id="favorable-days">
                        <!-- Благоприятные дни будут добавлены здесь -->
                    </div>
                    
                    <div class="weaknesses">
                        <h4><i class="fas fa-exclamation-triangle"></i> Опасные дни</h4>
                        <div class="days-list" id="dangerous-days">
                            <!-- Опасные дни будут добавлены здесь -->
                        </div>
                    </div>
                    
                    <div class="advice">
                        <h4><i class="fas fa-lightbulb"></i> Рекомендации по планированию</h4>
                        <p id="planning-advice"></p>
                    </div>
                </div>
            </form>
        `;
    }

    renderMatrixCalculator() {
        return `
            <form class="calculator-form" id="matrix-form">
                <h3>Матрица Судьбы</h3>
                <p>Получите полный нумерологический портрет по дате рождения</p>
                
                <div class="form-group">
                    <label for="matrix-birthdate">Дата рождения</label>
                    <input type="date" id="matrix-birthdate" required max="${this.getMaxDate()}">
                </div>
                
                <button type="submit" class="btn">
                    <i class="fas fa-th"></i> Построить матрицу
                </button>
                
                <div class="calculator-result" id="matrix-result">
                    <h3>Ваша матрица судьбы</h3>
                    
                    <div class="matrix-container" id="matrix-container">
                        <!-- Матрица будет сгенерирована скриптом -->
                    </div>
                    
                    <div class="matrix-description" id="matrix-description"></div>
                    
                    <div class="strengths">
                        <h4><i class="fas fa-star"></i> Ваши таланты и способности</h4>
                        <p id="matrix-strengths"></p>
                    </div>
                    
                    <div class="weaknesses">
                        <h4><i class="fas fa-exclamation-triangle"></i> Кармические задачи</h4>
                        <p id="matrix-weaknesses"></p>
                    </div>
                    
                    <div class="advice">
                        <h4><i class="fas fa-lightbulb"></i> Рекомендации по развитию</h4>
                        <p id="matrix-advice"></p>
                    </div>
                </div>
            </form>
        `;
    }

    renderPortraitCalculator() {
        return `
            <form class="calculator-form" id="portrait-form">
                <h3>Нумерологический портрет личности</h3>
                <p>Полный анализ личности по Ф.И.О. с расчетом всех основных чисел и подробной расшифровкой</p>
                
                <div class="form-group">
                    <label for="full-name">Фамилия Имя Отчество</label>
                    <input type="text" id="full-name" placeholder="Введите ваше полное Ф.И.О." required>
                </div>
                
                <div class="form-group">
                    <label for="portrait-birthdate">Дата рождения</label>
                    <input type="date" id="portrait-birthdate" required max="${this.getMaxDate()}">
                </div>
                
                <button type="submit" class="btn">
                    <i class="fas fa-id-card"></i> Создать портрет
                </button>
                
                <div class="calculator-result" id="portrait-result">
                    <h3>Ваш нумерологический портрет</h3>
                    <p class="portrait-intro">На основе вашего Ф.И.О. и даты рождения мы рассчитали ключевые нумерологические числа, которые раскрывают вашу личность, таланты и жизненный путь.</p>
                    
                    <div class="portrait-grid">
                        <div class="portrait-card">
                            <h4><i class="fas fa-user"></i> Число Жизненного Пути</h4>
                            <div class="portrait-number" id="portrait-life-path"></div>
                            <div class="portrait-description" id="portrait-life-path-desc"></div>
                        </div>
                        
                        <div class="portrait-card">
                            <h4><i class="fas fa-star"></i> Число Судьбы</h4>
                            <div class="portrait-number" id="portrait-destiny"></div>
                            <div class="portrait-description" id="portrait-destiny-desc"></div>
                        </div>
                        
                        <div class="portrait-card">
                            <h4><i class="fas fa-heart"></i> Число Души</h4>
                            <div class="portrait-number" id="portrait-soul"></div>
                            <div class="portrait-description" id="portrait-soul-desc"></div>
                        </div>
                        
                        <div class="portrait-card">
                            <h4><i class="fas fa-eye"></i> Число Внешнего Облика</h4>
                            <div class="portrait-number" id="portrait-appearance"></div>
                            <div class="portrait-description" id="portrait-appearance-desc"></div>
                        </div>
                        
                        <div class="portrait-card">
                            <h4><i class="fas fa-birthday-cake"></i> Число Дня Рождения</h4>
                            <div class="portrait-number" id="portrait-birthday"></div>
                            <div class="portrait-description" id="portrait-birthday-desc"></div>
                        </div>
                        
                        <div class="portrait-card">
                            <h4><i class="fas fa-balance-scale"></i> Число Кармического Долга</h4>
                            <div class="portrait-number" id="portrait-karmic"></div>
                            <div class="portrait-description" id="portrait-karmic-desc"></div>
                        </div>
                    </div>
                    
                    <div class="strengths">
                        <h4><i class="fas fa-star"></i> Ваши ключевые качества и таланты</h4>
                        <p id="portrait-strengths"></p>
                    </div>
                    
                    <div class="weaknesses">
                        <h4><i class="fas fa-exclamation-triangle"></i> Зоны развития и вызовы</h4>
                        <p id="portrait-weaknesses"></p>
                    </div>
                    
                    <div class="advice">
                        <h4><i class="fas fa-lightbulb"></i> Рекомендации для гармоничной жизни</h4>
                        <p id="portrait-advice"></p>
                    </div>
                </div>
            </form>
        `;
    }

    initEventListeners() {
        // Переключение табов
        this.querySelectorAll('.calculator-tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchToTab(tab.dataset.tab));
        });

        // Обработчики форм
        this.setupFormHandlers();
    }

    switchToTab(tabName) {
        this.currentTab = tabName;
        this.render();
        this.initEventListeners();
    }

    setupFormHandlers() {
        switch (this.currentTab) {
            case 'life-path':
                this.setupLifePathForm();
                break;
            case 'compatibility':
                this.setupCompatibilityForm();
			case 'wedding': 
				this.setupWeddingForm(); 
                break;
            case 'planning':
                this.setupPlanningForm();
                break;
            case 'matrix':
                this.setupMatrixForm();
                break;
            case 'portrait':
                this.setupPortraitForm();
                break;
        }
    }

    setupLifePathForm() {
        const form = this.querySelector('#life-path-form');
        const result = this.querySelector('#life-path-result');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const birthDate = new Date(form.querySelector('#birth-date').value);
            
            if (!NumerologyCalculator.validateDate(birthDate)) {
                alert('Пожалуйста, введите корректную дату рождения');
                return;
            }

            const number = NumerologyCalculator.calculateLifePathNumber(birthDate);
            const descriptions = NumerologyCalculator.getLifePathDescriptions(number);
            
            this.querySelector('#life-path-number').textContent = number;
            this.querySelector('#life-path-description').textContent = descriptions.description;
            this.querySelector('#life-path-strengths').textContent = descriptions.strengths;
            this.querySelector('#life-path-weaknesses').textContent = descriptions.weaknesses;
            this.querySelector('#life-path-advice').textContent = descriptions.advice;
            
            result.style.display = 'block';
            result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }

    setupCompatibilityForm() {
        const form = this.querySelector('#compatibility-form');
        const methodOptions = this.querySelectorAll('.method-option');
        
        // Выбор метода расчета
        methodOptions.forEach(option => {
            option.addEventListener('click', () => {
                methodOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                this.currentMethod = option.dataset.method;
                this.updateMethodVisibility();
            });
        });

        // Отправка формы
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.calculateCompatibility();
        });

        this.updateMethodVisibility();
    }

    updateMethodVisibility() {
        const nameGroups = [
            this.querySelector('#person1-name-group'),
            this.querySelector('#person2-name-group')
        ];
        const dateGroups = [
            this.querySelector('#person1-birthdate-group'),
            this.querySelector('#person2-birthdate-group')
        ];

        switch (this.currentMethod) {
            case 'names':
                nameGroups.forEach(group => group.style.display = 'block');
                dateGroups.forEach(group => group.style.display = 'none');
                break;
            case 'birthdates':
                nameGroups.forEach(group => group.style.display = 'none');
                dateGroups.forEach(group => group.style.display = 'block');
                break;
            case 'combined':
                nameGroups.forEach(group => group.style.display = 'block');
                dateGroups.forEach(group => group.style.display = 'block');
                break;
        }
    }

    calculateCompatibility() {
        // Базовая реализация расчета совместимости
        const percentage = Math.floor(Math.random() * 60) + 40; // 40-100%
        const result = this.querySelector('#compatibility-result');
        
        this.querySelector('#compatibility-percentage').textContent = `${percentage}%`;
        this.querySelector('#compatibility-fill').style.width = `${percentage}%`;
        
        let description, strengths, weaknesses, advice;
        
        if (percentage >= 85) {
            description = "Исключительная совместимость! Ваши энергии идеально гармонируют друг с другом.";
            strengths = "Глубокая эмоциональная связь, полное взаимопонимание, общие цели и ценности.";
            weaknesses = "Возможна излишняя зависимость друг от друга, риск потери индивидуальности.";
            advice = "Сохраняйте личное пространство и интересы, поддерживайте индивидуальное развитие.";
        } else if (percentage >= 70) {
            description = "Очень хорошая совместимость. У вас прочная основа для гармоничных отношений.";
            strengths = "Сильная эмоциональная связь, общие интересы и ценности, способность конструктивно решать конфликты.";
            weaknesses = "Периодические недопонимания из-за разного темперамента.";
            advice = "Учитесь открытому и честному общению, находите компромиссы в спорных вопросах.";
        } else {
            description = "Умеренная совместимость. Отношения имеют потенциал, но потребуют работы и взаимных уступок.";
            strengths = "Взаимный интерес и притяжение, возможность роста через преодоление различий.";
            weaknesses = "Значительные различия в ценностях и жизненных приоритетах, частые недопонимания.";
            advice = "Фокусируйтесь на общих целях и интересах, развивайте терпимость к различиям.";
        }

        this.querySelector('#compatibility-description').textContent = description;
        this.querySelector('#compatibility-strengths').textContent = strengths;
        this.querySelector('#compatibility-weaknesses').textContent = weaknesses;
        this.querySelector('#compatibility-advice').textContent = advice;
        
        result.style.display = 'block';
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

	setupWeddingForm() {
		const form = this.querySelector('#wedding-form');
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			this.calculateWeddingDate();
    });
}

    setupPlanningForm() {
        const form = this.querySelector('#planning-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.calculatePlanning();
        });
    }

calculateWeddingDate() {
    const form = this.querySelector('#wedding-form');
    const result = this.querySelector('#wedding-result');
    
    const person1Name = form.querySelector('#wedding-person1-name').value;
    const person1Birthdate = new Date(form.querySelector('#wedding-person1-birthdate').value);
    const person2Name = form.querySelector('#wedding-person2-name').value;
    const person2Birthdate = new Date(form.querySelector('#wedding-person2-birthdate').value);
    const preferredYear = parseInt(form.querySelector('#wedding-year').value);
    
    // Валидация
    if (!NumerologyCalculator.validateName(person1Name) || 
        !NumerologyCalculator.validateName(person2Name)) {
        alert('Пожалуйста, введите корректные имена (минимум 2 символа)');
        return;
    }
    
    if (!NumerologyCalculator.validateDate(person1Birthdate) || 
        !NumerologyCalculator.validateDate(person2Birthdate)) {
        alert('Пожалуйста, введите корректные даты рождения');
        return;
    }
    
    // Расчет
    const weddingData = NumerologyCalculator.calculateWeddingDate(
        person1Birthdate, 
        person2Birthdate, 
        preferredYear
    );
    
    this.displayWeddingResults(weddingData, person1Name, person2Name);
    result.style.display = 'block';
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

displayWeddingResults(weddingData, person1Name, person2Name) {
    const compatibilityElement = this.querySelector('#wedding-compatibility');
    const datesElement = this.querySelector('#wedding-dates');
    const adviceElement = this.querySelector('#wedding-advice');
    
    // Отображаем общую совместимость
    compatibilityElement.innerHTML = `
        <div class="compatibility-result">
            <h4>Общая нумерологическая совместимость</h4>
            <div class="compatibility-score">${weddingData.compatibility}</div>
            <div class="compatibility-details">
                <p><strong>${person1Name}:</strong> Число Жизненного Пути ${weddingData.lifePath1}</p>
                <p><strong>${person2Name}:</strong> Число Жизненного Пути ${weddingData.lifePath2}</p>
            </div>
        </div>
    `;
    
    // Отображаем список дат
    if (weddingData.favorableDates.length > 0) {
        let datesHTML = '<h4>Рекомендуемые даты для свадьбы</h4>';
        
        weddingData.favorableDates.forEach((dateInfo, index) => {
            const dateStr = dateInfo.date.toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                weekday: 'long'
            });
            
            const dateNumber = NumerologyCalculator.calculateDateNumber(dateInfo.date);
            
            datesHTML += `
                <div class="day-item ${index < 3 ? 'featured' : ''}">
                    <div>
                        <div class="day-date">${dateStr}</div>
                        <div class="day-weekday">Число даты: ${dateNumber}</div>
                    </div>
                    <div class="day-description">
                        <strong>${dateInfo.description}</strong><br>
                        ${dateInfo.numerology}
                    </div>
                    <div class="day-rating rating-${this.getRatingClass(dateInfo.score)}">
                        ${dateInfo.score}%
                    </div>
                </div>
            `;
        });
        
        datesElement.innerHTML = datesHTML;
    } else {
        datesElement.innerHTML = '<p>К сожалению, не найдено благоприятных дат в выбранном году.</p>';
    }
    
    // Отображаем рекомендации
    adviceElement.textContent = weddingData.advice;
}

// И сразу после него добавляем вспомогательный метод:
getRatingClass(score) {
    if (score >= 80) return 'good';
    if (score >= 60) return 'neutral';
    return 'bad';
}

    calculatePlanning() {
        // Базовая реализация планирования
        const favorableDays = this.querySelector('#favorable-days');
        const dangerousDays = this.querySelector('#dangerous-days');
        
        favorableDays.innerHTML = `
            <div class="day-item">
                <div>
                    <div class="day-date">${this.getFutureDate(2)}</div>
                    <div class="day-weekday">пн</div>
                </div>
                <div class="day-description">Идеальный день для карьерных прорывов</div>
                <div class="day-rating rating-good">Благоприятный</div>
            </div>
            <div class="day-item">
                <div>
                    <div class="day-date">${this.getFutureDate(5)}</div>
                    <div class="day-weekday">чт</div>
                </div>
                <div class="day-description">Прекрасный день для романтических встреч</div>
                <div class="day-rating rating-good">Благоприятный</div>
            </div>
        `;
        
        dangerousDays.innerHTML = `
            <div class="day-item dangerous">
                <div>
                    <div class="day-date">${this.getFutureDate(3)}</div>
                    <div class="day-weekday">вт</div>
                </div>
                <div class="day-description">Возможны финансовые потери</div>
                <div class="day-rating rating-bad">Опасный</div>
            </div>
        `;
        
        this.querySelector('#planning-advice').textContent = 
            "Планируйте важные события на благоприятные дни для достижения лучших результатов.";
        
        this.querySelector('#planning-result').style.display = 'block';
    }

    setupMatrixForm() {
        const form = this.querySelector('#matrix-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.calculateMatrix();
        });
    }

    calculateMatrix() {
        const container = this.querySelector('#matrix-container');
        let gridHTML = '';
        
        for (let i = 1; i <= 9; i++) {
            const isActive = Math.random() > 0.5;
            gridHTML += `<div class="matrix-cell ${isActive ? 'active' : ''}">${i}</div>`;
        }
        
        container.innerHTML = gridHTML;
        this.querySelector('#matrix-description').innerHTML = 
            '<p>Ваша матрица показывает сильные связи с числами 1, 4, 7 и 9.</p>';
        this.querySelector('#matrix-strengths').textContent = 
            "Сильный аналитический ум, развитая интуиция, практичность, творческие способности.";
        this.querySelector('#matrix-weaknesses').textContent = 
            "Склонность к перфекционизму, трудности в принятии решений, излишняя критичность.";
        this.querySelector('#matrix-advice').textContent = 
            "Развивайте эмоциональный интеллект, учитесь делегировать задачи, практикуйте медитацию.";
        
        this.querySelector('#matrix-result').style.display = 'block';
    }

    setupPortraitForm() {
        const form = this.querySelector('#portrait-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.calculatePortrait();
        });
    }

    calculatePortrait() {
        // Базовая реализация портрета
        const numbers = [3, 5, 7, 2, 8, 6];
        const elements = [
            'portrait-life-path', 'portrait-destiny', 'portrait-soul',
            'portrait-appearance', 'portrait-birthday', 'portrait-karmic'
        ];
        
        elements.forEach((element, index) => {
            this.querySelector(`#${element}`).textContent = numbers[index];
            this.querySelector(`#${element}-desc`).textContent = 
                `Описание для числа ${numbers[index]}. Это число символизирует...`;
        });
        
        this.querySelector('#portrait-strengths').textContent = 
            "Творческие способности, коммуникабельность, аналитический ум, практичность, интуиция.";
        this.querySelector('#portrait-weaknesses').textContent = 
            "Нерешительность, перфекционизм, склонность к чрезмерному анализу, импульсивность.";
        this.querySelector('#portrait-advice').textContent = 
            "Развивайте уверенность в себе, учитесь принимать решения быстро, найдите баланс между анализом и действием.";
        
        this.querySelector('#portrait-result').style.display = 'block';
    }

    getMaxDate() {
        return new Date().toISOString().split('T')[0];
    }

    getFutureDate(days) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return date.toLocaleDateString('ru-RU');
    }
}

customElements.define('calculators-section', CalculatorsSection);