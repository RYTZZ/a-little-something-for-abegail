document.addEventListener('DOMContentLoaded', () => {
  if (window.AppNavigation) window.AppNavigation.init();
  if (window.AppInteractions) window.AppInteractions.init();
  if (window.AppGarden) window.AppGarden.init();
  if (window.AppLetter) window.AppLetter.init();
  if (window.AppMusic) window.AppMusic.init();
});
