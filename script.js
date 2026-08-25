document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================
     1. FOOTER YEAR & TOAST NOTIFICATION UTILITY
     ========================================== */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function showToast(message, icon = '✓') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease-out';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  /* ==========================================
     2. SCROLL HEADER COMPRESSION & ACTIVE NAV
     ========================================== */
  const progressBar = document.getElementById('scroll-progress');
  const mainHeader = document.getElementById('mainHeader');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .nav-list a');
  let ticking = false;

  function updateScrollState() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    if (progressBar) progressBar.style.width = scrolled + '%';

    // Header Compression Effect
    if (mainHeader) {
      if (winScroll > 30) {
        mainHeader.classList.add('scrolled');
      } else {
        mainHeader.classList.remove('scrolled');
      }
    }

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  });

  /* ==========================================
     3. MOBILE MENU TOGGLE
     ========================================== */
  const menuBtn = document.getElementById('menuBtn');
  const navList = document.getElementById('navList');

  if (menuBtn && navList) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('show');
      menuBtn.setAttribute('aria-expanded', isOpen);
    });

    navList.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navList.classList.remove('show');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  /* ==========================================
     4. INTERSECTION OBSERVER FOR REVEAL ANIMATIONS
     ========================================== */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(r => revealObserver.observe(r));

  /* ==========================================
     5. SKILLS FILTERING TABS
     ========================================== */
  const skillTabBtns = document.querySelectorAll('#skillsFilterTabs .tab-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  skillTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      skillTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      skillCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => { card.style.display = 'none'; }, 200);
        }
      });
    });
  });

  /* ==========================================
     6. INTERACTIVE AI TERMINAL SIMULATION (MLE FOCUS)
     ========================================== */
  const terminalRunBtn = document.getElementById('terminalRunBtn');
  const terminalBody = document.getElementById('terminalBody');

  const simLogs = [
    { text: '$ python evaluate.py --model CropDiseaseAI --dataset test', type: 'cmd' },
    { text: '[INFO] Loading PyTorch CNN architecture from CropDiseaseAI weights...', type: 'out' },
    { text: '[DATASET] Testing 50,000+ plant leaf pathology images', type: 'out' },
    { text: '[ACCURACY] Test Dataset Accuracy: 95.47% | Loss: 0.1204', type: 'success' },
    { text: '[ROLE] Machine Learning Engineer (MLE) | B.Tech CSE 7th Sem (CGPA 8.64)', type: 'out' },
    { text: '[DL STACK] PyTorch (Primary) · OpenCV · Scikit-Learn · NumPy', type: 'accent' },
    { text: '[DATABASE] PostgreSQL relational data layer connected.', type: 'out' },
    { text: '[RESEARCH] 2 Publications in IGI Global (BCI Assistive Tech & GenAI)', type: 'accent' },
    { text: '✔ INFERENCE COMPLETE: Model ready for production MLE deployment!', type: 'success' }
  ];

  if (terminalRunBtn && terminalBody) {
    terminalRunBtn.addEventListener('click', () => {
      terminalRunBtn.disabled = true;
      terminalRunBtn.textContent = 'Running Inference...';
      
      terminalBody.innerHTML = '';
      let index = 0;

      function typeNextLine() {
        if (index < simLogs.length) {
          const item = simLogs[index];
          const line = document.createElement('div');
          line.className = 't-line';

          if (item.type === 'cmd') {
            line.innerHTML = `<span class="t-prompt">$</span> <span class="t-cmd">${item.text.replace('$ ', '')}</span>`;
          } else if (item.type === 'success') {
            line.innerHTML = `<span class="t-out t-success">${item.text}</span>`;
          } else if (item.type === 'accent') {
            line.innerHTML = `<span class="t-out t-accent">${item.text}</span>`;
          } else {
            line.innerHTML = `<span class="t-out">${item.text}</span>`;
          }

          terminalBody.appendChild(line);
          terminalBody.scrollTop = terminalBody.scrollHeight;
          index++;
          setTimeout(typeNextLine, 400);
        } else {
          const finishLine = document.createElement('div');
          finishLine.className = 't-line';
          finishLine.innerHTML = `<span class="t-prompt">$</span> <span class="t-cmd">ready for real-time leaf disease inference...</span><span class="cursor-blink"></span>`;
          terminalBody.appendChild(finishLine);
          terminalRunBtn.disabled = false;
          terminalRunBtn.textContent = 'Run Inference ▶';
          showToast('Inference complete! CropDiseaseAI test acc: 95.47%', '✓');
        }
      }

      typeNextLine();
    });
  }

  /* ==========================================
     7. COPY EMAIL UTILITY
     ========================================== */
  const emailStr = 'parthapaul2705@gmail.com';
  
  function copyEmail() {
    navigator.clipboard.writeText(emailStr).then(() => {
      showToast('Email copied: parthapaul2705@gmail.com', '✓');
    }).catch(() => {
      showToast('Email: parthapaul2705@gmail.com', 'ℹ');
    });
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailQuickBtn = document.getElementById('copyEmailQuickBtn');
  if (copyEmailBtn) copyEmailBtn.addEventListener('click', copyEmail);
  if (copyEmailQuickBtn) copyEmailQuickBtn.addEventListener('click', copyEmail);

  /* ==========================================
     8. CONTACT FORM DISPATCH
     ========================================== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('c-name').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const message = document.getElementById('c-message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all fields.', '!');
        return;
      }

      const subject = encodeURIComponent(`MLE Opportunity / Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      
      showToast('Opening default email client...', '✉');
      setTimeout(() => {
        window.location.href = `mailto:${emailStr}?subject=${subject}&body=${body}`;
      }, 600);
    });
  }

  /* ==========================================
     9. COMMAND PALETTE SEARCH MODAL (Ctrl + K + ARROW NAV)
     ========================================== */
  const cmdSearchBtn = document.getElementById('cmdSearchBtn');
  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  const cmdResults = document.getElementById('cmdResults');
  let selectedIdx = 0;

  const searchItems = [
    { title: 'Home / Machine Learning Engineer (MLE)', category: 'Navigation', link: '#home' },
    { title: 'About Partha Paul (MLE & 7th Sem CSE)', category: 'Navigation', link: '#about' },
    { title: 'CropDiseaseAI — PyTorch CNN (95.47% Test Acc)', category: 'Flagship ML Repo', link: 'https://github.com/ipartzix/CropDiseaseAI' },
    { title: 'AI-ML-ENGINEERING-JOURNEY (GitHub Repo)', category: 'GitHub Repo', link: 'https://github.com/ipartzix/AI-ML-ENGINEERING-JOURNEY' },
    { title: 'FAANG-DSA-Python (GitHub Repo)', category: 'GitHub Repo', link: 'https://github.com/ipartzix/FAANG-DSA-Python' },
    { title: 'SQL-Learning (PostgreSQL Repo)', category: 'GitHub Repo', link: 'https://github.com/ipartzix/SQL-Learning' },
    { title: 'Film Fusion (AI Movie Recommender)', category: 'Live App', link: 'https://film-fusion-001.vercel.app/' },
    { title: 'PyTorch & Deep Learning Stack', category: 'Skills', link: '#skills' },
    { title: 'PostgreSQL Database & Data Infrastructure', category: 'Database', link: '#skills' },
    { title: '2 Academic Research Publications in IGI Global', category: 'Research', link: '#publications' },
    { title: 'Publication 1: BCI Assistive Tech (IGI Global)', category: 'Research', link: 'https://www.igi-global.com/affiliate/partha-paul/514208' },
    { title: 'Publication 2: Culturally Sensitive Generative AI (IGI Global)', category: 'Research', link: 'https://www.igi-global.com/gateway/chapter/400546' },
    { title: 'Education & Academic Record (CGPA 8.64)', category: 'Education', link: '#education' },
    { title: 'Smart India Hackathon (SIH)', category: 'Achievement', link: '#resume' },
    { title: 'Microsoft Learn Certifications & Badges', category: 'Certification', link: 'https://learn.microsoft.com/en-us/users/ipartzix' },
    { title: 'Contact & Send Message', category: 'Contact', link: '#contact' },
    { title: 'Download MLE Resume PDF', category: 'Action', link: 'assets/Partha_Paul_Resume.pdf' }
  ];

  function openCmdModal() {
    if (cmdModal) {
      cmdModal.classList.add('open');
      selectedIdx = 0;
      if (cmdInput) {
        cmdInput.value = '';
        cmdInput.focus();
      }
      renderCmdResults(searchItems);
    }
  }

  function closeCmdModal() {
    if (cmdModal) cmdModal.classList.remove('open');
  }

  function renderCmdResults(items) {
    if (!cmdResults) return;
    if (items.length === 0) {
      cmdResults.innerHTML = `<div style="padding:1rem; text-align:center; color:var(--text-muted);">No matching results found</div>`;
      return;
    }

    cmdResults.innerHTML = items.map((item, idx) => `
      <div class="cmd-item ${idx === selectedIdx ? 'selected' : ''}" data-link="${item.link}" data-idx="${idx}">
        <span class="cmd-item-title">${item.title}</span>
        <span class="cmd-item-badge">${item.category}</span>
      </div>
    `).join('');

    cmdResults.querySelectorAll('.cmd-item').forEach(el => {
      el.addEventListener('click', () => {
        executeLink(el.getAttribute('data-link'));
      });
    });
  }

  function executeLink(link) {
    closeCmdModal();
    if (link.startsWith('#')) {
      const target = document.querySelector(link);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.open(link, '_blank');
    }
  }

  if (cmdSearchBtn) cmdSearchBtn.addEventListener('click', openCmdModal);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && cmdModal.classList.contains('open')) {
        closeCmdModal();
      } else {
        openCmdModal();
      }
    }
    if (e.key === 'Escape' && cmdModal && cmdModal.classList.contains('open')) {
      closeCmdModal();
    }
  });

  if (cmdInput) {
    cmdInput.addEventListener('keydown', (e) => {
      const items = cmdResults.querySelectorAll('.cmd-item');
      if (!items.length) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % items.length;
        updateSelection(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + items.length) % items.length;
        updateSelection(items);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const activeEl = items[selectedIdx];
        if (activeEl) executeLink(activeEl.getAttribute('data-link'));
      }
    });

    cmdInput.addEventListener('input', (e) => {
      selectedIdx = 0;
      const q = e.target.value.toLowerCase().trim();
      const filtered = searchItems.filter(i => 
        i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
      );
      renderCmdResults(filtered);
    });
  }

  function updateSelection(items) {
    items.forEach((item, idx) => {
      if (idx === selectedIdx) {
        item.classList.add('selected');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('selected');
      }
    });
  }

  if (cmdModal) {
    cmdModal.addEventListener('click', (e) => {
      if (e.target === cmdModal) closeCmdModal();
    });
  }

  /* ==========================================
     10. ANIMATED DARK / LIGHT THEME TOGGLE
     ========================================== */
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  function getInitialTheme() {
    const saved = localStorage.getItem('theme');
    return saved ? saved : 'dark';
  }

  function applyTheme(theme) {
    if (theme === 'light') {
      body.classList.add('light-mode');
    } else {
      body.classList.remove('light-mode');
    }
  }

  function toggleTheme() {
    const isLight = body.classList.contains('light-mode');
    const newTheme = isLight ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
    showToast(`Switched to ${newTheme} mode`, '✓');
  }

  if (themeToggle) {
    applyTheme(getInitialTheme());
    themeToggle.addEventListener('click', toggleTheme);
  }

  /* ==========================================
     11. CANVAS PARTICLE BACKGROUND GENERATOR
     ========================================== */
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const numParticles = Math.min(Math.floor(width / 22), 50);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = body.classList.contains('light-mode') ? 'rgba(2, 132, 199, 0.25)' : 'rgba(0, 242, 254, 0.25)';
        ctx.fill();
      }
    }

    for (let i = 0; i < numParticles; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const alpha = (1 - dist / 130) * 0.15;
            ctx.strokeStyle = body.classList.contains('light-mode') 
              ? `rgba(2, 132, 199, ${alpha})` 
              : `rgba(0, 242, 254, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }
});