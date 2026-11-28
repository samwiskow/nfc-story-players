const printButton = document.querySelector('.print');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());

for (const copyButton of document.querySelectorAll('.copy')) {
  const code = copyButton.closest('.code-box').querySelector('code');
  const label = copyButton.textContent;
  let reset;
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent);
      copyButton.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyButton.textContent = 'Selected. Use your device’s Copy command';
    }
    reset = setTimeout(() => { copyButton.textContent = label; }, 2800);
  });
}
