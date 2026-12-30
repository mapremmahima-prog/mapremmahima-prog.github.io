/* ==========================================================================
   Марина Лысак (Ма Прем Махима) — Мастер Рейки
   Interactive behaviors (no external dependencies)
   ========================================================================== */

(() => {
  const PHONE_RAW = '393245963688';
  const PHONE_DISPLAY = '+39 324 596 3688';

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const toastEl = document.getElementById('toast');

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  // Copy helper with fallback
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } catch {
        showToast('Не удалось скопировать автоматически');
      }
      document.body.removeChild(temp);
    }
  }

  // Header scroll state
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile drawer
  function setDrawerOpen(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    document.body.classList.toggle('no-scroll', open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Interactive 5 Principles of Reiki
  const principlesData = [
    {
      kanji: '怒るな',
      romaji: 'Kyo dake wa · Ikaru na',
      title: 'Именно сегодня — не гневайся',
      desc: 'Гнев редко возникает на пустом месте: за ним часто прячутся усталость, боль или нарушенные границы. Практика приглашает не подавлять чувство, а заметить его на вдохе, дать ему остыть и не отдавать ему власть над своими словами.'
    },
    {
      kanji: '心配すな',
      romaji: 'Kyo dake wa · Shinpai su na',
      title: 'Именно сегодня — не беспокойся',
      desc: 'Тревога уводит нас из реальности в десятки воображаемых сценариев. Вернитесь к опоре под стопами, к теплу ладоней и к одному простому шагу, который действительно возможен прямо сейчас.'
    },
    {
      kanji: '感謝して',
      romaji: 'Kyo dake wa · Kansha shite',
      title: 'Именно сегодня — будь благодарен',
      desc: 'Благодарность не требует закрывать глаза на трудности. Это тихая привычка замечать, что уже поддерживает вас: дыхание, свет утра, добрый разговор, сам факт нового дня.'
    },
    {
      kanji: '業を励め',
      romaji: 'Kyo dake wa · Gyo wo hageme',
      title: 'Именно сегодня — усердно трудись',
      desc: 'Речь не о бесконечной гонке, а о честном, внимательном отношении к своему делу и к себе. Делать то, что в ваших руках, с присутствием и без саморазрушения.'
    },
    {
      kanji: '人に親切に',
      romaji: 'Kyo dake wa · Hito ni shinsetsu ni',
      title: 'Именно сегодня — будь добр к людям',
      desc: 'Мягкость к миру начинается с бережности к самому себе. Когда внутри становится тише и теплее, доброта к близким и незнакомцам рождается естественно, без усилия.'
    }
  ];

  const tabButtons = document.querySelectorAll('.principle-tab');
  const panel = document.getElementById('principlePanel');
  const pKanji = document.getElementById('principleKanji');
  const pRomaji = document.getElementById('principleRomaji');
  const pTitle = document.getElementById('principleTitle');
  const pDesc = document.getElementById('principleDesc');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-principle'));
      const item = principlesData[idx];
      if (!item || !panel) return;

      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      panel.classList.add('is-fading');
      setTimeout(() => {
        pKanji.textContent = item.kanji;
        pRomaji.textContent = item.romaji;
        pTitle.textContent = item.title;
        pDesc.textContent = item.desc;
        panel.classList.remove('is-fading');
      }, 150);
    });
  });

  // FAQ Accordion
  const accItems = document.querySelectorAll('#faqAccordion .acc-item');
  accItems.forEach((item) => {
    const trigger = item.querySelector('.acc-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      accItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.acc-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Preset service buttons -> scroll to booking form & select option
  const serviceSelect = document.getElementById('serviceSelect');
  document.querySelectorAll('[data-preset-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetService = btn.getAttribute('data-preset-service');
      if (serviceSelect && targetService) {
        const match = Array.from(serviceSelect.options).find(
          (opt) => opt.value === targetService || opt.value.includes(targetService)
        );
        if (match) serviceSelect.value = match.value;
      }
      const contact = document.getElementById('contact');
      if (contact) {
        contact.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(() => {
        const nameInput = document.getElementById('visitorName');
        if (nameInput && document.activeElement !== nameInput) {
          nameInput.focus({ preventScroll: true });
        }
      }, 650);
    });
  });

  // Copy phone button
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      copyText(PHONE_DISPLAY, `Номер ${PHONE_DISPLAY} скопирован`);
    });
  }

  // Booking message builder (WhatsApp + copy for Telegram / Viber)
  const bookingForm = document.getElementById('bookingForm');
  const copyMessageBtn = document.getElementById('copyMessageBtn');

  function buildBookingMessage() {
    const service = document.getElementById('serviceSelect')?.value || 'Сеанс Рейки';
    const name = document.getElementById('visitorName')?.value.trim();
    const city = document.getElementById('visitorCity')?.value.trim();
    const msg = document.getElementById('visitorMessage')?.value.trim();

    const lines = [
      'Здравствуйте, Марина!',
      `Меня интересует: ${service}.`
    ];
    if (name) lines.push(`Имя: ${name}`);
    if (city) lines.push(`Город / часовой пояс: ${city}`);
    if (msg) lines.push(`Комментарий: ${msg}`);
    lines.push('Подскажите, пожалуйста, ближайшее удобное время.');
    return lines.join('\n');
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = encodeURIComponent(buildBookingMessage());
      const url = `https://wa.me/${PHONE_RAW}?text=${text}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast('Открываем WhatsApp с вашим запросом…');
    });
  }

  if (copyMessageBtn) {
    copyMessageBtn.addEventListener('click', () => {
      copyText(buildBookingMessage(), 'Текст запроса скопирован — вставьте его в Telegram или Viber');
    });
  }

  // Dynamic footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Breathing Pause Modal (4 - 4 - 6 - 2 rhythm)
  const breathModal = document.getElementById('breathModal');
  const breathToggleBtn = document.getElementById('breathToggleBtn');
  const breathPhase = document.getElementById('breathPhase');
  const breathCount = document.getElementById('breathCount');
  const breathCycles = document.getElementById('breathCycles');
  const ringOuter = document.getElementById('breathRingOuter');
  const ringCore = document.getElementById('breathRingCore');

  const phases = [
    { label: 'Вдох', seconds: 4, outerScale: 1.48, coreScale: 1.18 },
    { label: 'Пауза', seconds: 4, outerScale: 1.48, coreScale: 1.18 },
    { label: 'Выдох', seconds: 6, outerScale: 0.92, coreScale: 0.94 },
    { label: 'Покой', seconds: 2, outerScale: 0.92, coreScale: 0.94 }
  ];

  let breathRunning = false;
  let breathTimeout = null;
  let breathInterval = null;
  let phaseIdx = 0;
  let cycles = 0;

  function applyPhaseVisual(phase) {
    if (!ringOuter || !ringCore) return;
    const duration = `${phase.seconds}s`;
    ringOuter.style.transitionDuration = duration;
    ringCore.style.transitionDuration = duration;
    ringOuter.style.transform = `scale(${phase.outerScale})`;
    ringCore.style.transform = `scale(${phase.coreScale})`;
  }

  function stopBreathing() {
    breathRunning = false;
    clearTimeout(breathTimeout);
    clearInterval(breathInterval);
    if (breathToggleBtn) breathToggleBtn.textContent = 'Начать дыхание';
    if (breathPhase) breathPhase.textContent = 'Готовы?';
    if (breathCount) breathCount.textContent = '4 · 4 · 6';
    if (ringOuter) {
      ringOuter.style.transitionDuration = '0.8s';
      ringOuter.style.transform = 'scale(0.92)';
    }
    if (ringCore) {
      ringCore.style.transitionDuration = '0.8s';
      ringCore.style.transform = 'scale(1)';
    }
  }

  function runPhase() {
    if (!breathRunning) return;
    const phase = phases[phaseIdx];
    let remaining = phase.seconds;

    if (breathPhase) breathPhase.textContent = phase.label;
    if (breathCount) breathCount.textContent = `${remaining} с`;
    applyPhaseVisual(phase);

    clearInterval(breathInterval);
    breathInterval = setInterval(() => {
      remaining -= 1;
      if (remaining > 0 && breathCount) {
        breathCount.textContent = `${remaining} с`;
      }
    }, 1000);

    breathTimeout = setTimeout(() => {
      phaseIdx += 1;
      if (phaseIdx >= phases.length) {
        phaseIdx = 0;
        cycles += 1;
        if (breathCycles) breathCycles.textContent = `Циклов: ${cycles}`;
      }
      runPhase();
    }, phase.seconds * 1000);
  }

  function startBreathing() {
    breathRunning = true;
    phaseIdx = 0;
    cycles = 0;
    if (breathCycles) breathCycles.textContent = 'Циклов: 0';
    if (breathToggleBtn) breathToggleBtn.textContent = 'Остановить';
    runPhase();
  }

  function openBreathModal() {
    setDrawerOpen(false);
    if (!breathModal) return;
    breathModal.classList.add('is-open');
    breathModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeBreathModal() {
    stopBreathing();
    if (!breathModal) return;
    breathModal.classList.remove('is-open');
    breathModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('[data-open-breath]').forEach((btn) => {
    btn.addEventListener('click', openBreathModal);
  });
  document.querySelectorAll('[data-close-breath]').forEach((btn) => {
    btn.addEventListener('click', closeBreathModal);
  });

  if (breathToggleBtn) {
    breathToggleBtn.addEventListener('click', () => {
      if (breathRunning) stopBreathing();
      else startBreathing();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (breathModal?.classList.contains('is-open')) closeBreathModal();
      else if (mobileDrawer?.classList.contains('is-open')) setDrawerOpen(false);
    }
  });
})();
