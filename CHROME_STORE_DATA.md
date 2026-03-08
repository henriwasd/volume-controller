# Dados para a Chrome Web Store - Volume Controller

Abaixo estão todos os textos prontos (em Português e Inglês) para você copiar e colar no painel da Chrome Store.

---

## 🇧🇷 Português do Brasil (pt_BR)

### Nome (Title)
Volume por Site

### Resumo (Summary - máx. 132 caracteres)
Controla e memoriza o volume individualmente para cada site que você visita. Evite sustos ao abrir novas abas de vídeo e áudio!

### Descrição (Description)
Sabe quando você está ouvindo música baixinho no YouTube e de repente abre um site de notícias e um vídeo começa a tocar no volume máximo, dando um baita susto? 

Com o **Volume por Site (Volume Controller)**, você resolve isso de uma vez por todas!

Esta extensão permite que você ajuste o nível de volume especificamente para o site que você está acessando no momento. Melhor ainda: **ela memoriza sua escolha para sempre.**

**Como funciona:**
1. Acesse qualquer site com áudio ou vídeo (ex: Twitch, YouTube, sites de cursos ou notícias).
2. Clique no ícone da extensão.
3. Ajuste o volume no controle deslizante (slider) de 0% a 100%.
4. Pronto! O Chrome salvará essa configuração apenas para aquele domínio. Sempre que você voltar ao site, a extensão forçará o volume para a porcentagem que você escolheu.

**Recursos:**
- 🎚️ Controle de volume independente por domínio.
- 💾 Salvamento automático e persistente.
- ⚡ Rápido e invisível: roda perfeitamente em segundo plano, aplicando os volumes antes de você ser surpreendido.
- 🎨 Design Neon / Cyberpunk exclusivo, feito com muito cuidado para não doer os olhos no escuro.

Não deixe mais os sites controlarem a altura do seu som!

---

## 🇺🇸 Inglês (en - Default)

### Nome (Title)
Volume per Site

### Resumo (Summary - máx. 132 caracteres)
Controls and memorizes the volume individually for each site you visit. Never get jump-scared by loud auto-playing videos again!

### Descrição (Description)
You know when you're listening to quiet music on YouTube and suddenly you open a news site and a video starts blasting at max volume, giving you a huge jump-scare?

With **Volume per Site (Volume Controller)**, you fix this once and for all!

This extension allows you to adjust the volume level specifically for the site you are currently visiting. Even better: **it remembers your choice forever.**

**How it works:**
1. Visit any site with audio or video (e.g., Twitch, YouTube, course platforms, or news sites).
2. Click the extension icon.
3. Adjust the volume slider from 0% to 100%.
4. Done! Chrome will save this setting only for that domain. Whenever you return to the site, the extension will force the volume to the percentage you chose.

**Features:**
- 🎚️ Independent volume control per domain.
- 💾 Automatic and persistent saving.
- ⚡ Fast and invisible: runs flawlessly in the background, applying volumes before you get surprised.
- 🎨 Exclusive Neon / Cyberpunk design, crafted carefully to be easy on the eyes in dark mode.

Stop letting websites control how loud your audio plays!

---

## 🔐 Justificativa de Permissões (Privacy -> Permissions Justification)

Quando você for preencher a aba de "Privacidade" (Privacy) no painel do Chrome, ele vai perguntar por que você precisa de certas permissões. Cole os textos abaixo (em inglês, pois o revisor do Google geralmente avalia em inglês):

* **`storage`**: 
  > Required to save and persist the specific volume level settings chosen by the user for each individual domain/website.

* **`activeTab`**: 
  > Required to retrieve the current tab's hostname/URL so the extension popup can display the site name and read/write the specific volume configuration for that site only.

* **`scripting` & `Host Permissions (<all_urls>)`**: 
  > Required to dynamically inject 'content.js' into the pages the user visits. This script is responsible for finding HTMLMediaElements (`<audio>` and `<video>`) on the page and adjusting their `.volume` property based on the user's previously saved preferences for that domain.

---

## 🖼️ Recursos Visuais e Upload (Store Listing)

Você deve subir os arquivos PNG que gerei na pasta da extensão. Na hora de upar, procure por eles:

* **Upload da Extensão (Package):** Faça o upload do arquivo `volume-controller-release.zip` que criamos no passo anterior.
* **Ícone da Loja (Store Icon - 128x128):** Faça o upload de `icon128.png`.
* **Screenshot (1280x800):** Faça o upload de `screenshot_1280x800.png`.
* **Imagem Promocional (Marquee - 440x280):** Faça o upload de `promo_440x280.png`.