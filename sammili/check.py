# فحص للقراءة فقط: لا commit، والمسودة المؤقتة تُحذف
import os, json, requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request
j = json.loads(os.environ['PLAY_JSON'].replace('\r', '').replace('\n', ''))
c = service_account.Credentials.from_service_account_info(j, scopes=['https://www.googleapis.com/auth/androidpublisher']); c.refresh(Request())
H = {'Authorization': 'Bearer ' + c.token}; B = 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.sammili.app/edits'
def call(m, p, **k):
    r = requests.request(m, B + p, headers=H, timeout=60, **k); d = r.json() if r.content else {}
    return d if r.ok else {'ERR': f"{r.status_code} {d.get('error', {}).get('message', '')[:300]}"}
def show(k, v): print('RESULT', k, json.dumps(v, ensure_ascii=False).replace('{', '(').replace('}', ')'))
e = '/' + call('POST', '', json={})['id']
try:
    d = call('GET', e + '/details'); show('details', d.get('ERR') or dict(lang=d.get('defaultLanguage'), email=bool(d.get('contactEmail')), phone=bool(d.get('contactPhone')), web=bool(d.get('contactWebsite'))))
    show('listings', [(l['language'], l.get('title'), len(l.get('shortDescription', '')), len(l.get('fullDescription', ''))) for l in call('GET', e + '/listings').get('listings', [])])
    for k in ('icon', 'featureGraphic', 'phoneScreenshots'): show(k, len(call('GET', f'{e}/listings/ar/{k}').get('images', [])))
    show('tracks', [(t['track'], [(x.get('status'), x.get('versionCodes')) for x in t.get('releases', [])]) for t in call('GET', e + '/tracks').get('tracks', [])])
    show('testers', call('GET', e + '/testers/alpha'))
    for t in ('alpha', 'production'):
        a = call('GET', f'{e}/countryAvailability/{t}'); show('countries ' + t, a.get('ERR') or (len(a.get('countries', [])), 'rest', a.get('restOfWorld')))
    call('PUT', e + '/tracks/alpha', json={'track': 'alpha', 'releases': [{'versionCodes': ['5'], 'status': 'completed'}]})
    show('validate alpha', call('POST', e + ':validate').get('ERR', 'ok'))
finally: call('DELETE', e)
for t in ('alpha', 'internal'):
    r = requests.get(B.replace('/edits', f'/tracks/{t}/releases'), headers=H, timeout=60); show('review ' + t, [r.status_code, r.json() if 'json' in r.headers.get('content-type', '') else 'n/a'])
