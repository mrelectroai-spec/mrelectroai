# سمّعلي على Google Play: يرفع AAB إلى الاختبار الداخلي فقط، ويملأ صفحة المتجر
import os, json, hashlib, requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request
SHA = '39bca8a792474ecc92a7426dde0be7e50490920fb45aabc096f6f3b036be6d2d'; CODE = '5'; NAME = '2.3'; NOTES = 'أيقونة جديدة، وألوان جديدة بالأزرق والذهبي.'
j = json.loads(os.environ['PLAY_JSON'].replace('\r', '').replace('\n', ''))
c = service_account.Credentials.from_service_account_info(j, scopes=['https://www.googleapis.com/auth/androidpublisher']); c.refresh(Request())
P = '/androidpublisher/v3/applications/com.sammili.app/edits'; A = 'https://androidpublisher.googleapis.com'
class Fail(Exception): pass
def call(m, path, up=False, **k):
    h = {'Authorization': 'Bearer ' + c.token, **k.pop('headers', {})}
    r = requests.request(m, A + ('/upload' if up else '') + P + path, headers=h, timeout=280, **k)
    if not r.ok:
        try: msg = r.json()['error']['message']
        except Exception: msg = r.text
        raise Fail(f'{m} {path.split("/", 2)[-1][:50]} {r.status_code} {msg[:400]}')
    return r.json() if r.content else {}
def edit(what, f):
    e = None
    try:
        e = call('POST', '', json={})['id']; f('/' + e); call('POST', f'/{e}:commit'); print('RESULT', what, 'committed'); return True
    except Fail as x:
        print('RESULT', what, 'FAILED', x)
        if e:
            try: call('DELETE', '/' + e)
            except Fail: pass
def tracks():
    e = call('POST', '', json={})['id']; o = {t['track']: [(x.get('status'), x.get('versionCodes')) for x in t.get('releases', [])] for t in call('GET', f'/{e}/tracks').get('tracks', [])}
    b = [x['versionCode'] for x in call('GET', f'/{e}/bundles').get('bundles', [])]; call('DELETE', '/' + e); return o, b
try: o, have = tracks(); print('RESULT before', o, 'bundles', have)
except Fail as x: print('RESULT access FAILED', x); raise SystemExit(0)
GROUP = 'sammili-testers@googlegroups.com'
def upload(e):
    if int(CODE) in have: return
    S = 'https://lulu-rasha.github.io/sammili/'
    def g(u):
        r = requests.get(S + u, timeout=280); r.raise_for_status(); return r.content
    m = b''.join(g(f'download/v2-part{i}') for i in range(3))[8367524:128559908]; d = g('play/aab-a') + m + g('play/aab-b')
    assert hashlib.sha256(d).hexdigest() == SHA; b = call('POST', e + '/bundles?uploadType=media', True, data=d, headers={'Content-Type': 'application/octet-stream'})
    assert str(b['versionCode']) == CODE and b['sha256'] == SHA; print('RESULT uploaded intact', b['versionCode'])
def release(e):
    upload(e)
    for t in ('internal', 'alpha'):
        call('PUT', f'{e}/tracks/{t}', json={'track': t, 'releases': [{'name': NAME, 'versionCodes': [CODE], 'status': 'completed', 'releaseNotes': [{'language': 'ar', 'text': NOTES}]}]})
def listing(e):
    call('PUT', e + '/listings/ar', json={'language': 'ar', **json.load(open('sammili/listing.json'))})
    for kind, fs in {'icon': ['icon-512'], 'featureGraphic': ['feature-1024x500'], 'phoneScreenshots': ['2-recite', '3-result', '4-mushaf', '1-home']}.items():
        call('DELETE', f'{e}/listings/ar/{kind}')
        for f in fs: call('POST', f'{e}/listings/ar/{kind}?uploadType=media', True, data=open(f'sammili/{f}.png', 'rb').read(), headers={'Content-Type': 'image/png'})
edit('release', release)
edit('listing', listing)
e = call('POST', '', json={})['id']; print('RESULT group linked', GROUP in call('GET', f'/{e}/testers/alpha').get('googleGroups', [])); call('DELETE', '/' + e)
print('RESULT after', *tracks())
