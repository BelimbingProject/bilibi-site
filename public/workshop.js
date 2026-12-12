(() => {
  const scene = document.querySelector('.workshop');
  if (!scene || !('IntersectionObserver' in window)) return;

  const control = scene.querySelector('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const find = id => scene.querySelector('#' + id);
  const slip = find('order-slip');
  const stamp = find('order-stamp');
  const parcel = find('parcel');
  const walls = find('walls');
  const side = find('side');
  const tapeEnd = find('tape-end');
  const lid = find('lid');
  const label = find('shipping-label');
  const seal = find('seal');
  const left = find('left-flap');
  const right = find('right-flap');
  const back = find('back-flap');
  const front = find('front-flap');

  // All parts share one clock. A pause freezes the folds as well as the belt.
  const duration = 6000;
  const ease = (time, start, end) => {
    const t = Math.max(0, Math.min(1, (time - start) / (end - start)));
    return t * t * (3 - 2 * t);
  };
  const transform = (node, value) => node.setAttribute('transform', value);
  const translate = (node, x, y) => transform(node, `translate(${x} ${y})`);
  const scaleAt = (node, x, y, s) =>
    transform(node, `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`);

  // Project the free edge around its hinge, passing through vertical. The
  // short flaps go first, followed by the two halves that meet under the tape.
  function fold(node, x, y, width, rise, reach, depth, angle) {
    const u = Math.cos(angle);
    const dx = reach * u;
    const dy = depth * u - 62 * Math.sin(angle);
    node.setAttribute('points', [
      x, y, x + width, y + rise, x + width + dx, y + rise + dy, x + dx, y + dy,
    ].join(' '));
  }

  function draw(ms) {
    const step = (start, end) => ease(ms, start, end);
    const arrival = 1 - step(100, 1050);
    transform(slip, `translate(${-340 * arrival} ${-80 * arrival}) rotate(${-15 * arrival} 160 200)`);

    const flat = 1 - step(900, 1760);
    // Keep the base fixed to the rollers and the depth of the box constant.
    const lift = 104 * flat;
    transform(walls, `translate(0 275) scale(1 ${1 - 0.8 * flat}) translate(0 -275)`);
    side.setAttribute('points', `622,${145 + lift} 706,${91 + lift} 706,221 622,275`);
    translate(lid, 0, lift);
    const angle = (start, end) => Math.PI * (1 - step(start, end));
    fold(left, 410, 145, 84, -54, 68, 0, angle(1600, 2230));
    fold(right, 622, 145, 84, -54, -68, 0, angle(1800, 2400));
    fold(back, 494, 91, 212, 0, -42, 27, angle(2180, 2820));
    fold(front, 410, 145, 212, 0, 42, -27, angle(2560, 3200));

    const tape = step(3240, 3620);
    const overhang = step(3620, 3780);
    tapeEnd.setAttribute('d', `M647 129L681 107v${45 * overhang}l-34 22Z`);
    transform(seal, `translate(${435 * (1 - tape)} 0) scale(${tape} 1)`);
    const stick = step(3630, 3920);
    scaleAt(label, 491, 207, stick * (1.13 - 0.13 * step(3920, 4110)));
    translate(parcel, 438 * step(4080, 5310) - 8 * step(5310, 5540), 0);

    const done = step(5430, 5690);
    transform(stamp, `translate(158 266) rotate(-9) scale(${done * (1.18 - 0.18 * step(5690, duration))}) translate(-158 -266)`);
  }

  let elapsed = 0;
  let lastFrame;
  let frame;
  let inView = false;
  let paused = false;

  function tick(now) {
    if (lastFrame !== undefined) elapsed = Math.min(duration, elapsed + now - lastFrame);
    lastFrame = now;
    draw(elapsed);
    if (elapsed < duration) frame = requestAnimationFrame(tick);
    else update();
  }

  function update() {
    cancelAnimationFrame(frame);
    lastFrame = undefined;
    if (motion.matches) {
      control.hidden = true;
      elapsed = duration;
      draw(duration);
      return;
    }
    const done = elapsed === duration;
    control.dataset.state = done ? 'done' : paused ? 'paused' : 'running';
    control.setAttribute('aria-label', (done ? 'Replay' : paused ? 'Resume' : 'Pause') + ' workshop animation');
    control.hidden = false;
    if (inView && !document.hidden && !done && !paused) frame = requestAnimationFrame(tick);
  }

  control.addEventListener('click', () => {
    if (elapsed === duration) {
      elapsed = 0;
      if (!motion.matches) draw(0);
      paused = false;
    } else {
      paused = !paused;
    }
    update();
  });
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  // Start when the lower part of the illustration is actually on screen.
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.75;
    update();
  }, { threshold: 0.75 });
  draw(motion.matches ? duration : 0);
  update();
  observer.observe(scene.querySelector('.dispatch'));
})();
