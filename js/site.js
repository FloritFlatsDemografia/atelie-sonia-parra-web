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
let visiveis = OBRAS;

salasEl.innerHTML = window.SALAS.map(s => {
  const q = s.id === 'todas' ? OBRAS.length : OBRAS.filter(o => o.s === s.id).length;
  return `<button role="tab" data-sala="${s.id}" aria-selected="${s.id === atual}">${s.nome}<sup>${q}</sup></button>`;
}).join('');

function montar() {
  visiveis = atual === 'todas' ? OBRAS : OBRAS.filter(o => o.s === atual);
  mural.innerHTML = visiveis.map((o, i) => `
    <figure class="peca">
      <button type="button" data-i="${i}" aria-label="Ampliar ${o.t}">
        <img src="img/${o.f}-sm.webp" alt="${o.t}" loading="lazy" decoding="async">
      </button>
      <figcaption><b>${o.t}</b><small>Nº ${pad(o.n)}</small></figcaption>
    </figure>`).join('');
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
