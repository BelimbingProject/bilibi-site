document.querySelectorAll('.cmd-box .copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    await navigator.clipboard.writeText(btn.previousElementSibling.textContent.trim());
    btn.classList.add('done');
    setTimeout(() => btn.classList.remove('done'), 1500);
  });
});
