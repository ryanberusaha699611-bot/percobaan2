/* =============================================
   CARIVON CAFFE — script.js (DIPERBAIKI)
   Perbaikan: burger toggle benar, scroll effects,
   iOS video fallback, particles animasi
   ============================================= */

// ── Tunggu DOM siap ──
document.addEventListener('DOMContentLoaded', function () {
  initParticles();
  initNavbar();
  initScrollReveal();
  initGallerySlider();
  initVideoFallback();
  initNavActiveLink();
});

/* ════════════════════════════════════
   1. PARTICLES — Animasi Hidup di Hero
   ════════════════════════════════════ */
function initParticles() {
  // Buat container particles
  const container = document.createElement('div');
  container.className = 'particles-bg';
  document.body.prepend(container);

  const count = window.innerWidth < 768 ? 12 : 22;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size = Math.random() * 80 + 20; // 20–100px
    const left = Math.random() * 100;
    const delay = Math.random() * 12;
    const duration = Math.random() * 10 + 10; // 10–20s

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
    `;

    container.appendChild(p);
  }
}

/* ════════════════════════════════════════
   2. NAVBAR — Burger Toggle + Scroll Style
   ════════════════════════════════════════ */
function initNavbar() {
  const nav       = document.querySelector('nav');
  const menu      = document.getElementById('nav-menu');
  let hamburger   = document.querySelector('.hamburger');

  // ── Rebuild hamburger dengan bar CSS (lebih andal di iOS) ──
  if (hamburger) {
    hamburger.innerHTML = `
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    `;

    // Hapus onclick inline lama, ganti event listener
    hamburger.removeAttribute('onclick');

    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMenu();
    });
  }

  // Tutup menu saat klik link navigasi
  if (menu) {
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });
  }

  // Tutup menu saat klik di luar
  document.addEventListener('click', function (e) {
    if (menu && menu.classList.contains('open')) {
      if (!nav.contains(e.target)) {
        closeMenu();
      }
    }
  });

  // Navbar background saat scroll
  window.addEventListener('scroll', function () {
    if (nav) {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    }
  }, { passive: true });
}

// Toggle menu buka/tutup
function toggleMenu() {
  const menu      = document.getElementById('nav-menu');
  const hamburger = document.querySelector('.hamburger');

  if (!menu || !hamburger) return;

  const isOpen = menu.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);

  // Cegah scroll body saat menu terbuka (opsional tapi UX bagus)
  document.body.style.overflow = isOpen ? '' : '';
}

function closeMenu() {
  const menu      = document.getElementById('nav-menu');
  const hamburger = document.querySelector('.hamburger');

  if (!menu || !hamburger) return;

  menu.classList.remove('open');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
}

/* ════════════════════════════════════
   3. SCROLL REVEAL — Animasi saat scroll
   ════════════════════════════════════ */
function initScrollReveal() {
  // Tambahkan class .reveal ke elemen yang ingin dianimasikan
  const targets = document.querySelectorAll(
    '.menu-card, .testimonial-card, .news-card, .about-content, ' +
    '.service-content, .contact-container, .footer-grid'
  );

  targets.forEach(function (el) {
    el.classList.add('reveal');
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Stagger per kartu
        const siblings = entry.target.parentElement
          ? Array.from(entry.target.parentElement.children)
          : [];
        const idx = siblings.indexOf(entry.target);

        setTimeout(function () {
          entry.target.classList.add('visible');
        }, idx * 100);

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(function (el) { observer.observe(el); });
}

/* ════════════════════════════
   4. GALLERY SLIDER
   ════════════════════════════ */
let currentSlide = 0;
let slideTimer;

function initGallerySlider() {
  autoSlide();
}

function autoSlide() {
  clearInterval(slideTimer);
  slideTimer = setInterval(function () {
    nextSlide();
  }, 4000);
}

function showSlide(index) {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;

  slides.forEach(function (s) { s.classList.remove('active'); });

  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

function nextSlide() {
  showSlide(currentSlide + 1);
  autoSlide();
}

function prevSlide() {
  showSlide(currentSlide - 1);
  autoSlide();
}

/* ════════════════════════════════════════════════
   5. VIDEO FALLBACK — iOS tidak autoplay video
      Jika video gagal, fallback gradient CSS tetap tampil
   ════════════════════════════════════════════════ */
function initVideoFallback() {
  const videos = document.querySelectorAll('video');

  videos.forEach(function (video) {
    // iOS: perlu attribute tambahan
    video.setAttribute('playsinline', '');
    video.setAttribute('muted', '');
    video.muted = true; // property, bukan hanya attribute

    // Coba play manual (untuk browser yang membutuhkan)
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(function () {
        // Video gagal play → hide video, fallback CSS background tetap tampil
        video.style.display = 'none';
      });
    }
  });
}

/* ════════════════════════════════════
   6. ACTIVE LINK di Navbar saat scroll
   ════════════════════════════════════ */
function initNavActiveLink() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('#nav-menu a[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(function (s) { observer.observe(s); });
}

/* ════════════════════════════════════
   7. MODAL MENU
   ════════════════════════════════════ */
function openModal(title, image, description, price) {
  const modal = document.getElementById('menuModal');
  if (!modal) return;

  const imgEl  = document.getElementById('modalImage');
  const titleEl = document.getElementById('modalTitle');
  const descEl  = document.getElementById('modalDescription');
  const priceEl = document.getElementById('modalPrice');

  if (imgEl) {
    imgEl.src = image || '';
    imgEl.style.display = image ? 'block' : 'none';
  }
  if (titleEl)  titleEl.textContent = title || '';
  if (descEl)   descEl.textContent  = description || '';
  if (priceEl)  priceEl.textContent = price
    ? 'Rp ' + Number(price).toLocaleString('id-ID')
    : '';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('menuModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}

/* ════════════════════════════════════
   8. MODAL LAYANAN
   ════════════════════════════════════ */
function openServicesModal() {
  const modal = document.getElementById('servicesModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeServicesModal() {
  const modal = document.getElementById('servicesModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Tutup modal saat klik backdrop
document.addEventListener('click', function (e) {
  if (e.target.classList.contains('modal')) {
    closeModal();
    closeServicesModal();
  }
});

// Tutup modal dengan tombol ESC
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeModal();
    closeServicesModal();
    closeMenu();
  }
});

/* ════════════════════════════════════
   9. FORM VALIDASI
   ════════════════════════════════════ */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Clear semua error
    document.querySelectorAll('.error-message').forEach(function (el) {
      el.textContent = '';
    });

    // Validasi Nama
    const name = document.getElementById('name');
    if (name && !name.value.trim()) {
      showError('nameError', 'Nama tidak boleh kosong');
      valid = false;
    }

    // Validasi Email
    const email = document.getElementById('email');
    if (email) {
      if (!email.value.trim()) {
        showError('emailError', 'Email tidak boleh kosong');
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showError('emailError', 'Format email tidak valid');
        valid = false;
      }
    }

    // Validasi Telepon
    const phone = document.getElementById('phone');
    if (phone && !phone.value.trim()) {
      showError('phoneError', 'Nomor telepon tidak boleh kosong');
      valid = false;
    }

    // Validasi Tanggal
    const date = document.getElementById('date');
    if (date) {
      if (!date.value) {
        showError('dateError', 'Pilih tanggal reservasi');
        valid = false;
      } else {
        const selected = new Date(date.value);
        const today    = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) {
          showError('dateError', 'Tanggal tidak boleh di masa lalu');
          valid = false;
        }
      }
    }

    // Validasi Waktu
    const time = document.getElementById('time');
    if (time && !time.value) {
      showError('timeError', 'Pilih waktu reservasi');
      valid = false;
    }

    // Validasi Jumlah Orang
    const people = document.getElementById('people');
    if (people && !people.value) {
      showError('peopleError', 'Pilih jumlah orang');
      valid = false;
    }

    if (valid) {
      const successEl = document.getElementById('successMessage');
      if (successEl) {
        successEl.textContent = '✅ Reservasi berhasil dikirim! Kami akan menghubungi Anda segera.';
      }
      contactForm.reset();
      setTimeout(function () {
        if (successEl) successEl.textContent = '';
      }, 5000);
    }
  });
}

function showError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}
