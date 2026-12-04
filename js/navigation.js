window.AppNavigation = (function () {
  const sections = Array.from(document.querySelectorAll('.story-section'));
  const progressFill = document.getElementById('progressFill');
  const progressLabel = document.getElementById('progressLabel');
  const totalSteps = sections.length;
  let currentStep = 1;

  function goToStep(stepNumber) {
    const target = Number(stepNumber);
    if (target < 1 || target > totalSteps) return;

    sections.forEach((section) => {
      const step = Number(section.dataset.step);
      if (step === target) {
        section.hidden = false;
        section.classList.add('is-active');
      } else {
        section.hidden = true;
        section.classList.remove('is-active');
      }
    });

    currentStep = target;
    updateProgress(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateProgress(step) {
    const percent = (step / totalSteps) * 100;
    if (progressFill) progressFill.style.width = `${percent}%`;
    if (progressLabel) progressLabel.textContent = `${step} / ${totalSteps}`;
  }

  function init() {
    document.querySelectorAll('[data-next]').forEach((btn) => {
      btn.addEventListener('click', () => goToStep(btn.dataset.next));
    });

    document.querySelectorAll('[data-prev]').forEach((btn) => {
      btn.addEventListener('click', () => goToStep(btn.dataset.prev));
    });

    const restartBtn = document.getElementById('restartJourneyBtn');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => goToStep(1));
    }

    updateProgress(currentStep);
  }

  return { init, goToStep };
})();
