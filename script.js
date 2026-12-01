const postJobButton = document.querySelector('.post-job-btn');

// Mobil navigatsiya menyusi
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

// Vakansiyalarni kalit so'z va joylashuv bo'yicha filtrlash
const searchForm = document.getElementById('searchForm');
const keywordInput = document.getElementById('keywordInput');
const locationInput = document.getElementById('locationInput');
const jobCards = [...document.querySelectorAll('.job-card')];
const noResults = document.getElementById('noResults');

function filterJobs() {
  const keyword = keywordInput.value.trim().toLowerCase();
  const location = locationInput.value.trim().toLowerCase();
  let visibleCount = 0;

  jobCards.forEach((card) => {
    const cardText = (card.dataset.keywords + ' ' + card.dataset.location).toLowerCase();
    const matchesKeyword = !keyword || cardText.includes(keyword);
    const matchesLocation = !location || cardText.includes(location);

    const isVisible = matchesKeyword && matchesLocation;
    card.classList.toggle('is-hidden', !isVisible);
    if (isVisible) visibleCount += 1;
  });

  noResults.hidden = visibleCount !== 0;
  document.getElementById('jobs').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  filterJobs();
});

// Tez qidiruv tugmalari
document.querySelectorAll('[data-search]').forEach((button) => {
  button.addEventListener('click', () => {
    keywordInput.value = button.dataset.search;
    locationInput.value = '';
    filterJobs();
  });
});

// Kategoriyalar bo'yicha filtrlash
document.querySelectorAll('[data-category]').forEach((button) => {
  button.addEventListener('click', () => {
    keywordInput.value = button.dataset.category;
    locationInput.value = '';
    filterJobs();
  });
});

// Saqlash tugmalari
document.querySelectorAll('.bookmark').forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.toggle('saved');
    button.textContent = button.classList.contains('saved') ? '♥' : '♡';
  });
});

// Ariza topshirish modal oynasi
const modal = document.getElementById('applyModal');
const modalText = document.getElementById('modalText');
const applicationForm = document.getElementById('applicationForm');

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

function openModal(jobName) {
  modalText.textContent = `“${jobName}” — vakansiyasi uchun arizangizni to‘ldiring.`;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modal.querySelector('input[name="name"]').focus();
}

document.querySelectorAll('.apply-btn').forEach((button) => {
  button.addEventListener('click', () => openModal(button.dataset.job));
});

// Ish qo'yish tugmasi alohida employer modaliga ulangan
if (postJobButton) {
  postJobButton.addEventListener('click', () => {
    openModal('Yangi vakansiya joylashtirish');
  });
}

document.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});

applicationForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const submitButton = applicationForm.querySelector('.modal-submit');
  submitButton.innerHTML = '<span>Arizangiz yuborildi</span><i data-lucide="check"></i>';
  submitButton.disabled = true;

  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    closeModal();
    applicationForm.reset();
    submitButton.disabled = false;
    submitButton.innerHTML = '<span>Arizani yuborish</span><i data-lucide="arrow-right"></i>';
    if (window.lucide) window.lucide.createIcons();
  }, 900);
});

// Premium va yengil sahifa animatsiyalari
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => {
  revealObserver.observe(element);
});

// Navigatsiya havolasining faol holatini yangilash
const sectionLinks = document.querySelectorAll('.nav-links a');
const observedSections = [...document.querySelectorAll('main section[id]')];

window.addEventListener('scroll', () => {
  let currentId = 'home';

  observedSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 160) {
      currentId = section.id;
    }
  });

  sectionLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}, { passive: true });

// Forma maydonlariga fokus effekti
document.querySelectorAll('.search-field input').forEach((input) => {
  input.addEventListener('focus', () => input.closest('.search-field').classList.add('focused'));
  input.addEventListener('blur', () => input.closest('.search-field').classList.remove('focused'));
});

// Hero qismiga premium 3D mouse parallax
const heroArt = document.querySelector('.hero-art');

