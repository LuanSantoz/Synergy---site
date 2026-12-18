'use strict';
// V4 • Preferências da página. A tradução manual e as ferramentas do próprio
// navegador continuam sob controle do visitante. Não colocar segredos no cliente.
(() => {
  function configureDocument(doc) {
    doc.documentElement.translate = false;
    doc.documentElement.classList.add('notranslate');
    if (!doc.querySelector('meta[name="google"][content="notranslate"]')) {
      const meta = doc.createElement('meta');
      meta.name = 'google';
      meta.content = 'notranslate';
      doc.head.append(meta);
    }
    // O botão principal permanece disponível para links, formulários e vídeo.
    doc.addEventListener('contextmenu',event => event.preventDefault(),true);
    doc.addEventListener('keydown',event => {
      if (event.key === 'F12' || event.code === 'F12') event.preventDefault();
    },true);
  }
  configureDocument(document);
  // O iframe do Fluent Forms tem seu próprio documento quando hospedado na Synergy.
  document.addEventListener('load', event => {
    const element = event.target;
    if (element instanceof HTMLIFrameElement && element.closest('#native') && element.contentDocument) {
      configureDocument(element.contentDocument);
    }
  },true);
})();

// A seleção é feita uma vez por visita. Redimensionar a janela não interrompe o vídeo.
// Com economia de dados ou janela menor, priorizar WebM, caso o navegador o leia.
function prepareHeroVideo(video, options) {
  const compact = matchMedia('(max-width: 820px)').matches || navigator.connection?.saveData;
  const mp4 = video.canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"');
  const webm = video.canPlayType('video/webm; codecs="vp9, opus"');
  const sources = webm && (compact || !mp4)
    ? [options.videoLeve, options.video]
    : [options.video, options.videoLeve];

  // O som fica acessível nos controles nativos. Uma recusa de autoplay não é
  // erro do arquivo e não deve produzir outra tentativa de download.
  video.defaultMuted = true;
  video.muted = true;
  video.poster = options.poster;
  function trySource() {
    const src = sources.shift();
    if (!src) {
      // Mantém o layout quando nenhum dos arquivos puder ser reproduzido.
      const photo = new Image();
      photo.src = options.poster;
      photo.alt = 'Industrial piping shown in the 4-SEAL demonstration';
      video.replaceWith(photo);
      return;
    }
    video.src = src;
    video.play().catch(() => {
      // Em caso de restrição do navegador, o visitante ainda pode usar Play.
    });
  }
  video.addEventListener('error',trySource);
  trySource();
}
