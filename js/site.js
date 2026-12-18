'use strict';

// 01 · Inicialização. Os scripts defer aguardam o HTML. Os dados vêm de dados.js.
const $ = selector => document.querySelector(selector);
const main = $('main');
const params = new URLSearchParams(location.search);
const detail = document.body.dataset.detail;

// O ID da URL só seleciona registros existentes. Não injete valores da URL diretamente no HTML.
const current = detail && produtos.find(p => p.id === params.get('id'));

// 02 · Elementos reutilizáveis. Edite aqui o padrão do nome, links e fotos.
const title = p => '4-SEAL Model ' + p.modelo;
const link = p => 'produto.html?id=' + encodeURIComponent(p.id);
const modal = $('#modal');
const content = $('#content');

// O fragmento #page usa a página física do arquivo, começando em 1.
const pdf = (page=1) => config.pdf + '#page=' + page;
const photo = (p,i=0) => `<img src="${p.fotos[i]}" alt="${title(p)} · ${p.tipo} · photo ${i+1}">`;
const buttons = (p) => `<a aria-label="Learn more about ${title(p)}" class="cta" href="${link(p)}">Learn more <span>↗</span></a>`;
const features = p => '<ul>'+p.destaques.map(t=>'<li>'+t+'</li>').join('')+'</ul>';

// Cartão usado na lista principal e nos produtos relacionados. Mantenha os dados editoriais confiáveis.
const card = p => `<article><a href="${link(p)}">${photo(p)}<h2>${title(p)}</h2></a>
<p>${p.descricao}</p>${features(p)}${buttons(p)}</article>`;


// 03 · Navegação. Contatos centralizados e abertura do menu em telas estreitas.
$('#company').href=config.empresa;
document.querySelectorAll('.contact').forEach(a=>a.href=config.contato);
$('#toggle').onclick = e => e.currentTarget.setAttribute('aria-expanded',$('#menu').classList.toggle('open'));
$('#menu').onclick = () => { $('#menu').classList.remove('open'); $('#toggle').setAttribute('aria-expanded','false'); };

// 04 · Janela compartilhada. O elemento dialog também aceita Esc nativamente.
$('#close').onclick = () => modal.close();
modal.onclick = e => { if(e.target===modal) modal.close(); };
function show(label,html) {
  $('#titulo').textContent=label;
  content.innerHTML=html;
  if(!modal.open) modal.showModal();
}

// Apenas a galeria usa as setas do teclado. Ao abrir uma solicitação, move volta a null.
let move;
modal.onkeydown = e => {
  if(move && ['ArrowLeft','ArrowRight'].includes(e.key)) move(e.key==='ArrowLeft'?-1:1);
};

// items recebe objetos com src e label. O índice inicial começa em zero.
function gallery(items,index=0) {
  function render(){
    const item=items[index];
    show(item.label,`<div class="viewer"><img src="${item.src}" alt="${item.label}"></div>
      <div class="bar tools"><button id="prev" aria-label="Previous">←</button>
      <a target="_blank" rel="noopener" href="${item.src}">Enlarge ↗</a>
      <small>${index+1} / ${items.length}</small><button id="next" aria-label="Next">→</button></div>`);
    $('#prev').onclick=()=>move(-1);
    $('#next').onclick=()=>move(1);
    $('#prev').disabled=$('#next').disabled=items.length===1;
  }

  // Navegação circular entre a primeira e a última foto.
  move=step=>{index=(index+step+items.length)%items.length;render();};
  render();
}

// 05 · Apenas o motivo e o ID seguem na URL. Dados pessoais ficam no formulário.
function request(kind,p) {
  const query = new URLSearchParams({request:kind==='Quote request'?'quote':'catalog'});
  if (p) query.set('id',p.id);
  location.assign(config.contato + '?' + query);
}
$('#quote').onclick=()=>request('Quote request',current);

