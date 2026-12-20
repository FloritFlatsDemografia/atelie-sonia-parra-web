// Número do WhatsApp do ateliê, só dígitos com DDI 55 (ex.: '5543999999999').
// Enquanto estiver vazio, os botões levam ao Instagram.
const WHATSAPP = '554391415067'; // WhatsApp registrado sem o 9; para ligar: +55 43 99141-5067

const IG = 'https://www.instagram.com/ateliesoniaparra/';
const wa = texto => WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}` : IG;
const pad = n => String(n).padStart(3, '0');
const SITE = 'https://ateliesoniaparra.com.br/';
// Mensagens para a Sônia: saudação, pergunta, lista com ➡️ nome e link, despedida
const linhaPeca = o => `➡️ ${o.s === 'corpo' ? `Look da foto Nº ${pad(o.n)}` : `${o.t} (Nº ${pad(o.n)})`}\n${SITE}#p${pad(o.n)}`;
const montarMsg = (pergunta, itens) => `Olá, Sônia! Tudo bem? 😊\n${pergunta}\n\n${itens.map(linhaPeca).join('\n\n')}\n\nAgradeço desde já!`;
const precoDe = o => {
  const t = o.t.toLowerCase();
  if (o.s === 'pulseiras') return /pulseira/.test(t) ? 'R$ 120' : 'a partir de R$ 185';
  if (o.s === 'aneis') return /cer[aâ]mica/.test(t) ? 'a partir de R$ 120' : 'a partir de R$ 85';
  return { brincos: 'a partir de R$ 120', colares: 'a partir de R$ 165', sacra: 'a partir de R$ 198', ceramica: 'a partir de R$ 85' }[o.s] || '';
};
const msgPeca = o => montarMsg(o.s === 'corpo'
  ? 'Gostei das peças que a modelo usa nesta foto. Quais são e quanto custam?'
  : 'Tenho interesse nesta peça. Pode me passar o valor e o prazo?', [o]);
const ICONE_WA = '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"/></svg>';

// Fotos: marcam-se como carregadas para entrarem com fundido
const marcar = r => r.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth) i.classList.add('ok'); });
document.addEventListener('load', e => { if (e.target.tagName === 'IMG') e.target.classList.add('ok'); }, true);
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.classList.add('ok'); }, true);

// Aparição suave das fotos ao rolar (só um leve esmaecer e subir alguns pixels)
const CALMO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const obsRevela = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visto'); obsRevela.unobserve(e.target); }
}), { rootMargin: '0px 0px -6% 0px' }) : null;
const revelar = els => {
  if (CALMO || !obsRevela) return;
  els.forEach((el, i) => { el.classList.add('revela'); el.style.setProperty('--d', i % 4); obsRevela.observe(el); });
};

const OBRAS = window.OBRAS.map((o, i) => ({ ...o, n: i + 1, f: window.slug(o.id) })).filter(o => !o.oculta); // n fixo: peças ocultas não mudam a numeração
const PORN = n => OBRAS.find(o => o.n === n);

// Etiquetas para os filtros (pensadas em quem chega para comprar)
const DOURADO = new Set('DgPogWukTHt Df28iASo-zN DfKb-YSER6l DO8-f4JEdRo DFiSUZ_xpJB DFiSlCiRq5J C2nvDUEReso C2ixcRdN5e5 C2ixZmINlhD DfcilFIEamh DJh5ry0RzES Dgd_70xIFZo DQWdoxhkZf8 DQWdhFrEQ_g DQWda00kX0S DMMEXSwR9W3 DH_wdmMxDHo DH9ovmRxH_S DH9lT30xMHT DHelQ1sRykh DHef-DoRPpM DFlFUIBxqyY DFfMmbhR-yD DDAH_qeRDxy DC906rlRFZA DBZx9FERKYi DBXBg_JxhTL DBNHL7cREQ7 DAg-97_R2zm DAf31hHRiNp DAb83JfR7fh DAlw-5ERJ2e C-3gy5ZRYDj C-z7TiGRUlt C-xJHgtxUR5 C6G_6DIgDEf C4tox_9xMyb C3IwyV5xaC_ C2iyPybt7vl C2iyNnlNkHv C2iyDDMNapf C2iyAptNxIb Cw2JXMMulM5 DJBsX_NxwOS Cv8hdRnNhu7 DgIPsRcx3kp'.split(' '));
const PEROLAS = new Set('Df28iASo-zN DQWdoxhkZf8 DAlw-5ERJ2e C-3gy5ZRYDj C2iyPybt7vl C2iyAptNxIb Dgd_70xIFZo DDAG11-Rfqw CaXaYQOuzCa Cv8hdRnNhu7 DQWda00kX0S'.split(' '));
const PEDRAS = new Set('C6G_6DIgDEf CrHVp6AuGMV'.split(' '));
const PERSONAL = new Set('Dgd_70xIFZo DQWdoxhkZf8 C2iyAptNxIb C-z7TiGRUlt DJh55zlR6jg DMIVndVRjgE DCCTnH3R20S DCCwi8sRRBM'.split(' '));
const MOTIVOS = [
  ['coracao', 'Coração', /cora[cç][aã]o/i],
  ['estrela', 'Estrela', /estrela(?!-do-mar)/i],
  ['natureza', 'Flores e folhas', /flor|folha|rosa|borboleta|p[aá]ssaro|andorinha|costela|pl[aá]tano|org[aâ]nic|bichinho|macaquinho/i],
  ['mar', 'Mar', /concha|alga|b[uú]zio|cavalo|estrela-do-mar|caracol|baleia|sereia|onda|rio/i],
  ['fe', 'Fé', /anjo|divino|aparecida|nossa senhora|s[aã]o bento|perp[eé]tuo|f[eé] e amor|gratid[aã]o/i],
  ['geo', 'Formas geométricas', /quadrad|hex[aá]gono|hept[aá]gono|fatia|leque|arco|c[ií]rculo|elo|[oó]rbita|disco|aro|janela|gota|lua|meia-lua|sinete|frestas|escultura|esfera|liso|largos|torcid/i],
  ['letras', 'Letras e frases', /inicial|amor|frase|gravad|gratid[aã]o|f[eé] e amor/i]
];
const sem = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
OBRAS.forEach(o => {
  o.tags = new Set();
  MOTIVOS.forEach(([id, , re]) => { if (re.test(o.t) || (id === 'fe' && o.s === 'sacra')) o.tags.add(id); });
  if (DOURADO.has(o.id)) o.tags.add('dourado'); else if (o.s !== 'ceramica' && o.s !== 'corpo') o.tags.add('prata');
  if (PEROLAS.has(o.id) || /p[eé]rola/i.test(o.t)) o.tags.add('perolas');
  if (PEDRAS.has(o.id)) o.tags.add('pedras');
  if (PERSONAL.has(o.id)) o.tags.add('personal');
  o.busca = sem([o.t, o.m, o.s, ...[...o.tags].map(t => (MOTIVOS.find(m => m[0] === t) || [, t])[1])].join(' '));
});
// Novidades: a data sai do próprio código do post do Instagram; as peças mais recentes ganham etiqueta
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const dataDoPost = id => { let n = 0n; for (const c of id.slice(0, 11)) n = n * 64n + BigInt(B64.indexOf(c)); return Number(n >> 23n) + 1314220021721; };
OBRAS.forEach(o => { o.d = dataDoPost(o.id); });
const NOVAS = OBRAS.filter(o => o.s !== 'corpo').sort((a, b) => b.d - a.d)
  .filter((o, i, l) => i < 10 && o.d > l[0].d - 45 * 864e5);
