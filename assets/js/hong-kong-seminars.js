(() => {
  const dialog = document.querySelector('.hk-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const media = dialog.querySelector('.hk-dialog-media');
  const caption = dialog.querySelector('#hk-caption');

  document.querySelectorAll('.hk-photos a').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      const image = link.querySelector('img').cloneNode();
      image.removeAttribute('width');
      image.removeAttribute('height');
      media.replaceChildren(image);
      caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
      dialog.showModal();
    });
  });

  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.tagName === 'IMG') dialog.close();
  });
})();