if (heroArt && window.matchMedia('(pointer: fine)').matches) {
  heroArt.addEventListener('mousemove', (event) => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    heroArt.style.setProperty('--mx', `${x * 10}deg`);
    heroArt.style.setProperty('--my', `${y * -8}deg`);
  });

  heroArt.addEventListener('mouseleave', () => {
    heroArt.style.setProperty('--mx', '0deg');
    heroArt.style.setProperty('--my', '0deg');
  });
}

// Kunduzgi va tungi rejim
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('talento-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  const isDark = theme === 'dark';

  themeToggle.setAttribute('aria-label', isDark ? 'Kunduzgi rejimga o\'tish' : 'Tungi rejimga o\'tish');
  themeToggle.setAttribute('title', isDark ? 'Kunduzgi rejim' : 'Tungi rejim');
  themeToggle.setAttribute('aria-pressed', String(isDark));
}

applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem('talento-theme', nextTheme);
});

// Premium 3D card tilt
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.job-card, .category-card').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) translateY(-6px) rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ——— Galaxy experience: job seeker account and chat
const accountButton = document.getElementById('accountButton');
const chatPanel = document.getElementById('chatPanel');
const chatClose = document.querySelector('.chat-close');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

function openChat() {
  chatPanel.classList.add('open');
  chatPanel.setAttribute('aria-hidden', 'false');
  setTimeout(() => chatInput.focus(), 320);
}

if (accountButton) accountButton.addEventListener('click', openChat);
if (chatClose) chatClose.addEventListener('click', () => {
  chatPanel.classList.remove('open');
  chatPanel.setAttribute('aria-hidden', 'true');
});

if (chatForm) chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  const message = document.createElement('div');
  message.className = 'chat-message outgoing';
  message.textContent = text;
  chatMessages.appendChild(message);
  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'chat-message incoming';
    reply.textContent = 'Xabaringiz qabul qilindi. Tez orada javob beramiz.';
    chatMessages.appendChild(reply);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 800);
});

// Ariza bosilganda chatni ochish
window.setTimeout(() => {
  document.querySelectorAll('.apply-btn').forEach((button) => {
    button.removeAttribute('data-original-bound');
  });
}, 0);

// ——— Category drill-down view
const categoryDrill = document.getElementById('categoryDrill');
const drillTitle = document.getElementById('drillTitle');
const drillIcon = document.getElementById('drillIcon');
const drillJobs = document.getElementById('drillJobs');

const categoryDetails = {
  'IT': { title: 'IT va Dasturlash', icon: '⌘', jobs: [['Senior Frontend Developer','React, TypeScript, $1,500–2,500 / oy'], ['Backend Engineer','Node.js, PostgreSQL, $1,800–3,000 / oy']] },
  'Dizayn': { title: 'Dizayn', icon: '◈', jobs: [['Product Designer','Figma, design systems, $1,400–2,200 / oy'], ['Motion Designer','After Effects, $900–1,500 / oy']] },
  'Marketing': { title: 'Marketing', icon: '◎', jobs: [['Growth Manager','Performance marketing, $1,200–2,000 / oy'], ['SMM Specialist','Sotssial media, $700–1,100 / oy']] },
  'Moliya': { title: 'Moliya', icon: '₸', jobs: [['Finance Analyst','Excel, reporting, $900–1,600 / oy'], ['Accountant','IFRS, $800–1,300 / oy']] },
  'Sotuv': { title: 'Sotuv', icon: '▤', jobs: [['Sales Manager','B2B sales, $800–1,800 / oy'], ['Account Executive','CRM, $700–1,400 / oy']] },
  "Ta'lim": { title: "Ta'lim", icon: '◇', jobs: [['English Teacher','IELTS 7+, $600–1,000 / oy'], ['Academic Manager','Education, $900–1,500 / oy']] }
};