NOVAS.forEach(o => { o.nova = true; o.busca += ' novidade nova lancamento'; });
window.SALAS.splice(1, 0, { id: 'novas', nome: 'Novidades' });
const GRUPOS = [
  ['Motivo', MOTIVOS.map(([id, nome]) => [id, nome])],
  ['Tom', [['prata', 'Só alumínio'], ['dourado', 'Alumínio e dourado']]],
  ['Detalhes', [['perolas', 'Com pérolas'], ['pedras', 'Com pedras'], ['personal', 'Personalizável']]]
];
const ativos = new Set();
let termo = '';
const NOME = Object.fromEntries(window.SALAS.map(s => [s.id, s.nome]));

// Minha seleção (favoritos), guardada neste navegador
const favs = new Set((() => { try { return JSON.parse(localStorage.getItem('selecao') || '[]'); } catch (e) { return []; } })());
const salvarFavs = () => { try { localStorage.setItem('selecao', JSON.stringify([...favs])); } catch (e) {} };

const salasEl = document.querySelector('.salas');
const mural = document.querySelector('.mural');
const contagem = document.querySelector('.contagem');
let atual = 'todas';
let verTudo = false; // sem filtro, a galeria abre pelas coleções
let visiveis = [];

salasEl.innerHTML = window.SALAS.map(s => {
  const q = s.id === 'todas' ? OBRAS.length : s.id === 'novas' ? NOVAS.length : OBRAS.filter(o => o.s === s.id).length;
  return `<button role="tab" data-sala="${s.id}" aria-selected="${s.id === atual}">${s.nome}<sup>${q}</sup></button>`;
}).join('');

// Modelo -> peça que ela está usando (para ficarem lado a lado na galeria)
const PAR = {
  DSGWRT3kVpf: 'C4tox_9xMyb', C1nXXYBx4oP: 'C2iyPybt7vl', C1hxaXGRp0_: 'C2iyNnlNkHv', C15LOfxx3_Y: 'C3IwyV5xaC_',
  C1pUy_JAPUK: 'C2ns6z6x1LE', C1hxSO5xKMy: 'C2ixd6tN5Lu', CxtX4h8xo4f: 'C3Fb5vHgxeO', CxtXhBNRWoG: 'C2oBUeCtLb5',
  CxYDSQ4gtHA: 'DCRNSk5RfX5', 'Cw-qy24gfi0': 'DAg-97_R2zm', 'Cw-qxCJgY9z': 'C2ixfqPtest', 'Cw-qstogs30': 'C_BUaqgxzJA',
  Cw8li2fx7H5: 'C-5QzX5RG4R', CVYyYIBAXP_: 'CZpIoeaOIRb', CVYyVWsAFBW: 'DCRNbPVxr6Y', CVYyTTIgXyP: 'C2nsqH1x3ZA',
  DgAgOPUBsDT: 'Dgd_70xIFZo', 'DXZanJNkZD-': 'DQWdhFrEQ_g', 'DVHT7x0kb-g': 'Cv8hdRnNhu7', DVHTpndkcMj: 'DAlw-5ERJ2e',
  DU8h9NnEVtz: 'DH9yMljRKsr', DU8h0LtkQaY: 'DQWda00kX0S', DSGWnDwkXR7: 'DFiSUZ_xpJB', DSGWWJNkWLS: 'C2s7MGgRqRy',
  DSGWCockaKZ: 'C2nvDUEReso', 'DR-wJAGkSjb': 'DfTHgU8I7Vl', 'DR-wCvSkV-x': 'DCFGgXaxgQq', DfsmnIso3oq: 'DgSoZJ5EZAQ',
  DVHT_AUkbq0: 'DgPogWukTHt', CxtXlg3xpAZ: 'C2s6r8uxDyt', 'Cw-qu5rgMhx': 'DH9lT30xMHT'
};

// Peça -> foto de modelo usando a peça (aparece ao passar o mouse)
const MODELO_DE = Object.fromEntries(Object.entries(PAR).map(([m, p]) => [p, m]));
const coracao = o => `<button type="button" class="fav" data-id="${o.id}" aria-pressed="${favs.has(o.id)}" aria-label="Guardar ${o.t} na minha seleção"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C6 16.4 3 13.3 3 9.6 3 6.9 5.1 5 7.6 5c1.8 0 3.4 1 4.4 2.6C13 6 14.6 5 16.4 5 18.9 5 21 6.9 21 9.6c0 3.7-3 6.8-9 10.9Z"/></svg></button>`;
const peca = o => `
    <figure class="peca">
      <button type="button" data-i="${visiveis.push(o) - 1}" aria-label="Ampliar ${o.t}"${MODELO_DE[o.id] ? ' class="tem-corpo"' : ''}>
        <img src="img/${o.f}-sm.webp" alt="${o.t}" loading="lazy" decoding="async">${MODELO_DE[o.id] ? `<img class="no-corpo" data-src="img/${window.slug(MODELO_DE[o.id])}-sm.webp" alt=""><span class="no-corpo-tag">No corpo</span>` : ''}
      </button>${coracao(o)}${o.nova ? '<span class="nova-tag">Novidade</span>' : ''}
      <figcaption><b>${o.t}</b><small>Nº ${pad(o.n)}</small>${precoDe(o) ? `<em class="preco">${precoDe(o)}</em>` : ''}</figcaption>
      <a class="pedir" href="${wa(msgPeca(o))}" target="_blank" rel="noopener">${ICONE_WA}Encomendar</a>
    </figure>`;
