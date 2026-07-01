/* =====================================================
   SKILL KIT SP SỐ - Core Application Logic
   ===================================================== */

'use strict';

// =====================================================
// DATA STORE (Mock Database)
// =====================================================
const DB = {
  courseData: {
    title: "SKILL KIT SP SỐ",
    subtitle: "Thiết kế & Kinh doanh Sản phẩm Số",
    modules: [
      {
        id: 1, title: "Nền Tảng Sản Phẩm Số", emoji: "🎯",
        lessons: [
          { id: 11, title: "SP số là gì? Cơ hội thị trường 2024-2025", duration: "18:30", type: "video" },
          { id: 12, title: "Tư duy xây dựng SP số bán chạy", duration: "22:45", type: "video" },
          { id: 13, title: "Nghiên cứu thị trường & tìm ý tưởng vàng", duration: "31:20", type: "video" },
          { id: 14, title: "Lập kế hoạch sản phẩm chi tiết", duration: "15:00", type: "video" },
        ]
      },
      {
        id: 2, title: "Thiết Kế & Tạo Nội Dung", emoji: "🎨",
        lessons: [
          { id: 21, title: "Canva Pro Master Class - Từ A đến Z", duration: "45:00", type: "video" },
          { id: 22, title: "Thiết kế Ebook chuyên nghiệp 60 trang", duration: "38:15", type: "video" },
          { id: 23, title: "Tạo Template bán được hàng nghìn bản", duration: "29:30", type: "video" },
          { id: 24, title: "Thiết kế Preset Lightroom & VSCO Filter", duration: "25:00", type: "video" },
          { id: 25, title: "Tạo Course Slides chuẩn quốc tế", duration: "20:45", type: "video" },
        ]
      },
      {
        id: 3, title: "Đóng Gói & Định Giá", emoji: "📦",
        lessons: [
          { id: 31, title: "Cách đóng gói SP số hấp dẫn, bán ngay", duration: "27:00", type: "video" },
          { id: 32, title: "Chiến lược định giá để tối đa lợi nhuận", duration: "33:20", type: "video" },
          { id: 33, title: "Tạo mockup & hình ảnh sản phẩm triệu view", duration: "19:45", type: "video" },
          { id: 34, title: "Viết sales copy cho SP số chuyển đổi cao", duration: "41:00", type: "video" },
        ]
      },
      {
        id: 4, title: "Kênh Bán Hàng & Marketing", emoji: "📣",
        lessons: [
          { id: 41, title: "Bán trên Etsy, Gumroad, Creative Market", duration: "35:30", type: "video" },
          { id: 42, title: "Xây dựng landing page tự chuyển đổi", duration: "28:00", type: "video" },
          { id: 43, title: "Bán hàng qua TikTok, Instagram Reels", duration: "22:15", type: "video" },
          { id: 44, title: "Email Marketing tự động cho SP số", duration: "30:00", type: "video" },
          { id: 45, title: "Xây dựng hệ thống Affiliate hiệu quả", duration: "24:30", type: "video" },
        ]
      },
      {
        id: 5, title: "Scale & Thu Nhập Thụ Động", emoji: "🚀",
        lessons: [
          { id: 51, title: "Phân tích & tối ưu tỷ lệ chuyển đổi", duration: "32:00", type: "video" },
          { id: 52, title: "Tự động hóa quy trình bán hàng 24/7", duration: "26:45", type: "video" },
          { id: 53, title: "Xây dựng hệ thống thu nhập thụ động", duration: "38:00", type: "video" },
          { id: 54, title: "Mở rộng dòng sản phẩm & Scale up", duration: "43:15", type: "video" },
        ]
      }
    ]
  },

  students: [
    { id: 1, name: "Nguyễn Thị Mai", email: "mai.nguyen@email.com", code: "SKS-7X4K2", progress: 85, joined: "15/01/2025", status: "active" },
    { id: 2, name: "Trần Văn Hùng", email: "hung.tran@email.com", code: "SKS-9M3P1", progress: 62, joined: "18/01/2025", status: "active" },
    { id: 3, name: "Lê Thị Hoa", email: "hoa.le@email.com", code: "SKS-2K8N5", progress: 100, joined: "10/01/2025", status: "completed" },
    { id: 4, name: "Phạm Minh Tuấn", email: "tuan.pham@email.com", code: "SKS-5R1T9", progress: 23, joined: "20/01/2025", status: "active" },
    { id: 5, name: "Hoàng Thị Lan", email: "lan.hoang@email.com", code: "SKS-8Q6Y3", progress: 47, joined: "22/01/2025", status: "active" },
    { id: 6, name: "Vũ Đức Nam", email: "nam.vu@email.com", code: "SKS-3W9Z7", progress: 91, joined: "12/01/2025", status: "active" },
    { id: 7, name: "Đặng Thị Yến", email: "yen.dang@email.com", code: "SKS-6L4M8", progress: 78, joined: "16/01/2025", status: "active" },
    { id: 8, name: "Bùi Văn Khoa", email: "khoa.bui@email.com", code: "SKS-1H7J4", progress: 100, joined: "08/01/2025", status: "completed" },
  ],

  accessCodes: [
    { code: "SKS-7X4K2", used: true, student: "Nguyễn Thị Mai" },
    { code: "SKS-9M3P1", used: true, student: "Trần Văn Hùng" },
    { code: "DEMO-2025", used: false, student: null },
    { code: "SKS-FREE1", used: false, student: null },
  ],

  revenueData: [45, 68, 52, 90, 75, 110, 95, 130, 115, 142, 128, 165]
};

// =====================================================
// UTILITY FUNCTIONS
// =====================================================
const $ = (selector, ctx = document) => ctx.querySelector(selector);
const $$ = (selector, ctx = document) => [...ctx.querySelectorAll(selector)];

function formatNumber(n) {
  return new Intl.NumberFormat('vi-VN').format(n);
}

function generateCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const prefix = 'SKS-';
  let code = prefix;
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function getAvatarColor(name) {
  const colors = [
    'linear-gradient(135deg,#7C3AED,#5B21B6)',
    'linear-gradient(135deg,#F59E0B,#D97706)',
    'linear-gradient(135deg,#10B981,#059669)',
    'linear-gradient(135deg,#3B82F6,#2563EB)',
    'linear-gradient(135deg,#EC4899,#BE185D)',
    'linear-gradient(135deg,#8B5CF6,#6D28D9)',
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

// =====================================================
// LOADING SCREEN
// =====================================================
function initLoadingScreen() {
  const loader = $('#loading-screen');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 600);
  }, 1200);
}

// =====================================================
// NAVBAR
// =====================================================
function initNavbar() {
  const navbar = $('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile hamburger
  const ham = $('.hamburger');
  const mobileMenu = $('#mobile-menu');
  if (ham && mobileMenu) {
    ham.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });
  }
}

