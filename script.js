'use strict';
// Load third-party video players only when the visitor explicitly requests them.
document.querySelectorAll('.load-video').forEach(button => {
  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = button.dataset.preview;
    iframe.title = button.dataset.title;
    iframe.allow = 'autoplay; fullscreen';
    iframe.allowFullscreen = true;
    button.parentElement.replaceChildren(iframe);
    iframe.focus();
  });
});
const navLinks = [...document.querySelectorAll('.side nav a')];
const chapters = [...document.querySelectorAll('.chapter')];
function markSection() {
  let current = chapters[0]?.id;
  for (const section of chapters) if (section.getBoundingClientRect().top <= 160) current = section.id;
  navLinks.forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive: true});
window.addEventListener('resize', markSection);
markSection();