const modelo = o => `
    <figure class="peca modelo">
      <button type="button" data-i="${visiveis.push(o) - 1}" aria-label="Ampliar foto de modelo">
        <img src="img/${o.f}-sm.webp" alt="Peças do ateliê em uso" loading="lazy" decoding="async">
      </button>${coracao(o)}
      <a class="pedir pedir-look" href="${wa(msgPeca(o))}" target="_blank" rel="noopener">${ICONE_WA}Quero este look</a>
    </figure>`;

const grupos = document.querySelector('.filtros-grupos');
grupos.innerHTML = GRUPOS.map(([titulo, ops]) => `
  <fieldset><legend>${titulo}</legend>${ops.map(([id, nome]) =>
    `<button type="button" class="chip" data-tag="${id}" aria-pressed="false">${nome}<sup>${OBRAS.filter(o => o.tags.has(id)).length}</sup></button>`).join('')}</fieldset>`).join('');
grupos.addEventListener('click', e => {
  const b = e.target.closest('[data-tag]'); if (!b) return;
  const t = b.dataset.tag;
  ativos.has(t) ? ativos.delete(t) : ativos.add(t);
  b.setAttribute('aria-pressed', ativos.has(t));
  montar();
});
document.getElementById('busca').addEventListener('input', e => { termo = sem(e.target.value.trim()); montar(); });
document.querySelector('.limpar').addEventListener('click', () => {
  ativos.clear(); termo = ''; document.getElementById('busca').value = '';
  grupos.querySelectorAll('[data-tag]').forEach(b => b.setAttribute('aria-pressed', 'false'));
  atual = 'todas'; salasEl.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x.dataset.sala === 'todas'));
  montar();
});
const passa = o => {
  if (atual === 'novas' ? !o.nova : (atual !== 'todas' && o.s !== atual)) return false;
  if (termo && !termo.split(/\s+/).every(p => o.busca.includes(p))) return false;
  // dentro do mesmo grupo vale qualquer um; entre grupos, todos
  return GRUPOS.every(([, ops]) => { const sel = ops.map(x => x[0]).filter(x => ativos.has(x)); return !sel.length || sel.some(x => o.tags.has(x)); });
};

const LOTE = 100;
let limite = LOTE;
let celulas = [];

function montar(manter) {
  if (!manter) limite = LOTE;
  const filtrando = termo || ativos.size;
  document.querySelectorAll('.filtros-ativos').forEach(x => x.textContent = ativos.size ? ` (${ativos.size})` : '');
  celulas = [];
  if (atual !== 'todas' || filtrando) {
    OBRAS.filter(o => passa(o) && (atual === 'corpo' || o.s !== 'corpo')).forEach(o => celulas.push([o, 'peca']));
  } else {
    // Cada linha: modelo | peça que ela usa | peça que a outra usa | modelo
    const porId = Object.fromEntries(OBRAS.map(o => [o.id, o]));
    const modelos = OBRAS.filter(o => o.s === 'corpo');
    const usadas = new Set();
    const pecas = OBRAS.filter(o => o.s !== 'corpo');
    const tirar = id => { const o = porId[id]; if (!o || usadas.has(id)) return null; usadas.add(id); return o; };
    const proxima = () => { const o = pecas.find(x => !usadas.has(x.id) && !Object.values(PAR).includes(x.id)) || pecas.find(x => !usadas.has(x.id)); if (o) usadas.add(o.id); return o; };
    for (let i = 0; i + 1 < modelos.length; i += 2) {
      const esq = modelos[i], dir = modelos[i + 1];
      const pe = tirar(PAR[esq.id]) || proxima();
      const pd = tirar(PAR[dir.id]) || proxima();
      celulas.push([esq, 'modelo'], [pe, 'peca'], [pd, 'peca'], [dir, 'modelo']);
    }
    if (modelos.length % 2) celulas.push([modelos[modelos.length - 1], 'modelo']);
    pecas.filter(o => !usadas.has(o.id)).forEach(o => celulas.push([o, 'peca']));
  }
  desenhar();
}

const filtrandoAgora = () => atual !== 'todas' || termo || ativos.size;
document.querySelector('.contagem-total').textContent = `${OBRAS.length} fotos`;

// Entrada por coleções: uma "porta" por tipo de peça
const PRECO = { brincos: 120, colares: 165, pulseiras: 120, aneis: 85, sacra: 198, ceramica: 85 };
const PORTAS = [['brincos', 'DgIPsRcx3kp'], ['colares', 'DgPogWukTHt'], ['aneis', 'DDAICaQxVJS'], ['pulseiras', 'DgSoZJ5EZAQ'], ['sacra', 'DI7E_juRqAa'], ['ceramica', 'DfcilFIEamh']];
const portasEl = document.querySelector('.portas');
portasEl.innerHTML = `<div class="portas-grade">${PORTAS.map(([sala, id]) => {
  const q = OBRAS.filter(o => o.s === sala).length;
  return `<button type="button" class="porta" data-sala="${sala}"><img src="${sala === 'aneis' ? 'img/capa-aneis.webp?v=2' : `img/${window.slug(id)}.webp`}" alt="" loading="lazy" decoding="async">
    <span><b>${NOME[sala]}</b><small>${PRECO[sala] ? `a partir de R$ ${PRECO[sala]} · ` : ''}${q} ${q === 1 ? 'peça' : 'peças'}</small></span></button>`;
}).join('')}</div>
  <button type="button" class="ver-tudo">Ver todas as ${OBRAS.length} fotos do ateliê</button>`;
// Faixa "Acabou de sair do ateliê": desliza no celular, abre a peça na vista
const novasEl = document.querySelector('.novas');
novasEl.innerHTML = `<div class="novas-cab"><h3>Acabou de sair do ateliê</h3><button type="button" class="novas-todas">Ver novidades</button></div>
  <div class="novas-trilho">${NOVAS.map((o, i) => `<button type="button" class="nova" data-n="${i}"><img src="img/${o.f}-sm.webp" alt="" loading="lazy" decoding="async"><span class="nova-tag">Novidade</span><b>${o.t}</b></button>`).join('')}</div>`;
