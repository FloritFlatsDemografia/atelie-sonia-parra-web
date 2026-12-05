// Catálogo do Ateliê Sônia Parra.
// Para adicionar uma peça: coloque a foto em img/<id>.webp e img/<id>-sm.webp e acrescente uma linha aqui.
// sala: aneis | brincos | colares | pulseiras | sacra | ceramica | objetos
window.SALAS = [
  { id: 'todas',     nome: 'Todas as obras' },
  { id: 'brincos',   nome: 'Brincos' },
  { id: 'colares',   nome: 'Colares' },
  { id: 'pulseiras', nome: 'Braceletes' },
  { id: 'aneis',     nome: 'Anéis' },
  { id: 'sacra',     nome: 'Arte sacra' },
  { id: 'ceramica',  nome: 'Cerâmica' },
  { id: 'objetos',   nome: 'Objetos' }
];

window.OBRAS = [
  // Brincos
  { id: 'C2nswtLxI1p', titulo: 'Brincos Fatia',          sala: 'brincos',   material: 'Alumínio escovado' },
  { id: 'C2ixq-ENntz', titulo: 'Brincos Meia-lua',       sala: 'brincos',   material: 'Alumínio polido e envelhecido' },
  { id: 'C2ntUnux0nH', titulo: 'Brincos Lua cheia',      sala: 'brincos',   material: 'Alumínio polido e escovado' },
  { id: 'C2ns6z6x1LE', titulo: 'Brincos Quadrado',       sala: 'brincos',   material: 'Alumínio polido' },
  { id: 'C2ixoubtZnQ', titulo: 'Brincos Flor',           sala: 'brincos',   material: 'Alumínio fundido, dois tamanhos' },
  { id: 'C2ixd6tN5Lu', titulo: 'Brincos Folha',          sala: 'brincos',   material: 'Alumínio polido, gancho' },
  { id: 'C2ixcRdN5e5', titulo: 'Brincos Arco',           sala: 'brincos',   material: 'Alumínio polido e tarraxa dourada' },
  { id: 'C2ixZmINlhD', titulo: 'Brincos Leque',          sala: 'brincos',   material: 'Alumínio riscado e tarraxa dourada' },
  { id: 'DfTHgU8I7Vl', titulo: 'Brincos Gota',           sala: 'brincos',   material: 'Alumínio polido' },

  // Colares
  { id: 'DCRNbPVxr6Y', titulo: 'Choker Costela-de-adão', sala: 'colares',   material: 'Alumínio fundido e aro rígido' },
  { id: 'DCRNSk5RfX5', titulo: 'Choker Folha',           sala: 'colares',   material: 'Alumínio fundido e aro rígido' },
  { id: 'DCPDWp8RHMh', titulo: 'Choker Estrela',         sala: 'colares',   material: 'Alumínio e aro rígido' },
  { id: 'DMKnF8cg0xH', titulo: 'Choker Mandala',         sala: 'colares',   material: 'Alumínio rendado e aro rígido' },
  { id: 'DFiSviLxXX3', titulo: 'Choker Gota',            sala: 'colares',   material: 'Alumínio polido' },
  { id: 'DFiSlCiRq5J', titulo: 'Choker Argolas', sala: 'colares', material: 'Aro de alumínio e argolas douradas' },
  { id: 'C2nvDUEReso', titulo: 'Colar duplo Mandala', sala: 'colares', material: 'Alumínio estampado e corrente dourada' },
  { id: 'DgPogWukTHt', titulo: 'Colar Coração',          sala: 'colares',   material: 'Pingente de alumínio e corrente dourada' },
  { id: 'DfKb-YSER6l', titulo: 'Colar Círculos',         sala: 'colares',   material: 'Argolas de alumínio e corrente dourada' },
  { id: 'DO8-f4JEdRo', titulo: 'Colar Elo',              sala: 'colares',   material: 'Alumínio e corrente dourada' },
  { id: 'Df28iASo-zN', titulo: 'Colares com pérolas',    sala: 'colares',   material: 'Correntes e pérolas' },
  { id: 'DFlFqAfxRVH', titulo: 'Colar Flor',             sala: 'colares',   material: 'Alumínio e cordão' },
  { id: 'DFlFduHR9ug', titulo: 'Colares Coração',        sala: 'colares',   material: 'Alumínio e corrente' },
  { id: 'DFiSUZ_xpJB', titulo: 'Correntes com pingentes', sala: 'colares',  material: 'Alumínio, correntes prateadas e douradas' },

  // Braceletes
  { id: 'DgSoZJ5EZAQ', titulo: 'Bracelete Quadrado',     sala: 'pulseiras', material: 'Alumínio maciço polido' },
  { id: 'C2s7MGgRqRy', titulo: 'Bracelete Coração',      sala: 'pulseiras', material: 'Alumínio polido' },
  { id: 'C2s65nHxIBM', titulo: 'Bracelete Cauda de baleia', sala: 'pulseiras', material: 'Alumínio polido' },
  { id: 'C2s6XjZxyCD', titulo: 'Bracelete Folha',        sala: 'pulseiras', material: 'Alumínio polido' },
  { id: 'C2nu4JeRaBt', titulo: 'Braceletes Esfera',      sala: 'pulseiras', material: 'Alumínio fundido' },
  { id: 'DCFGgXaxgQq', titulo: 'Braceletes martelados',  sala: 'pulseiras', material: 'Alumínio martelado à mão' },
  { id: 'DCCwi8sRRBM', titulo: 'Bracelete Gratidão',     sala: 'pulseiras', material: 'Alumínio gravado' },
  { id: 'DCCkZ7RxR3W', titulo: 'Bracelete Infinito',     sala: 'pulseiras', material: 'Alumínio polido' },
  { id: 'DJh55zlR6jg', titulo: 'Braceletes com frase',   sala: 'pulseiras', material: 'Alumínio gravado, frase à escolha' },

  // Anéis
  { id: 'C2ntfvqRavF', titulo: 'Anel Órbita',            sala: 'aneis',     material: 'Alumínio polido' },
  { id: 'DDAIEqpxL5R', titulo: 'Anéis Entrelaço',        sala: 'aneis',     material: 'Alumínio polido' },
  { id: 'DDAICaQxVJS', titulo: 'Anéis Hexágono',         sala: 'aneis',     material: 'Alumínio polido' },
  { id: 'DJh5ry0RzES', titulo: 'Anéis e colar Coração',  sala: 'aneis',     material: 'Alumínio polido e corrente dourada' },

  // Arte sacra
  { id: 'DSsXemCEScS', titulo: 'Nossa Senhora',          sala: 'sacra',     material: 'Imagens em alumínio fundido' },
  { id: 'C2s6r8uxDyt', titulo: 'Medalha Perpétuo Socorro', sala: 'sacra',   material: 'Alumínio e corrente' },
  { id: 'C2iy0_OtsbU', titulo: 'Pingente Aparecida',     sala: 'sacra',     material: 'Alumínio e corrente' },
  { id: 'DDAG9YJR5jK', titulo: 'Medalha com franja',     sala: 'sacra',     material: 'Alumínio, corrente e franja' },
  { id: 'DDAGwtKR1Al', titulo: 'Divino Espírito Santo',  sala: 'sacra',     material: 'Alumínio e cordão' },

  // Cerâmica
  { id: 'Dfp9G-3o6sa', titulo: 'Anéis de cerâmica',      sala: 'ceramica',  material: 'Cerâmica esmaltada' },
  { id: 'DfcilFIEamh', titulo: 'Brincos de cerâmica',    sala: 'ceramica',  material: 'Cerâmica e detalhe dourado' },
  { id: 'DfF7Xqjo3YT', titulo: 'Xícaras',                sala: 'ceramica',  material: 'Cerâmica esmaltada' },

  // Objetos
  { id: 'C2nt2IxRfcv', titulo: 'Bichinhos',              sala: 'objetos',   material: 'Alumínio fundido e polido' },
  { id: 'DMlmfbsxuxK', titulo: 'Talheres',               sala: 'objetos',   material: 'Alumínio' },
  { id: 'DeS6U11xueM', titulo: 'Bolsas de crochê',       sala: 'objetos',   material: 'Crochê e alças de metal' }
];

// Fotos com a peça em uso (faixa editorial, não entram no catálogo)
window.EM_USO = ['DSGWnDwkXR7','DSGWWJNkWLS','DSGWCockaKZ','DR-wJAGkSjb','DR-wCvSkV-x','DfsmnIso3oq'];
window.slug = c => c.replace(/_/g,'x').replace(/-/g,'y').toLowerCase();
