document.addEventListener('DOMContentLoaded', async () => {
  // Inicializa i18n na interface
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const msg = el.getAttribute('data-i18n');
    el.textContent = chrome.i18n.getMessage(msg);
  });

  const hostnameEl = document.getElementById('hostname');
  const volumeSlider = document.getElementById('volumeSlider');
  const volumeValue = document.getElementById('volumeValue');
  const resetBtn = document.getElementById('resetBtn');

  // Obtém a aba ativa
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (!tab || !tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('edge://')) {
    hostnameEl.textContent = chrome.i18n.getMessage('notSupported');
    volumeSlider.disabled = true;
    return;
  }

  const url = new URL(tab.url);
  const hostname = url.hostname;
  hostnameEl.textContent = hostname;

  // Busca o volume salvo
  chrome.storage.local.get([hostname], (result) => {
    if (result[hostname] !== undefined) {
      const vol = result[hostname];
      volumeSlider.value = vol;
      volumeValue.textContent = Math.round(vol * 100) + '%';
    }
  });

  // Atualiza o valor e salva quando o usuário move o slider
  volumeSlider.addEventListener('input', (e) => {
    const vol = parseFloat(e.target.value);
    volumeValue.textContent = Math.round(vol * 100) + '%';
    
    // Salva no storage
    const data = {};
    data[hostname] = vol;
    chrome.storage.local.set(data);
  });

  // Botão para resetar (remover a configuração do site)
  resetBtn.addEventListener('click', () => {
    chrome.storage.local.remove([hostname], () => {
      volumeSlider.value = 1;
      volumeValue.textContent = '100%';
    });
  });
});