novasEl.addEventListener('click', e => {
  if (e.target.closest('.novas-todas')) return escolherSala('novas');
  const b = e.target.closest('.nova'); if (!b) return;
  visiveis = NOVAS.slice(); mostrar(+b.dataset.n);
  history.pushState({ vista: 1 }, '', location.href); dlg.showModal();
});
// Novidades em carrossel no computador: ao passar o cursor, a faixa anda sozinha em laço;
// para sobre uma peça (que se destaca) e tem setas para avançar ou voltar.
(() => {
  const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const trilho = novasEl.querySelector('.novas-trilho');
  if (!fino || !trilho || NOVAS.length < 4) return;
  const caixa = document.createElement('div');
  caixa.className = 'novas-carrossel';
  trilho.before(caixa); caixa.append(trilho);
  const seta = (cls, rot, d) => `<button type="button" class="novas-seta ${cls}" aria-label="${rot}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></button>`;
  caixa.insertAdjacentHTML('beforeend', seta('ant', 'Novidades anteriores', 'M15 5l-7 7 7 7') + seta('prox', 'Mais novidades', 'M9 5l7 7-7 7'));
  // cópias para o laço sem fim (escondidas dos leitores de tela e do teclado)
  [...trilho.children].forEach(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1; trilho.append(k); });
  const metade = () => trilho.scrollWidth / 2;
  const passo = () => (trilho.querySelector('.nova')?.getBoundingClientRect().width || 200) + 16;
  let vel = 0, alvo = 0, raf = 0, parado = false, pos = 0;
  const laco = () => {
    vel += (alvo - vel) * 0.06;
    if (Math.abs(vel) > 0.01) {
      pos += vel; if (pos >= metade()) pos -= metade(); if (pos < 0) pos += metade();
      trilho.scrollLeft = pos;
    }
    raf = (alvo || Math.abs(vel) > 0.01) ? requestAnimationFrame(laco) : 0;
  };
  const anda = v => { alvo = v; if (!raf) raf = requestAnimationFrame(laco); };
  // velocidade conforme o cursor: no meio anda devagar (e para sobre uma peça);
  // perto da borda direita acelera para a frente, perto da esquerda volta depressa
  let dentro = false;
  const reger = e => {
    if (calmo) return;
    const r = caixa.getBoundingClientRect(), t = ((e.clientX - r.left) / r.width) * 2 - 1;
    if (e.target.closest('.novas-seta')) return anda(0);
    const borda = Math.abs(t) > 0.5;
    if (borda) { const k = (Math.abs(t) - 0.5) / 0.5; anda(Math.sign(t) * (1.5 + k * k * 12)); }
    else anda(e.target.closest('.nova') ? 0 : 0.85);
  };
  caixa.addEventListener('mouseenter', e => { if (calmo) return; dentro = true; pos = trilho.scrollLeft; trilho.classList.add('auto'); reger(e); });
  caixa.addEventListener('mousemove', e => { if (dentro) reger(e); });
  caixa.addEventListener('mouseleave', () => { dentro = false; anda(0); setTimeout(() => { if (!alvo) trilho.classList.remove('auto'); }, 700); });
  caixa.addEventListener('click', e => {
    const b = e.target.closest('.novas-seta'); if (!b) return;
    dentro = false; setTimeout(() => { dentro = caixa.matches(':hover'); }, 700);
    const d = b.classList.contains('prox') ? 1 : -1;
    anda(0); cancelAnimationFrame(raf); raf = 0; vel = 0;
    pos = trilho.scrollLeft + d * passo();
    if (pos >= metade()) { trilho.scrollLeft -= metade(); pos -= metade(); }
    if (pos < 0) { trilho.scrollLeft += metade(); pos += metade(); }
    trilho.scrollTo({ left: pos, behavior: calmo ? 'auto' : 'smooth' });
    setTimeout(() => { pos = trilho.scrollLeft; }, 650);
  });
})();
const escolherSala = sala => {
  atual = sala; verTudo = sala === 'todas';
  salasEl.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x.dataset.sala === atual));
  montar();
  document.querySelector('.buscador').scrollIntoView({ behavior: 'smooth', block: 'start' });
};
portasEl.addEventListener('click', e => {
  const p = e.target.closest('.porta'); if (p) return escolherSala(p.dataset.sala);
  if (e.target.closest('.ver-tudo')) escolherSala('todas');
});

function desenhar() {
  const portas = atual === 'todas' && !termo && !ativos.size && !verTudo;
  portasEl.hidden = !portas; novasEl.hidden = !portas;
  mural.hidden = portas; contagem.hidden = portas;
  if (portas) { visiveis = []; mural.innerHTML = ''; document.querySelector('.vazio').hidden = true; return; }
  visiveis = [];
  mural.className = 'mural grade';
  mural.innerHTML = celulas.slice(0, limite).map(([o, tipo]) => tipo === 'modelo' ? modelo(o) : peca(o)).join('');
  [...mural.children].slice(0, 12).forEach((el, i) => el.style.setProperty('--i', i));
  mural.classList.remove('entra'); void mural.offsetWidth; mural.classList.add('entra');
  revelar([...mural.children].slice(12));
  marcar(mural);
  const total = celulas.length;
  document.querySelector('.vazio').hidden = total > 0;
  contagem.innerHTML = filtrandoAgora() ? `<strong>${total}</strong> ${total === 1 ? 'peça encontrada' : 'peças encontradas'}` : `<strong>${total}</strong> fotos`;
}

mural.addEventListener('pointerover', e => {
  const b = e.target.closest('.tem-corpo'); if (!b) return;
  const im = b.querySelector('.no-corpo'); if (im && !im.src) im.src = im.dataset.src;
});

// Carga contínua: ao chegar perto do fim do mural, acrescenta o próximo lote sem botão
function carregarMais() {
  if (mural.hidden || limite >= celulas.length) return;
  const de = limite; limite += LOTE;
  const tmp = document.createElement('div');
  tmp.innerHTML = celulas.slice(de, limite).map(([o, tipo]) => tipo === 'modelo' ? modelo(o) : peca(o)).join('');
  const novos = [...tmp.children];
  novos.forEach(el => mural.appendChild(el));
  revelar(novos);
  marcar(mural);
}
new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) carregarMais(); }, { rootMargin: '0px 0px 900px 0px' })
  .observe(document.querySelector('.mais-wrap'));

salasEl.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  atual = b.dataset.sala;
  verTudo = true;
  salasEl.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x === b));
  montar();
});