// 06 · Vitrine. A ordem das seções abaixo define a ordem exibida em index.html.
function listing(){

  // Sem PDF, não são carregadas miniaturas nem exibidos links de download.
  const previews=(config.pdf ? config.previas : []).map(n=>({src:'media/pag'+n+'.jpg',label:'4-SEAL catalog · Page '+n}));

  // A foto principal de cada modelo é reservada ao cartão. As demais formam a galeria.
  const media = produtos.flatMap(p => p.fotos.slice(1).map(src => ({src, label:title(p)+' · '+p.tipo, product:p})));
  main.innerHTML=`<section class="hero heroVideo" aria-label="4-SEAL products">
    <div class="heroCopy"><small class="eyebrow">Our products</small>
    <h1>Products for<br><em>safer operations.</em></h1>
    <p>Explore 4-SEAL® solutions for industrial leak containment and repair.</p></div>
    <figure class="heroFilm">
      <video class="video-4seal" autoplay muted playsinline controls preload="metadata"
             aria-label="4-SEAL industrial leak repair demonstration">
        <a href="${config.video}">Watch the 4-SEAL video</a>
      </video>
    </figure>
  </section>
    <div class="panel filters resultBar"><label class="search"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/></svg><input type="search" aria-label="Search products" maxlength="100" placeholder="Search products"></label>
    <div class="counter" role="status" aria-live="polite" aria-atomic="true">
      <strong id="count"></strong> <small id="unit"></small>
    </div>
    <label>Sort by <select aria-label="Sort products"><option value="default">Featured</option><option value="az">Name A–Z</option></select></label></div>
    <div class="panel chips" role="group" aria-label="Models"><button data-id="">All</button>${produtos.map(p=>`<button data-id="${p.id}">Model ${p.modelo}</button>`).join('')}</div>
    <section id="catalog">${previews.length ? `<div class="panel pages">${previews.map((item,i)=>`<button data-page="${i}"><img src="media/mini${config.previas[i]}.jpg" alt="${item.label}"><b>${config.previas[i]}</b></button>`).join('')}</div>` : ''}
    <div class="actions"><button class="cta" id="ask">Request the full catalog</button>${config.pdf ? `<a href="${config.pdf}" target="_blank" rel="noopener">View catalog (PDF) ↗</a>` : ''}</div></section>
    <div class="grid" id="cards"></div>
    <section id="media" aria-label="4-SEAL gallery" aria-roledescription="carousel">
      <div class="bar galleryHead">
        <div><small class="eyebrow">Media</small><h2>4-SEAL® gallery</h2></div>
        <div class="controls">
          <button id="previousSlide" aria-label="Previous slide">←</button>
          <button id="playSlide">Pause</button>
          <button id="nextSlide" aria-label="Next slide">→</button>
        </div>
      </div>
      <div class="panel reel">
        <button id="stage" aria-label="Enlarge photo"></button>
        <div class="bar caption"><a id="modelLink"></a><span id="position"></span></div>
        <div class="track"><div></div></div>
      </div>
    </section>`;

  // A reprodução é independente dos filtros. Filtrar não reinicia o vídeo.
  prepareHeroVideo($(".video-4seal"),config);

  // Recupera filtros compartilhados. Aceita também os parâmetros em português da V1.
  let selected=produtos.find(p=>p.id===(params.get('model')||params.get('modelo')));
  const search=$('input'),sort=$('select');
  search.value=params.get('q')||'';
  if((params.get('sort')||params.get('ordem'))==='az')sort.value='az';

  // Desconsidera caixa, acentos e pontuação. Exemplo de busca equivalente a 4-SEAL: 4seal.
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');

  // Filtra, ordena, atualiza o contador e destaca o botão selecionado.
  function update(){
    const term = normalize(search.value);
    const list = produtos.filter(p => {
      if (selected && selected !== p) return false;
      const fields = [title(p), p.tipo, p.descricao, ...p.destaques];
      return normalize(fields.join(' ')).includes(term);
    });
    if(sort.value==='az')list.sort((a,b)=>a.modelo.localeCompare(b.modelo));
    $('#cards').innerHTML=list.map(card).join('')||'<div class="panel empty">No matching models. <button id="reset">Clear filters</button></div>';
    if(!list.length)$('#reset').onclick=()=>{selected=null;search.value='';update();};
    $('#count').textContent=list.length;
    $('#unit').textContent = list.length === 1 ? 'solution available' : 'solutions available';
    document.querySelectorAll('[data-id]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===(selected?.id||'')));

    // Mantém a URL compartilhável sem recarregar a página nem criar histórico a cada tecla.
    const query=new URLSearchParams();
    if(selected)query.set('model',selected.id);
    if(search.value)query.set('q',search.value);
    if(sort.value==='az')query.set('sort','az');
    if(location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+(query.size?'?'+query:'')+location.hash);
  }

  // Eventos vinculados após a montagem da vitrine. Os cartões navegam por links HTML.
  search.oninput=sort.onchange=update;
  document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{selected=produtos.find(p=>p.id===b.dataset.id);update();});
  document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>gallery(previews,+b.dataset.page));
  startCarousel(media);
  $('#ask').onclick=()=>request('Catalog request',selected);
  update();
}

