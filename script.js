(() => {
  const video = document.getElementById('video');
  const sound = document.getElementById('sound');
  const label = document.getElementById('sound-label');
  const error = document.getElementById('player-error');
  const welcome = document.getElementById('welcome');
  const main = document.querySelector('main');
  const playButton = document.getElementById('welcome-play');
  const mutedButton = document.getElementById('welcome-muted');

  function updateButton() {
    label.textContent = !video.paused && !video.muted ? 'MUTE SOUND' : 'PLAY WITH SOUND';
  }

  function showError() {
    error.hidden = false;
    sound.hidden = true;
    if (welcome.open) welcome.close();
    main.classList.remove('waiting');
  }

  function playFromStart(muted) {
    // All media operations remain in the user-gesture call stack for iOS.
    main.classList.remove('waiting');
    if (welcome.open) welcome.close();
    video.muted = muted;
    video.defaultMuted = muted;
    video.volume = 1;
    try { video.currentTime = 0; } catch (_) {}
    const playback = video.play();
    if (playback) playback.catch(updateButton);
    updateButton();
  }

  video.playsInline = true;
  if (typeof welcome.showModal === 'function') {
    main.classList.add('waiting');
    welcome.showModal();
    playButton.addEventListener('click', () => playFromStart(false));
    mutedButton.addEventListener('click', () => playFromStart(true));
    welcome.addEventListener('cancel', (event) => {
      event.preventDefault();
      welcome.close();
      main.classList.remove('waiting');
      updateButton();
    });
  }

  sound.addEventListener('click', () => {
    if (!video.muted && !video.paused) {
      video.muted = true;
    } else {
      video.muted = false;
      video.volume = 1;
      const playback = video.play();
      if (playback) playback.catch(updateButton);
    }
    updateButton();
  });

  for (const event of ['play', 'pause', 'volumechange', 'ended']) {
    video.addEventListener(event, updateButton);
  }

  video.addEventListener('error', showError);
  video.querySelector('source').addEventListener('error', showError);
  if (video.error) showError();
  updateButton();
})();
