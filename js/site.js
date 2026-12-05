// Número do WhatsApp do ateliê, só dígitos com DDI 55 (ex.: '5543999999999').
// Enquanto estiver vazio, os botões levam ao Instagram.
const WHATSAPP = '';

const IG = 'https://www.instagram.com/ateliesoniaparra/';
const wa = texto => WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
  : IG;

const pad = n => String(n).padStart(2, '0');
const OBRAS = window.OBRAS.map((o, i) => ({ ...o, n: i + 1, s: window.slug(o.id) }));

const salasEl = document.querySelector('.salas');
const parede = document.querySelector('.parede');
const contagem = document.querySelector('.contagem');
let atual = 'todas';
let visiveis = OBRAS;

function montarSalas() {
  salasEl.innerHTML = window.SALAS.map(s => {
    const qtd = s.id === 'todas' ? OBRAS.length : OBRAS.filter(o => o.sala === s.id).length;
    return `<button role="tab" data-sala="${s.id}" aria-selected="${s.id === atual}">${s.nome}<sup>${qtd}</sup></button>`;
  }).join('');
}

function montarParede() {
  visiveis = atual === 'todas' ? OBRAS : OBRAS.filter(o => o.sala === atual);
  parede.innerHTML = visiveis.map((o, i) => `
    <figure class="obra" style="--d:${(i % 6) * 40}ms">
      <button type="button" data-i="${i}" aria-label="Ver ${o.titulo}">
        <img src="img/${o.s}-sm.webp" alt="${o.titulo}" loading="lazy" decoding="async">
      </button>
      <figcaption class="etiqueta">
        <small>Nº ${pad(o.n)}</small>
        <b>${o.titulo}</b>
        <span>${o.material}</span>
      </figcaption>
    </figure>`).join('');
  const nome = window.SALAS.find(s => s.id === atual).nome;
  contagem.textContent = atual === 'todas'
    ? `${visiveis.length} obras em exposição`
    : `${nome}: ${visiveis.length} ${visiveis.length === 1 ? 'obra' : 'obras'}`;
}

salasEl.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  atual = b.dataset.sala;
  salasEl.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x === b));
  montarParede();
});

// Visualização ampliada
const dlg = document.querySelector('.sala-obra');
const dImg = dlg.querySelector('img');
const dCap = dlg.querySelector('figcaption');
let idx = 0;

function mostrar(i) {
  idx = (i + visiveis.length) % visiveis.length;
  const o = visiveis[idx];
  dImg.src = `img/${o.s}.webp`;
  dImg.alt = o.titulo;
  dCap.querySelector('small').textContent = `Nº ${pad(o.n)}`;
  dCap.querySelector('b').textContent = o.titulo;
  dCap.querySelector('span').textContent = o.material;
  const a = dCap.querySelector('a');
  a.href = wa(`Olá, Sônia! Vi no site a peça Nº ${pad(o.n)} – ${o.titulo} e gostaria de encomendar.`);
  a.textContent = WHATSAPP ? 'Pedir pelo WhatsApp' : 'Pedir pelo Instagram';
}

parede.addEventListener('click', e => {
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

// Faixa "No corpo"
document.querySelector('.faixa').innerHTML = window.EM_USO
  .map(c => `<img src="img/${window.slug(c)}-sm.webp" alt="Peça do ateliê em uso" loading="lazy">`).join('');

// Botões gerais de contato
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = wa('Olá, Sônia! Vim pelo site do ateliê.');
  a.target = '_blank'; a.rel = 'noopener';
  if (!WHATSAPP) a.textContent = 'Falar com o ateliê no Instagram';
});

document.getElementById('ano').textContent = new Date().getFullYear();
montarSalas();
montarParede();