// 07 · Ficha única de produto. Exemplo de acesso: produto.html?id=4seal-s.
function product(p){
  const back='<a class="back" href="index.html#products">← All models</a>';
  if (!p) {
    document.title = 'Product not found | Synergy Global Energy';
    main.innerHTML = back + '<h1>Product not found</h1>';
    return;
  }
  document.title=title(p)+' | Synergy Global Energy';

  // Mostra a página técnica somente quando o PDF e a numeração estiverem definidos.
  main.innerHTML=back+`<section class="detail"><div class="panel">
    <button id="zoom" aria-label="Enlarge image">${photo(p)}</button>
    <div class="thumbs">${p.fotos.map((src,i)=>`<button data-photo="${i}">${photo(p,i)}</button>`).join('')}</div></div>
    <div><small class="eyebrow">${p.tipo}</small><h1>${title(p)}</h1><p>${p.descricao}</p>${features(p)}
    ${config.pdf && Number.isInteger(p.pagina) && p.pagina > 0
      ? `<a href="${pdf(p.pagina)}" target="_blank" rel="noopener">Technical data · PDF, page ${p.pagina} ↗</a>`
      : config.pdf ? `<a href="${config.pdf}" target="_blank" rel="noopener">View catalog (PDF) ↗</a>` : ''}
    <div class="actions"><button class="cta" id="ask">Request a catalog</button><button id="budget">Request a quote</button></div></div></section>
    <h2>Other models</h2><div class="grid">${produtos.filter(x=>x!==p).slice(0,3).map(card).join('')}</div>`;

  // A miniatura selecionada também determina qual foto abre ao ampliar.
  let index=0;
  document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>{index=+b.dataset.photo;$('#zoom').innerHTML=photo(p,index);});
  $('#zoom').onclick=()=>gallery(p.fotos.map(src=>({src,label:title(p)})),index);
  $('#ask').onclick=()=>request('Catalog request',p);
  $('#budget').onclick=$('#quote').onclick;
}
// Entrada única. O atributo data-detail seleciona a ficha do produto.
if (document.body.dataset.page === 'about') {
  loadStory();
} else if (document.body.dataset.page === 'contact') {
  setupContact();
} else if (detail) {
  product(current);
} else {
  listing();
  // Compatibilidade com âncoras compartilhadas antes da tradução.
  const anchors = {produtos:'products', catalogo:'catalog', midias:'media'};
  const hash = location.hash.slice(1);
  const target = Object.hasOwn(anchors, hash) ? anchors[hash] : hash;
  if (['products', 'catalog', 'media'].includes(target)) {
    document.getElementById(target)?.scrollIntoView();
  }
}
