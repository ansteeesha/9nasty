document.getElementById('callbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    console.log('Форма отправлена');
    
    if (!this.checkValidity()) {
        console.log('Форма не валидна'); 
        this.reportValidity();
        return;
    }
    
    console.log('Форма валидна, собираем данные');
    

    const formData = new FormData(this);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        topic: formData.get('topic'),
        timestamp: new Date().toLocaleString('ru-RU')
    };
    
    console.log('Собранные данные:', data);
    

    showCallbackModal(data);
    

    this.reset();
});


function showCallbackModal(data) {
    const modal = document.getElementById('callbackModal');
    const modalContent = document.getElementById('callbackModalContent');
    
    if (!modal || !modalContent) {
        console.error('Модальное окно не найдено!');
        return;
    }
    

    modalContent.innerHTML = `
        <div class="modal-data">
            <p><strong>Имя:</strong> ${data.name}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Телефон:</strong> ${data.phone}</p>
            <p><strong>Интересующая тема:</strong> ${data.topic}</p>
            <p><strong>Время отправки:</strong> ${data.timestamp}</p>
        </div>
        <div class="modal-success">
            <p style="margin-top: 15px; padding: 10px; background: #e8f5e8; border-radius: 5px; color: #4caf50; font-weight: bold;">
                ✅ Спасибо! Мы свяжемся с вами в ближайшее время!
            </p>
        </div>
    `;
    

    modal.style.display = 'block';
}


function closeModal() {
    const modal = document.getElementById('callbackModal');
    if (modal) {
        modal.style.display = 'none';
    }
}


document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
});


window.addEventListener('click', function(e) {
    const modal = document.getElementById('callbackModal');
    if (e.target === modal) {
        closeModal();
    }
});


document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('callbackModal');
    if (e.key === 'Escape' && modal && modal.style.display === 'block') {
        closeModal();
    }
});


document.addEventListener('DOMContentLoaded', function() {
    const colorBtn = document.getElementById('changeColorBtn');
    if (colorBtn) {
        colorBtn.addEventListener('click', function() {
            const colors = ['#ffcc00', '#4caf50', '#2196f3', '#ff5722', '#9c27b0'];
            const currentColor = this.style.backgroundColor || '#ffcc00';
            let newColor;
            
            do {
                newColor = colors[Math.floor(Math.random() * colors.length)];
            } while (newColor === currentColor);
            
            this.style.backgroundColor = newColor;
            this.style.color = '#fff';
            this.style.transform = 'scale(1.05)';
            this.textContent = 'Цвет изменен!';
            
 
            setTimeout(() => {
                this.
textContent = 'Узнать больше...';
                this.style.transform = 'scale(1)';
            }, 2000);
        });
    }
});


document.addEventListener('DOMContentLoaded', function() {
    const serviceItem1 = document.getElementById('serviceItem1');
    if (serviceItem1) {
        let isVisible = true;

        serviceItem1.addEventListener('click', function() {
            if (isVisible) {
                this.style.opacity = '0';
                this.style.transform = 'scale(0.8) translateY(-20px)';
                this.style.transition = 'all 0.5s ease';
                setTimeout(() => {
                    this.style.display = 'none';
                }, 500);
            } else {

                this.style.display = 'block';
                setTimeout(() => {
                    this.style.opacity = '1';
                    this.style.transform = 'scale(1) translateY(0)';
                }, 10);
            }
            isVisible = !isVisible;
        });
    }
});