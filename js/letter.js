window.AppLetter = (function () {
  function init() {
    const trigger = document.getElementById('unfoldLetterBtn');
    const letter = document.getElementById('fullLetter');
    if (!trigger || !letter) return;

    let isAnimating = false;

    trigger.addEventListener('click', () => {
      if (isAnimating || !letter.hidden) return;
      isAnimating = true;
      trigger.disabled = true;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      trigger.classList.add('is-unfolding');

      setTimeout(() => {
        trigger.classList.add('is-done');
      }, prefersReduced ? 10 : 480);

      setTimeout(() => {
        trigger.hidden = true;
        letter.hidden = false;
        letter.classList.add('is-unfolded');
        trigger.setAttribute('aria-expanded', 'true');
        isAnimating = false;
      }, prefersReduced ? 40 : 760);
    });
  }

  return { init };
})();