// =====================================================
// SCROLL REVEAL ANIMATION
// =====================================================
function initScrollReveal() {
  const revealEls = $$('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

// =====================================================
// COUNTER ANIMATION
// =====================================================
function animateCounter(el, target, duration = 2000, suffix = '') {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (target - start) * eased);
    el.textContent = formatNumber(current) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const counters = $$('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.counter);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, 1800, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

// =====================================================
// CURRICULUM ACCORDION
// =====================================================
function initCurriculum() {
  const modules = $$('.module-card');
  modules.forEach(card => {
    const header = $('.module-header', card);
    if (!header) return;
    header.addEventListener('click', () => {
      const isExpanded = card.classList.contains('expanded');
      // Close all
      modules.forEach(m => m.classList.remove('expanded'));
      // Toggle current
      if (!isExpanded) card.classList.add('expanded');
    });
  });

  // Open first by default
  if (modules[0]) modules[0].classList.add('expanded');
}

// =====================================================
// FAQ ACCORDION
// =====================================================
function initFAQ() {
  const items = $$('.faq-item');
  items.forEach(item => {
    const question = $('.faq-question', item);
    if (!question) return;
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });
}

// =====================================================
// PARTICLE BACKGROUND
// =====================================================
function createParticles(containerId, count = 30) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 2;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const delay = Math.random() * 8;
    const duration = 6 + Math.random() * 8;
    const opacity = Math.random() * 0.4 + 0.1;

    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      top: ${y}%;
      border-radius: 50%;
      background: ${Math.random() > 0.5 ? '#7C3AED' : '#F59E0B'};
      opacity: ${opacity};
      animation: particleFloat ${duration}s ${delay}s ease-in-out infinite;
      pointer-events: none;
    `;
    container.appendChild(particle);
  }
}

// =====================================================
// SMOOTH SCROLL
// =====================================================
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.getElementById(anchor.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// =====================================================
// COURSES PORTAL LOGIC
// =====================================================
let portalState = {
  isLoggedIn: false,
  currentModule: 1,
  currentLesson: 11,
  completedLessons: new Set(),
  activeTab: 'dashboard'
};

function loadPortalState() {
  try {
    const saved = localStorage.getItem('skillkit_portal');
    if (saved) {
      const parsed = JSON.parse(saved);
      portalState = {
        ...portalState,
        ...parsed,
        completedLessons: new Set(parsed.completedLessons || [])
      };
    }
  } catch(e) {}
}

function savePortalState() {
  try {
    const toSave = {
      ...portalState,
      completedLessons: [...portalState.completedLessons]
    };
    localStorage.setItem('skillkit_portal', JSON.stringify(toSave));
  } catch(e) {}
}

function initPortal() {
  if (!$('.portal-layout') && !$('.portal-login')) return;

  loadPortalState();

  // Check login
  const loginScreen = $('#login-screen');
  const portalApp = $('#portal-app');

  if (loginScreen && portalApp) {
    if (portalState.isLoggedIn) {
      loginScreen.style.display = 'none';
      portalApp.style.display = 'grid';
      renderPortal();
    } else {
      loginScreen.style.display = 'flex';
      portalApp.style.display = 'none';
    }
  }

  // Login form
  const loginForm = $('#login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = $('#login-email').value.trim();
  const code = $('#login-code').value.trim().toUpperCase();

  const validCodes = new Set(DB.accessCodes.map(c => c.code));
  const loginBtn = $('#login-btn');

  if (!email || !code) {
    showPortalAlert('Vui lòng nhập đầy đủ thông tin!', 'warning');
    return;
  }

  if (!validCodes.has(code) && code !== 'DEMO-2025' && code !== 'SKS-FREE1') {
    // For demo: accept any code starting with SKS- or DEMO-
    if (!code.startsWith('SKS-') && !code.startsWith('DEMO-')) {
      showPortalAlert('Mã truy cập không hợp lệ! Thử: DEMO-2025', 'warning');
      return;
    }
  }

  // Animate button
  loginBtn.textContent = 'Đang xác thực...';
  loginBtn.disabled = true;

  setTimeout(() => {
    portalState.isLoggedIn = true;
    portalState.userEmail = email;
    portalState.userCode = code;
    savePortalState();

    const loginScreen = $('#login-screen');
    const portalApp = $('#portal-app');

    loginScreen.style.opacity = '0';
    setTimeout(() => {
      loginScreen.style.display = 'none';
      portalApp.style.display = 'grid';
      renderPortal();
      portalApp.style.opacity = '0';
      setTimeout(() => { portalApp.style.opacity = '1'; }, 50);
    }, 400);
  }, 1200);
}

function renderPortal() {
  renderSidebar();
  showDashboard();
  initPortalTabs();
  initStudioNav();
}

function renderSidebar() {
  const sidebarNav = $('#sidebar-nav');
  if (!sidebarNav) return;

  const totalLessons = DB.courseData.modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedCount = portalState.completedLessons.size;
  const pct = Math.round((completedCount / totalLessons) * 100);

  // Update progress
  const progressFill = $('#sidebar-progress-fill');
  const progressPct = $('#sidebar-progress-pct');
  if (progressFill) progressFill.style.width = pct + '%';
  if (progressPct) progressPct.textContent = pct + '%';

  sidebarNav.innerHTML = DB.courseData.modules.map(module => `
    <div class="sidebar-module ${portalState.currentModule === module.id ? 'open' : ''}" data-module="${module.id}">
      <div class="sidebar-module-header ${portalState.currentModule === module.id ? 'active' : ''}">
        <div class="sidebar-module-icon">${module.id}</div>
        <span>${module.emoji} ${module.title}</span>
        <span class="sidebar-module-chevron">▾</span>
      </div>
      <div class="sidebar-lessons">
        ${module.lessons.map(lesson => `
          <div class="sidebar-lesson ${portalState.completedLessons.has(lesson.id) ? 'completed' : ''} ${portalState.currentLesson === lesson.id ? 'active' : ''}"
               data-module="${module.id}" data-lesson="${lesson.id}">
            <div class="lesson-check">
              ${portalState.completedLessons.has(lesson.id) ? '✓' : portalState.currentLesson === lesson.id ? '▶' : ''}
            </div>
            <span style="flex:1;line-height:1.4">${lesson.title}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Event listeners
  $$('.sidebar-module-header', sidebarNav).forEach(header => {
    header.addEventListener('click', (e) => {
      const moduleEl = header.closest('.sidebar-module');
      const moduleId = parseInt(moduleEl.dataset.module);
      $$('.sidebar-module', sidebarNav).forEach(m => m.classList.remove('open'));
      $$('.sidebar-module-header', sidebarNav).forEach(h => h.classList.remove('active'));
      moduleEl.classList.add('open');
      header.classList.add('active');
      portalState.currentModule = moduleId;
    });
  });

  $$('.sidebar-lesson', sidebarNav).forEach(lesson => {
    lesson.addEventListener('click', () => {
      const moduleId = parseInt(lesson.dataset.module);
      const lessonId = parseInt(lesson.dataset.lesson);
      loadLesson(moduleId, lessonId);
    });
  });
}

function showDashboard() {
  const dashContent = $('#dash-content');
  if (!dashContent) return;

  const totalLessons = DB.courseData.modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedCount = portalState.completedLessons.size;
  const pct = Math.round((completedCount / totalLessons) * 100);

  dashContent.innerHTML = `
    <div class="dashboard-grid">
      <div class="stat-card">
        <div class="stat-icon-wrap stat-icon-purple">🎯</div>
        <div>
          <div class="stat-value">${pct}%</div>
          <div class="stat-label">Tiến độ học</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon-wrap stat-icon-gold">📚</div>
        <div>
          <div class="stat-value">${completedCount}/${totalLessons}</div>
          <div class="stat-label">Bài đã học</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon-wrap stat-icon-green">⏱️</div>
        <div>
          <div class="stat-value">${Math.round(completedCount * 28)} ph</div>
          <div class="stat-label">Thời gian học</div>
        </div>
      </div>
    </div>
    <h3 style="font-size:1rem;margin-bottom:var(--space-md);font-weight:700">📂 Tiến Độ Các Module</h3>
    <div class="module-progress-grid">
      ${DB.courseData.modules.map(module => {
        const done = module.lessons.filter(l => portalState.completedLessons.has(l.id)).length;
        const total = module.lessons.length;
        const mpct = Math.round((done/total)*100);
        return `
          <div class="module-progress-card" onclick="loadLesson(${module.id}, ${module.lessons[0].id})">
            <div class="module-progress-header">
              <div class="module-progress-num">${module.id}</div>
              <div>
                <div class="module-progress-title">${module.emoji} ${module.title}</div>
                <div class="module-progress-meta">${done}/${total} bài • ${module.lessons.reduce((s,l)=>s+parseInt(l.duration),0)} phút</div>
              </div>
            </div>
            <div class="module-progress-bar">
              <div class="module-progress-pct">
                <span>Tiến độ</span>
                <span>${mpct}%</span>
              </div>
              <div class="progress-bar"><div class="progress-fill" style="width:${mpct}%"></div></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function loadLesson(moduleId, lessonId) {
  const module = DB.courseData.modules.find(m => m.id === moduleId);
  const lesson = module?.lessons.find(l => l.id === lessonId);
  if (!lesson) return;

  portalState.currentModule = moduleId;
  portalState.currentLesson = lessonId;
  savePortalState();

  // Switch to lesson view
  const dashContent = $('#dash-content');
  const lessonContent = $('#lesson-content');
  const studioContent = $('#studio-content');
  if (dashContent) dashContent.style.display = 'none';
  if (studioContent) studioContent.style.display = 'none';
  $('#sidebar-studio-btn')?.classList.remove('active');
  if (lessonContent) {
    lessonContent.style.display = 'block';
    renderLesson(module, lesson);
  }

  // Update sidebar
  $$('.sidebar-lesson').forEach(el => el.classList.remove('active'));
  $(`.sidebar-lesson[data-lesson="${lessonId}"]`)?.classList.add('active');

  // Update topbar
  const breadcrumb = $('#lesson-breadcrumb');
  if (breadcrumb) {
    breadcrumb.textContent = `${module.title} › ${lesson.title}`;
  }

  // Open module in sidebar
  $$('.sidebar-module').forEach(m => {
    m.classList.remove('open');
    $('.sidebar-module-header', m)?.classList.remove('active');
  });
  const moduleEl = $(`.sidebar-module[data-module="${moduleId}"]`);
  if (moduleEl) {
    moduleEl.classList.add('open');
    $('.sidebar-module-header', moduleEl)?.classList.add('active');
  }
}

function renderLesson(module, lesson) {
  const lessonContent = $('#lesson-content');
  if (!lessonContent) return;

  const allLessons = DB.courseData.modules.flatMap(m => m.lessons.map(l => ({...l, moduleId: m.id})));
  const currentIdx = allLessons.findIndex(l => l.id === lesson.id);
  const prevLesson = allLessons[currentIdx - 1];
  const nextLesson = allLessons[currentIdx + 1];

  lessonContent.innerHTML = `
    <div class="video-area">
      <div class="video-placeholder">
        <div class="video-play-btn" onclick="markPlaying(${lesson.id})">▶</div>
        <p style="color:var(--text-muted);font-size:0.9rem">${lesson.title}</p>
        <div class="badge badge-primary">⏱️ ${lesson.duration}</div>
      </div>
    </div>
    <div class="lesson-content-area">
      <h1 class="lesson-title">${lesson.title}</h1>
      <div class="lesson-meta">
        <span>📂 ${module.emoji} ${module.title}</span>
        <span>•</span>
        <span>⏱️ ${lesson.duration}</span>
        <span>•</span>
        ${portalState.completedLessons.has(lesson.id)
          ? '<span style="color:#6EE7B7">✓ Đã hoàn thành</span>'
          : '<span style="color:var(--text-muted)">⭕ Chưa hoàn thành</span>'}
      </div>
      <div class="lesson-tabs">
        <div class="lesson-tab active" data-tab="overview">📋 Tổng Quan</div>
        <div class="lesson-tab" data-tab="resources">📁 Tài Liệu</div>
        <div class="lesson-tab" data-tab="notes">📝 Ghi Chú</div>
      </div>
      <div id="tab-overview" class="lesson-tab-content active">
        <div class="lesson-objectives">
          <h4>🎯 Mục Tiêu Bài Học</h4>
          <ul>
            <li>Hiểu rõ khái niệm và ứng dụng trong thực tế</li>
            <li>Thực hành và áp dụng được ngay sau khi học</li>
            <li>Xây dựng nền tảng cho các bài học tiếp theo</li>
          </ul>
        </div>
        <p class="lesson-description">
          Trong bài học này, bạn sẽ được học những kiến thức và kỹ năng thực chiến nhất về <strong>${lesson.title.toLowerCase()}</strong>.
          Nội dung được trình bày theo phong cách thực hành, giúp bạn áp dụng ngay vào công việc tạo và kinh doanh sản phẩm số của mình.
          <br><br>
          Mỗi bài học được thiết kế ngắn gọn, súc tích nhưng đầy đủ thông tin quan trọng nhất bạn cần biết.
        </p>
        ${!portalState.completedLessons.has(lesson.id) ? `
          <button class="btn btn-primary" onclick="completeLesson(${lesson.id})">
            ✅ Đánh Dấu Hoàn Thành
          </button>
        ` : `
          <button class="btn btn-ghost" style="cursor:default">
            ✓ Bài Học Đã Hoàn Thành
          </button>
        `}
      </div>
      <div id="tab-resources" class="lesson-tab-content">
        <div class="resources-list">
          <div class="resource-item">
            <div class="resource-icon">📄</div>
            <div class="resource-info">
              <div class="resource-name">Slide bài giảng - ${lesson.title}</div>
              <div class="resource-size">PDF • 2.4 MB</div>
            </div>
            <button class="btn btn-secondary btn-sm">⬇ Tải về</button>
          </div>
          <div class="resource-item">
            <div class="resource-icon">🎨</div>
            <div class="resource-info">
              <div class="resource-name">Template Canva - File gốc</div>
              <div class="resource-size">Canva Link</div>
            </div>
            <button class="btn btn-secondary btn-sm">🔗 Mở</button>
          </div>
          <div class="resource-item">
            <div class="resource-icon">📦</div>
            <div class="resource-info">
              <div class="resource-name">Resource Pack - Bài ${lesson.id}</div>
              <div class="resource-size">ZIP • 15.8 MB</div>
            </div>
            <button class="btn btn-secondary btn-sm">⬇ Tải về</button>
          </div>
        </div>
      </div>
      <div id="tab-notes" class="lesson-tab-content">
        <div class="form-group">
          <label class="form-label">Ghi chú của bạn</label>
          <textarea class="form-input" rows="6" placeholder="Viết ghi chú của bạn ở đây..." id="lesson-notes" style="resize:vertical">${localStorage.getItem('note_' + lesson.id) || ''}</textarea>
        </div>
        <button class="btn btn-primary btn-sm" style="margin-top:var(--space-sm)" onclick="saveNote(${lesson.id})">💾 Lưu Ghi Chú</button>
      </div>
      <div class="portal-nav-btns">
        ${prevLesson ? `<button class="btn btn-ghost" onclick="loadLesson(${prevLesson.moduleId}, ${prevLesson.id})">← Bài Trước</button>` : '<div></div>'}
        <button class="btn btn-ghost" onclick="backToDashboard()">📋 Tổng Quan</button>
        ${nextLesson ? `<button class="btn btn-primary" onclick="loadLesson(${nextLesson.moduleId}, ${nextLesson.id})">Bài Tiếp →</button>` : '<div class="badge badge-gold">🎉 Hoàn Thành!</div>'}
      </div>
    </div>
  `;

  initLessonTabs();
}

function initLessonTabs() {
  const tabs = $$('.lesson-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tabId = 'tab-' + tab.dataset.tab;
      $$('.lesson-tab-content').forEach(c => c.classList.remove('active'));
      document.getElementById(tabId)?.classList.add('active');
    });
  });
}

function completeLesson(lessonId) {
  portalState.completedLessons.add(lessonId);
  savePortalState();
  renderSidebar();

  // Re-render current lesson to update button
  const module = DB.courseData.modules.find(m => m.lessons.some(l => l.id === lessonId));
  const lesson = module?.lessons.find(l => l.id === lessonId);
  if (module && lesson) renderLesson(module, lesson);

  showPortalAlert('🎉 Tuyệt vời! Bạn đã hoàn thành bài học này!', 'success');
}

function saveNote(lessonId) {
  const notes = document.getElementById('lesson-notes')?.value;
  localStorage.setItem('note_' + lessonId, notes || '');
  showPortalAlert('✅ Ghi chú đã được lưu!', 'success');
}

function markPlaying(lessonId) {
  const btn = document.querySelector('.video-play-btn');
  if (btn) {
    btn.textContent = '⏸';
    btn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
  }
}

function backToDashboard() {
  const dashContent = $('#dash-content');
  const lessonContent = $('#lesson-content');
  const studioContent = $('#studio-content');
  if (dashContent) dashContent.style.display = 'block';
  if (lessonContent) lessonContent.style.display = 'none';
  if (studioContent) studioContent.style.display = 'none';
  $('#sidebar-studio-btn')?.classList.remove('active');
  showDashboard();

  const breadcrumb = $('#lesson-breadcrumb');
  if (breadcrumb) breadcrumb.textContent = 'Tổng Quan Khóa Học';
}

// =====================================================
// EBOOK STUDIO - Đóng Gói Văn Bản/Âm Thanh Thành 1 Cuốn Ebook
// (Mô phỏng xử lý AI phía client - tách nội dung bằng heuristic,
//  không gọi API AI thật. Ghi âm dùng Web Speech API thật của trình duyệt)
// =====================================================
let studioState = { projects: [], currentProject: null, inputMode: 'text', recognition: null, isRecording: false };

const EBOOK_THEMES = {
  purple: { name: 'Hoàng Gia Tím', primary: '#7C3AED', dark: '#4C1D95', accent: '#F59E0B', rgb: [124, 58, 237], darkRgb: [76, 29, 149], accentRgb: [245, 158, 11] },
  ocean: { name: 'Đại Dương Xanh', primary: '#2563EB', dark: '#1E3A8A', accent: '#06B6D4', rgb: [37, 99, 235], darkRgb: [30, 58, 138], accentRgb: [6, 182, 212] },
  emerald: { name: 'Ngọc Lục Bảo', primary: '#059669', dark: '#064E3B', accent: '#34D399', rgb: [5, 150, 105], darkRgb: [6, 78, 59], accentRgb: [52, 211, 153] },
  sunset: { name: 'Hoàng Hôn Cam', primary: '#EA580C', dark: '#7C2D12', accent: '#FDBA74', rgb: [234, 88, 12], darkRgb: [124, 45, 18], accentRgb: [253, 186, 116] }
};

const CHAPTER_EMOJI_MAP = {
  'sản phẩm': '📦', 'kinh doanh': '💼', 'bán hàng': '🛒', 'marketing': '📣', 'quảng cáo': '📢',
  'khách hàng': '🧑‍🤝‍🧑', 'giá': '💰', 'tiền': '💰', 'doanh thu': '📈', 'lợi nhuận': '💵',
  'thị trường': '📊', 'chiến lược': '🎯', 'kế hoạch': '📝', 'thiết kế': '🎨', 'sáng tạo': '✨',
  'nội dung': '🖋️', 'video': '🎬', 'hình ảnh': '🖼️', 'mạng xã hội': '📱', 'email': '📧',
  'website': '🌐', 'công nghệ': '💻', 'ai': '🤖', 'học': '📚', 'kỹ năng': '🛠️', 'tư duy': '🧠',
  'tâm lý': '💭', 'sức khỏe': '💪', 'thời gian': '⏰', 'tự động': '⚙️', 'khởi nghiệp': '🚀',
  'thương hiệu': '🏷️', 'uy tín': '🛡️', 'đối tác': '🤝', 'cộng đồng': '🌍', 'sự kiện': '🎉',
  'du lịch': '✈️', 'ẩm thực': '🍽️', 'tài chính': '💳', 'mục tiêu': '🎯', 'khách': '🧑‍🤝‍🧑'
};
const CHAPTER_EMOJI_FALLBACK = ['📘', '🔎', '💡', '🧩', '📌', '🔑', '🌟', '📐'];

function matchChapterEmoji(text, idx) {
  const lower = text.toLowerCase();
  for (const [keyword, emoji] of Object.entries(CHAPTER_EMOJI_MAP)) {
    if (lower.includes(keyword)) return emoji;
  }
  return CHAPTER_EMOJI_FALLBACK[idx % CHAPTER_EMOJI_FALLBACK.length];
}

function loadStudioState() {
  try {
    const saved = localStorage.getItem('skillkit_studio');
    if (saved) studioState.projects = JSON.parse(saved);
  } catch(e) {}
}

function saveStudioState() {
  try {
    localStorage.setItem('skillkit_studio', JSON.stringify(studioState.projects));
  } catch(e) {}
}

function initStudioNav() {
  loadStudioState();
  const btn = $('#sidebar-studio-btn');
  if (btn && !btn._hasListener) {
    btn._hasListener = true;
    btn.addEventListener('click', showStudio);
  }
}

function showStudio() {
  const dashContent = $('#dash-content');
  const lessonContent = $('#lesson-content');
  const studioContent = $('#studio-content');
  if (dashContent) dashContent.style.display = 'none';
  if (lessonContent) lessonContent.style.display = 'none';
  if (studioContent) studioContent.style.display = 'block';

  $$('.sidebar-lesson').forEach(el => el.classList.remove('active'));
  $$('.sidebar-module').forEach(m => {
    m.classList.remove('open');
    $('.sidebar-module-header', m)?.classList.remove('active');
  });
  $('#sidebar-studio-btn')?.classList.add('active');

  const breadcrumb = $('#lesson-breadcrumb');
  if (breadcrumb) breadcrumb.textContent = 'Ebook Studio – Đóng Gói Kiến Thức';

  renderStudio();
}

function renderStudio() {
  const el = $('#studio-content');
  if (!el) return;
  if (!el.dataset.rendered) {
    el.innerHTML = buildStudioHTML();
    el.dataset.rendered = '1';
    wireStudioEvents();
  }
  renderStudioHistory();
}

function buildStudioHTML() {
  const themeSwatches = Object.entries(EBOOK_THEMES).map(([key, t]) => `
    <div class="theme-swatch ${key === 'purple' ? 'selected' : ''}" data-theme="${key}">
      <div class="theme-swatch-preview" style="background:linear-gradient(135deg,${t.primary},${t.dark})"></div>
      <div class="theme-swatch-label">${t.name}</div>
    </div>
  `).join('');

  return `
    <div style="margin-bottom:var(--space-xl)">
      <h1 style="font-size:1.6rem;font-weight:800;margin-bottom:8px">📖 Ebook Studio — Đóng Gói Kiến Thức</h1>
      <p style="color:var(--text-muted)">Nhập nội dung bằng văn bản hoặc giọng nói, AI sẽ đóng gói thành 1 cuốn ebook có bìa, màu sắc và hình minh họa phù hợp cho từng chương.</p>
    </div>

    <div class="card" style="margin-bottom:var(--space-xl)">
      <div class="form-group">
        <label class="form-label">📌 Tiêu đề ebook</label>
        <input type="text" id="studio-title" class="form-input" placeholder="VD: 5 Bước Xây Dựng Sản Phẩm Số Bán Chạy" />
      </div>
      <div class="form-group">
        <label class="form-label">✏️ Mô tả ngắn (phụ đề bìa sách)</label>
        <input type="text" id="studio-subtitle" class="form-input" placeholder="VD: Cẩm nang thực chiến cho người mới bắt đầu" />
      </div>

      <div class="studio-input-tabs" id="studio-input-tabs">
        <div class="studio-input-tab active" data-mode="text">📝 Nhập Văn Bản</div>
        <div class="studio-input-tab" data-mode="audio">🎤 Đọc Bằng Giọng Nói</div>
      </div>

      <div id="studio-panel-text" class="studio-input-panel active">
        <div class="form-group">
          <textarea id="studio-input" class="form-input" rows="10" style="resize:vertical" placeholder="Dán bài viết, outline hoặc kịch bản khóa học của bạn vào đây (cách đoạn bằng dòng trống để AI tách chương chính xác hơn)..."></textarea>
        </div>
        <input type="file" id="studio-file-input" accept=".txt" style="display:none" />
        <button class="btn btn-secondary btn-sm" id="studio-upload-btn">📄 Tải Lên File .txt</button>
      </div>

      <div id="studio-panel-audio" class="studio-input-panel" style="text-align:center;padding:var(--space-lg) 0">
        <div class="mic-record-btn" id="studio-mic-btn">🎤</div>
        <p style="margin-top:var(--space-md);font-size:0.85rem;color:var(--text-muted)" id="studio-mic-status">Bấm micro và đọc nội dung, AI sẽ phiên âm trực tiếp thành văn bản</p>
      </div>

      <div class="form-group" style="margin-top:var(--space-lg)">
        <label class="form-label">🎨 Chọn phong cách màu cho ebook</label>
        <div class="theme-picker" id="studio-theme-picker">${themeSwatches}</div>
      </div>

      <button class="btn btn-primary" id="studio-generate-btn">✨ Đóng Gói Thành Ebook</button>
    </div>

    <div id="studio-results" style="display:none;margin-bottom:var(--space-2xl)">
      <div id="studio-ebook-preview" class="ebook-preview-wrap"></div>
      <div style="margin-top:var(--space-lg);display:flex;gap:var(--space-sm);flex-wrap:wrap">
        <button class="btn btn-primary" id="studio-ebook-download-btn">⬇ Tải Ebook PDF</button>
        <button class="btn btn-secondary" id="studio-save-btn">📁 Lưu Vào Thư Viện Của Tôi</button>
      </div>
    </div>

    <h3 style="font-size:1rem;margin-bottom:var(--space-md);font-weight:700">🗂️ Ebook Đã Tạo</h3>
    <div class="module-progress-grid" id="studio-history"></div>
  `;
}

function wireStudioEvents() {
  $('#studio-generate-btn').addEventListener('click', handleGenerateStudio);
  $('#studio-upload-btn').addEventListener('click', () => $('#studio-file-input').click());
  $('#studio-file-input').addEventListener('change', handleStudioFileUpload);

  $$('#studio-input-tabs .studio-input-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('#studio-input-tabs .studio-input-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      studioState.inputMode = tab.dataset.mode;
      $('#studio-panel-text').classList.toggle('active', studioState.inputMode === 'text');
      $('#studio-panel-audio').classList.toggle('active', studioState.inputMode === 'audio');
    });
  });

  $$('#studio-theme-picker .theme-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      $$('#studio-theme-picker .theme-swatch').forEach(s => s.classList.remove('selected'));
      swatch.classList.add('selected');
    });
  });

  $('#studio-mic-btn').addEventListener('click', toggleStudioRecording);

  $('#studio-ebook-download-btn').addEventListener('click', () => {
    if (studioState.currentProject) exportEbookPDF(studioState.currentProject);
  });
  $('#studio-save-btn').addEventListener('click', () => {
    if (studioState.currentProject) saveStudioProject(studioState.currentProject);
  });
}

function handleStudioFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    $('#studio-input').value = reader.result;
    showPortalAlert(`✅ Đã tải nội dung từ ${file.name}`, 'success');
  };
  reader.readAsText(file, 'UTF-8');
}

function getStudioSpeechRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  return SR ? new SR() : null;
}

function toggleStudioRecording() {
  const btn = $('#studio-mic-btn');
  const status = $('#studio-mic-status');

  if (studioState.isRecording) {
    studioState.recognition?.stop();
    return;
  }

  const recognition = getStudioSpeechRecognition();
  if (!recognition) {
    showPortalAlert('Trình duyệt của bạn không hỗ trợ ghi âm thành văn bản (thử Chrome/Edge)!', 'warning');
    return;
  }

  recognition.lang = 'vi-VN';
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onstart = () => {
    studioState.isRecording = true;
    btn.classList.add('recording');
    btn.textContent = '⏹';
    status.textContent = '🔴 Đang nghe... hãy nói nội dung của bạn';
  };

  recognition.onresult = (event) => {
    let finalText = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      if (event.results[i].isFinal) finalText += event.results[i][0].transcript + ' ';
    }
    if (finalText) {
      const inputEl = $('#studio-input');
      inputEl.value = (inputEl.value.trim() + ' ' + finalText).trim();
    }
  };

  recognition.onerror = () => {
    status.textContent = 'Có lỗi khi ghi âm, vui lòng thử lại.';
  };

  recognition.onend = () => {
    studioState.isRecording = false;
    btn.classList.remove('recording');
    btn.textContent = '🎤';
    status.textContent = 'Bấm micro và đọc nội dung, AI sẽ phiên âm trực tiếp thành văn bản';
  };

  studioState.recognition = recognition;
  recognition.start();
}

function handleGenerateStudio() {
  const title = $('#studio-title').value.trim() || 'Nội Dung Không Tiêu Đề';
  const subtitle = $('#studio-subtitle').value.trim() || 'Được đóng gói bởi SKILL KIT SP SỐ';
  const raw = $('#studio-input').value.trim();
  const themeKey = $('#studio-theme-picker .theme-swatch.selected')?.dataset.theme || 'purple';
  const btn = $('#studio-generate-btn');

  if (!raw || raw.length < 30) {
    showPortalAlert('Vui lòng nhập nội dung dài hơn (ít nhất vài câu) để AI đóng gói thành ebook!', 'warning');
    return;
  }

  btn.disabled = true;
  btn.textContent = '🤖 AI đang đóng gói kiến thức...';

  setTimeout(() => {
    const project = generateEbookPackage(title, subtitle, raw, themeKey);
    studioState.currentProject = project;
    renderStudioResults(project);
    btn.disabled = false;
    btn.textContent = '✨ Đóng Gói Thành Ebook';
    showPortalAlert('🎉 AI đã đóng gói xong ebook cho bạn!', 'success');
  }, 1400);
}

function splitIntoSections(text) {
  const paragraphs = text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  if (paragraphs.length > 1) return paragraphs;

  const sentences = text.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
  if (sentences.length <= 1) return [text];

  const groups = [];
  for (let i = 0; i < sentences.length; i += 3) {
    groups.push(sentences.slice(i, i + 3).join(' '));
  }
  return groups;
}

function makeChapterTitle(paragraph, idx) {
  const cleaned = paragraph.replace(/^#+\s*/, '').split('\n')[0];
  const words = cleaned.split(/\s+/);
  const short = words.slice(0, 8).join(' ');
  return `Chương ${idx + 1}: ${short}${words.length > 8 ? '…' : ''}`;
}

function generateEbookPackage(title, subtitle, raw, themeKey) {
  const sections = splitIntoSections(raw);
  const chapters = sections.map((s, i) => ({
    heading: makeChapterTitle(s, i),
    body: s,
    emoji: matchChapterEmoji(s, i)
  }));
  return {
    id: Date.now(),
    title,
    subtitle,
    themeKey,
    createdAt: new Date().toLocaleDateString('vi-VN'),
    chapters
  };
}

function sanitizeFilename(name) {
  return name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w\d]+/g, '_').slice(0, 60) || 'ebook';
}

function renderStudioResults(project) {
  $('#studio-results').style.display = 'block';
  const theme = EBOOK_THEMES[project.themeKey] || EBOOK_THEMES.purple;

  $('#studio-ebook-preview').innerHTML = `
    <div class="ebook-cover-page" style="background:linear-gradient(150deg,${theme.primary},${theme.dark})">
      <div class="ebook-cover-orb" style="width:180px;height:180px;background:${theme.accent};top:-60px;right:-40px"></div>
      <div class="ebook-cover-orb" style="width:140px;height:140px;background:#fff;bottom:-40px;left:-30px"></div>
      <div class="ebook-cover-icon">✦</div>
      <div class="ebook-cover-title">${project.title}</div>
      <div class="ebook-cover-subtitle">${project.subtitle}</div>
      <div class="ebook-cover-brand">SKILL KIT SP SỐ</div>
    </div>
    ${project.chapters.map(ch => `
      <div class="ebook-chapter-page">
        <div class="ebook-chapter-banner" style="background:linear-gradient(135deg,${theme.primary},${theme.dark})">${ch.emoji}</div>
        <div class="ebook-chapter-body-wrap">
          <div class="ebook-chapter-heading" style="color:${theme.dark}">${ch.heading}</div>
          <div class="ebook-chapter-text">${ch.body}</div>
        </div>
      </div>
    `).join('')}
  `;
}

function emojiToDataURL(emoji, size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.font = `${Math.round(size * 0.7)}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, size / 2, size / 2 + size * 0.05);
  return canvas.toDataURL('image/png');
}

function exportEbookPDF(project) {
  if (!window.jspdf) {
    showPortalAlert('Không tải được thư viện xuất PDF. Kiểm tra kết nối mạng!', 'error');
    return;
  }
  const theme = EBOOK_THEMES[project.themeKey] || EBOOK_THEMES.purple;
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const maxWidth = pageWidth - margin * 2;

  // Cover page
  doc.setFillColor(...theme.rgb);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.25 }));
  doc.setFillColor(...theme.accentRgb);
  doc.circle(pageWidth - 20, 30, 45, 'F');
  doc.setFillColor(255, 255, 255);
  doc.circle(15, pageHeight - 25, 35, 'F');
  doc.restoreGraphicsState();

  const coverIcon = emojiToDataURL('✦', 200);
  doc.addImage(coverIcon, 'PNG', pageWidth / 2 - 12, 90, 24, 24);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  const titleLines = doc.splitTextToSize(project.title, maxWidth);
  doc.text(titleLines, pageWidth / 2, 130, { align: 'center' });
  doc.setFontSize(12);
  doc.text(doc.splitTextToSize(project.subtitle, maxWidth - 20), pageWidth / 2, 130 + titleLines.length * 9 + 8, { align: 'center' });
  doc.setFontSize(10);
  doc.text('SKILL KIT SP SỐ', pageWidth / 2, pageHeight - 18, { align: 'center' });

  // Chapters
  project.chapters.forEach(ch => {
    doc.addPage();
    doc.setFillColor(...theme.rgb);
    doc.rect(0, 0, pageWidth, 42, 'F');
    const icon = emojiToDataURL(ch.emoji, 180);
    doc.addImage(icon, 'PNG', pageWidth / 2 - 10, 8, 20, 20);

    let y = 58;
    doc.setFontSize(15);
    doc.setTextColor(...theme.darkRgb);
    const headingLines = doc.splitTextToSize(ch.heading, maxWidth);
    headingLines.forEach(line => { doc.text(line, margin, y); y += 8; });
    y += 4;
    doc.setFontSize(11);
    doc.setTextColor(50, 50, 50);
    const lines = doc.splitTextToSize(ch.body, maxWidth);
    lines.forEach(line => {
      if (y > 280) { doc.addPage(); y = 25; }
      doc.text(line, margin, y);
      y += 7;
    });
  });

  // Page numbers (skip cover)
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 2; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text(String(i - 1), pageWidth / 2, 291, { align: 'center' });
  }

  doc.save(`${sanitizeFilename(project.title)}_ebook.pdf`);
  showPortalAlert('✅ Đã xuất file PDF Ebook!', 'success');
}

function saveStudioProject(project) {
  const idx = studioState.projects.findIndex(p => p.id === project.id);
  if (idx > -1) studioState.projects[idx] = project;
  else studioState.projects.unshift(project);
  saveStudioState();
  renderStudioHistory();
  showPortalAlert('✅ Đã lưu ebook vào thư viện!', 'success');
}

function renderStudioHistory() {
  const wrap = $('#studio-history');
  if (!wrap) return;
  if (!studioState.projects.length) {
    wrap.innerHTML = `<p style="color:var(--text-muted);font-size:0.85rem;grid-column:1/-1">Chưa có ebook nào được lưu.</p>`;
    return;
  }
  wrap.innerHTML = studioState.projects.map(p => {
    const theme = EBOOK_THEMES[p.themeKey] || EBOOK_THEMES.purple;
    return `
    <div class="module-progress-card" data-project="${p.id}">
      <div class="module-progress-header">
        <div class="module-progress-num" style="background:linear-gradient(135deg,${theme.primary},${theme.dark})">📖</div>
        <div>
          <div class="module-progress-title">${p.title}</div>
          <div class="module-progress-meta">${p.chapters.length} chương • ${theme.name} • ${p.createdAt}</div>
        </div>
      </div>
    </div>
  `;
  }).join('');

  $$('.module-progress-card', wrap).forEach(card => {
    card.addEventListener('click', () => reopenStudioProject(parseInt(card.dataset.project)));
  });
}

function reopenStudioProject(id) {
  const project = studioState.projects.find(p => p.id === id);
  if (!project) return;
  studioState.currentProject = project;
  $('#studio-title').value = project.title;
  $('#studio-subtitle').value = project.subtitle;
  $$('#studio-theme-picker .theme-swatch').forEach(s => s.classList.toggle('selected', s.dataset.theme === project.themeKey));
  renderStudioResults(project);
}

function initPortalTabs() {
  // Already handled by direct DOM manipulation
}

function showPortalAlert(msg, type = 'success') {
  const existing = $('#portal-alert');
  if (existing) existing.remove();

  const alert = document.createElement('div');
  alert.id = 'portal-alert';
  alert.style.cssText = `
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    padding: 14px 20px; border-radius: 12px; font-size: 0.9rem; font-weight: 600;
    animation: slideUp 0.4s ease; max-width: 320px; box-shadow: 0 8px 30px rgba(0,0,0,0.4);
  `;

  const styles = {
    success: 'background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.4);color:#6EE7B7',
    warning: 'background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.4);color:#FCD34D',
    error: 'background:rgba(239,68,68,0.15);border:1px solid rgba(239,68,68,0.4);color:#FCA5A5'
  };

  alert.style.cssText += styles[type] || styles.success;
  alert.textContent = msg;
  document.body.appendChild(alert);
  setTimeout(() => alert.remove(), 3500);
}

// =====================================================
// ADMIN DASHBOARD LOGIC
// =====================================================
let adminState = { isLoggedIn: false, activeSection: 'overview' };

function initAdmin() {
  if (!$('.admin-layout') && !$('#admin-login')) return;

  loadAdminState();

  const adminLogin = $('#admin-login');
  const adminApp = $('#admin-app');

  if (adminLogin && adminApp) {
    if (adminState.isLoggedIn) {
      adminLogin.style.display = 'none';
      adminApp.style.display = 'grid';
      renderAdmin();
    } else {
      adminLogin.style.display = 'flex';
      adminApp.style.display = 'none';
    }
  }

  const adminLoginForm = $('#admin-login-form');
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', handleAdminLogin);
  }
}

function loadAdminState() {
  try {
    const saved = localStorage.getItem('skillkit_admin');
    if (saved) adminState = { ...adminState, ...JSON.parse(saved) };
  } catch(e) {}
}

function saveAdminState() {
  try {
    localStorage.setItem('skillkit_admin', JSON.stringify(adminState));
  } catch(e) {}
}

function handleAdminLogin(e) {
  e.preventDefault();
  const user = $('#admin-user').value;
  const pass = $('#admin-pass').value;
  const btn = $('#admin-login-btn');

  if (user === 'admin' && pass === 'skillkit2025') {
    btn.textContent = 'Đang đăng nhập...';
    btn.disabled = true;

    setTimeout(() => {
      adminState.isLoggedIn = true;
      saveAdminState();

      const adminLogin = $('#admin-login');
      const adminApp = $('#admin-app');

      adminLogin.style.opacity = '0';
      setTimeout(() => {
        adminLogin.style.display = 'none';
        adminApp.style.display = 'grid';
        renderAdmin();
      }, 400);
    }, 1000);
  } else {
    showPortalAlert('Sai thông tin đăng nhập! User: admin / Pass: skillkit2025', 'warning');
  }
}

function renderAdmin() {
  renderAdminNav();
  showAdminSection('overview');
  initAdminNavItems();
}

function renderAdminNav() {
  $$('.admin-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const section = item.dataset.section;
      if (section) showAdminSection(section);
    });
  });
}

