window.AppMusic = (function () {
  const playSvg =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';
  const pauseSvg =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';

  function init() {
    const toggle = document.getElementById('musicToggle');
    const icon = document.getElementById('musicIcon');
    const status = document.getElementById('musicStatus');
    const audio = document.getElementById('bgAudio');
    if (!toggle || !audio || !icon) return;

    let isPlaying = false;

    function setPlayingState(playing) {
      isPlaying = playing;
      toggle.classList.toggle('is-playing', playing);
      toggle.setAttribute('aria-pressed', String(playing));
      icon.innerHTML = playing ? pauseSvg : playSvg;
    }

    audio.addEventListener('ended', () => setPlayingState(false));

    audio.addEventListener('error', () => {
      setPlayingState(false);
      if (status) {
        status.textContent = 'Audio file not yet added to assets/audio/na-para-bang.mp3.';
      }
    });

    function tryAutoplay() {
      audio.play().then(
        () => setPlayingState(true),
        () => {
          const unlock = () => {
            if (!isPlaying) {
              audio.play().then(
                () => setPlayingState(true),
                () => {}
              );
            }
            document.removeEventListener('pointerdown', unlock);
            document.removeEventListener('keydown', unlock);
          };
          document.addEventListener('pointerdown', unlock, { once: true });
          document.addEventListener('keydown', unlock, { once: true });
        }
      );
    }

    tryAutoplay();

    toggle.addEventListener('click', () => {
      if (isPlaying) {
        audio.pause();
        setPlayingState(false);
      } else {
        audio.play().then(
          () => setPlayingState(true),
          () => {
            setPlayingState(false);
            if (status) {
              status.textContent = 'Unable to play audio. Place na-para-bang.mp3 in assets/audio/.';
            }
          }
        );
      }
    });
  }

  return { init };
})();
