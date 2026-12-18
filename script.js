(() => {
  const video = document.getElementById('video');
  const sound = document.getElementById('sound');
  const label = document.getElementById('sound-label');
  const error = document.getElementById('player-error');

  function updateButton() {
    label.textContent = !video.paused && !video.muted ? 'MUTE SOUND' : 'PLAY WITH SOUND';
  }

  // Set both the HTML attributes and DOM properties before asking for autoplay.
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.play().catch(updateButton);

  // The actual unmute and play happen synchronously in the user gesture.
  sound.addEventListener('click', () => {
    if (!video.muted && !video.paused) {
      video.muted = true;
      return;
    }
    video.muted = false;
    video.volume = 1;
    video.play().catch(() => {
      video.muted = true;
      updateButton();
    });
    updateButton();
  });

  for (const event of ['play', 'pause', 'volumechange', 'ended']) {
    video.addEventListener(event, updateButton);
  }

  function showError() {
    error.hidden = false;
    sound.hidden = true;
    sound.style.display = 'none';
  }
  video.addEventListener('error', showError);
  video.querySelector('source').addEventListener('error', showError);
  updateButton();
})();
