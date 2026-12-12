const launchScreen = document.querySelector('#launch-screen');
const launchMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (launchScreen && !launchMotion.matches && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
  const skip = launchScreen.querySelector('button');
  const dismiss = () => { launchScreen.hidden = true; };
  launchScreen.hidden = false;
  skip.addEventListener('click', dismiss, {once:true});
  window.addEventListener('keydown', event => { if (event.key === 'Escape') dismiss(); });
  launchScreen.addEventListener('animationend', event => {
    if (event.target === launchScreen) dismiss();
  });
  setTimeout(dismiss, 2500);
}
