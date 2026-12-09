/**
 * Adds a "Copy" button to every prompt box (<pre><code>) on the page.
 * @param {Element} main
 */
export default function decorateCopyButtons(main) {
  main.querySelectorAll('pre').forEach((pre) => {
    if (pre.querySelector('.copy-button')) return;
    const code = pre.querySelector('code') || pre;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy prompt text');
    button.addEventListener('click', async () => {
      const text = code.textContent;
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
      button.textContent = 'Copied ✓';
      button.classList.add('copied');
      setTimeout(() => { button.textContent = 'Copy'; button.classList.remove('copied'); }, 2000);
    });
    pre.append(button);
  });
}