// Vista ampliada
const dlg = document.querySelector('.vista');
const dImg = dlg.querySelector('.lupa img');
const cap = dlg.querySelector('figcaption');
let idx = 0;

function mostrar(i, direto) {
  idx = (i + visiveis.length) % visiveis.length;
  const o = visiveis[idx];
  const novo = `img/${o.f}.webp`;
  historias();
  if (direto || !dImg.getAttribute('src') || !dlg.open) dImg.src = novo;
  else if (!dImg.src.endsWith(novo)) {
    dImg.classList.add('trocando');
    setTimeout(() => { dImg.src = novo; const fim = () => dImg.classList.remove('trocando'); dImg.complete ? fim() : dImg.addEventListener('load', fim, { once: true }); }, 180);
  }
  dImg.alt = o.t;
  cap.querySelector('small').textContent = `Nº ${pad(o.n)}  ·  ${NOME[o.s]}`;
  cap.querySelector('b').textContent = o.t;
  cap.querySelector('span').textContent = o.m + (precoDe(o) ? '  ·  ' + precoDe(o) : '');
  const a = cap.querySelector('a');
  a.href = wa(msgPeca(o));
  a.innerHTML = ICONE_WA + (o.s === 'corpo' ? 'Quero este look' : 'Encomendar pelo WhatsApp');
  history.replaceState(history.state, '', '#p' + pad(o.n));
  const f = cap.querySelector('.fav');
  f.dataset.id = o.id; f.setAttribute('aria-pressed', favs.has(o.id));
  parecidas(o);
}

// Peças parecidas: mesmo tipo e mais etiquetas em comum
function parecidas(o) {
  const base = o.s === 'corpo' ? OBRAS.find(x => x.id === PAR[o.id]) : o;
  const lista = OBRAS.filter(x => x !== o && x.s !== 'corpo' && x !== base)
    .map(x => [x, (base && x.s === base.s ? 3 : 0) + (base ? [...x.tags].filter(t => base.tags.has(t)).length * 2 : 0) - Math.abs(x.n - o.n) / 400])
    .sort((a, b) => b[1] - a[1]).slice(0, 6).map(([x]) => x);
  if (base && o.s === 'corpo') lista.unshift(base), lista.pop();
  dlg.querySelector('.parecidas-fila').innerHTML = lista.map(x =>
    `<button type="button" data-n="${x.n}" aria-label="Ver ${x.t}"><img src="img/${x.f}-sm.webp" alt="" loading="lazy"></button>`).join('');
}
dlg.querySelector('.parecidas-fila').addEventListener('click', e => {
  const b = e.target.closest('[data-n]'); if (!b) return;
  const o = PORN(+b.dataset.n);
  let i = visiveis.indexOf(o); if (i < 0) i = visiveis.push(o) - 1;
  mostrar(i);
});



const toque = matchMedia('(hover: none)');
let espera = null, esperaEl = null;
const abrirVista = i => { mostrar(i); history.pushState({ vista: 1 }, '', location.href); dlg.showModal(); };
mural.addEventListener('click', e => {
  const b = e.target.closest('button[data-i]');
  if (!b) return;
  if (!toque.matches) return abrirVista(+b.dataset.i);
  // no celular: um toque abre, dois toques guardam na seleção
  if (espera && esperaEl === b) { clearTimeout(espera); espera = null; return guardarComCoracao(visiveis[+b.dataset.i].id, b); }
  clearTimeout(espera); esperaEl = b;
  espera = setTimeout(() => { espera = null; abrirVista(+b.dataset.i); }, 260);
});
dlg.querySelector('.fechar').onclick = () => dlg.close();
dlg.querySelector('.ant').onclick = () => mostrar(idx - 1);
dlg.querySelector('.prox').onclick = () => mostrar(idx + 1);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.querySelector('.fechar').onclick(); });
dlg.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') mostrar(idx - 1);
  if (e.key === 'ArrowRight') mostrar(idx + 1);
});
// Celular, estilo stories: a foto acompanha o dedo; para o lado troca, para baixo fecha; toque duplo guarda
const histEl = dlg.querySelector('.historias');
function historias() {
  const n = visiveis.length;
  histEl.innerHTML = n <= 24 ? visiveis.map((_, k) => `<i class="${k < idx ? 'vista-ja' : k === idx ? 'vista-agora' : ''}"></i>`).join('') : `<i class="vista-fio"><b style="width:${(idx + 1) / n * 100}%"></b></i>`;
}
const lupa = dlg.querySelector('.lupa');
const semMov = matchMedia('(prefers-reduced-motion: reduce)');
let t0 = null, eixo = null, dx = 0, dy = 0, ultimoToque = 0;
lupa.addEventListener('touchstart', e => {
  if (e.touches.length !== 1) { t0 = null; return; }
  t0 = { x: e.touches[0].clientX, y: e.touches[0].clientY }; eixo = null; dx = dy = 0;
  dImg.style.transition = 'none';
}, { passive: true });
lupa.addEventListener('touchmove', e => {
  if (!t0) return;
  dx = e.touches[0].clientX - t0.x; dy = e.touches[0].clientY - t0.y;
  if (!eixo && Math.hypot(dx, dy) > 10) eixo = Math.abs(dx) > Math.abs(dy) ? 'x' : (dy > 0 ? 'y' : 'nada');
  if (eixo === 'x') dImg.style.transform = `translateX(${dx}px) rotate(${dx / 60}deg)`;
  if (eixo === 'y') { dImg.style.transform = `translateY(${dy}px) scale(${Math.max(.8, 1 - dy / 1200)})`; dlg.style.setProperty('--puxa', Math.max(.35, 1 - dy / 500)); }
  if (eixo === 'x' || eixo === 'y') e.preventDefault();
}, { passive: false });
lupa.addEventListener('touchend', e => {
  if (!t0) return;
  const solta = (t = '.3s') => { dImg.style.transition = `transform ${t} var(--curva)`; dImg.style.transform = ''; dlg.style.removeProperty('--puxa'); };
  if (eixo === 'x' && Math.abs(dx) > 60) {
    const lado = dx < 0 ? 1 : -1, w = innerWidth;
    dImg.style.transition = 'transform .18s ease-in'; dImg.style.transform = `translateX(${-lado * w}px)`;
    setTimeout(() => {
      dImg.style.transition = 'none'; dImg.style.transform = `translateX(${lado * w}px)`;
      mostrar(idx + lado, true); void dImg.offsetWidth; solta('.32s');
    }, semMov.matches ? 0 : 180);
  } else if (eixo === 'y' && dy > 110) {
    dlg.querySelector('.fechar').onclick();
    setTimeout(() => { dImg.style.transform = ''; dlg.style.removeProperty('--puxa'); }, 250);
  } else solta();
  if (!eixo) { // toque simples: dois seguidos guardam a peça
    const agora = Date.now();
    if (agora - ultimoToque < 320) { guardarComCoracao(visiveis[idx].id, lupa); ultimoToque = 0; } else ultimoToque = agora;
  }
  t0 = null;
});
lupa.addEventListener('dblclick', () => guardarComCoracao(visiveis[idx].id, lupa));

