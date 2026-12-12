(() => {
  const scene = document.querySelector('.office');
  if (!scene || !('IntersectionObserver' in window)) return;

  const button = scene.querySelector('button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dial = scene.querySelector('[data-dial]');
  const values = scene.querySelectorAll('[data-value]');
  const meters = scene.querySelectorAll('[data-meter]');
  const screens = scene.querySelectorAll('[data-stage]');

  // The walkthrough has nine orders. Only order 9 changes state.
  // The desk updates first, then the wall display catches up.
  const duration = 6400;
  const progress = (time, start, length) => {
    const t = Math.max(0, Math.min(1, (time - start) / length));
    return t * t * (3 - 2 * t);
  };
  const tally = (sent, arrived) => ({
    draft: 4 - sent, shipped: 2 + sent - arrived, delivered: 3 + arrived,
  });

  let previousFrame;
  function draw(time) {
    const draft = 1 - progress(time, 1250, 290);
    const shipped = 1 - progress(time, 3650, 290);
    const sent = progress(time, 1540, 650);
    const arrived = progress(time, 3940, 850);
    // Skip DOM writes while holding a frame.
    const currentFrame = [draft, shipped, sent, arrived];
    if (previousFrame && currentFrame.every((v, i) => v === previousFrame[i])) return;
    previousFrame = currentFrame;

    const counts = tally(sent, arrived);
    // Round each transfer once so the panel always totals nine,
    // even on a frame that lands exactly halfway through a change.
    const numbers = tally(Math.round(sent), Math.round(arrived));
    for (const screen of screens) {
      screen.style.opacity = screen.dataset.stage === 'draft' ? draft : shipped;
    }
    for (const value of values) {
      const count = counts[value.dataset.value];
      const number = numbers[value.dataset.value];
      if (value.textContent !== String(number)) value.textContent = number;
      // Roll each changing digit in, keeping all three totals in sync.
      value.setAttribute('transform', 'translate(0 ' + (number - count) * 28 + ')');
    }
    for (const meter of meters) {
      const count = counts[meter.dataset.meter];
      Array.from(meter.children).forEach((segment, i) => {
        segment.setAttribute('opacity', Math.max(0, Math.min(1, count - i)));
      });
    }
    dial.setAttribute('stroke-dasharray', counts.delivered + ' 9');
  }

  let visible = false;
  let paused = false;
  let elapsed = 0;
  let lastTime;
  let frame;

  function tick(now) {
    if (lastTime !== undefined) elapsed = Math.min(duration, elapsed + now - lastTime);
    lastTime = now;
    draw(elapsed);
    if (elapsed === duration) update();
    else frame = requestAnimationFrame(tick);
  }

  function update() {
    cancelAnimationFrame(frame);
    lastTime = undefined;
    if (reduced.matches) {
      elapsed = duration;
      draw(duration);
    }
    const done = elapsed === duration;
    button.hidden = reduced.matches;
    button.dataset.state = done ? 'done' : paused ? 'paused' : 'running';
    const action = done ? 'Replay' : paused ? 'Resume' : 'Pause';
    button.setAttribute('aria-label', action + ' delivery animation');
    if (visible && !document.hidden && !paused && !done) frame = requestAnimationFrame(tick);
  }

  Promise.all(Array.from(scene.querySelectorAll('img'), img => img.decode()))
    .then(() => {
      button.addEventListener('click', () => {
        if (elapsed === duration) {
          elapsed = 0;
          paused = false;
          if (!reduced.matches) draw(0);
        } else paused = !paused;
        update();
      });
      reduced.addEventListener('change', update);
      document.addEventListener('visibilitychange', update);
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.65;
        update();
      }, { threshold: 0.65 });
      if (!reduced.matches) draw(0);
      update();
      observer.observe(scene);
    })
    .catch(() => { /* Leave the completed illustration if a frame fails. */ });
})();
