document.querySelectorAll('.cmd-box .copy').forEach((btn) => {
  const box = btn.parentElement;
  const status = box.querySelector('.copy-status');
  const text = box.querySelector('code').textContent.trim();
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      btn.classList.add('done');
      status.textContent = 'Copied';
    } catch {
      status.textContent = 'Select the text and copy it';
    }
    setTimeout(() => { btn.classList.remove('done'); status.textContent = ''; }, 2500);
  });
});