// Coração que estoura no centro, como no Instagram
function guardarComCoracao(id, alvo) {
  if (!favs.has(id)) { favs.add(id); salvarFavs(); atualizarSelecao(); barra.classList.remove('pulsa'); void barra.offsetWidth; barra.classList.add('pulsa'); }
  const c = document.createElement('span');
  c.className = 'estalo'; c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 20.5C6 16.4 3 13.3 3 9.6 3 6.9 5.1 5 7.6 5c1.8 0 3.4 1 4.4 2.6C13 6 14.6 5 16.4 5 18.9 5 21 6.9 21 9.6c0 3.7-3 6.8-9 10.9Z"/></svg>';
  alvo.appendChild(c);
  c.addEventListener('animationend', () => c.remove());
  setTimeout(() => c.remove(), 1200);
}

document.querySelectorAll('[data-frete]').forEach(a => { a.href = wa('Olá, Sônia! Quanto fica o frete para o meu CEP? '); a.target = '_blank'; a.rel = 'noopener'; });
document.querySelectorAll('[data-ideia]').forEach(a => { a.href = wa('Olá, Sônia! Tenho uma ideia de peça e queria saber se você faz. '); a.target = '_blank'; a.rel = 'noopener'; });

// Rodapé: seis peças que levam ao Instagram
document.querySelector('.rodape-fotos').innerHTML = ['DgSoZJ5EZAQ', 'C15LOfxx3_Y', 'DgIPsRcx3kp', 'C--Ah3sxaFW', 'Dgd_70xIFZo', 'DfcilFIEamh']
  .map(id => `<img src="img/${window.slug(id)}-sm.webp" alt="" loading="lazy">`).join('') + '<span>Ver mais no Instagram</span>';

document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = wa('Olá, Sônia! Vim pelo site do ateliê e gostaria de encomendar uma peça.');
  a.target = '_blank'; a.rel = 'noopener';
});

document.getElementById('ano').textContent = new Date().getFullYear();

// Botão "Mais filtros" ao lado do teste (computador): abre e fecha o painel de filtros
(() => {
  const btn = document.querySelector('.filtros-abrir'), det = document.querySelector('.filtros');
  if (!btn || !det) return;
  btn.addEventListener('click', () => { det.open = !det.open; });
  det.addEventListener('toggle', () => btn.setAttribute('aria-expanded', det.open));
})();
// Fotos que aparecem com suavidade fora da galeria
revelar([...document.querySelectorAll('.porta, .presente-peca, .rodape-fotos img, .passos li')]);
montar();

