const skills = [
    { name: 'HTML', desc: '시맨틱 태그' },
    { name: 'CSS', desc: 'flex · 반응형' },
    { name: 'JavaScript', desc: 'DOM · 이벤트' },
    { name: 'Git', desc: 'GitHub Pages 배포' },
    { name: 'Vercel', desc: '화면 배포' },
  ];
  
  const skillList = document.querySelector('#skill-list');
  
  skills.forEach((skill) => {
    const li = document.createElement('li');
    li.classList.add('skill', 'reveal');
    li.innerHTML = `<strong>${skill.name}</strong><span>${skill.desc}</span>`;
    skillList.append(li);
  });
  
  const subItems = document.querySelectorAll('.has-sub');
  
  function closeAllSub() {
    subItems.forEach((li) => li.classList.remove('open'));
  }
  
  subItems.forEach((li) => {
    const toggle = li.querySelector('.toggle');
  
    toggle.addEventListener('click', (e) => {
      e.preventDefault();                          
      const wasOpen = li.classList.contains('open');
      closeAllSub();                               
      if (!wasOpen) li.classList.add('open');     
    });
  });
  
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.gnb')) closeAllSub();
  });
  const gnb = document.querySelector('.gnb');
  const hamburger = document.querySelector('#hamburger');
  
  hamburger.addEventListener('click', () => {
    gnb.classList.toggle('open');
    hamburger.textContent = gnb.classList.contains('open') ? '✕' : '☰';
  });
  
  const menuLinks = document.querySelectorAll('.gnb a:not(.toggle)');
  
  menuLinks.forEach((a) => {
    a.addEventListener('click', () => {
      gnb.classList.remove('open');
      hamburger.textContent = '☰';
      closeAllSub();
    });
  });
 
  const tabButtons = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.panel');
  
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => b.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
  
      btn.classList.add('active');
      document.querySelector('#' + btn.dataset.tab).classList.add('active');
    });
  });
  const modal = document.querySelector('#modal');
  const mImg = document.querySelector('#m-img');
  const mTitle = document.querySelector('#m-title');
  const mDesc = document.querySelector('#m-desc');
  
  function closeModal() {
    modal.classList.remove('show');
  }
  
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
      mImg.src = card.dataset.img;
      mImg.alt = card.dataset.title + ' 작품 이미지';
      mTitle.textContent = card.dataset.title;
      mDesc.textContent = card.dataset.desc;
      modal.classList.add('show');
    });
  });
    modal.querySelector('.close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
        closeModal();
        closeAllSub();
        }
  });
  
  const header = document.querySelector('.header');
  const topBtn = document.querySelector('#top-btn');
  
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 100);
    topBtn.classList.toggle('show', y > 500);
  });
  
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);   
      }
    });
  }, { threshold: 0.2 });
  
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  
  AOS.init({
    duration: 800,
    once: true,
  });
  