function initAdminNavItems() {}

function showAdminSection(sectionId) {
  adminState.activeSection = sectionId;

  $$('.admin-nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.section === sectionId);
  });

  $$('.admin-section').forEach(s => s.classList.remove('active'));

  const section = document.getElementById('admin-' + sectionId);
  if (section) {
    section.classList.add('active');
    renderSection(sectionId);
  }

  const titleMap = {
    overview: '📊 Tổng Quan',
    students: '👥 Học Viên',
    content: '📚 Nội Dung',
    codes: '🔑 Mã Truy Cập',
    settings: '⚙️ Cài Đặt'
  };
  const titleEl = $('#admin-page-title');
  if (titleEl) titleEl.textContent = titleMap[sectionId] || sectionId;
}

function renderSection(id) {
  switch(id) {
    case 'overview': renderOverview(); break;
    case 'students': renderStudents(); break;
    case 'content': renderContent(); break;
    case 'codes': renderCodes(); break;
  }
}

function renderOverview() {
  const totalStudents = DB.students.length;
  const activeStudents = DB.students.filter(s => s.status === 'active').length;
  const completedStudents = DB.students.filter(s => s.status === 'completed').length;
  const avgProgress = Math.round(DB.students.reduce((sum, s) => sum + s.progress, 0) / totalStudents);

  const overviewSection = $('#admin-overview');
  if (!overviewSection) return;

  // Update stat values
  const vals = overviewSection.querySelectorAll('.admin-stat-value');
  if (vals[0]) vals[0].textContent = formatNumber(totalStudents);
  if (vals[1]) vals[1].textContent = formatNumber(35_700_000) + '₫';
  if (vals[2]) vals[2].textContent = avgProgress + '%';
  if (vals[3]) vals[3].textContent = completedStudents;

  // Render chart
  renderRevenueChart();

  // Render recent students
  renderRecentStudents();
}

