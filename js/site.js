// Número do WhatsApp do ateliê, só dígitos com DDI 55 (ex.: '5543999999999').
// Enquanto estiver vazio, os botões levam ao Instagram.
const WHATSAPP = '';

const IG = 'https://www.instagram.com/ateliesoniaparra/';
const wa = texto => WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}` : IG;
const pad = n => String(n).padStart(3, '0');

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
    </figure>`;
const modelo = o => `
    <figure class="peca modelo">
      <button type="button" data-i="${visiveis.push(o) - 1}" aria-label="Ampliar foto de modelo">
        <img src="img/${o.f}-sm.webp" alt="Peças do ateliê em uso" loading="lazy" decoding="async">
      </button>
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

function desenhar() {
  visiveis = [];
  mural.className = 'mural grade';
  mural.innerHTML = celulas.slice(0, limite).map(([o, tipo]) => tipo === 'modelo' ? modelo(o) : peca(o)).join('');
  const total = celulas.length, falta = Math.max(0, total - limite);
  document.querySelector('.vazio').hidden = total > 0;
  contagem.textContent = `${total} ${total === 1 ? 'foto' : 'fotos'}`;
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
  a.href = wa(`Olá, Sônia! Vi no site a peça Nº ${pad(o.n)} (${o.t}) e gostaria de saber mais.`);
  a.textContent = WHATSAPP ? 'Pedir pelo WhatsApp' : 'Pedir pelo Instagram';
}

mural.addEventListener('click', e => {
  const b = e.target.closest('button[data-i]');
  if (!b) return;
  mostrar(+b.dataset.i);
  dlg.showModal();
});
dlg.querySelector('.fechar').onclick = () => dlg.close();
dlg.querySelector('.ant').onclick = () => mostrar(idx - 1);
dlg.querySelector('.prox').onclick = () => mostrar(idx + 1);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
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

// Faixa "No corpo": as melhores fotos de modelos
const VITRINE = ['C1pUy_JAPUK', 'C15LOfxx3_Y', 'C1hxSO5xKMy', 'DVHZluYkVGv', 'DU8h9NnEVtz', 'CxtXlg3xpAZ', 'C1nXXYBx4oP', 'DSGWRT3kVpf', 'Cw-qu5rgMhx'];
document.querySelector('.faixa').innerHTML = VITRINE
  .map(c => `<img src="img/${window.slug(c)}-sm.webp" alt="Peças do ateliê em uso" loading="lazy">`).join('');

document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = wa('Olá, Sônia! Vim pelo site do ateliê.');
  a.target = '_blank'; a.rel = 'noopener';
});

document.getElementById('ano').textContent = new Date().getFullYear();
montar();
