// Subtle parallax: the cover tilts slightly toward the cursor.
const cover = document.querySelector('.cover');
const wrap = document.querySelector('.cover-wrap');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (cover && wrap && !reduceMotion) {
  wrap.addEventListener('mousemove', (e) => {
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cover.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.015)`;
  });

  wrap.addEventListener('mouseleave', () => {
    cover.style.transform = '';
  });
}