function renderRevenueChart() {
  const chartWrap = $('#revenue-chart');
  if (!chartWrap) return;

  const months = ['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'];
  const maxVal = Math.max(...DB.revenueData);

  chartWrap.innerHTML = `
    <div class="chart-grid-lines">
      ${[...Array(4)].map(() => '<div class="chart-grid-line"></div>').join('')}
    </div>
    ${DB.revenueData.map((val, i) => `
      <div class="chart-bar" data-label="${months[i]}"
           style="height:${(val/maxVal)*100}%;opacity:${i === new Date().getMonth() ? 1 : 0.6}"
           title="${months[i]}: ${formatNumber(val * 100_000)}₫">
      </div>
    `).join('')}
  `;
}

function renderRecentStudents() {
  const recentList = $('#recent-students');
  if (!recentList) return;

  recentList.innerHTML = DB.students.slice(0, 5).map(s => `
    <tr>
      <td>
        <div class="student-info">
          <div class="student-avatar" style="background:${getAvatarColor(s.name)}">
            ${s.name.charAt(0)}
          </div>
          <div>
            <div class="student-name">${s.name}</div>
            <div class="student-email">${s.email}</div>
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;min-width:120px">
          <div class="progress-bar" style="flex:1">
            <div class="progress-fill" style="width:${s.progress}%"></div>
          </div>
          <span style="font-size:0.8rem;color:var(--text-muted);width:32px">${s.progress}%</span>
        </div>
      </td>
      <td>
        <span class="badge ${s.status === 'completed' ? 'badge-success' : 'badge-primary'}">
          ${s.status === 'completed' ? '✓ Hoàn thành' : '● Đang học'}
        </span>
      </td>
    </tr>
  `).join('');
}

