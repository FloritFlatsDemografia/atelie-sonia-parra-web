"""Busca as publicações novas do Instagram @ateliesoniaparra e acrescenta à galeria.
Roda todo dia pelo GitHub Actions (.github/workflows/instagram.yml).
Precisa do segredo IG_TOKEN (token da API do Instagram, conta profissional)."""
import io, json, os, re, sys, unicodedata, urllib.request, urllib.parse
from PIL import Image

TOKEN = os.environ.get('IG_TOKEN', '').strip()
if not TOKEN:
    sys.exit('IG_TOKEN não configurado: nada a fazer.')
API = 'https://graph.instagram.com'
OBRAS = 'js/obras.js'
MAX_NOVAS = 12  # por execução

def get(url, **q):
    q['access_token'] = TOKEN
    with urllib.request.urlopen(url + '?' + urllib.parse.urlencode(q), timeout=60) as r:
        return json.load(r)

def sem(s):
    return unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()

SALAS = [  # palavra na legenda -> coleção
    ('aneis', r'\banel|\baneis'), ('brincos', r'\bbrinco'), ('colares', r'\bcolar|\bcolares|\bchoker|\bgargantilha|\bpingente'),
    ('pulseiras', r'\bbracelete|\bpulseira'), ('sacra', r'\bterco|\bsanto|\bnossa senhora|\bdivino|\bmedalha'),
    ('ceramica', r'\bceramica'), ('objetos', r'\bbandeja|\bxicara|\bprato|\bdecora'),
]
NOMES = {'aneis': 'Anel', 'brincos': 'Brincos', 'colares': 'Colar', 'pulseiras': 'Bracelete', 'sacra': 'Arte sacra',
         'ceramica': 'Cerâmica', 'objetos': 'Peça para casa', 'novas': 'Novidade do ateliê'}

def sala_de(leg):
    t = sem(leg)
    m = re.search(r'#(aneis|brincos|colares|pulseiras|braceletes|sacra|ceramica|casa)\b', t)
    if m:
        return {'braceletes': 'pulseiras', 'casa': 'objetos'}.get(m.group(1), m.group(1))
    for s, rx in SALAS:
        if re.search(rx, t):
            return s
    return None

def titulo(leg, sala):
    linha = next((l.strip() for l in (leg or '').splitlines() if l.strip() and not l.strip().startswith('#')), '')
    linha = re.sub(r'[#@]\S+', '', linha)
    linha = re.sub(r'[^\w\sÀ-ÿ,.\-–]', '', linha).strip(' .,-–')
    if 3 <= len(linha) <= 48:
        return linha[0].upper() + linha[1:]
    return NOMES.get(sala or 'novas')

def slug(c):
    return c.replace('_', 'x').replace('-', 'y').lower()

def salvar(url, nome):
    with urllib.request.urlopen(url, timeout=60) as r:
        im = Image.open(io.BytesIO(r.read())).convert('RGB')
    w, h = im.size; s = min(w, h)
    im = im.crop(((w - s) // 2, (h - s) // 2, (w + s) // 2, (h + s) // 2))
    im.resize((1080, 1080), Image.LANCZOS).save(f'img/{nome}.webp', 'WEBP', quality=80, method=6)
    im.resize((480, 480), Image.LANCZOS).save(f'img/{nome}-sm.webp', 'WEBP', quality=78, method=6)

# renova o token (vale 60 dias; renovado aqui, nunca vence enquanto a rotina rodar)
try:
    r = get(f'{API}/refresh_access_token', grant_type='ig_refresh_token')
    if r.get('access_token') and os.environ.get('GITHUB_OUTPUT'):
        open(os.environ['GITHUB_OUTPUT'], 'a').write(f"novo_token={r['access_token']}\n")
except Exception as e:
    print('Aviso: não renovou o token:', e)

texto = open(OBRAS, encoding='utf-8').read()
existentes = set(re.findall(r'"id": "([^"]+)"', texto))
dados = get(f'{API}/me/media', fields='caption,media_type,media_url,thumbnail_url,permalink,timestamp', limit=30)
novas = []
for p in dados.get('data', []):
    m = re.search(r'/(?:p|reel|tv)/([^/?]+)', p.get('permalink', ''))
    if not m:
        continue
    code = m.group(1)
    if code in existentes:
        break  # o resto já está na galeria
    url = p.get('thumbnail_url') if p.get('media_type') == 'VIDEO' else p.get('media_url')
    if not url:
        continue
    leg = p.get('caption') or ''
    sala = sala_de(leg)
    if sala is None:
        sala = 'corpo' if re.search(r'\blook|\bmodelo|\busando', sem(leg)) else None
    try:
        salvar(url, slug(code))
    except Exception as e:
        print('falhou', code, e); continue
    item = {'id': code, 't': titulo(leg, sala), 's': sala or 'objetos', 'm': 'Alumínio' if sala != 'ceramica' else 'Cerâmica'}
    if sala is None:
        item['revisar'] = 1  # sem coleção clara na legenda: confira
    novas.append(item)
    if len(novas) >= MAX_NOVAS:
        break

if not novas:
    print('Nenhuma publicação nova.'); sys.exit(0)
linhas = ''.join('  ' + json.dumps(o, ensure_ascii=False) + ',\n' for o in novas)
texto = texto.replace('window.OBRAS = [\n', 'window.OBRAS = [\n' + linhas, 1)
open(OBRAS, 'w', encoding='utf-8').write(texto)
# força o navegador a baixar a lista nova
html = open('index.html', encoding='utf-8').read()
html = re.sub(r'js/obras\.js\?v=(\d+)', lambda m: f'js/obras.js?v={int(m.group(1)) + 1}', html)
open('index.html', 'w', encoding='utf-8').write(html)
print('Acrescentadas:', ', '.join(f"{o['t']} ({o['s']})" for o in novas))

