import subprocess,time,re,os,sys
ADB=os.environ['ANDROID_HOME']+'/platform-tools/adb'; PK='com.mrelectroai.app'; os.makedirs('shots',exist_ok=True); bad=[]
def sh(*a): return subprocess.run([ADB,*a],capture_output=True,text=True,timeout=200).stdout.strip()
def ok(c,m):
    print('RESULT','✓' if c else '✗',m,flush=True)
    if not c: bad.append(m)
def shot(n): open(f'shots/{n}.png','wb').write(subprocess.run([ADB,'exec-out','screencap','-p'],capture_output=True).stdout)
def ui(): sh('shell','uiautomator','dump','/sdcard/u.xml'); return sh('shell','cat','/sdcard/u.xml')
def tap(t):
    m=re.search(r'text="'+t+r'"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',ui()); 
    if m: x=list(map(int,m.groups())); sh('shell','input','tap',str((x[0]+x[2])//2),str((x[1]+x[3])//2))
    return bool(m)
def log(): return re.findall(r'UPDT *: (.*)',sh('logcat','-d','-s','UPDT:I'))
def start(mode): sh('shell','am','force-stop',PK); time.sleep(2); sh('logcat','-c') if os.environ.get('V')!='ctrl' else 0; sh('shell','am','start','-n',PK+'/.MainActivity','--es','mode',mode)
def crash():
    # انهيار تطبيقنا بس؛ غيرو بينكتب للعلم
    L=sh('logcat','-d').splitlines(); mine=[]
    for i,x in enumerate(L):
        if 'FATAL EXCEPTION' in x or 'Fatal signal' in x:
            c=' | '.join(y[31:200] for y in L[i:i+7]); print('RESULT   log:',c[:900],flush=True)
            if PK in c: mine.append(c)
    for x in L:
        if PK in x and re.search('am_(crash|anr|kill|proc_died)|ANR in|has died|Force finishing',x): print('RESULT   life:',x[:220],flush=True)
    return mine
def until(f,s=30):
    e=time.time()+s
    while time.time()<e:
        if f(): return True
        time.sleep(1)
    return False
def anrs():
    L=sh('logcat','-d'); n=len(re.findall('ActivityManager: ANR in '+PK,L)); sh('root'); time.sleep(3); sh('wait-for-device')
    for f in sh('shell','ls -t /data/anr 2>/dev/null').split()[:3]:
        t=sh('shell','cat /data/anr/'+f); q=t.find('"main" prio')
        if PK in t[:3000] and q>0: print('RESULT   STACK',' / '.join(x.strip() for x in t[q:q+3500].splitlines()[4:20])[:900],flush=True)
    m=re.findall(r'Load: .*|\d+% TOTAL.*',L); print('RESULT   load',m[:4]); return n
if os.environ.get('V')=='ctrl':
    # نفس التطبيق ونفس الحركات بلا رسالة التحديث: للمقارنة
    sh('install','-g','fake.apk')
    for k in range(4):
        start('yes'); time.sleep(8); [ui() for _ in range(4)]
        for xy in ((540,1240),(800,1250),(540,1240)): sh('shell','input','tap',str(xy[0]),str(xy[1])); time.sleep(1)
        sh('shell','input','keyevent','HOME'); time.sleep(2); sh('shell','am','start','-n',PK+'/.MainActivity'); time.sleep(4); ui(); sh('shell','input','tap','540','1240'); time.sleep(6)
    print('RESULT CTRL ANR =',anrs()); sys.exit(0)
# 1) النسخة الحقيقية: جهاز بلا حساب Google، لازم يكمّل عادي
sh('install','-g','real.apk'); sh('logcat','-c'); sh('shell','am','start','-n',PK+'/.MainActivity'); time.sleep(.8); shot('0_splash'); time.sleep(20); shot('1_real')
pid=sh('shell','pidof',PK); c=crash(); print('RESULT   pid',pid,'| focus',sh('shell','dumpsys window | grep -m1 mCurrentFocus')); ok(bool(pid) and not c,'النسخة الحقيقية شغّالة بلا انهيار')
sh('shell','input','keyevent','HOME'); time.sleep(2); sh('shell','input','swipe','540','1900','540','500','200'); time.sleep(3); shot('2_icon')
# 2) لاحقًا
sh('uninstall',PK); sh('install','-g','fake.apk'); start('later'); ok(until(lambda:'FLOW later' in log()),'رسالة التحديث انطلبت'); time.sleep(2)
start('later'); time.sleep(12); L=log(); ok('CHECK later' in L and 'FLOW later' not in L,'كبس لاحقًا: ما انسأل مرة تانية')
sh('shell','pm','clear',PK); sh('shell','pm','grant',PK,'android.permission.POST_NOTIFICATIONS')
# 3) وافق
start('yes'); ok(until(lambda:'ACCEPT' in log()),'وافق عالتحديث'); t0=time.time(); R=until(lambda:'التحديث جاهز' in ui(),90); print('RESULT   بعد',round(time.time()-t0),'ثانية'); ok(R,'طلعت رسالة التحديث جاهز'); shot('3_ready')
ok(tap('إعادة التشغيل'),'كبسة إعادة التشغيل'); ok(until(lambda:'INSTALLING' in log()),'بلّش التركيب')
# 4) التنين «لاحقًا» بعد التنزيل، ورجع عالتطبيق
start('yes'); until(lambda:'التحديث جاهز' in ui(),40); tap('لاحقًا'); time.sleep(1); sh('shell','input','keyevent','HOME'); time.sleep(2); sh('shell','am','start','-n',PK+'/.MainActivity'); time.sleep(4)
ok('التحديث جاهز' not in ui() and bool(sh('shell','pidof',PK)),'لاحقًا بعد التنزيل: ما بيزعجو مرة تانية'); ok(not crash(),'بلا انهيار')
print('RESULT NEW ANR =',anrs())
from PIL import Image; import base64,io
for n in sorted(os.listdir('shots')):
    i=Image.open('shots/'+n).convert('RGB'); i.thumbnail((420,940)); b=io.BytesIO(); i.save(b,'JPEG',quality=72); print('SHOT',n,base64.b64encode(b.getvalue()).decode(),flush=True)
print('RESULT errors:',bad); sys.exit(bool(bad))