function renderStudents(searchQuery = '') {
  const studentsSection = $('#admin-students');
  if (!studentsSection) return;

  const tbody = $('#students-tbody');
  if (!tbody) return;

  const filtered = searchQuery
    ? DB.students.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.email.toLowerCase().includes(searchQuery))
    : DB.students;

  tbody.innerHTML = filtered.map(s => `
    <tr>
      <td>
        <div class="student-info">
          <div class="student-avatar" style="background:${getAvatarColor(s.name)}">${s.name.charAt(0)}</div>
          <div>
            <div class="student-name">${s.name}</div>
            <div class="student-email">${s.email}</div>
          </div>
        </div>
      </td>
      <td><code style="background:rgba(124,58,237,0.1);padding:3px 8px;border-radius:4px;font-size:0.8rem;color:var(--text-accent)">${s.code}</code></td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;min-width:140px">
          <div class="progress-bar" style="flex:1">
            <div class="progress-fill" style="width:${s.progress}%"></div>
          </div>
          <span style="font-size:0.8rem;color:var(--text-muted);width:32px">${s.progress}%</span>
        </div>
      </td>
      <td style="color:var(--text-muted);font-size:0.85rem">${s.joined}</td>
      <td>
        <span class="badge ${s.status === 'completed' ? 'badge-success' : 'badge-primary'}" style="font-size:0.72rem">
          ${s.status === 'completed' ? '✓ Hoàn thành' : '● Đang học'}
        </span>
      </td>
      <td>
        <div class="table-actions">
          <div class="table-action-btn tooltip-wrapper" title="Xem chi tiết">👁️<span class="tooltip">Xem</span></div>
          <div class="table-action-btn tooltip-wrapper" title="Email">✉️<span class="tooltip">Email</span></div>
          <div class="table-action-btn tooltip-wrapper" title="Xóa" onclick="deleteStudent(${s.id})">🗑️<span class="tooltip">Xóa</span></div>
        </div>
      </td>
    </tr>
  `).join('');

  // Search
  const searchEl = $('#student-search');
  if (searchEl && !searchEl._hasListener) {
    searchEl._hasListener = true;
    searchEl.addEventListener('input', (e) => renderStudents(e.target.value));
  }
}

