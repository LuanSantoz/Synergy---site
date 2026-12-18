'use strict';

// 08 · Carrossel. Existe apenas um temporizador. A pausa manual sobrevive a
// mudanças de aba, à navegação pelas setas e à abertura da foto ampliada.
function startCarousel(items) {
  const area = $('#media');
  if (!items.length) { area.hidden = true; return; }
  const stage = $('#stage');
  const play = $('#playSlide');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduce.matches;
  let visible = false;
  let timer;
  let index = 0;

  function schedule() {
    clearTimeout(timer);
    play.textContent = paused ? 'Play' : 'Pause';
    $('#position').setAttribute('aria-live', paused ? 'polite' : 'off');
    if (paused || document.hidden || modal.open || !visible || items.length < 2) return;
    timer = setTimeout(() => draw(1), config.intervalo);
  }

  function draw(step) {
    index = (index + step + items.length) % items.length;
    const item = items[index];
    const image = new Image();
    image.src = item.src;
    image.alt = item.label;
    image.className = step < 0 ? 'reverse' : '';
    stage.replaceChildren(image);
    stage.setAttribute('aria-label','Enlarge ' + item.label);
    $('#modelLink').textContent = item.label + ' ↗';
    $('#modelLink').href = link(item.product);
    $('#position').textContent = (index+1) + ' / ' + items.length;
    $('.track div').style.width = (index+1)*100/items.length + '%';
    // Antecipar só o próximo slide para evitar uma pausa na troca.
    new Image().src = items[(index+1)%items.length].src;
    schedule();
  }

  $('#previousSlide').onclick = () => draw(-1);
  $('#nextSlide').onclick = () => draw(1);
  play.onclick = () => { paused = !paused; schedule(); };
  stage.onclick = () => { gallery(items,index); schedule(); };
  modal.addEventListener('close',schedule);
  document.addEventListener('visibilitychange',schedule);
  area.onkeydown = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      draw(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  if (items.length === 1) $('.controls').hidden = true;
  draw(0);
  // Não avançar os slides enquanto o visitante ainda estiver lendo os cartões.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  },{threshold:0.15}).observe(area);
}

// 09 · About us. Importar somente o texto institucional, sem scripts do WordPress.
// O Elementor original usa dois títulos H2, um para o título e outro para o corpo.
async function loadStory() {
  const box = $('#story');
  if (box.hasAttribute('data-local')) { box.removeAttribute('aria-busy'); return; }
  const url = new URL(config.origemSobre);
  const api = new URL('/wp-json/wp/v2/pages?slug=sobre-nos&_fields=content',url);
  async function read(source) {
    const response = await fetch(source,{credentials:'omit',signal:AbortSignal.timeout(8000)});
    if (!response.ok) throw Error('Unavailable');
    const html = source === api ? (await response.json())[0].content.rendered : await response.text();
    const template = document.createElement('template');
    template.innerHTML = html;
    const nodes = [...template.content.querySelectorAll('h2')];
    const body = nodes.find(node => node.textContent.trim().length > 900 && node.textContent.includes('Synergy'));
    if (!body) throw Error('Unexpected layout');
    body.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
    return body.textContent.trim();
  }
  try {
    const text = await (location.origin === url.origin ? read(url).catch(()=>read(api)) : read(api).catch(()=>read(url)));
    const paragraphs = text.split(/\n+/).filter(line=>line.trim()).map(line=>{
      const p = document.createElement('p');
      p.textContent = line.trim();
      return p;
    });
    box.replaceChildren(...paragraphs);
  } catch {
    // Resumo de contingência para visualização sem conexão com o WordPress.
    box.querySelector('p').textContent = 'Synergy Global Energy develops pipeline repair and maintenance products for the oil, gas and petrochemical industries. Our team works with operators to address leaks and protect equipment using composite materials and specialized chemical products.';
  } finally { box.removeAttribute('aria-busy'); }
}

// 10 · Contato. O formulário real continua ligado ao Fluent Forms original.
// A montagem externa permite editar o site no Live Server sem simular um envio.
function setupContact() {
  const form = $('#draft');
  const fields = form.elements;
  const model = produtos.find(p=>p.id===params.get('id'));
  const topic = model ? title(model) : '4-SEAL';
  const requestType = params.get('request');
  if (requestType === 'quote') {
    fields.namedItem('subject').value = 'Quote request – ' + topic;
    fields.namedItem('message').value = 'Hello, I would like a quote for ' + topic + '.';
  } else if (requestType === 'catalog') {
    fields.namedItem('subject').value = 'Catalog request – ' + topic;
    fields.namedItem('message').value = 'Hello, please send me the complete 4-SEAL catalog in English' +
      (model ? ', including information on '+topic : '') + '.';
  }
  $('.official').href = config.origemContato;
  const message = $('#review textarea');
  form.oninput = () => { $('#review').hidden = true; };
  form.onsubmit = event => {
    event.preventDefault();
    message.value = [...form.querySelectorAll('input,textarea')].map(field =>
      field.value.trim() ? field.parentElement.firstChild.textContent.replace(' *','') + ': ' + field.value.trim() : ''
    ).filter(Boolean).join('\n');
    $('#copy').textContent = 'Copy message';
    $('#review').hidden = false;
    message.focus();
  };
  $('#copy').onclick = async () => {
    message.select();
    try {
      await navigator.clipboard.writeText(message.value);
      $('#copy').textContent = 'Copied ✓';
    } catch { $('#copy').textContent = 'Press Ctrl+C or tap Copy'; }
  };

  // Mesmo protocolo, domínio e porta permitem aplicar o design ao formulário
  // sem copiar tokens, alterar destinatários ou interceptar o envio do plugin.
  const source = new URL(config.origemContato);
  if (source.origin !== location.origin || source.pathname === location.pathname) { form.hidden=false; return; }
  const frame = document.createElement('iframe');
  frame.title = 'Synergy contact form';
  frame.style.visibility = 'hidden';
  const wrapper = $('#native');
  wrapper.setAttribute('aria-busy','true');
  const status = document.createElement('p');
  status.textContent = 'Loading contact form…';
  wrapper.append(status);
  let active = false;
  function fallback() {
    if (active) return;
    wrapper.replaceChildren();
    wrapper.removeAttribute('aria-busy');
    form.hidden = false;
  }
  const timeout = setTimeout(fallback,10000);
  frame.onload = () => {
    if (!frame.isConnected || active) return;
    const doc = frame.contentDocument;
    const native = doc?.querySelector('#fluentform_3');
    if (!native) { fallback(); return; }
    clearTimeout(timeout);
    // Esconder apenas os elementos externos ao bloco do plugin, preservando
    // o contêiner que recebe mensagens de erro, validação e confirmação.
    const block = native.closest('.fluentform') || native.parentElement;
    for (let node=block; node && node!==doc.body; node=node.parentElement) {
      for (const sibling of node.parentElement.children) {
        if (sibling!==node && !['SCRIPT','LINK','STYLE'].includes(sibling.tagName))
          sibling.style.setProperty('display','none','important');
      }
      node.style.cssText += ';width:100%!important;max-width:none!important;margin:0!important;padding:0!important;min-height:0!important;';
    }
    const style = doc.createElement('link');
    style.rel = 'stylesheet';
    style.href = new URL('css/formulario.css',location.href).href;
    doc.head.append(style);
    const description = native.querySelector('textarea[name="description"]');
    if (description) {
      const label = doc.createElement('label');
      label.textContent = 'Subject';
      const subject = fields.namedItem('subject').cloneNode();
      subject.value = fields.namedItem('subject').value;
      subject.required = false;
      label.className = 'synergySubject';
      label.append(subject);
      const group = description.closest('.ff-el-group') || description;
      group.before(label);
      if (!description.value) description.value = fields.namedItem('message').value;
      // O plugin recebe o assunto no próprio campo Description. Evita duplicação
      // em uma nova tentativa após um erro de validação.
      let previous = '';
      native.addEventListener('submit',()=>{
        const value = previous && description.value.startsWith(previous) ?
          description.value.slice(previous.length) : description.value;
        previous = subject.value.trim() ? 'Subject: '+subject.value.trim()+'\n\n' : '';
        description.value = previous + value;
      },true);
    }
    active = true;
    status.remove();
    frame.style.visibility = 'visible';
    wrapper.removeAttribute('aria-busy');
    const resize = () => { frame.style.height = Math.ceil(block.getBoundingClientRect().height+36)+'px'; };
    new ResizeObserver(resize).observe(block);
    resize();
  };
  frame.src = source.href;
  wrapper.append(frame);
}
