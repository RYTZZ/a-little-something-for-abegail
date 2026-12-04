window.AppInteractions = (function () {
  function initEnvelope() {
    const btn = document.getElementById('openEnvelopeBtn');
    const envelope = document.getElementById('invitationEnvelope');
    if (!btn || !envelope) return;

    let isAnimating = false;

    btn.addEventListener('click', () => {
      if (isAnimating) return;
      isAnimating = true;
      btn.disabled = true;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      btn.classList.add('is-opening', 'is-pressing');

      setTimeout(() => {
        btn.classList.remove('is-pressing');
        envelope.classList.add('is-open');
      }, prefersReduced ? 10 : 140);

      setTimeout(() => {
        window.AppNavigation.goToStep(2);
        btn.disabled = false;
        isAnimating = false;
        btn.classList.remove('is-opening', 'is-pressing');
        envelope.classList.remove('is-open');
      }, prefersReduced ? 80 : 1250);
    });
  }

  function initFloatingNotes() {
    document.querySelectorAll('.note-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const isRevealed = chip.classList.toggle('is-revealed');
        chip.setAttribute('aria-expanded', String(isRevealed));
      });
    });
  }

  function initFlipCards() {
    document.querySelectorAll('.flip-card').forEach((card) => {
      card.addEventListener('click', () => {
        const flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', String(flipped));
      });
    });
  }

  function initConfessionBloom() {
    const trigger = document.getElementById('bloomTriggerBtn');
    const flower = document.getElementById('centerpieceFlower');
    const textBox = document.getElementById('confessionText');
    if (!trigger || !flower || !textBox) return;

    trigger.addEventListener('click', () => {
      flower.classList.add('is-blooming');
      trigger.hidden = true;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const delay = prefersReduced ? 50 : 3000;

      setTimeout(() => {
        textBox.hidden = false;
        textBox.classList.add('is-visible');
      }, delay);
    });
  }

  function initFloatingDecorations() {
    const container = document.getElementById('floatingElements');
    if (!container) return;

    const symbols = ['✿', '♡', '✦', '❀'];
    const count = 12;

    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      el.className = 'floating-item';
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${Math.random() * 94 + 3}%`;
      el.style.fontSize = `${Math.random() * 10 + 12}px`;
      el.style.color = i % 2 === 0 ? 'var(--color-rose)' : 'var(--color-muted-mauve)';
      el.style.animationDuration = `${Math.random() * 10 + 14}s`;
      el.style.animationDelay = `${Math.random() * 8}s`;
      container.appendChild(el);
    }
  }

  function init() {
    initEnvelope();
    initFloatingNotes();
    initFlipCards();
    initConfessionBloom();
    initFloatingDecorations();
  }

  return { init };
})();
