// Número do WhatsApp do ateliê, só dígitos com DDI 55 (ex.: '5543999999999').
// Enquanto estiver vazio, os botões levam ao Instagram.
const WHATSAPP = '554391415067'; // +55 43 9141-5067 (Sônia)

const IG = 'https://www.instagram.com/ateliesoniaparra/';
const wa = texto => WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}` : IG;
const pad = n => String(n).padStart(3, '0');
const SITE = 'https://floritflatsdemografia.github.io/atelie-sonia-parra-web/';
const msgPeca = o => o.s === 'corpo'
  ? `Olá, Sônia! Gostei das peças que a modelo usa na foto Nº ${pad(o.n)} do site. Pode me passar valores e disponibilidade?\n${SITE}#p${pad(o.n)}`
  : `Olá, Sônia! Quero encomendar a peça Nº ${pad(o.n)} – ${o.t}. Pode me passar valor e prazo?\n${SITE}#p${pad(o.n)}`;
const ICONE_WA = '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"/></svg>';

const OBRAS = window.OBRAS.map((o, i) => ({ ...o, n: i + 1, f: window.slug(o.id) }));

// Etiquetas para os filtros (pensadas em quem chega para comprar)
const DOURADO = new Set('DgPogWukTHt Df28iASo-zN DfKb-YSER6l DO8-f4JEdRo DFiSUZ_xpJB DFiSlCiRq5J C2nvDUEReso C2ixcRdN5e5 C2ixZmINlhD DfcilFIEamh DJh5ry0RzES Dgd_70xIFZo DQWdoxhkZf8 DQWdhFrEQ_g DQWda00kX0S DMMEXSwR9W3 DH_wdmMxDHo DH9ovmRxH_S DH9lT30xMHT DHelQ1sRykh DHef-DoRPpM DFlFUIBxqyY DFfMmbhR-yD DDAH_qeRDxy DC906rlRFZA DBZx9FERKYi DBXBg_JxhTL DBNHL7cREQ7 DAg-97_R2zm DAf31hHRiNp DAb83JfR7fh DAlw-5ERJ2e C-3gy5ZRYDj C-z7TiGRUlt C-xJHgtxUR5 C6G_6DIgDEf C4tox_9xMyb C3IwyV5xaC_ C2iyPybt7vl C2iyNnlNkHv C2iyDDMNapf C2iyAptNxIb Cw2JXMMulM5 DJBsX_NxwOS Cv8hdRnNhu7 DgIPsRcx3kp'.split(' '));
const PEROLAS = new Set('Df28iASo-zN DQWdoxhkZf8 DAlw-5ERJ2e C-3gy5ZRYDj C2iyPybt7vl C2iyAptNxIb Dgd_70xIFZo DDAG11-Rfqw CaXaYQOuzCa Cv8hdRnNhu7 DQWda00kX0S'.split(' '));
const PEDRAS = new Set('C6G_6DIgDEf CrHVp6AuGMV'.split(' '));
const PERSONAL = new Set('Dgd_70xIFZo DQWdoxhkZf8 C2iyAptNxIb C-z7TiGRUlt DJh55zlR6jg DMIVndVRjgE DCCTnH3R20S DCCwi8sRRBM'.split(' '));
const MOTIVOS = [
  ['coracao', 'Coração', /cora[cç][aã]o/i],
  ['estrela', 'Estrela', /estrela(?!-do-mar)/i],
  ['natureza', 'Flores e folhas', /flor|folha|rosa|borboleta|p[aá]ssaro|andorinha|costela|pl[aá]tano|org[aâ]nic|bichinho|macaquinho/i],
  ['mar', 'Mar', /concha|b[uú]zio|cavalo|estrela-do-mar|caracol|baleia|sereia|onda|rio/i],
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
const GRUPOS = [
  ['Motivo', MOTIVOS.map(([id, nome]) => [id, nome])],
  ['Tom', [['prata', 'Só alumínio'], ['dourado', 'Alumínio e dourado']]],
  ['Detalhes', [['perolas', 'Com pérolas'], ['pedras', 'Com pedras'], ['personal', 'Personalizável']]]
];
const ativos = new Set();
let termo = '';
const NOME = Object.fromEntries(window.SALAS.map(s => [s.id, s.nome]));

const salasEl = document.querySelector('.salas');
const mural = document.querySelector('.mural');
const contagem = document.querySelector('.contagem');
let atual = 'todas';
let visiveis = [];

salasEl.innerHTML = window.SALAS.map(s => {
  const q = s.id === 'todas' ? OBRAS.length : OBRAS.filter(o => o.s === s.id).length;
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

const peca = o => `
    <figure class="peca">
      <button type="button" data-i="${visiveis.push(o) - 1}" aria-label="Ampliar ${o.t}">
        <img src="img/${o.f}-sm.webp" alt="${o.t}" loading="lazy" decoding="async">
      </button>
      <figcaption><b>${o.t}</b><small>Nº ${pad(o.n)}</small></figcaption>
      <a class="pedir" href="${wa(msgPeca(o))}" target="_blank" rel="noopener">${ICONE_WA}Pedir esta peça</a>
    </figure>`;
const modelo = o => `
    <figure class="peca modelo">
      <button type="button" data-i="${visiveis.push(o) - 1}" aria-label="Ampliar foto de modelo">
        <img src="img/${o.f}-sm.webp" alt="Peças do ateliê em uso" loading="lazy" decoding="async">
      </button>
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
  if (atual !== 'todas' && o.s !== atual) return false;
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
  document.querySelector('.filtros-ativos').textContent = ativos.size ? ` (${ativos.size})` : '';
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

function desenhar() {
  visiveis = [];
  mural.className = 'mural grade';
  mural.innerHTML = celulas.slice(0, limite).map(([o, tipo]) => tipo === 'modelo' ? modelo(o) : peca(o)).join('');
  const total = celulas.length, falta = Math.max(0, total - limite);
  document.querySelector('.vazio').hidden = total > 0;
  contagem.innerHTML = filtrandoAgora() ? `<strong>${total}</strong> ${total === 1 ? 'peça encontrada' : 'peças encontradas'}` : `<strong>${total}</strong> fotos`;
  const mais = document.querySelector('.ver-mais');
  mais.hidden = falta === 0;
  mais.textContent = `Ver mais peças (${falta})`;
}

document.querySelector('.ver-mais').addEventListener('click', () => {
  const primeira = mural.children.length;
  limite += LOTE;
  desenhar();
  const alvo = mural.children[primeira]?.querySelector('button');
  if (alvo) alvo.focus({ preventScroll: true });
});

salasEl.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  atual = b.dataset.sala;
  salasEl.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x === b));
  montar();
});

// Vista ampliada
const dlg = document.querySelector('.vista');
const dImg = dlg.querySelector('img');
const cap = dlg.querySelector('figcaption');
let idx = 0;

function mostrar(i) {
  idx = (i + visiveis.length) % visiveis.length;
  const o = visiveis[idx];
  dImg.src = `img/${o.f}.webp`;
  dImg.alt = o.t;
  cap.querySelector('small').textContent = `Nº ${pad(o.n)}  ·  ${NOME[o.s]}`;
  cap.querySelector('b').textContent = o.t;
  cap.querySelector('span').textContent = o.m;
  const a = cap.querySelector('a');
  a.href = wa(msgPeca(o));
  a.innerHTML = ICONE_WA + (o.s === 'corpo' ? 'Quero este look' : 'Pedir pelo WhatsApp');
  history.replaceState(history.state, '', '#p' + pad(o.n));
}

mural.addEventListener('click', e => {
  const b = e.target.closest('button[data-i]');
  if (!b) return;
  mostrar(+b.dataset.i);
  history.pushState({ vista: 1 }, '', location.href);
  dlg.showModal();
});
dlg.querySelector('.fechar').onclick = () => dlg.close();
dlg.querySelector('.ant').onclick = () => mostrar(idx - 1);
dlg.querySelector('.prox').onclick = () => mostrar(idx + 1);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.querySelector('.fechar').onclick(); });
dlg.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') mostrar(idx - 1);
  if (e.key === 'ArrowRight') mostrar(idx + 1);
});
let x0 = null;
dlg.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
dlg.addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) mostrar(idx + (dx < 0 ? 1 : -1));
  x0 = null;
});

document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = wa('Olá, Sônia! Vim pelo site do ateliê e gostaria de encomendar uma peça.');
  a.target = '_blank'; a.rel = 'noopener';
});

document.getElementById('ano').textContent = new Date().getFullYear();
montar();

// Link direto para uma peça (#p012) abre a vista ampliada
function abrirDoLink() {
  const m = location.hash.match(/^#p(\d{3})$/); if (!m) return;
  const o = OBRAS[+m[1] - 1]; if (!o) return;
  let i = visiveis.indexOf(o); if (i < 0) i = visiveis.push(o) - 1;
  mostrar(i); dlg.showModal();
}
dlg.addEventListener('close', () => { if (/^#p\d{3}$/.test(location.hash)) history.replaceState(null, '', location.pathname); });
abrirDoLink();

// Botão flutuante só aparece depois da abertura (lá já há botões de pedido)
const flut = document.querySelector('.wa-flutuante');
new IntersectionObserver(([e]) => flut.classList.toggle('escondido', e.isIntersecting), { threshold: .25 })
  .observe(document.querySelector('.abertura'));

// Para presentear
const PRESENTE = ['C2iyAptNxIb', 'C-z7TiGRUlt', 'DCCwi8sRRBM', 'C2iybu2tHyD', 'DMIVndVRjgE', 'DgPogWukTHt'];
document.querySelector('.presente-pecas').innerHTML = PRESENTE.map(id => {
  const o = OBRAS.find(x => x.id === id); if (!o) return '';
  const msg = `Olá, Sônia! Quero a peça Nº ${pad(o.n)} – ${o.t} para presente. Pode me ajudar?\n${SITE}#p${pad(o.n)}`;
  return `<a class="presente-peca" href="${wa(msg)}" target="_blank" rel="noopener">
    <span class="foto"><img src="img/${o.f}.webp" alt="${o.t}" loading="lazy"><em>Pedir para presente</em></span><span class="nome">${o.t}</span></a>`;
}).join('');
document.querySelector('[data-presente]').href = wa('Olá, Sônia! Quero uma peça do ateliê para dar de presente. Pode me ajudar a escolher?');
document.querySelector('[data-presente]').target = '_blank';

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

// Intro: some ao terminar ou com um toque
const intro = document.getElementById('intro');
if (intro && !document.documentElement.classList.contains('sem-intro')) {
  const fecha = () => intro.classList.add('fim');
  intro.addEventListener('animationend', e => { if (e.animationName === 'abre') fecha(); });
  intro.addEventListener('click', fecha);
  setTimeout(fecha, 2600);
}