function openCategory(key, icon) {
  const details = categoryDetails[key];
  if (!details) return;
  drillTitle.textContent = details.title;
  drillIcon.textContent = icon || details.icon;
  drillJobs.innerHTML = details.jobs.map(([title, description]) => `
    <article class="drill-job">
      <div><h3>${title}</h3><p>${description}</p></div>
      <button type="button" data-drill-apply="${title}">Apply</button>
    </article>`).join('');
  categoryDrill.hidden = false;
  document.body.style.overflow = 'hidden';

  drillJobs.querySelectorAll('[data-drill-apply]').forEach((button) => {
    button.addEventListener('click', () => {
      categoryDrill.hidden = true;
      openChat();
    });
  });
}

document.querySelectorAll('[data-category]').forEach((button) => {
  button.addEventListener('click', () => {
    const icon = button.querySelector('.category-icon')?.textContent.trim();
    openCategory(button.dataset.category, icon);
  });
});

document.querySelector('.drill-close')?.addEventListener('click', () => {
  categoryDrill.hidden = true;
  document.body.style.overflow = '';
});
categoryDrill?.addEventListener('click', (event) => {
  if (event.target === categoryDrill) {
    categoryDrill.hidden = true;
    document.body.style.overflow = '';
  }
});

// ——— Employer Post a Job workflow
const postJobModal = document.getElementById('postJobModal');
const postJobForm = document.getElementById('postJobForm');

function openPostJob() {
  postJobModal.hidden = false;
  document.body.style.overflow = 'hidden';
  setTimeout(() => postJobModal.querySelector('input[name="title"]')?.focus(), 100);
}

postJobButton?.addEventListener('click', openPostJob);
document.querySelector('.post-modal-close')?.addEventListener('click', () => {
  postJobModal.hidden = true;
  document.body.style.overflow = '';
});
postJobModal?.addEventListener('click', (event) => {
  if (event.target === postJobModal) {
    postJobModal.hidden = true;
    document.body.style.overflow = '';
  }
});

postJobForm?.addEventListener('submit', (event) => {
  event.preventEventDefault?.();
  event.preventDefault();
  const data = new FormData(postJobForm);
  const title = data.get('title');
  const company = data.get('company');
  const salary = data.get('salary');
  const description = data.get('description');

  const card = document.createElement('article');
  card.className = 'job-card';
  card.dataset.keywords = `${title} ${company}`;
  card.dataset.location = 'Toshkent';
  card.innerHTML = `
    <div class="job-card-top"><div class="company-logo purple">${company.charAt(0).toUpperCase()}</div><button class="bookmark" type="button" aria-label="Saqlash">♡</button></div>
    <p class="company-name">${company}</p><h3>${title}</h3>
    <p style="margin:8px 0 12px;color:var(--muted);font-size:12px;line-height:1.6">${description}</p>
    <div class="job-meta"><span>⌖ Toshkent</span><span class="remote-tag">New</span></div>
    <div class="job-footer"><strong class="salary-badge">${salary}</strong><button class="apply-btn" type="button" data-job="${title}">Apply Now</button></div>`;

  document.getElementById('jobGrid').prepend(card);
  card.querySelector('.apply-btn').addEventListener('click', () => {
    openChat();
  });
  card.querySelector('.bookmark').addEventListener('click', (bookmarkEvent) => {
    const button = bookmarkEvent.currentTarget;
    button.classList.toggle('saved');
    button.textContent = button.classList.contains('saved') ? '♥' : '♡';
  });

  postJobModal.hidden = true;
  document.body.style.overflow = '';
  postJobForm.reset();
  document.getElementById('jobs').scrollIntoView({ behavior:'smooth' });
});

// Apply Now kartalari uchun mock chat
window.setTimeout(() => {
  document.querySelectorAll('.apply-btn').forEach((button) => {
    button.addEventListener('click', openChat);
  });
}, 100);

if (window.lucide) window.lucide.createIcons();