function deleteStudent(id) {
  if (confirm('Bạn có chắc muốn xóa học viên này?')) {
    const idx = DB.students.findIndex(s => s.id === id);
    if (idx > -1) {
      DB.students.splice(idx, 1);
      renderStudents();
      showPortalAlert('✅ Đã xóa học viên!', 'success');
    }
  }
}

function renderContent() {
  const contentSection = $('#admin-content');
  if (!contentSection) return;

  const contentList = $('#content-list');
  if (!contentList) return;

  contentList.innerHTML = DB.courseData.modules.map(module => `
    <div class="card" style="margin-bottom:var(--space-md)">
      <div style="display:flex;align-items:center;gap:var(--space-md);margin-bottom:var(--space-md)">
        <div class="module-number">${module.id}</div>
        <div style="flex:1">
          <div style="font-weight:700">${module.emoji} ${module.title}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">${module.lessons.length} bài học</div>
        </div>
        <button class="btn btn-secondary btn-sm">✏️ Sửa Module</button>
      </div>
      ${module.lessons.map(lesson => `
        <div style="display:flex;align-items:center;gap:var(--space-md);padding:10px 0;border-top:1px solid var(--border-subtle)">
          <span style="font-size:0.85rem;flex:1;color:var(--text-secondary)">▶ ${lesson.title}</span>
          <span style="font-size:0.75rem;color:var(--text-muted)">${lesson.duration}</span>
          <div class="table-action-btn">✏️</div>
          <div class="table-action-btn">🗑️</div>
        </div>
      `).join('')}
      <div style="padding-top:var(--space-md);border-top:1px solid var(--border-subtle)">
        <button class="btn btn-ghost btn-sm">+ Thêm Bài Học</button>
      </div>
    </div>
  `).join('');
}

