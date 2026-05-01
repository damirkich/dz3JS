  (function() {
    // ---------- ГЕНЕРАЦІЯ ТЕСТОВИХ ЗОБРАЖЕНЬ (висока роздільна здатність) ----------
    // Використовуємо якісні зображення з unsplash (великі файли, щоб імітувати важкі картинки)
    // Додаємо параметри для WebP де можливо (сучасні браузери отримають WebP, якщо підтримують)
    // Щоб продемонструвати оптимізацію – частина зображень у форматі WebP (якщо браузер підтримує)
    
    const imagesList = [
      {
        description: '🏔️ Гірське озеро',
        // оригінальне Full HD зображення ~ великий об'єм
        fallbackUrl: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800',
        webpUrl: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&fm=webp&w=1200&h=800',
        alt: 'Гірське озеро з човнами'
      },
      {
        description: '🌄 Захід сонця в горах',
        fallbackUrl: 'https://images.pexels.com/photos/1237119/pexels-photo-1237119.jpeg?auto=compress&cs=tinysrgb&w=1400&h=900',
        webpUrl: 'https://images.pexels.com/photos/1237119/pexels-photo-1237119.jpeg?auto=compress&fm=webp&w=1400&h=900',
        alt: 'Захід сонця'
      },
      {
        description: '🌊 Водоспад Ігуасу (висока якість)',
        fallbackUrl: 'https://images.pexels.com/photos/68558/iguazu-falls-waterfall-argentina-68558.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1000',
        webpUrl: 'https://images.pexels.com/photos/68558/iguazu-falls-waterfall-argentina-68558.jpeg?auto=compress&fm=webp&w=1600&h=1000',
        alt: 'Водоспад'
      },
      {
        description: '🏝️ Тропічний пляж Мальдіви',
        fallbackUrl: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=1300&h=900',
        webpUrl: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&fm=webp&w=1300&h=900',
        alt: 'Пляж'
      },
      {
        description: '🏙️ Нічне місто Нью-Йорк',
        fallbackUrl: 'https://images.pexels.com/photos/247431/pexels-photo-247431.jpeg?auto=compress&cs=tinysrgb&w=1400&h=933',
        webpUrl: 'https://images.pexels.com/photos/247431/pexels-photo-247431.jpeg?auto=compress&fm=webp&w=1400&h=933',
        alt: 'Нью-Йорк панорама'
      },
      {
        description: '🐘 Африканські слони Савана',
        fallbackUrl: 'https://images.pexels.com/photos/3199426/pexels-photo-3199426.jpeg?auto=compress&cs=tinysrgb&w=1500&h=1000',
        webpUrl: 'https://images.pexels.com/photos/3199426/pexels-photo-3199426.jpeg?auto=compress&fm=webp&w=1500&h=1000',
        alt: 'Слони'
      },
      {
        description: '⛲ Японський сад у Кіото',
        fallbackUrl: 'https://images.pexels.com/photos/2929906/pexels-photo-2929906.jpeg?auto=compress&cs=tinysrgb&w=1300&h=900',
        webpUrl: 'https://images.pexels.com/photos/2929906/pexels-photo-2929906.jpeg?auto=compress&fm=webp&w=1300&h=900',
        alt: 'Японський сад'
      },
      {
        description: '🚗 Ретро автомобіль',
        fallbackUrl: 'https://images.pexels.com/photos/1181706/pexels-photo-1181706.jpeg?auto=compress&cs=tinysrgb&w=1400&h=933',
        webpUrl: 'https://images.pexels.com/photos/1181706/pexels-photo-1181706.jpeg?auto=compress&fm=webp&w=1400&h=933',
        alt: 'Класичне авто'
      }
    ];

    const galleryContainer = document.getElementById('galleryContainer');
    let observer = null;          // глобальний посилання на IntersectionObserver
    let imageElements = [];       // зберігаємо всі DOM img елементи для можливого скидання/ручного завантаження

    // --- Допоміжна: перевірка підтримки WebP (оптимізація) ---
    function supportsWebP() {
      const canvas = document.createElement('canvas');
      if (canvas.getContext && canvas.getContext('2d')) {
        return canvas.toDataURL('image/webp').indexOf('image/webp') === 5;
      }
      return false;
    }

    const useWebP = supportsWebP();
    console.log(useWebP ? '✅ Браузер підтримує WebP – завантажимо легші версії' : '📷 WebP не підтримується, використовуємо fallback (JPEG/PNG)');

    // --- Генерація HTML карток з підготовленими img ---
    function buildGallery() {
      galleryContainer.innerHTML = '';
      imageElements = [];
      
      imagesList.forEach((imgData, idx) => {
        // визначаємо оптимальне посилання (webp або fallback)
        const bestSrc = (useWebP && imgData.webpUrl) ? imgData.webpUrl : imgData.fallbackUrl;
        
        // створюємо обгортку
        const card = document.createElement('div');
        card.className = 'image-card';
        
        const img = document.createElement('img');
        // Важливо: src спочатку не вказуємо реальне зображення, а ставимо прозорий розмитий плейсхолдер (data:image)
        // Це дозволить уникнути зайвих запитів до завантаження повнорозмірних фото
        img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23e2e8f0"/%3E%3Ctext x="50" y="55" font-size="14" text-anchor="middle" fill="%2394a3b8"%3E⏳%3C/text%3E%3C/svg%3E';
        img.setAttribute('data-src', bestSrc);
        img.alt = imgData.alt;
        img.classList.add('lazy-image'); // маркер для спостереження
        
        // Додатковий атрибут для зберігання оригінального опису
        img.setAttribute('data-description', imgData.description);
        
        const captionDiv = document.createElement('div');
        captionDiv.className = 'image-caption';
        captionDiv.textContent = imgData.description;
        
        card.appendChild(img);
        card.appendChild(captionDiv);
        galleryContainer.appendChild(card);
        
        // зберігаємо img для подальшої роботи
        imageElements.push(img);
      });
    }
    
    // ---- Функція завантаження конкретного зображення (встановлює src з data-src) ----
    function loadImage(imgElement) {
      if (!imgElement) return;
      const lazySrc = imgElement.getAttribute('data-src');
      if (!lazySrc) return;
      // Якщо src вже вказує на реальне зображення - не перезаписуємо
      if (imgElement.src !== lazySrc && !imgElement.hasAttribute('data-loaded')) {
        // Перед завантаженням можна додати легку анімацію (опціонально)
        imgElement.style.opacity = '0.5';
        const newImg = new Image();
        newImg.onload = () => {
          imgElement.src = lazySrc;
          // після повного завантаження додаємо клас loaded для плавного відображення
          imgElement.classList.add('loaded');
          imgElement.setAttribute('data-loaded', 'true');
          imgElement.style.opacity = ''; // скидаємо інлайн стиль
        };
        newImg.onerror = () => {
          // Якщо помилка завантаження, можна показати fallback картинку-заглушку
          imgElement.src = 'https://placehold.co/600x400?text=Image+not+loaded';
          imgElement.classList.add('loaded');
          console.warn('Не вдалося завантажити:', lazySrc);
        };
        newImg.src = lazySrc;
      }
    }
    
    // ---- Ініціалізація IntersectionObserver для відстеження появи img в області видимості ----
    function initLazyObserver() {
      if (observer) {
        observer.disconnect();   // якщо був попередній, відключаємо
      }
      
      // Створюємо новий IntersectionObserver із порогом чутливості 0.2 (20% видимості)
      // rootMargin: "100px" – починає завантажувати трохи до того, як з'явиться в полі зору (кращий UX)
      observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          // якщо зображення стало видимим (або близьким до видимого)
          if (entry.isIntersecting) {
            const img = entry.target;
            loadImage(img);
            // після запуску завантаження – припиняємо слідкувати за цим елементом (оптимізація)
            obs.unobserve(img);
          }
        });
      }, {
        rootMargin: '100px 0px 150px 0px',  // за 100px до появи на екрані та після зникнення
        threshold: 0.1                      // при досягненні хоча б 10% видимості тригеримо
      });
      
      // Знаходимо всі img з класом lazy-image та data-src, які ще не завантажені
      const lazyImages = document.querySelectorAll('.lazy-image:not([data-loaded])');
      lazyImages.forEach(img => {
        observer.observe(img);
      });
    }
    
    // ---- Функція "завантажити всі зображення примусово" (не чекаючи скролу) ----
    function forceLoadAllImages() {
      const allLazyImages = document.querySelectorAll('.lazy-image:not([data-loaded])');
      if (allLazyImages.length === 0) {
        console.log('Всі зображення вже завантажені');
        return;
      }
      allLazyImages.forEach(img => {
        // Якщо спостерігач стежить за ним, відключаємо спостереження
        if (observer) observer.unobserve(img);
        loadImage(img);
      });
    }
    
    // ---- Скидання: очистити всі завантажені зображення, повернутися до початкового стану ----
    function resetGallery() {
      // перебираємо всі img та скидаємо їх стан
      const allImgs = document.querySelectorAll('.lazy-image');
      allImgs.forEach(img => {
        // скидаємо атрибути
        img.classList.remove('loaded');
        img.removeAttribute('data-loaded');
        // повертаємо src на плейсхолдер
        img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23e2e8f0"/%3E%3Ctext x="50" y="55" font-size="14" text-anchor="middle" fill="%2394a3b8"%3E⏳%3C/text%3E%3C/svg%3E';
        img.style.opacity = '';
        img.style.filter = '';
      });
      // перезапускаємо Observer для відстеження заново
      if (observer) observer.disconnect();
      initLazyObserver();
    }
    
    // ---- Додатково: різні дії користувача (кнопки) ----
    function bindEvents() {
      const forceBtn = document.getElementById('forceLoadBtn');
      const resetBtn = document.getElementById('resetBtn');
      
      if (forceBtn) {
        forceBtn.addEventListener('click', () => {
          forceLoadAllImages();
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          resetGallery();
        });
      }
    }
    
    // --- Декоративна анімація використання стилів (CSS клас loaded) вже готова---
    
    // ---- Перевірка на різних пристроях: Спостерігач працює на мобільних та десктопах----
    function start() {
      buildGallery();          // створюємо DOM елементи
      initLazyObserver();     // активуємо lazy loading через IntersectionObserver
      bindEvents();           // кнопки керування
    }
    
    start();
  })();