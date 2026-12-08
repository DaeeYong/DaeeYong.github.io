const sections = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'), link => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
})).filter(item => item.section);

function updateCurrentSection() {
  const anchorLine = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  const target = document.querySelector(':target');
  let current = sections[0].link;

  for (const { link, section } of sections) {
    if (!atEnd && section.getBoundingClientRect().top > anchorLine + 1) break;
    current = link;
    // Lower sections can share the same scroll position on tall screens.
    if (atEnd && section.contains(target) && target.getBoundingClientRect().top >= anchorLine - 1) break;
  }

  for (const { link } of sections) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

if (sections.length) {
  updateCurrentSection();
  window.addEventListener('scroll', updateCurrentSection, { passive: true });
  window.addEventListener('resize', updateCurrentSection);
  window.addEventListener('hashchange', updateCurrentSection);
  window.addEventListener('pageshow', updateCurrentSection);
}
