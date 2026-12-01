(() => {
  const fullHash = '04472AA696A53B5927175283A120F5C275909EF5189106F9376A7316A745A8BD';
  const copyButton = document.querySelector('#copy-hash');
  const year = document.querySelector('#current-year');
  const statusLive = document.querySelector('#status-live');

  if (year) year.textContent = new Date().getFullYear();

  if (statusLive) {
    const labels = ['Güvenli Android sürümü', 'Güvenli Windows sürümü'];
    let index = 0;
    window.setInterval(() => {
      index = (index + 1) % labels.length;
      statusLive.textContent = labels[index];
    }, 3000);
  }

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(fullHash);
        copyButton.textContent = 'Kopyalandı';
        window.setTimeout(() => { copyButton.textContent = 'Kopyala'; }, 1800);
      } catch {
        copyButton.textContent = 'Seçip kopyalayın';
        window.setTimeout(() => { copyButton.textContent = 'Kopyala'; }, 2200);
      }
    });
  }
})();
