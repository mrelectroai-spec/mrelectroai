# سمّعلي على Google Play: يرفع AAB إلى الاختبار الداخلي فقط، ويملأ صفحة المتجر
import os, json, hashlib, requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request
SHA = 'b12a74cfda158a26fd1272823a0d4ff9cf55cd93271492530eca24bb28e08ec5'; CODE = '4'; NAME = '2.2'; NOTES = 'أول نسخة: تسميع مع الوقوف عند الخطأ، ومصحف ملوّن بأحكام التجويد.'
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
def release(status):
    def f(e):
        if int(CODE) not in have:
            S = 'https://lulu-rasha.github.io/sammili/'; g = lambda u: requests.get(S + u, timeout=280).content
            m = b''.join(g(f'download/v2-part{i}') for i in range(3))[8367524:128559908]; d = g('play/aab-a') + m + g('play/aab-b')
            assert hashlib.sha256(d).hexdigest() == SHA; b = call('POST', e + '/bundles?uploadType=media', True, data=d, headers={'Content-Type': 'application/octet-stream'})
            assert str(b['versionCode']) == CODE and b['sha256'] == SHA; print('RESULT uploaded intact', b['versionCode'])
        call('PUT', e + '/tracks/internal', json={'track': 'internal', 'releases': [{'name': NAME, 'versionCodes': [CODE], 'status': status, 'releaseNotes': [{'language': 'ar', 'text': NOTES}]}]})
    return f
if not any(CODE in (v or []) and s == 'completed' for s, v in o.get('internal', [])):
    edit('internal completed', release('completed')) or edit('internal draft', release('draft'))
GROUP = 'sammili-testers@googlegroups.com'
def testers(track):
    def f(e):
        old = call('GET', f'{e}/testers/{track}').get('googleGroups', []); print('RESULT testers', track, 'before', old)
        call('PUT', f'{e}/testers/{track}', json={'googleGroups': sorted({*old, GROUP})})
    return f
def closed(status):
    return lambda e: call('PUT', e + '/tracks/alpha', json={'track': 'alpha', 'releases': [{'name': NAME, 'versionCodes': [CODE], 'status': status, 'releaseNotes': [{'language': 'ar', 'text': NOTES}]}]})
edit('group internal', testers('internal'))
edit('group alpha', testers('alpha'))
if not o.get('alpha'): edit('alpha completed', closed('completed')) or edit('alpha draft', closed('draft'))
e = call('POST', '', json={})['id']
for t in ('internal', 'alpha'):
    try: print('RESULT testers', t, 'now', call('GET', f'/{e}/testers/{t}'))
    except Fail as x: print('RESULT testers', t, 'FAILED', x)
call('DELETE', '/' + e)
print('RESULT after', *tracks())
