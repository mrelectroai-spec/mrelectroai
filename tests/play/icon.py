# أيقونة صفحة المتجر بس. ما بيغيّر نص ولا صور تانية
import os,json,sys,hashlib,requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request
j=json.loads(os.environ['PLAY_JSON'].replace('\r','').replace('\n',''))
c=service_account.Credentials.from_service_account_info(j,scopes=['https://www.googleapis.com/auth/androidpublisher']); c.refresh(Request())
H={'Authorization':'Bearer '+c.token}; A='https://androidpublisher.googleapis.com'; P='/androidpublisher/v3/applications/com.mrelectroai.app/edits'
def call(m,u,**k):
    h=dict(H,**k.pop('headers',{})); r=requests.request(m,u,headers=h,timeout=60,**k)
    if not r.ok: print('RESULT failed',m,u.split('/edits/')[-1].split('/',1)[-1][:50],r.status_code,r.json().get('error',{}).get('message','')[:400]); sys.exit(1)
    return r.json() if r.content else {}
e=call('POST',A+P,json={})['id']; B=f'{A}{P}/{e}'; d=open('tests/play/icon512.png','rb').read(); want=hashlib.sha256(d).hexdigest()
L=[x['language'] for x in call('GET',B+'/listings').get('listings',[])]; print('RESULT languages',L)
for l in L:
    print('RESULT old icons',l,len(call('GET',f'{B}/listings/{l}/icon').get('images',[])))
    call('POST',f'{A}/upload{P}/{e}/listings/{l}/icon?uploadType=media',data=d,headers={'Content-Type':'image/png'})
    print('RESULT new icon',l,[x.get('sha256')==want for x in call('GET',f'{B}/listings/{l}/icon').get('images',[])])
call('POST',B+':validate'); call('POST',B+':commit'); print('RESULT committed')
