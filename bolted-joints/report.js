// Renders the report straight from its Markdown file. To update the page, edit
// report.md (and the figures folder next to it); nothing here needs to change.
const REPORT = new URL('../content/rapport%20Bolted%20Joint%202/report.md', document.baseURI);

// A single ~ means "approximately"; only ~~double~~ strikes through.
marked.use({ tokenizer: { del(src) {
  if (/^~(?!~)/.test(src)) return { type: 'text', raw: '~', text: '~' };
  return false;
} } });

// Keep TeX away from the Markdown parser, which would eat its backslashes.
function renderMarkdown(src) {
  const math = [];
  const safe = src.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, m => {
    math.push(m.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
    return `@@MATH${math.length - 1}@@`;
  });
  return marked.parse(safe).replace(/@@MATH(\d+)@@/g, (_, i) => math[i]);
}

function buildReport(md) {
  // A template is inert, so images are not requested before their paths are fixed.
  const tpl = document.createElement('template');
  tpl.innerHTML = renderMarkdown(md);
  const root = tpl.content;

  // Links out of the report folder go to project files that are not on this site.
  root.querySelectorAll('a[href^="../"]').forEach(a => a.replaceWith(...a.childNodes));
  // Paths in the Markdown are relative to report.md, not to this page.
  for (const [selector, attr] of [['img[src]', 'src'], ['a[href]:not([href^="#"])', 'href']]) {
    root.querySelectorAll(selector).forEach(el =>
      el.setAttribute(attr, new URL(el.getAttribute(attr), REPORT).href));
  }
  // Click a figure to open it in full size.
  root.querySelectorAll('img').forEach(img => {
    if (img.closest('a')) return;
    const link = document.createElement('a');
    link.href = img.src;
    img.replaceWith(link);
    link.append(img);
  });
  // Link targets stand alone in a paragraph; unwrap them to avoid empty gaps.
  root.querySelectorAll('p > a[id]:only-child').forEach(a => {
    if (!a.parentElement.textContent.trim()) a.parentElement.replaceWith(a);
  });
  // Wide tables scroll sideways on small screens.
  root.querySelectorAll('table').forEach(table => {
    const box = document.createElement('div');
    box.className = 'scroll';
    table.replaceWith(box);
    box.append(table);
  });
  return root;
}

// The browser looks for the #target before the report exists, so do it here.
function scrollToHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  if (target) target.scrollIntoView();
}

async function showReport() {
  const article = document.getElementById('report');
  try {
    // no-cache: revalidate, so an updated report shows up at once.
    const response = await fetch(REPORT, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    article.replaceChildren(buildReport(await response.text()));
  } catch (err) {
    console.error('Could not load', REPORT.href, err);
    article.innerHTML = '<p>Could not load the report. Please try again later.</p>';
    return;
  }

  let moved = false;
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
    addEventListener(type, () => { moved = true; }, { once: true, passive: true });
  scrollToHash();

  // Equations and figures change the height: correct the position once they are
  // in place, unless the reader has started moving around.
  const images = [...article.querySelectorAll('img')]
    .filter(img => !img.complete)
    .map(img => new Promise(done => { img.onload = img.onerror = done; }));
  const math = window.MathJax?.startup?.promise
    ?.then(() => MathJax.typesetPromise([article]))
    .catch(err => console.error('MathJax failed', err));
  await Promise.all([math, ...images]);
  if (!moved) scrollToHash();
}

showReport();
