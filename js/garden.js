window.AppGarden = (function () {
  const messages = {
    admiration: 'Admiration — For the quiet grace and warmth you carry without even trying.',
    appreciation: 'Appreciation — For every conversation, even the brief ones, that made my day lighter.',
    curiosity: 'Curiosity — For all the stories, interests, and little details I still hope to learn about you.',
    hope: 'Hope — That we might get the chance to spend time together and see what grows naturally.'
  };

  function init() {
    const flowers = Array.from(document.querySelectorAll('.garden-flower'));
    const messageEl = document.getElementById('gardenMessage');
    const completeBanner = document.getElementById('gardenCompleteBanner');
    if (!flowers.length || !messageEl) return;

    const bloomedSet = new Set();

    flowers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.flower;
        btn.classList.add('is-bloomed');
        btn.setAttribute('aria-pressed', 'true');
        bloomedSet.add(key);

        if (messages[key]) {
          messageEl.textContent = messages[key];
        }

        if (bloomedSet.size === flowers.length && completeBanner) {
          completeBanner.hidden = false;
        }
      });
    });
  }

  return { init };
})();
