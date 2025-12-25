// script.js

// Плавная прокрутка по навигационным ссылкам
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Лайтбокс для галереи
const galleryImages = document.querySelectorAll('.gallery img');
let currentImageIndex = 0;

function createLightbox() {
  // Создаем элементы лайтбокса
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <div class="lightbox-content">
      <span class="close">&times;</span>
      <img src="" alt="" class="lightbox-img">
      <button class="lightbox-prev">‹</button>
      <button class="lightbox-next">›</button>
    </div>
  `;
  
  document.body.appendChild(lightbox);
  
  // Стили для лайтбокса
  const style = document.createElement('style');
  style.textContent = `
    .lightbox {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.95);
      z-index: 1000;
      justify-content: center;
      align-items: center;
    }
    
    .lightbox.show {
      display: flex;
      animation: fadeIn 0.3s;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    .lightbox-content {
      position: relative;
      max-width: 90%;
      max-height: 90%;
    }
    
    .lightbox-img {
      max-width: 100%;
      max-height: 80vh;
      border-radius: 10px;
    }
    
    .close {
      position: absolute;
      top: -40px;
      right: 0;
      color: #ff3b3b;
      font-size: 40px;
      cursor: pointer;
      transition: 0.3s;
    }
    
    .close:hover {
      color: #ff5e5e;
    }
    
    .lightbox-prev, .lightbox-next {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(255, 59, 59, 0.3);
      color: white;
      border: none;
      font-size: 40px;
      padding: 10px 20px;
      cursor: pointer;
      transition: 0.3s;
      border-radius: 5px;
    }
    
    .lightbox-prev:hover, .lightbox-next:hover {
      background: rgba(255, 59, 59, 0.7);
    }
    
    .lightbox-prev {
      left: -70px;
    }
    
    .lightbox-next {
      right: -70px;
    }
    
    @media (max-width: 768px) {
      .lightbox-prev, .lightbox-next {
        position: fixed;
        top: auto;
        bottom: 20px;
      }
      
      .lightbox-prev {
        left: 20px;
      }
      
      .lightbox-next {
        right: 20px;
      }
    }
  `;
  
  document.head.appendChild(style);
  
  // Получаем элементы лайтбокса
  const lightboxEl = document.querySelector('.lightbox');
  const lightboxImg = lightboxEl.querySelector('.lightbox-img');
  const closeBtn = lightboxEl.querySelector('.close');
  const prevBtn = lightboxEl.querySelector('.lightbox-prev');
  const nextBtn = lightboxEl.querySelector('.lightbox-next');
  
  // Открытие лайтбокса
  galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
      currentImageIndex = index;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxEl.classList.add('show');
      document.body.style.overflow = 'hidden'; // Блокируем скролл
    });
  });
  
  // Закрытие лайтбокса
  closeBtn.addEventListener('click', () => {
    lightboxEl.classList.remove('show');
    document.body.style.overflow = 'auto';
  });
  
  // Клик по фону
  lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl) {
      lightboxEl.classList.remove('show');
      document.body.style.overflow = 'auto';
    }
  });
  
  // Клавиатура
  document.addEventListener('keydown', (e) => {
    if (!lightboxEl.classList.contains('show')) return;
    
    switch(e.key) {
      case 'Escape':
        lightboxEl.classList.remove('show');
        document.body.style.overflow = 'auto';
        break;
      case 'ArrowLeft':
        showPrevImage();
        break;
      case 'ArrowRight':
        showNextImage();
        break;
    }
  });
  
  // Навигация по изображениям
  function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxImg.alt = galleryImages[currentImageIndex].alt;
  }
  
  function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex].src;
    lightboxImg.alt = galleryImages[currentImageIndex].alt;
  }
  
  prevBtn.addEventListener('click', showPrevImage);
  nextBtn.addEventListener('click', showNextImage);
}

// Анимация при скролле
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        
        // Для галереи - анимация каждой картинки отдельно
        if (entry.target.id === 'gallery') {
          const images = entry.target.querySelectorAll('.gallery img');
          images.forEach((img, index) => {
            setTimeout(() => {
              img.style.opacity = '1';
              img.style.transform = 'scale(1)';
            }, index * 100);
          });
        }
        
        // Для альбомов
        if (entry.target.id === 'albums') {
          const cards = entry.target.querySelectorAll('.album-card');
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, index * 150);
          });
        }
      }
    });
  }, observerOptions);
  
  // Наблюдаем за секциями
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
  });
  
  // Наблюдаем за картинками галереи
  const galleryImages = document.querySelectorAll('.gallery img');
  galleryImages.forEach(img => {
    img.style.opacity = '0';
    img.style.transform = 'scale(0.9)';
    img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  
  // Наблюдаем за карточками альбомов
  const albumCards = document.querySelectorAll('.album-card');
  albumCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
}

// Темная тема Spotify плееров
function styleSpotifyPlayers() {
  const iframes = document.querySelectorAll('iframe[src*="spotify"]');
  
  // Проверяем тему пользователя
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  iframes.forEach(iframe => {
    // Добавляем темную тему к URL Spotify
    const src = iframe.src;
    if (!src.includes('theme=')) {
      iframe.src = src + (src.includes('?') ? '&' : '?') + 'theme=0';
    }
  });
}

// Плавный переход между Spotify треками
function initSpotifyNavigation() {
  const spotifyPlayers = document.querySelectorAll('iframe[src*="spotify"]');
  
  // Добавляем кнопки управления
  spotifyPlayers.forEach(player => {
    const container = player.parentElement;
    if (!container.querySelector('.spotify-controls')) {
      const controls = document.createElement('div');
      controls.className = 'spotify-controls';
      controls.innerHTML = `
        <button class="spotify-play">▶ Воспроизвести</button>
        <button class="spotify-pause">⏸ Пауза</button>
      `;
      container.appendChild(controls);
      
      // Добавляем стили для кнопок
      const style = document.createElement('style');
      style.textContent = `
        .spotify-controls {
          margin-top: 10px;
          display: flex;
          gap: 10px;
        }
        
        .spotify-controls button {
          background: #1DB954;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          cursor: pointer;
          font-size: 14px;
          transition: 0.3s;
        }
        
        .spotify-controls button:hover {
          background: #1ed760;
          transform: scale(1.05);
        }
      `;
      document.head.appendChild(style);
    }
  });
}

// Таймер для отображения воспроизведения музыки
function initMusicTimer() {
  const timer = document.createElement('div');
  timer.className = 'music-timer';
  timer.innerHTML = `
    <div class="timer-content">
      <span class="timer-text">🎵 Слушаем Playboi Carti</span>
      <span class="timer-time">00:00</span>
    </div>
  `;
  
  document.body.appendChild(timer);
  
  // Стили для таймера
  const style = document.createElement('style');
  style.textContent = `
    .music-timer {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: rgba(255, 59, 59, 0.9);
      color: white;
      padding: 12px 20px;
      border-radius: 25px;
      z-index: 100;
      font-size: 14px;
      backdrop-filter: blur(10px);
      display: none;
      animation: slideIn 0.5s ease;
    }
    
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    .timer-content {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .timer-text {
      font-weight: bold;
    }
    
    .timer-time {
      background: rgba(0, 0, 0, 0.3);
      padding: 2px 8px;
      border-radius: 12px;
      font-family: monospace;
    }
    
    @media (max-width: 768px) {
      .music-timer {
        bottom: 10px;
        right: 10px;
        left: 10px;
        text-align: center;
      }
    }
  `;
  document.head.appendChild(style);
  
  // Запуск таймера
  let seconds = 0;
  const timerEl = document.querySelector('.music-timer');
  const timeEl = timerEl.querySelector('.timer-time');
  
  setInterval(() => {
    seconds++;
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    timeEl.textContent = `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, 1000);
  
  // Показываем таймер при взаимодействии с музыкой
  document.addEventListener('play', function(e) {
    if (e.target.tagName === 'IFRAME' && e.target.src.includes('spotify')) {
      timerEl.style.display = 'block';
    }
  }, true);
  
  // Скрываем при паузе
  document.addEventListener('pause', function(e) {
    if (e.target.tagName === 'IFRAME' && e.target.src.includes('spotify')) {
      setTimeout(() => {
        timerEl.style.display = 'none';
      }, 3000);
    }
  }, true);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎵 Playboi Carti Fan Site loaded');
  
  // Инициализируем все функции
  createLightbox();
  initScrollAnimations();
  styleSpotifyPlayers();
  initSpotifyNavigation();
  initMusicTimer();
  
  // Добавляем эффект параллакса для хедера
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });
  
  // Изменение цвета навигации при скролле
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('nav a');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.style.background = 'rgba(10, 10, 10, 0.95)';
      header.style.backdropFilter = 'blur(10px)';
      navLinks.forEach(link => {
        link.style.color = '#fff';
      });
    } else {
      header.style.background = '';
      header.style.backdropFilter = '';
      navLinks.forEach(link => {
        link.style.color = '';
      });
    }
  });
  
  // Добавляем год в футер
  const yearSpan = document.querySelector('footer p');
  if (yearSpan) {
    const currentYear = new Date().getFullYear();
    yearSpan.textContent = yearSpan.textContent.replace('2024', currentYear);
  }
});

