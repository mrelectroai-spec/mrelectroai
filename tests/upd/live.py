import subprocess,time,os,re,base64,io
from PIL import Image
ADB=os.environ['ANDROID_HOME']+'/platform-tools/adb'; PK='com.mrelectroai.app'
def sh(*a): return subprocess.run([ADB,*a],capture_output=True,text=True,timeout=200).stdout.strip()
def shot(n):
    i=Image.open(io.BytesIO(subprocess.run([ADB,'exec-out','screencap','-p'],capture_output=True).stdout)).convert('RGB'); i.thumbnail((300,660)); b=io.BytesIO(); i.save(b,'JPEG',quality=70); print('SHOT',n+'.png',base64.b64encode(b.getvalue()).decode(),flush=True)
print('RESULT install',sh('install','-g','universal.apk')[-20:]); print('RESULT',re.findall('versionName=.*',sh('shell','dumpsys package '+PK))[:1])
sh('logcat','-c'); sh('shell','am','start','-n',PK+'/.MainActivity'); t=time.time()
for k in range(16): shot(f'{k:02d}_{time.time()-t:04.1f}s'); time.sleep(1.2)
time.sleep(8); shot('90_after'); L=sh('logcat','-d')
c=[ ' | '.join(L.splitlines()[i:i+6]) for i,x in enumerate(L.splitlines()) if 'FATAL EXCEPTION' in x or 'Fatal signal' in x]; c=[x[:500] for x in c if PK in x]
print('RESULT','✓' if sh('shell','pidof',PK) and not c else '✗','شغّال بلا انهيار',c,'ANR',len(re.findall('ActivityManager: ANR in '+PK,L)))
