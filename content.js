// Variável para armazenar o volume alvo do site
let targetVolume = null;

// Função para aplicar o volume aos elementos existentes
function applyVolumeToElements() {
  if (targetVolume === null) return;
  
  const mediaElements = document.querySelectorAll('audio, video');
  mediaElements.forEach(el => {
    // Só altera se estiver diferente para evitar loops ou triggers desnecessários
    if (el.volume !== targetVolume) {
      el.volume = targetVolume;
    }
  });
}

// Inicializa a extensão na página
function init() {
  const hostname = window.location.hostname;

  // Busca o volume inicial salvo para este site
  chrome.storage.local.get([hostname], (result) => {
    if (result[hostname] !== undefined) {
      targetVolume = result[hostname];
      applyVolumeToElements();
    }
  });

  // Escuta as mudanças no storage (quando o usuário usa o popup)
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local') {
      if (changes[hostname]) {
        // Se mudou o valor ou se foi deletado (reset)
        if (changes[hostname].newValue !== undefined) {
          targetVolume = changes[hostname].newValue;
        } else {
          targetVolume = 1; // Padrão
        }
        applyVolumeToElements();
      }
    }
  });

  // Observa mudanças na página para novos elementos de mídia que surgirem (ex: YouTube)
  const observer = new MutationObserver((mutations) => {
    let shouldApply = false;
    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        for (const node of mutation.addedNodes) {
          // Verifica se adicionou um elemento de mídia ou um container que pode ter um
          if (node.nodeName === 'AUDIO' || node.nodeName === 'VIDEO' || (node.querySelectorAll && node.querySelectorAll('audio, video').length > 0)) {
            shouldApply = true;
            break;
          }
        }
      }
      if (shouldApply) break;
    }

    if (shouldApply) {
      applyVolumeToElements();
    }
  });

  // Inicia o observador no corpo inteiro do documento
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
  
  // Tenta aplicar de tempos em tempos para garantir que sites com scripts agressivos obedeçam
  // Alguns sites forçam o próprio volume, isso ajuda a sobrepor.
  setInterval(() => {
    if (targetVolume !== null) {
      applyVolumeToElements();
    }
  }, 2000);
}

// Inicia
init();