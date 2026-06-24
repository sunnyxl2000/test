document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  const nav = document.querySelector('.nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const searchForm = document.getElementById('searchForm');
  const ctaForm = document.getElementById('ctaForm');
  const toast = document.getElementById('toast');
  const dateInput = document.getElementById('date');

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.value = tomorrow.toISOString().split('T')[0];
  dateInput.min = tomorrow.toISOString().split('T')[0];

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = document.getElementById('destination').value;
    const date = document.getElementById('date').value;
    const travelers = document.getElementById('travelers').value;
    showToast(`正在搜索 ${dest} · ${date} · ${travelers} 人 的行程…`);
  });

  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('提交成功！专属顾问将尽快与您联系');
    ctaForm.reset();
  });

  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.dest-card, .tour-card, .review-card, .feature-list li').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
