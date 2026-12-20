(() => {
  const versionLabels = document.querySelectorAll('[data-version-label]');
  const buildLabels = document.querySelectorAll('[data-build-label]');
  if (!versionLabels.length) return;

  const TAG = /^v?(\d+)\.(\d+)\.(\d+)(?:\+(\d+))?$/;
  const parse = (tag) => {
    const m = typeof tag === 'string' ? tag.trim().match(TAG) : null;
    return m ? m.slice(1).map((n) => Number(n || 0)) : null;
  };
  const isNewer = (a, b) => {
    for (let i = 0; i < 4; i += 1) {
      if (a[i] !== b[i]) return a[i] > b[i];
    }
    return false;
  };

  // Versão escrita na página (actualizada a cada release). A API do GitHub só
  // a substitui por uma versão MAIS RECENTE — nunca a recua enquanto uma nova
  // release ainda está a ser publicada pelo CI.
  const bundled = parse(versionLabels[0].textContent);

  fetch('https://api.github.com/repos/tareqotechnologies/tareqo-public/releases/latest', {
    headers: { Accept: 'application/vnd.github+json' },
    cache: 'no-store',
  })
    .then((response) => {
      if (!response.ok) throw new Error('Release metadata unavailable');
      return response.json();
    })
    .then((release) => {
      const tag = release.tag_name;
      const latest = parse(tag);
      if (!latest || (bundled && !isNewer(latest, bundled))) return;

      const version = tag.startsWith('v') ? tag : `v${tag}`;
      const build = latest[3];
      versionLabels.forEach((label) => { label.textContent = version; });
      if (build) {
        buildLabels.forEach((label) => { label.textContent = `Build ${build}`; label.hidden = false; });
      } else {
        buildLabels.forEach((label) => { label.hidden = true; });
      }
    })
    .catch(() => {
      // Mantém a versão escrita na página se o GitHub estiver indisponível.
    });
})();
