document.addEventListener('DOMContentLoaded', () => {
  let startTime = sessionStorage.getItem('starsStartTime');

  if (!startTime) {
    startTime = Date.now();
    sessionStorage.setItem('starsStartTime', startTime);
  }

  const elapsed = (Date.now() - Number(startTime)) / 1000;

  document.querySelectorAll('.star').forEach((star) => {
    const styles = getComputedStyle(star);
    const initialDelay = parseFloat(styles.animationDelay) || 0;
    const duration = parseFloat(styles.animationDuration) || 40;

    const syncedDelay = (initialDelay - elapsed) % duration;
    star.style.animationDelay = `${syncedDelay}s`;
  });
});