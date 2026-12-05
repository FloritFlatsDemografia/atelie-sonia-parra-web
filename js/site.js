// Número do WhatsApp do ateliê, só dígitos com DDI 55 (ex.: '5543999999999').
// Enquanto estiver vazio, os botões levam ao Instagram.
const WHATSAPP = '';

const IG = 'https://www.instagram.com/ateliesoniaparra/';
const wa = texto => WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}` : IG;
const pad = n => String(n).padStart(3, '0');

const OBRAS = window.OBRAS.map((o, i) => ({ ...o, n: i + 1, f: window.slug(o.id) }));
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
const modelo = (o, lado) => `
    <figure class="modelo ${lado}">
      <button type="button" data-i="${visiveis.push(o) - 1}" aria-label="Ampliar foto de modelo">
        <img src="img/${o.f}.webp" alt="Peças do ateliê em uso" loading="lazy" decoding="async">
      </button>
    </figure>`;

function montar() {
  visiveis = [];
  if (atual !== 'todas') {
    const lista = OBRAS.filter(o => o.s === atual);
    mural.className = 'mural';
    mural.innerHTML = lista.map(peca).join('');
  } else {
    // Colunas laterais: modelos. Centro: peças, começando pela que a modelo ao lado usa.
    mural.className = 'mural salao';
    const porId = Object.fromEntries(OBRAS.map(o => [o.id, o]));
    const modelos = OBRAS.filter(o => o.s === 'corpo');
    const usadas = new Set();
    let resto = OBRAS.filter(o => o.s !== 'corpo');
    const tirar = id => { const o = porId[id]; if (!o || usadas.has(id)) return null; usadas.add(id); return o; };
    let html = '';
    for (let i = 0; i + 1 < modelos.length; i += 2) {
      const esq = modelos[i], dir = modelos[i + 1];
      const pe = tirar(PAR[esq.id]), pd = tirar(PAR[dir.id]);
      const livres = resto.filter(o => !usadas.has(o.id) && o !== pe && o !== pd);
      const centro = [pe, pd].filter(Boolean);
      while (centro.length < 6 && livres.length) { const o = livres.shift(); usadas.add(o.id); centro.push(o); }
      // ordem visual: esquerda-topo = peça da modelo esquerda, direita-topo = peça da modelo direita
      const ordem = pe && pd ? [pe, pd, ...centro.slice(2)] : centro;
      html += `<div class="faixa-salao">${modelo(esq, 'esq')}${ordem.map((o, k) => peca(o).replace('class="peca"', `class="peca ${k % 2 ? 'cb' : 'ca'}"`)).join('')}${modelo(dir, 'dir')}</div>`;
    }
    const sobra = modelos.length % 2 ? [modelos[modelos.length - 1]] : [];
    const restantes = [...sobra, ...resto.filter(o => !usadas.has(o.id))];
    html += `<div class="mural-resto">${restantes.map(peca).join('')}</div>`;
    mural.innerHTML = html;
  }
  contagem.textContent = `${visiveis.length} ${visiveis.length === 1 ? 'foto' : 'fotos'}`;
}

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
