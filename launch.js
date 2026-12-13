const launchScreen = document.querySelector('#launch-screen');
const launchMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (launchScreen && !launchMotion.matches && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
  const scene = launchScreen.querySelector('object');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let fallback;
  function dismiss() {
    clearTimeout(fallback);
    listeners.abort();
    launchScreen.hidden = true;
  }
  function startWhenVisible() {
    if (document.hidden || scene.hasAttribute('data')) return;
    launchScreen.hidden = false;
    scene.data = 'assets/launch-primary.svg';
    fallback = setTimeout(dismiss, 6500);
  }
  scene.addEventListener('load', () => {
    const wordmark = scene.contentDocument?.getElementById('wordmark');
    if (!wordmark) return;
    wordmark.addEventListener('animationend', event => {
      if (event.target === wordmark) launchScreen.classList.add('is-leaving');
    }, options);
  }, options);
  launchScreen.addEventListener('animationend', event => {
    if (event.target === launchScreen) dismiss();
  }, options);
  launchScreen.querySelector('button').addEventListener('click', dismiss, options);
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') dismiss();
  }, options);
  document.addEventListener('visibilitychange', startWhenVisible, options);
  startWhenVisible();
}
