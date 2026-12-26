# Google Play:
#   python3 play.py <file.aab> <track>          رفع نسخة جديدة
#   python3 play.py <versionCode> <track> [check]  نقل نسخة مرفوعة (check = فحص بلا نشر)
import os,json,sys,hashlib,requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request
src,track=sys.argv[1:3]; check=sys.argv[3:]==['check']
# النسخ من التلفون بيزيد أسطر بنص المفتاح
j=json.loads(os.environ['PLAY_JSON'].replace('\r','').replace('\n',''))
c=service_account.Credentials.from_service_account_info(j,scopes=['https://www.googleapis.com/auth/androidpublisher']); c.refresh(Request())
H={'Authorization':'Bearer '+c.token}; A='androidpublisher.googleapis.com'; P='/androidpublisher/v3/applications/com.mrelectroai.app/edits'
def call(m,u,**k):
    h=dict(H,**k.pop('headers',{})); r=requests.request(m,u,headers=h,timeout=240,**k)
    if not r.ok: print('RESULT failed',m,u.split('/edits')[-1][-40:],r.status_code,r.json().get('error',{}).get('message','')[:400]); sys.exit(1)
    return r.json() if r.content else {}
e=call('POST',f'https://{A}{P}',json={})['id']; B=f'https://{A}{P}/{e}'
if src.endswith('.aab'):
    data=open(src,'rb').read()
    b=call('POST',f'https://{A}/upload{P}/{e}/bundles?uploadType=media',data=data,headers={'Content-Type':'application/octet-stream'})
    v=str(b['versionCode']); assert b['sha256']==hashlib.sha256(data).hexdigest()
    print('RESULT uploaded versionCode',v,'intact')
else: v=str(int(src))
call('PUT',f'{B}/tracks/{track}',json={'track':track,'releases':[{'name':'1.'+v,'versionCodes':[v],'status':'completed'}]})
call('POST',f'{B}:validate'); print('RESULT validated',v,'for',track)
if check: call('DELETE',B); print('RESULT check only, nothing published'); sys.exit(0)
call('POST',f'{B}:commit'); print('RESULT committed to',track)
e=call('POST',f'https://{A}{P}',json={})['id']; B=f'https://{A}{P}/{e}'
for x in call('GET',f'{B}/tracks').get('tracks',[]): print('RESULT now',x['track'],[(y.get('status'),y.get('versionCodes')) for y in x.get('releases',[])])
call('DELETE',B)
