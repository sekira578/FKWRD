document.addEventListener('DOMContentLoaded', () => {
    // 1. Загрузка данных из JSON
    fetch('data.json')
        .then(response => {
            if (!response.ok) throw new Error('Сетевая ошибка');
            return response.json();
        })
        .then(data => {
            renderCards(data);
            initScrollAnimations();
        })
        .catch(error => {
            console.error('Ошибка загрузки JSON:', error);
            document.getElementById('bento-container').innerHTML = 
                '<p style="color:red; text-align:center; grid-column: 1/-1;">Ошибка загрузки карточек. Убедитесь, что сайт запущен через локальный сервер.</p>';
        });

    // 2. Функция рендера карточек
    function renderCards(cards) {
        const container = document.getElementById('bento-container');
        
        cards.forEach((card, index) => {
            const cardEl = document.createElement('a');
            cardEl.href = card.link || "#"; // Ссылка из JSON
            // Присваиваем класс для сетки bento (card-0, card-1 и тд)
            cardEl.className = `bento-card card-${index} fade-in-up`;
            
            // Генерация тегов (стек технологий)
            const tagsHTML = card.tags.map(tag => `<span>${tag}</span>`).join('');

            cardEl.innerHTML = `
                <div>
                    <div class="card-icon"><i class="${card.icon}"></i></div>
                    <h3>${card.title}</h3>
                    <p>${card.description}</p>
                </div>
                <div class="card-tags">
                    ${tagsHTML}
                </div>
            `;
            
            container.appendChild(cardEl);
        });
    }

    // 3. Плавные анимации при скролле (Intersection Observer)
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Находим все элементы с классами fade-in-up и fade-in-top
        document.querySelectorAll('.fade-in-up, .fade-in-top').forEach(el => {
            observer.observe(el);
        });
        
        // Сразу показываем хедер и навигацию
        setTimeout(() => {
            document.querySelector('.navbar').classList.add('visible');
            document.querySelector('.hero-content').classList.add('visible');
        }, 100);
    }
});