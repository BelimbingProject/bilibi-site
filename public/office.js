(() => {
  const scene = document.querySelector('.office');
  if (!scene || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const button = scene.querySelector('button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let paused = false;
  let animations = [];

  function update() {
    const done = animations.every(animation => animation.playState === 'finished');
    button.hidden = reduced.matches;
    button.dataset.state = done ? 'done' : paused ? 'paused' : 'running';
    const action = done ? 'Replay' : paused ? 'Resume' : 'Pause';
    button.setAttribute('aria-label', action + ' delivery animation');
    for (const animation of animations) {
      if (animation.playState === 'finished') continue;
      if (paused || !visible || document.hidden) animation.pause();
      else animation.play();
    }
  }

  // The delivered screenshots are the static view. Fade the earlier
  // captures away in order, letting the wall display follow the desk.
  function play() {
    animations.forEach(animation => animation.cancel());
    animations = [];
    paused = false;
    if (!reduced.matches) {
      const duration = 6400;
      const focus = scene.querySelector('.wall .frames');
      const history = scene.querySelector('.desk img:first-child');
      animations.push(
        focus.animate([
          { transform: 'scale(1)', easing: 'ease-in-out' },
          { transform: 'scale(1.55)', offset: 0.31, easing: 'ease-in-out' },
          { transform: 'scale(1.55)', offset: 0.64, easing: 'ease-in-out' },
          { transform: 'scale(1)', offset: 0.91 },
          { transform: 'scale(1)' },
        ], { duration }),
        history.animate([
          { objectPosition: '50% 0%' },
          { objectPosition: '50% 0%', offset: 0.66, easing: 'ease-in-out' },
          { objectPosition: '50% 100%', offset: 0.94 },
          { objectPosition: '50% 100%' },
        ], { duration })
      );
      for (const frame of scene.querySelectorAll('[data-step]')) {
        const offset = Number(frame.dataset.step);
        const animation = frame.animate([
          { opacity: 1, offset: 0 },
          { opacity: 1, offset },
          { opacity: 0, offset: offset + 0.08 },
          { opacity: 0, offset: 1 },
        ], { duration });
        animations.push(animation);
      }
      animations.forEach(animation => { animation.onfinish = update; });
    }
    update();
  }

  button.addEventListener('click', () => {
    if (button.dataset.state === 'done') play();
    else {
      paused = !paused;
      update();
    }
  });
  reduced.addEventListener('change', play);
  document.addEventListener('visibilitychange', update);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.65;
    update();
  }, { threshold: 0.65 });
  Promise.all(Array.from(scene.querySelectorAll('img'), img => img.decode()))
    .then(() => {
      play();
      observer.observe(scene);
    })
    .catch(() => { /* Keep the completed view if a frame cannot load. */ });
})();
