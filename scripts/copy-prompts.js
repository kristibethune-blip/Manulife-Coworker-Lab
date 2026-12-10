/**
 * Lab guide prompt boxes: adds a "Copy" button to every prompt (<pre><code>).
 * After a prompt is copied, its box turns green with a check badge. The state is
 * remembered per page in the browser. Click the badge to un-mark a prompt.
 *
 * Self-starting: load this file from head.html. No changes to scripts.js are needed.
 */
const STORAGE_KEY = `lab-prompts-done:${window.location.pathname}`;

function loadDone() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
  } catch (e) {
    return new Set();
  }
}

function saveDone(done) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
  } catch (e) {
    // storage unavailable - the visual state still works for this visit
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.append(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}

function decorateCopyButtons(main) {
  const done = loadDone();
  const pres = [...main.querySelectorAll('pre')];

  pres.forEach((pre, index) => {
    if (pre.querySelector('.copy-button')) return;
    const section = pre.closest('.section.prompt');
    if (!section) return; // sections are not decorated yet; the observer will retry

    const code = pre.querySelector('code') || pre;
    const box = section.firstElementChild;

    const badge = document.createElement('button');
    badge.type = 'button';
    badge.className = 'done-badge';
    badge.setAttribute('aria-label', 'Prompt copied. Click to mark as not done');
    badge.title = 'Click to mark as not done';
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M5 13l4 4L19 7');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '3');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
    badge.append(svg);
    box.append(badge);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy prompt text');
    pre.append(button);

    const setDone = (isDone, animate) => {
      section.classList.toggle('done', isDone);
      badge.classList.remove('pop');
      if (isDone && animate) {
        void badge.offsetWidth; // restart the animation
        badge.classList.add('pop');
      }
      if (isDone) done.add(index); else done.delete(index);
      saveDone(done);
    };

    button.addEventListener('click', async () => {
      await copyText(code.textContent);
      button.textContent = 'Copied ✓';
      button.classList.add('copied');
      setDone(true, true);
      setTimeout(() => {
        button.textContent = 'Copy again';
        button.classList.remove('copied');
      }, 2000);
    });

    badge.addEventListener('click', () => {
      button.textContent = 'Copy';
      setDone(false, false);
    });

    if (done.has(index)) {
      setDone(true, false);
      button.textContent = 'Copy again';
    }
  });
}

function start() {
  const run = () => {
    const main = document.querySelector('main');
    if (main) decorateCopyButtons(main);
  };

  run();

  // The page builds its sections after load, so keep watching for new prompt boxes.
  let timer;
  const observer = new MutationObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(run, 100);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 15000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}

export default decorateCopyButtons;