function renderCodes() {
  const codeList = $('#code-list');
  if (!codeList) return;

  const displayCodes = [...DB.accessCodes];

  codeList.innerHTML = displayCodes.map(c => `
    <div class="code-item">
      <div class="code-value">${c.code}</div>
      <span class="badge ${c.used ? 'badge-success' : 'badge-primary'}">
        ${c.used ? '✓ Đã dùng' : '○ Chưa dùng'}
      </span>
      ${c.used ? `<span style="font-size:0.8rem;color:var(--text-muted)">${c.student}</span>` : ''}
      <div class="table-action-btn" onclick="copyCode('${c.code}')">📋</div>
    </div>
  `).join('');
}

function addStudent() {
  const name = prompt('Tên học viên:');
  const email = prompt('Email học viên:');
  if (!name || !email) return;

  const code = generateCode();
  DB.students.push({
    id: Date.now(), name, email, code,
    progress: 0, joined: new Date().toLocaleDateString('vi-VN'),
    status: 'active'
  });
  DB.accessCodes.push({ code, used: false, student: null });

  renderStudents();
  showPortalAlert(`✅ Đã thêm học viên ${name} với mã ${code}`, 'success');
}

function generateNewCode() {
  const code = generateCode();
  DB.accessCodes.push({ code, used: false, student: null });
  renderCodes();
  showPortalAlert(`✅ Mã mới: ${code}`, 'success');
}

