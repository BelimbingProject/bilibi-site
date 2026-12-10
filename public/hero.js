const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const title = document.querySelector('.hero-title');
if (title && !reduceMotion) {
  title.classList.add('hero-title-animated');

  const splitStageLetters = (stage) => {
    let i = 0;
    stage.querySelectorAll('[data-letters]').forEach((el) => {
      const text = el.getAttribute('data-letters') ?? '';
      el.replaceChildren(
        ...[...text].map((ch) => {
          const span = document.createElement('span');
          span.className = 'hero-char';
          span.textContent = ch === ' ' ? '\u00a0' : ch;
          span.style.animationDelay = `${40 + i * 32}ms`;
          i += 1;
          return span;
        }),
      );
    });
    return 40 + Math.max(i - 1, 0) * 32 + 520;
  };

  const stageB = title.querySelector('[data-stage="b"]');
  const stageD = title.querySelector('[data-stage="d"]');
  const durationB = splitStageLetters(stageB);
  const durationD = splitStageLetters(stageD);
  const PAUSE_AFTER_B_MS = 10_000;
  const PAUSE_AFTER_D_MS = 10_000;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const playStage = async (stage, durationMs) => {
    const other = stage === stageB ? stageD : stageB;
    other.hidden = true;
    other.classList.remove('is-active', 'is-animating');
    stage.hidden = false;
    stage.classList.add('is-active');
    stage.classList.remove('is-animating');
    void stage.offsetWidth;
    stage.classList.add('is-animating');
    await wait(durationMs);
  };

  const loop = async () => {
    while (true) {
      await playStage(stageB, durationB);
      await wait(PAUSE_AFTER_B_MS);
      await playStage(stageD, durationD);
      await wait(PAUSE_AFTER_D_MS);
    }
  };

  loop();
}
