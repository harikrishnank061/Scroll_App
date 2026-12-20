document.addEventListener('click', async (event) => {
  const trigger = event.target.closest('[r-copy-to-clipboard]');
  if (!trigger) return;

  const value = trigger.getAttribute('r-copy-to-clipboard');
  if (!value) return;

  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    field.remove();
  }
});
