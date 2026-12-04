async function applyHolidayEdits() {
  const response = await fetch('data/two-holidays.json');
  if (!response.ok) return;
  const edits = await response.json();

  for (const element of document.querySelectorAll('[data-cms-text]')) {
    const value = edits[element.dataset.cmsText];
    if (typeof value === 'string' && element.textContent !== value) {
      element.textContent = value;
    }
  }

  for (const image of document.querySelectorAll('[data-cms-photo]')) {
    const path = edits[image.dataset.cmsPhoto];
    const alt = edits[image.dataset.cmsAlt];
    if (typeof alt === 'string') image.alt = alt;
    if (typeof path !== 'string' || !path) continue;
    const url = new URL(path.replace(/^\/+/, ''), document.baseURI);
    const media = new URL('media/', document.baseURI);
    if (url.origin === media.origin && url.pathname.startsWith(media.pathname)
        && image.src !== url.href) {
      image.hidden = false;
      image.src = url.href;
    }
  }
}

// The original chapter is available if the edit data cannot be loaded.
applyHolidayEdits().catch(() => {});
