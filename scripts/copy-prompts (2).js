/**
 * Adds a "Copy" button to every prompt box (<pre><code>).
 * After a prompt is copied, its section is marked complete (green + animated check badge).
 * Completion is remembered in the browser (localStorage) so it survives a page refresh.
 * Click the green check badge to un-mark a prompt.
 * @param {Element} main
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
    // storage unavailable (private mode) - the visual state still works for this visit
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

export default function decorateCopyButtons(main) {
  const done = loadDone();

  main.querySelectorAll('pre').forEach((pre, index) => {
    if (pre.querySelector('.copy-button')) return;
    const code = pre.querySelector('code') || pre;
    const section = pre.closest('.section');
    const box = section ? section.firstElementChild : pre.parentElement;

    // check badge (hidden until the prompt is copied)
    const badge = document.createElement('button');
    badge.type = 'button';
    badge.className = 'done-badge';
    badge.setAttribute('aria-label', 'Prompt copied. Click to mark as not done');
    badge.title = 'Click to mark as not done';
    badge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    box.append(badge);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy prompt text');
    pre.append(button);

    const setDone = (isDone, animate) => {
      if (section) section.classList.toggle('done', isDone);
      badge.classList.remove('pop');
      if (isDone && animate) {
        // restart the animation
        void badge.offsetWidth;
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