// Link direto para uma peça (#p012) abre a vista ampliada
function abrirDoLink() {
  const m = location.hash.match(/^#p(\d{3})$/); if (!m) return;
  const o = PORN(+m[1]); if (!o) return;
  let i = visiveis.indexOf(o); if (i < 0) i = visiveis.push(o) - 1;
  mostrar(i); dlg.showModal();
}
dlg.addEventListener('close', () => { if (/^#p\d{3}$/.test(location.hash)) history.replaceState(null, '', location.pathname); });
abrirDoLink();

// Link direto para uma sala da galeria (#sala-sacra, #sala-brincos…), usado nos anúncios
(() => {
  const m = location.hash.match(/^#sala-([a-z]+)$/); if (!m) return;
  if (!SALAS.some(s => s.id === m[1])) return;
  escolherSala(m[1]);
})();

// Botão flutuante só aparece depois da abertura (lá já há botões de pedido)
const flut = document.querySelector('.wa-flutuante');
new IntersectionObserver(([e]) => flut.classList.toggle('escondido', e.isIntersecting), { threshold: .25 })
  .observe(document.querySelector('.abertura'));

// Para presentear
const PRESENTE = ['C2iyAptNxIb', 'C-z7TiGRUlt', 'DCCwi8sRRBM', 'C2iybu2tHyD', 'DMIVndVRjgE', 'DgPogWukTHt'];
document.querySelector('.presente-pecas').innerHTML = PRESENTE.map(id => {
  const o = OBRAS.find(x => x.id === id); if (!o) return '';
  return `<a class="presente-peca" href="#p${pad(o.n)}" data-n="${o.n}">
    <span class="foto"><img src="img/${o.f}.webp" alt="${o.t}" loading="lazy"></span><span class="nome">${o.t}</span><em>Embrulhar para presente <span aria-hidden="true">→</span></em></a>`;
}).join('');

// ---------- Embrulhar para presente: caixa que se abre + cartão ----------
const gDlg = document.querySelector('.embrulho');
let gPeca = null;
function embrulhar(o) {
  gPeca = o;
  const im = gDlg.querySelector('.caixa-joia');
  im.src = o ? `img/${o.f}-sm.webp` : 'img/' + window.slug('DgPogWukTHt') + '-sm.webp';
  gDlg.querySelector('.embrulho-peca').textContent = o ? `Nº ${pad(o.n)} · ${o.t}` : 'A Sônia ajuda você a escolher a peça';
  gDlg.classList.remove('aberta'); void gDlg.offsetWidth;
  gDlg.showModal();
  setTimeout(() => gDlg.classList.add('aberta'), 60);
  cartao();
}
function cartao() {
  const v = n => gDlg.querySelector(`[name="${n}"]`).value.trim();
  gDlg.querySelector('.cartao-para').textContent = v('para') ? `Para ${v('para')}` : 'Para alguém especial';
  gDlg.querySelector('.cartao-msg').textContent = v('msg') || 'Escreva aqui a sua mensagem…';
  gDlg.querySelector('.cartao-de').textContent = v('de') ? `Com carinho, ${v('de')}` : '';
  const linhas = [gPeca ? `Olá, Sônia! Quero dar de presente a peça Nº ${pad(gPeca.n)} – ${gPeca.t}.` : 'Olá, Sônia! Quero uma peça do ateliê para dar de presente. Pode me ajudar a escolher?'];
  if (v('para') || v('msg') || v('de')) {
    linhas.push('', 'Gostaria de incluir um cartão, se for possível:');
    if (v('para')) linhas.push(`Para: ${v('para')}`);
    if (v('msg')) linhas.push(`Mensagem: ${v('msg')}`);
    if (v('de')) linhas.push(`De: ${v('de')}`);
  }
  if (gPeca) linhas.push('', `${SITE}#p${pad(gPeca.n)}`);
  gDlg.querySelector('.embrulho-enviar').href = wa(linhas.join('\n'));
}
gDlg.addEventListener('input', cartao);
gDlg.querySelector('.fechar').addEventListener('click', () => gDlg.close());
gDlg.addEventListener('click', e => { if (e.target === gDlg) gDlg.close(); });
document.querySelector('.presente-pecas').addEventListener('click', e => {
  const a = e.target.closest('[data-n]'); if (!a) return;
  e.preventDefault(); embrulhar(PORN(+a.dataset.n));
});
document.querySelector('[data-presente]').addEventListener('click', e => { e.preventDefault(); embrulhar(null); });

// Guia de aro: no padrão brasileiro o número do aro ≈ volta do dedo em mm − 40
const aroIn = document.getElementById('aro-mm'), aroOut = document.querySelector('.aro-res b'), aroPedir = document.querySelector('.aro-pedir');
const calcAro = () => {
  const mm = parseFloat(String(aroIn.value).replace(',', '.'));
  const ok = mm >= 40 && mm <= 80;
  const n = ok ? Math.round(mm - 40) : null;
  aroOut.textContent = ok ? n : '—';
  aroPedir.href = wa(ok ? `Olá, Sônia! Medi meu dedo: ${mm} mm, aro ${n}. Quero encomendar um anel.` : 'Olá, Sônia! Quero encomendar um anel e preciso de ajuda com o tamanho.');
};
aroIn.addEventListener('input', calcAro); calcAro();

// Botão "voltar" do celular fecha a foto ampliada em vez de sair do site
window.addEventListener('popstate', () => { if (dlg.open) dlg.close(); });
dlg.addEventListener('cancel', e => { if (history.state && history.state.vista) { e.preventDefault(); history.back(); } });
dlg.querySelector('.fechar').onclick = () => { if (history.state && history.state.vista) history.back(); else dlg.close(); };

// Intro: as linhas se desenham, a pedra vira alumínio e voa até o logo do menu enquanto o telão sobe
const intro = document.getElementById('intro');
if (intro && !document.documentElement.classList.contains('sem-intro')) {
  let feita = false;
  const fecha = () => {
    if (feita) return; feita = true;
    document.documentElement.classList.add('intro-feita');
    intro.classList.add('fim');
  };
  const sai = () => {
    if (feita) return;
    const pedra = intro.querySelector('.intro-sp');
    const alvo = document.querySelector('.marca-sp');
    intro.classList.add('sai');
    if (pedra && alvo && pedra.animate) {
      const a = pedra.getBoundingClientRect(), b = alvo.getBoundingClientRect();
      const dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
      const k = b.width / a.width;
      pedra.animate([{ transform: 'translate(-50%,-50%)' }, { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${k})` }],
        { duration: 550, easing: 'cubic-bezier(.7,0,.25,1)', fill: 'forwards' }).onfinish = fecha;
    }
    setTimeout(fecha, 700);
  };
  setTimeout(sai, 1850);
  intro.addEventListener('click', fecha);
}


// ---------- Minha seleção ----------
const barra = document.querySelector('.selecao');
const sDlg = document.querySelector('.selecao-dlg');
function atualizarSelecao() {
  barra.hidden = favs.size === 0;
  barra.querySelector('b').textContent = favs.size;
  barra.querySelector('.sel-longo').textContent = `${favs.size} ${favs.size === 1 ? 'peça' : 'peças'} na sua seleção`;
  document.body.classList.toggle('com-selecao', favs.size > 0);
  document.querySelectorAll('.fav[data-id]').forEach(f => f.setAttribute('aria-pressed', favs.has(f.dataset.id)));
  const itens = OBRAS.filter(o => favs.has(o.id));
  sDlg.querySelector('.selecao-lista').innerHTML = itens.length ? itens.map(o => `
    <li><img src="img/${o.f}-sm.webp" alt=""><span><b>${o.t}</b><small>Nº ${pad(o.n)}</small></span>
      <button type="button" class="tirar" data-id="${o.id}" aria-label="Tirar ${o.t} da seleção">×</button></li>`).join('')
    : '<li class="selecao-vazia">Toque no coração das peças para guardá-las aqui.</li>';
  const msg = itens.length === 1 ? msgPeca(itens[0]) : montarMsg('Quanto ficariam estas peças?', itens);
  sDlg.querySelector('.selecao-enviar').href = wa(msg);
  barra.querySelector('.sel-enviar').href = wa(msg);
}
document.addEventListener('click', e => {
  const f = e.target.closest('.fav[data-id]');
  if (f) {
    const id = f.dataset.id;
    favs.has(id) ? favs.delete(id) : favs.add(id);
    salvarFavs(); atualizarSelecao();
    if (favs.has(id)) { barra.classList.remove('pulsa'); void barra.offsetWidth; barra.classList.add('pulsa'); }
    return;
  }
  const t = e.target.closest('.tirar');
  if (t) { favs.delete(t.dataset.id); salvarFavs(); atualizarSelecao(); }
});
barra.querySelector('button').addEventListener('click', () => sDlg.showModal());
sDlg.querySelector('.fechar').addEventListener('click', () => sDlg.close());
sDlg.addEventListener('click', e => { if (e.target === sDlg) sDlg.close(); });
sDlg.querySelector('.selecao-limpar').addEventListener('click', () => { favs.clear(); salvarFavs(); atualizarSelecao(); sDlg.close(); });
atualizarSelecao();

// Quem volta com peças guardadas recebe um lembrete discreto (uma vez por visita)
(() => {
  let ja = false; try { ja = sessionStorage.getItem('lembrete'); sessionStorage.setItem('lembrete', '1'); } catch (e) {}
  if (ja || !favs.size) return;
  const n = favs.size, aviso = document.querySelector('.lembrete');
  aviso.querySelector('.lembrete-txt').textContent = `Você separou ${n} ${n === 1 ? 'peça' : 'peças'} da última vez.`;
  setTimeout(() => { aviso.hidden = false; setTimeout(() => aviso.hidden = true, 12000); }, 3500);
  aviso.querySelector('.lembrete-ver').onclick = () => { aviso.hidden = true; sDlg.showModal(); };
  aviso.querySelector('.lembrete-x').onclick = () => { aviso.hidden = true; };
})();

// ---------- Encontre a sua peça em 3 perguntas ----------
const qDlg = document.querySelector('.quiz');
const PERGUNTAS = [
  ['É para você ou para presentear?', [['mim', 'Para mim'], ['presente', 'Para presentear']]],
  ['Que tipo de peça?', [['brincos', 'Brincos'], ['colares', 'Colar'], ['aneis', 'Anel'], ['pulseiras', 'Bracelete'], ['todas', 'Surpreenda-me']]],
  ['Qual tom combina mais?', [['prata', 'Só alumínio'], ['dourado', 'Alumínio e dourado'], ['tanto', 'Tanto faz']]]
];
let resp = [];
function passo() {
  const corpo = qDlg.querySelector('.quiz-corpo');
  corpo.classList.remove('passo-novo'); void corpo.offsetWidth; corpo.classList.add('passo-novo');
  if (resp.length < PERGUNTAS.length) {
    const [titulo, ops] = PERGUNTAS[resp.length];
    corpo.innerHTML = `<p class="quiz-passo">Pergunta ${resp.length + 1} de ${PERGUNTAS.length}</p><h3>${titulo}</h3>
      <div class="quiz-ops">${ops.map(([v, t]) => `<button type="button" data-v="${v}">${t}</button>`).join('')}</div>`;
    return;
  }
  const [quem, tipo, tom] = resp;
  const ok = (o, relaxa) => o.s !== 'corpo' && o.s !== 'objetos' && (relaxa > 1 || tipo === 'todas' || o.s === tipo) && (relaxa > 0 || tom === 'tanto' || o.tags.has(tom));
  let lista = [];
  for (let r = 0; r < 3 && lista.length < 6; r++) lista = OBRAS.filter(o => ok(o, r));
  const nota = o => (quem === 'presente' ? ['personal', 'coracao', 'letras'].filter(t => o.tags.has(t)).length * 3 : 0) + (o.tags.has('perolas') ? 1 : 0) - o.n / 500;
  lista = lista.sort((a, b) => nota(b) - nota(a)).slice(0, 6);
  corpo.innerHTML = `<p class="quiz-passo">Nossa sugestão</p><h3>${quem === 'presente' ? 'Peças que fazem um lindo presente' : 'Peças que combinam com você'}</h3>
    <div class="quiz-res">${lista.map(o => `<figure class="peca"><button type="button" data-n="${o.n}" aria-label="Ver ${o.t}"><img src="img/${o.f}-sm.webp" alt="${o.t}"></button>${coracao(o)}<figcaption><b>${o.t}</b></figcaption></figure>`).join('')}</div>
    <div class="quiz-fim"><button type="button" class="botao botao-ouro quiz-galeria">Ver todas na galeria</button><button type="button" class="quiz-refazer">Refazer</button></div>`;
}
document.querySelector('.quiz-abrir').addEventListener('click', () => { resp = []; passo(); qDlg.showModal(); });
qDlg.querySelector('.fechar').addEventListener('click', () => qDlg.close());
qDlg.addEventListener('click', e => {
  if (e.target === qDlg) return qDlg.close();
  const op = e.target.closest('[data-v]'); if (op) { resp.push(op.dataset.v); return passo(); }
  if (e.target.closest('.quiz-refazer')) { resp = []; return passo(); }
  const ver = e.target.closest('.quiz-res [data-n]');
  if (ver) {
    const o = PORN(+ver.dataset.n); qDlg.close();
    let i = visiveis.indexOf(o); if (i < 0) i = visiveis.push(o) - 1;
    mostrar(i); history.pushState({ vista: 1 }, '', location.href); dlg.showModal(); return;
  }
  if (e.target.closest('.quiz-galeria')) {
    const [, tipo, tom] = resp;
    atual = tipo; verTudo = true; salasEl.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x.dataset.sala === atual));
    ativos.clear(); if (tom !== 'tanto') ativos.add(tom);
    grupos.querySelectorAll('[data-tag]').forEach(b => b.setAttribute('aria-pressed', ativos.has(b.dataset.tag)));
    montar(); qDlg.close();
    mural.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// Títulos caligráficos: escrevem-se quando entram na tela
document.documentElement.classList.add('js');
// (observa o bloco pai: o próprio título está recortado e não contaria como visível)
const vistos = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.querySelector('.escrito').classList.add('visto'); vistos.unobserve(e.target); } }), { threshold: .3 });
document.querySelectorAll('.escrito').forEach(t => vistos.observe(t.parentElement));

// Topo encolhe ao rolar e marca a seção em que se está
const topo = document.querySelector('.topo');
addEventListener('scroll', () => topo.classList.toggle('rolado', scrollY > 40), { passive: true });
const links = [...document.querySelectorAll('.topo-esq a, .nav-movel a')];
const secoes = [...new Set(links.map(a => a.getAttribute('href')))].map(h => document.querySelector(h)).filter(Boolean);
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const id = '#' + e.target.id;
  links.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === id));
  const ativo = document.querySelector(`.nav-movel a[href="${id}"]`);
  if (ativo && getComputedStyle(ativo.parentElement).display !== 'none') ativo.parentElement.scrollTo({ left: ativo.offsetLeft - 16, behavior: 'smooth' });
}), { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach(s => io.observe(s));
marcar(document);

// Do desenho à joia: lente que mostra a foto real do colar onde o mouse (ou o dedo) passa
(() => {
  const sec = document.querySelector('#bancada'), fig = sec && sec.querySelector('.bancada-arte'), foto = fig && fig.querySelector('.colar-foto');
  if (!foto) return;
  const mover = e => {
    const r = fig.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) { sec.classList.remove('lente'); return; }
    sec.classList.add('lente');
    foto.style.setProperty('--x', x + 'px'); foto.style.setProperty('--y', y + 'px');
    fig.style.setProperty('--lx', x + 'px'); fig.style.setProperty('--ly', y + 'px');
  };
  sec.addEventListener('pointermove', mover);
  sec.addEventListener('pointerdown', mover);
  sec.addEventListener('pointerleave', () => sec.classList.remove('lente'));
  sec.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(() => sec.classList.remove('lente'), 1200); });
})();
