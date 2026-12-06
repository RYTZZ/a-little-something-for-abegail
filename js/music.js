window.AppMusic = (function () {
  const playlist = [
    {
      title: 'Na Para Bang',
      artist: 'Mariah Deborah',
      src: 'assets/audio/Na Para Bang.mp3'
    },
    {
      title: 'Aphrodite',
      artist: 'The Ridleys',
      src: 'assets/audio/Aphrodite.mp3'
    }
  ];

  const playSvg =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';
  const pauseSvg =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';

  function init() {
    const toggle = document.getElementById('musicToggle');
    const icon = document.getElementById('musicIcon');
    const titleEl = document.getElementById('musicTitle');
    const artistEl = document.getElementById('musicArtist');
    const status = document.getElementById('musicStatus');
    const audio = document.getElementById('bgAudio');
    const menuBtn = document.getElementById('musicMenuBtn');
    const menu = document.getElementById('musicPlaylistMenu');
    const prevBtn = document.getElementById('prevTrackBtn');
    const nextBtn = document.getElementById('nextTrackBtn');
    const trackItems = Array.from(document.querySelectorAll('.playlist-item'));

    if (!toggle || !audio || !icon) return;

    let currentIndex = 0;
    let isPlaying = false;

    function updateTrackUI() {
      const track = playlist[currentIndex];
      if (titleEl) titleEl.textContent = track.title;
      if (artistEl) artistEl.textContent = track.artist;

      trackItems.forEach((item, idx) => {
        item.classList.toggle('is-active', idx === currentIndex);
      });

      toggle.setAttribute(
        'aria-label',
        `${isPlaying ? 'Pause' : 'Play'} soundtrack: ${track.title} by ${track.artist}`
      );
    }

    function setPlayingState(playing) {
      isPlaying = playing;
      toggle.classList.toggle('is-playing', playing);
      toggle.setAttribute('aria-pressed', String(playing));
      icon.innerHTML = playing ? pauseSvg : playSvg;
      updateTrackUI();
    }

    function loadTrack(index, shouldPlay) {
      currentIndex = (index + playlist.length) % playlist.length;
      audio.src = playlist[currentIndex].src;
      updateTrackUI();

      if (shouldPlay) {
        audio.play().then(
          () => setPlayingState(true),
          () => setPlayingState(false)
        );
      }
    }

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

    audio.addEventListener('ended', () => {
      loadTrack(currentIndex + 1, true);
    });

    audio.addEventListener('error', () => {
      setPlayingState(false);
      if (status) {
        status.textContent = `Unable to load ${playlist[currentIndex].title}.`;
      }
    });

    toggle.addEventListener('click', () => {
      if (isPlaying) {
        audio.pause();
        setPlayingState(false);
      } else {
        audio.play().then(
          () => setPlayingState(true),
          () => setPlayingState(false)
        );
      }
    });

    if (menuBtn && menu) {
      menuBtn.addEventListener('click', () => {
        const isHidden = menu.hidden;
        menu.hidden = !isHidden;
        menuBtn.setAttribute('aria-expanded', String(isHidden));
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => loadTrack(currentIndex - 1, true));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => loadTrack(currentIndex + 1, true));
    }

    trackItems.forEach((item) => {
      item.addEventListener('click', () => {
        const idx = Number(item.dataset.track);
        loadTrack(idx, true);
      });
    });

    loadTrack(0, false);
    tryAutoplay();
  }

  return { init };
})();
