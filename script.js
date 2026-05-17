// 导航滚动效果
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// 移动端菜单
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// 点击导航链接后关闭菜单
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// 滚动动画（Intersection Observer）
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.level-card, .resource-card, .practice-card').forEach(el => {
  observer.observe(el);
});

// 平滑滚动到锚点时考虑导航高度
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const navHeight = document.querySelector('.nav').offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// 为学习路径卡片添加交错动画延迟
document.querySelectorAll('.level-card').forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.15}s`;
});

// 为资源卡片添加交错动画延迟
const resourceSections = document.querySelectorAll('.resource-category');
resourceSections.forEach(section => {
  const cards = section.querySelectorAll('.resource-card');
  cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
  });
});

// 为实修卡片添加交错动画延迟
document.querySelectorAll('.practice-card').forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.1}s`;
});
