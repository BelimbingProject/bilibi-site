document.querySelectorAll('.cmd-box .copy').forEach((btn) => {
  const label = btn.querySelector('.copy-label');
  const text = btn.parentElement.querySelector('code').textContent.trim();
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      label.textContent = 'Copied';
      btn.classList.add('done');
    } catch {
      label.textContent = 'Select the text and copy it';
    }
    setTimeout(() => { label.textContent = 'Copy prompt'; btn.classList.remove('done'); }, 2500);
  });
});