function copyCode(code) {
  navigator.clipboard.writeText(code).then(() => {
    showPortalAlert(`📋 Đã copy: ${code}`, 'success');
  });
}

function adminLogout() {
  adminState.isLoggedIn = false;
  saveAdminState();
  location.reload();
}

function portalLogout() {
  portalState.isLoggedIn = false;
  savePortalState();
  location.reload();
}

// =====================================================
// LANDING PAGE SPECIFICS
// =====================================================
function initLandingPage() {
  if (!$('#hero')) return;

  // Hero particles
  createParticles('particles', 40);

  // Navbar
  initNavbar();

  // Scroll reveal
  initScrollReveal();

  // Counters
  initCounters();

  // Curriculum
  initCurriculum();

  // FAQ
  initFAQ();

  // Smooth scroll
  initSmoothScroll();

  // CTA Pulse
  const ctaBtns = $$('.btn-cta-pulse');
  ctaBtns.forEach(btn => {
    setInterval(() => {
      btn.style.animation = 'none';
      setTimeout(() => { btn.style.animation = ''; }, 10);
    }, 4000);
  });

  // Countdown timer
  initCountdown();
}

function initCountdown() {
  const countdownEl = $('#countdown');
  if (!countdownEl) return;

  // Set deadline to 3 days from now
  const deadline = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

  function update() {
    const now = new Date();
    const diff = deadline - now;
    if (diff <= 0) {
      countdownEl.textContent = 'Ưu đãi đã hết!';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const pad = n => String(n).padStart(2, '0');
    countdownEl.innerHTML = `
      <span>${pad(d)}<small>ngày</small></span>:
      <span>${pad(h)}<small>giờ</small></span>:
      <span>${pad(m)}<small>phút</small></span>:
      <span>${pad(s)}<small>giây</small></span>
    `;
  }

  update();
  setInterval(update, 1000);
}

// =====================================================
// INIT ON DOM READY
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();

  // Detect which page we're on
  const page = document.body.dataset.page;

  switch(page) {
    case 'landing': initLandingPage(); break;
    case 'portal': initPortal(); break;
    case 'admin': initAdmin(); break;
    default:
      // Try all inits
      initLandingPage();
      initPortal();
      initAdmin();
  }
});
