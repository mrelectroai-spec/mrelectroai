# بيفحص المفتاح وإذن Google Play. قراءة بس: بيفتح مسودّة وبيمحيها، وما بيطبع شي من المفتاح
import os,json,sys,requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request
raw=os.environ.get('PLAY_JSON','').replace(chr(13),'').replace(chr(10),'')  # النسخ من التلفون بيزيد أسطر بنص المفتاح
if not raw: print('RESULT secret PLAY_JSON missing'); sys.exit(1)
try: j=json.loads(raw)
except Exception as e:
    import re
    print('RESULT not valid JSON, length',len(raw),'|',getattr(e,'msg',''),'line',getattr(e,'lineno',''),'col',getattr(e,'colno',''),'pos',getattr(e,'pos',''))
    print('RESULT starts {:',raw.strip()[:1]=='{','ends }:',raw.strip()[-1:]=='}','lines',raw.count(chr(10))+1,'quotes',raw.count('"'),'commas',raw.count(','),'non-ascii',sorted({hex(ord(c)) for c in raw if ord(c)>126}),'control',sorted({hex(ord(c)) for c in raw if ord(c)<32}))
    print('RESULT BEGIN',raw.count('-----BEGIN PRIVATE KEY-----'),'END',raw.count('-----END PRIVATE KEY-----'),'backslash-n',raw.count(chr(92)+'n'))
    names=['type','project_id','private_key_id','private_key','client_email','client_id','auth_uri','token_uri','auth_provider_x509_cert_url','client_x509_cert_url','universe_domain']
    print('RESULT names quoted:',[n for n in names if '"'+n+'"' in raw],'| unquoted only:',[n for n in names if '"'+n+'"' not in raw and re.search(r'(?<![a-z_0-9])'+n+r'(?![a-z_0-9])',raw)])
    try: json.loads(raw,strict=False); print('RESULT lenient parse ok')
    except Exception: print('RESULT lenient parse fails')
    sys.exit(1)
print('RESULT json ok; right account:',j.get('client_email')=='play-upload@mrelectroai-494b8.iam.gserviceaccount.com')
try:
    c=service_account.Credentials.from_service_account_info(j,scopes=['https://www.googleapis.com/auth/androidpublisher']); c.refresh(Request())
except Exception as e: print('RESULT key rejected:',type(e).__name__); sys.exit(1)
print('RESULT key works with Google')
H={'Authorization':'Bearer '+c.token}; B='https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.mrelectroai.app/edits'
r=requests.post(B,headers=H,json={})
if r.status_code!=200: print('RESULT play access:',r.status_code,r.json().get('error',{}).get('message','')[:200]); sys.exit(0)
e=r.json()['id']; t=requests.get(f'{B}/{e}/tracks',headers=H).json()
for x in t.get('tracks',[]): print('RESULT track',x['track'],[(y.get('status'),y.get('versionCodes')) for y in x.get('releases',[])])
print('RESULT play access ok; draft removed:',requests.delete(f'{B}/{e}',headers=H).status_code)
