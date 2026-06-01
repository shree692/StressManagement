// ===== PAGE NAVIGATION =====
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target page
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Update nav active state
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active-link', a.dataset.page === pageId);
  });
  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
  // Special init
  if (pageId === 'test') initQuiz();
}

// ===== HAMBURGER MENU =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Close nav on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('#navbar')) {
    document.getElementById('navLinks').classList.remove('open');
  }
});

// ===== QUIZ LOGIC =====
let currentQuestion = 1;
const totalQuestions = 10;

function initQuiz() {
  currentQuestion = 1;
  document.querySelectorAll('.question-card').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
  document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
  document.getElementById('quizContainer').style.display = 'block';
  document.getElementById('resultContainer').style.display = 'none';
  updateQuizUI();
}

function updateQuizUI() {
  // Show current question card
  document.querySelectorAll('.question-card').forEach(c => {
    c.classList.toggle('active', parseInt(c.dataset.q) === currentQuestion);
  });

  // Update progress
  const pct = (currentQuestion / totalQuestions) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = `Question ${currentQuestion} of ${totalQuestions}`;

  // Update nav buttons
  document.getElementById('prevBtn').disabled = currentQuestion === 1;
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  if (currentQuestion === totalQuestions) {
    nextBtn.style.display = 'none';
    submitBtn.style.display = 'flex';
  } else {
    nextBtn.style.display = 'flex';
    submitBtn.style.display = 'none';
  }
}

function changeQuestion(dir) {
  const qName = 'q' + currentQuestion;
  const selected = document.querySelector(`input[name="${qName}"]:checked`);

  if (dir === 1 && !selected) {
    highlightUnanswered(currentQuestion);
    return;
  }

  currentQuestion = Math.max(1, Math.min(totalQuestions, currentQuestion + dir));
  updateQuizUI();
}

function highlightUnanswered(qNum) {
  const card = document.querySelector(`.question-card[data-q="${qNum}"]`);
  if (!card) return;
  card.style.borderColor = '#c0392b';
  card.style.boxShadow = '0 0 0 3px rgba(192,57,43,0.15)';
  setTimeout(() => {
    card.style.borderColor = '';
    card.style.boxShadow = '';
  }, 1200);
}

// Option selection visual
document.querySelectorAll('.option').forEach(opt => {
  opt.addEventListener('click', function () {
    const radio = this.querySelector('input[type="radio"]');
    radio.checked = true;
    // Clear siblings
    const name = radio.name;
    document.querySelectorAll(`input[name="${name}"]`).forEach(r => {
      r.parentElement.classList.remove('selected');
    });
    this.classList.add('selected');
  });
});

function submitQuiz() {
  // Check all answered
  for (let i = 1; i <= totalQuestions; i++) {
    const sel = document.querySelector(`input[name="q${i}"]:checked`);
    if (!sel) {
      currentQuestion = i;
      updateQuizUI();
      highlightUnanswered(i);
      return;
    }
  }

  // Calculate score
  let total = 0;
  for (let i = 1; i <= totalQuestions; i++) {
    const val = parseInt(document.querySelector(`input[name="q${i}"]:checked`).value);
    total += val;
  }

  showResult(total);
}

function showResult(score) {
  document.getElementById('quizContainer').style.display = 'none';
  const rc = document.getElementById('resultContainer');
  rc.style.display = 'block';

  const card = document.getElementById('resultCard');
  card.className = 'result-card';

  document.getElementById('resultScore').textContent = score;

  let level, icon, message, cls;
  if (score <= 13) {
    level = 'Low Stress';
    icon = '🌿';
    cls = 'result-low';
    message = 'Great news! Your perceived stress levels are low. You appear to be managing life\'s challenges effectively. Continue with your healthy habits, maintain social connections, and keep practising self-care. Remember that stress naturally fluctuates — stay aware of your mental health.';
  } else if (score <= 26) {
    level = 'Moderate Stress';
    icon = '🌤️';
    cls = 'result-moderate';
    message = 'You\'re experiencing a moderate level of stress — which is very common. While this is manageable, it\'s a signal worth taking seriously. Explore our coping strategies section for evidence-based techniques. Consider improving sleep, exercise habits, and time management. Talking to a trusted person can also help significantly.';
  } else {
    level = 'High Stress';
    icon = '⚡';
    cls = 'result-high';
    message = 'Your score indicates high levels of perceived stress. This is your mind and body asking for help — and that\'s okay. Please don\'t ignore these signals. We strongly recommend exploring our coping strategies, and considering speaking with a mental health professional or counsellor. You are not alone, and support is available.';
  }

  card.classList.add(cls);
  document.getElementById('resultIcon').textContent = icon;
  document.getElementById('resultLevel').textContent = level;
  document.getElementById('resultMessage').textContent = message;

  // Animate meter
  setTimeout(() => {
    const pct = (score / 40) * 100;
    document.getElementById('meterFill').style.left = Math.min(96, Math.max(4, pct)) + '%';
  }, 300);

  // Animate score count-up
  animateNumber('resultScore', 0, score, 800);
}

function animateNumber(id, from, to, duration) {
  const el = document.getElementById(id);
  const start = performance.now();
  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (to - from) * eased);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function retakeQuiz() {
  initQuiz();
}

// ===== CONTACT FORM =====
function submitContact(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form.style.display = 'none';
  success.style.display = 'block';
}

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 4px 24px rgba(0,0,0,0.08)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('div');
    const size = Math.random() * 6 + 2;
    dot.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: var(--accent);
      opacity: ${Math.random() * 0.15 + 0.05};
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: drift ${Math.random() * 8 + 6}s ease-in-out ${Math.random() * -10}s infinite;
    `;
    container.appendChild(dot);
  }
}
createParticles();

// ===== INTERSECTION OBSERVER for scroll animations =====
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

function applyScrollAnimations() {
  const animatables = document.querySelectorAll('.card, .effect-card, .coping-card, .video-card, .lifestyle-card, .about-card, .importance-item, .strategy-item');
  animatables.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    observer.observe(el);
  });
}

// Re-run animations on page change
const originalShowPage = showPage;
window.showPage = function(pageId) {
  originalShowPage(pageId);
  setTimeout(applyScrollAnimations, 100);
};

// Init
applyScrollAnimations();
