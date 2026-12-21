// Shared presentation controls.
(function () {
  const button = document.getElementById('mayhubMenuButton');
  const nav = document.getElementById('mayhubPresentationNav');
  const belt = document.querySelector('.mayhub-belt');
  const restoreButton = document.getElementById('beltRestoreButton');
  const fullscreenButton = document.getElementById('presentationFullscreenButton');
  const fullscreenControl = document.getElementById('fullscreenControl');
  const fullscreenControlToggle = document.getElementById('fullscreenControlToggle');
  const fullscreenExit = document.getElementById('presentationFullscreenExit');
  const presentationStage = document.querySelector('.presentation-stage');
  const presentationFrame = document.querySelector('.presentation-frame');
  const compactLayout = window.matchMedia('(max-width: 1120px)');
  let autoHideTimer = 0;
  let fullscreenControlTimer = 0;

  if (!button || !nav || !belt || !restoreButton || !fullscreenButton || !fullscreenControl || !fullscreenControlToggle || !fullscreenExit || !presentationStage) return;

  const startSlide = new URLSearchParams(window.location.search).get('startslide');
  if (presentationFrame && startSlide !== null && /^\d+$/.test(startSlide) && Number.isSafeInteger(Number(startSlide))) {
    const playerUrl = new URL(presentationFrame.getAttribute('src'), window.location.href);
    playerUrl.searchParams.set('startslide', startSlide);
    playerUrl.searchParams.set('resume', '0');
    presentationFrame.src = playerUrl.href;
  }

  function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function isPresentationFullscreen() {
    return Boolean(fullscreenElement() || document.body.classList.contains('presentation-focus'));
  }

  function clearAutoHide() {
    window.clearTimeout(autoHideTimer);
    autoHideTimer = 0;
  }

  function clearFullscreenControlTimer() {
    window.clearTimeout(fullscreenControlTimer);
    fullscreenControlTimer = 0;
  }

  function setMenu(open) {
    nav.dataset.open = String(open);
    button.setAttribute('aria-expanded', String(open));
  }

  function setFullscreenControl(open) {
    fullscreenControl.dataset.open = String(open);
    fullscreenControlToggle.setAttribute('aria-expanded', String(open));
  }

  function scheduleFullscreenControlCollapse() {
    clearFullscreenControlTimer();
    if (!isPresentationFullscreen()) return;
    fullscreenControlTimer = window.setTimeout(function () {
      setFullscreenControl(false);
    }, 5000);
  }

  function revealFullscreenControl() {
    setFullscreenControl(true);
    scheduleFullscreenControlCollapse();
  }

  function setBeltCollapsed(collapsed) {
    if (document.body.classList.contains('presentation-focus')) collapsed = true;
    document.body.classList.toggle('belt-collapsed', collapsed);
    belt.inert = collapsed;
    if (collapsed) setMenu(false);
  }

  function scheduleAutoHide() {
    clearAutoHide();
    if (!compactLayout.matches || nav.dataset.open === 'true' || isPresentationFullscreen()) return;
    autoHideTimer = window.setTimeout(function () {
      setBeltCollapsed(true);
    }, 5000);
  }

  button.addEventListener('click', function () {
    const opening = nav.dataset.open !== 'true';
    setMenu(opening);
    if (opening) clearAutoHide();
    else scheduleAutoHide();
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      setMenu(false);
      scheduleAutoHide();
    }
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.mayhub-belt')) {
      setMenu(false);
      scheduleAutoHide();
    }
    if (isPresentationFullscreen() && !event.target.closest('.fullscreen-control')) {
      setFullscreenControl(false);
      clearFullscreenControlTimer();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (document.body.classList.contains('presentation-focus')) {
      exitFullscreen();
      return;
    }
    setMenu(false);
    setFullscreenControl(false);
    scheduleAutoHide();
  });

  restoreButton.addEventListener('click', function () {
    setBeltCollapsed(false);
    scheduleAutoHide();
  });

  belt.addEventListener('pointerdown', clearAutoHide);
  belt.addEventListener('focusin', clearAutoHide);
  belt.addEventListener('focusout', scheduleAutoHide);

  fullscreenControlToggle.addEventListener('click', function () {
    const opening = fullscreenControl.dataset.open !== 'true';
    setFullscreenControl(opening);
    if (opening) scheduleFullscreenControlCollapse();
    else clearFullscreenControlTimer();
  });

  function enterFocusMode() {
    document.body.classList.add('presentation-focus');
    setBeltCollapsed(true);
    clearAutoHide();
    revealFullscreenControl();
  }

  function enterFullscreen() {
    setMenu(false);
    clearAutoHide();
    const requestFullscreen = presentationStage.requestFullscreen || presentationStage.webkitRequestFullscreen;
    if (!requestFullscreen) {
      enterFocusMode();
      return;
    }

    try {
      const result = requestFullscreen.call(presentationStage);
      if (result && typeof result.catch === 'function') result.catch(enterFocusMode);
    } catch (error) {
      enterFocusMode();
    }
  }

  function exitFullscreen() {
    clearFullscreenControlTimer();
    setFullscreenControl(false);
    document.body.classList.remove('presentation-focus');
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (fullscreenElement() && exit) {
      try {
        const result = exit.call(document);
        if (result && typeof result.finally === 'function') result.finally(scheduleAutoHide);
      } catch (error) {
        scheduleAutoHide();
      }
    } else {
      setBeltCollapsed(false);
      scheduleAutoHide();
    }
  }

  fullscreenButton.addEventListener('click', enterFullscreen);
  fullscreenExit.addEventListener('click', exitFullscreen);

  function handleFullscreenChange() {
    if (fullscreenElement()) {
      clearAutoHide();
      revealFullscreenControl();
      return;
    }
    clearFullscreenControlTimer();
    setFullscreenControl(false);
    document.body.classList.remove('presentation-focus');
    setBeltCollapsed(false);
    scheduleAutoHide();
  }

  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

  window.addEventListener('resize', function () {
    setMenu(false);
    if (!compactLayout.matches) setBeltCollapsed(false);
    scheduleAutoHide();
  });

  window.addEventListener('orientationchange', function () {
    setBeltCollapsed(false);
    scheduleAutoHide();
  });

  scheduleAutoHide();
})();
