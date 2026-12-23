document.addEventListener('DOMContentLoaded', () => {
  // 1. Yashil imzo preloader (video_3.mp4 uslubida)
  const preloader = document.getElementById('signaturePreloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('done'), 2450);
  }

  // 2. Dark Mode / Light Mode almashtirgich
  const themeToggle = document.getElementById('themeToggle');
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';

  function applyTheme(mode) {
    htmlEl.classList.toggle('dark', mode === 'dark');
    localStorage.setItem('portfolio_theme', mode);
    if (themeToggle) {
      themeToggle.textContent = mode === 'dark' ? '🌙 Dark' : '☀️ Light';
    }
  }
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = htmlEl.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // 3. Kursordagi yashil sharikcha
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) {
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    }
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    if (ring) {
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
    }
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('.hoverable, a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => dot && dot.classList.add('hovering'));
    el.addEventListener('mouseleave', () => dot && dot.classList.remove('hovering'));
  });

  // 4. Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // 5. Nuqtali 3D Yer sayyorasi (video_1.mp4 uslubida + yashil aksent)
  const canvas = document.getElementById('dotGlobeCanvas');
  const distanceEl = document.getElementById('globeDistance');
  const replayBtn = document.getElementById('globeReplayBtn');

  if (canvas) {
    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = 148;
    const points = [];

    // Fibonacci sphere nuqtalari
    const total = 950;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r
      });
    }

    let angle = 0;
    let routeProgress = 0;
    const targetKm = 14420;

    function replayRoute() {
      routeProgress = 0;
    }
    if (replayBtn) replayBtn.addEventListener('click', replayRoute);

    function drawGlobe() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      angle += 0.008;
      routeProgress = Math.min(1, routeProgress + 0.004);

      const isDark = htmlEl.classList.contains('dark');
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      // Yer nuqtalari
      for (const p of points) {
        const x1 = p.x * cosA - p.z * sinA;
        const z1 = p.x * sinA + p.z * cosA;
        if (z1 < -0.15) continue;

        const px = cx + x1 * radius;
        const py = cy + p.y * radius;
        const alpha = Math.max(0.12, (z1 + 0.2) * 0.72);

        ctx.fillStyle = isDark
          ? `rgba(215, 245, 175, ${alpha})`
          : `rgba(20, 30, 15, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.55, 0, Math.PI * 2);
        ctx.fill();
      }

      // Yashil yo'nalish chizig'i
      const arcCount = Math.floor(routeProgress * 60);
      ctx.strokeStyle = '#a3e635';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= arcCount; i++) {
        const t = i / 60;
        const lat = -0.35 + t * 1.1;
        const lon = angle + t * 1.7;
        const rElev = radius * (1 + Math.sin(t * Math.PI) * 0.14);
        const px = cx + Math.cos(lon) * Math.cos(lat) * rElev;
        const py = cy + Math.sin(lat) * rElev;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Masofa hisoblagichi
      if (distanceEl) {
        const km = Math.round(targetKm * routeProgress).toLocaleString('en-US');
        distanceEl.textContent = `${km} KM`;
      }

      requestAnimationFrame(drawGlobe);
    }
    drawGlobe();
  }

  // 6. Ko'p tilli tizim (UZ | RU | EN)
  const dict = {
    uz: {
      nav_home: 'Bosh sahifa',
      nav_projects: 'Loyihalar',
      nav_esports: 'Kibersport',
      nav_globe: 'Globus',
      nav_contact: 'Aloqa',
      hero_role: 'Frontend Developer • 10-sinf',
      hero_sub: 'Shuxratov Shahriyor Sardorovich — Frontend, Sport & Kibersport',
      hero_desc: '10-sinf o‘quvchisiman. 7 yildan beri milliy kurash va dzyudo bilan shug‘ullanaman, frontend dasturlash va kibersport (Counter-Strike 2, World of Tanks) yo‘nalishlarida faolman.',
      btn_view_work: 'Loyihalarni ko‘rish',
      btn_globe: 'Globus ko‘rinishi',
      sec_projects: 'Frontend Kursidagi Loyihalarim',
      sec_projects_desc: 'Kursor olib kelinganda lamella kesimi va yorishish effekti ishga tushadi.',
      proj1_desc: 'Zamonaviy smartfonlar va gadjetlar uchun responsiv, blur effektli onlayn do‘kon.',
      proj2_desc: 'Gullar do‘koni veb-sahifasi: karusel, scroll animatsiyalar va ko‘p tilli interfeys.',
      proj3_desc: 'Interaktiv navigatsiya paneli va zamonaviy UI komponentlar to‘plami.',
      about_text: '10-sinf o‘quvchisiman. 7 yildan beri milliy kurash va dzyudo bilan shug‘ullanaman; bo‘sh vaqtimda frontend va kibersport (Counter-Strike 2, World of Tanks) bilan shug‘ullanaman.',
      cs2_desc: 'Jamoaviy koordinatsiya, ekonomika boshqaruvi, aim aniqligi va raund oxiridagi sovuqqon qarorlar.',
      wot_desc: 'Xarita nazorati, pozitsion taktika, texnika xususiyatlarini tahlil qilish va komanda bilan hamkorlik.',
      globe_desc: 'Xorazm (Urganch)dan boshlangan frontend, milliy kurash, dzyudo va kibersport yo‘li dunyo miqyosidagi loyihalar sari harakatlanmoqda.',
      sec_contact_title: 'Hamkorlik va Aloqa',
      footer_rights: 'Barcha huquqlar himoyalangan'
    },
    ru: {
      nav_home: 'Главная',
      nav_projects: 'Проекты',
      nav_esports: 'Киберспорт',
      nav_globe: 'Глобус',
      nav_contact: 'Контакты',
      hero_role: 'Frontend Developer • 10 класс',
      hero_sub: 'Шухратов Шахриёр Сардорович — Frontend, Спорт и Киберспорт',
      hero_desc: 'Ученик 10 класса. 7 лет занимаюсь национальной борьбой и дзюдо, развиваюсь во фронтенде и киберспорте (Counter-Strike 2, World of Tanks).',
      btn_view_work: 'Смотреть проекты',
      btn_globe: 'Глобус',
      sec_projects: 'Мои проекты с курса Frontend',
      sec_projects_desc: 'При наведении срабатывает эффект ламелей и свечения.',
      proj1_desc: 'Адаптивный интернет-магазин смартфонов и гаджетов с эффектом blur.',
      proj2_desc: 'Сайт цветочного магазина: карусель, scroll-анимации и мультиязычность.',
      proj3_desc: 'Интерактивная панель навигации и набор современных UI-компонентов.',
      about_text: 'Ученик 10 класса. 7 лет занимаюсь национальной борьбой и дзюдо; в свободное время развиваюсь во фронтенде и киберспорте (Counter-Strike 2, World of Tanks).',
      cs2_desc: 'Командная координация, контроль экономики, точность аима и хладнокровные клатчи.',
      wot_desc: 'Контроль карты, позиционная тактика, анализ техники и командное взаимодействие.',
      globe_desc: 'Путь из Хорезма (Ургенч) в разработке, борьбе, дзюдо и киберспорте выходит на мировой уровень.',
      sec_contact_title: 'Сотрудничество и контакты',
      footer_rights: 'Все права защищены'
    },
    en: {
      nav_home: 'Home',
      nav_projects: 'Projects',
      nav_esports: 'Esports',
      nav_globe: 'Globe',
      nav_contact: 'Contact',
      hero_role: 'Frontend Developer • 10th Grade',
      hero_sub: 'Shuxratov Shahriyor Sardorovich — Frontend, Sports & Esports',
      hero_desc: '10th-grade student with 7 years of Kurash and Judo training, building frontend projects and competing in Counter-Strike 2 & World of Tanks.',
      btn_view_work: 'View Projects',
      btn_globe: 'Globe View',
      sec_projects: 'My Frontend Course Projects',
      sec_projects_desc: 'Hovering triggers the slat-slice reveal and lime glow effect.',
      proj1_desc: 'Responsive e-commerce store for smartphones and gadgets with blur effects.',
      proj2_desc: 'Flower shop website featuring a carousel, scroll animations, and multi-language UI.',
      proj3_desc: 'Interactive navigation bar and modern UI component collection.',
      about_text: '10th-grade student with 7 years in Kurash and Judo, combining discipline with frontend engineering and esports (Counter-Strike 2, World of Tanks).',
      cs2_desc: 'Team coordination, economy calls, mechanical aim, and calm late-round execution.',
      wot_desc: 'Map control, positional discipline, vehicle matchups, and coordinated squad play.',
      globe_desc: 'From Urgench to global builds — frontend craft, wrestling discipline, and esports focus.',
      sec_contact_title: 'Collaboration & Contact',
      footer_rights: 'All rights reserved'
    }
  };

  const langBtns = document.querySelectorAll('.lang-btn');
  function setLanguage(lang) {
    if (!dict[lang]) return;
    document.documentElement.lang = lang;
    langBtns.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('bg-lime-400', active);
      btn.classList.toggle('text-black', active);
      btn.classList.toggle('text-neutral-300', !active);
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[lang][key]) el.textContent = dict[lang][key];
    });
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
});

const magneticBtn = document.getElementById('magneticBtn');
  if (magneticBtn && !magneticBtn.dataset.bound) {
    magneticBtn.dataset.bound = '1';
    magneticBtn.addEventListener('mousemove', (e) => {
      const rect = magneticBtn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
      magneticBtn.style.transform = `translate(${dx}px, ${dy}px) scale(1.05)`;
    });
    magneticBtn.addEventListener('mouseleave', () => {
      magneticBtn.style.transform = 'translate(0px, 0px) scale(1)';
    });
  }