// Функция для обновления Spotify плееров
function refreshSpotifyPlayers() {
  const iframes = document.querySelectorAll('iframe[src*="spotify"]');
  iframes.forEach(iframe => {
    const src = iframe.src;
    iframe.src = src; // Перезагружаем iframe
  });
}

// Кнопка для обновления музыки
function addRefreshButton() {
  const refreshBtn = document.createElement('button');
  refreshBtn.className = 'refresh-music-btn';
  refreshBtn.innerHTML = '🔄 Обновить музыку';
  refreshBtn.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    background: #ff3b3b;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 20px;
    cursor: pointer;
    z-index: 100;
    font-size: 14px;
    transition: 0.3s;
    box-shadow: 0 4px 15px rgba(255, 59, 59, 0.4);
  `;
  
  refreshBtn.addEventListener('mouseover', () => {
    refreshBtn.style.transform = 'scale(1.05)';
    refreshBtn.style.background = '#ff5e5e';
  });
  
  refreshBtn.addEventListener('mouseout', () => {
    refreshBtn.style.transform = 'scale(1)';
    refreshBtn.style.background = '#ff3b3b';
  });
  
  refreshBtn.addEventListener('click', refreshSpotifyPlayers);
  
  document.body.appendChild(refreshBtn);
}

// Инициализируем кнопку обновления
document.addEventListener('DOMContentLoaded', addRefreshButton);

// Добавьте эту функцию в конец script.js

// Модальное окно для альбомов
function initAlbumModal() {
  const modal = document.getElementById('player-modal');
  const closeBtn = document.querySelector('.close-modal');
  const playerContainer = document.getElementById('player-container');
  const spotifyBtns = document.querySelectorAll('.spotify-btn');
  
  // Открытие модального окна при клике на кнопку альбома
  spotifyBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const albumId = this.getAttribute('data-album');
      const albumName = this.parentElement.querySelector('h3').textContent;
      
      // Устанавливаем заголовок
      document.querySelector('#player-modal h3').textContent = `Слушаем: ${albumName}`;
      
      // Создаем iframe для альбома
      playerContainer.innerHTML = `
        <iframe style="border-radius:12px" 
                src="https://open.spotify.com/embed/album/${albumId}?utm_source=generator&theme=0" 
                width="100%" 
                height="400" 
                frameBorder="0" 
                allowfullscreen="" 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy">
        </iframe>
      `;
      
      // Показываем модальное окно
      modal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    });
  });
  
  // Закрытие модального окна
  closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    playerContainer.innerHTML = '';
  });
  
  // Закрытие по клику вне окна
  window.addEventListener('click', function(event) {
    if (event.target === modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
      playerContainer.innerHTML = '';
    }
  });
  
  // Закрытие по Escape
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
      playerContainer.innerHTML = '';
    }
  });
}

// Обновите инициализацию в DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎵 Playboi Carti Fan Site loaded');
  
  // Инициализируем все функции
  createLightbox();
  initScrollAnimations();
  styleSpotifyPlayers();
  initSpotifyNavigation();
  initMusicTimer();
  initAlbumModal(); // Добавляем эту строку
  addRefreshButton();
  
  // ... остальной код
});