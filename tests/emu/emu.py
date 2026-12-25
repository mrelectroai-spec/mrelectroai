import subprocess,time,json,sys,db
from cdp import Page
import os; ADB=os.environ['ANDROID_HOME']+'/platform-tools/adb'; os.makedirs('shots',exist_ok=True); PK='com.mrelectroai.app'; APK=sys.argv[1]; n=0; bad=[]
def sh(*a,t=240): return subprocess.run([ADB,*a],capture_output=True,text=True,timeout=t).stdout.strip()
def ok(c,m):
    global n; n+=1; print(time.strftime('%H:%M:%S'),'✓' if c else '✗',m,flush=True)
    if not c: bad.append(m)
def shot(x): open(f'shots/emu_{x}.png','wb').write(subprocess.run([ADB,'exec-out','screencap','-p'],capture_output=True).stdout)
def install():
    print('   install:',sh('install','-g',APK)[-60:],flush=True); sh('reverse','tcp:8099','tcp:8099')
def remove(): print('   uninstall:',sh('uninstall',PK),flush=True); ok(PK not in sh('shell','pm','list','packages',PK),'التطبيق انحذف عن الجهاز')
def opn(p):
    sh('shell','am','start','-n',PK+'/.MainActivity')
    for i in range(90):
        s=sh('shell','cat /proc/net/unix | grep -o webview_devtools_remote_$(pidof '+PK+') | head -1')
        if s: break
        time.sleep(2)
    sh('forward','tcp:9333','localabstract:'+s)
    def again():
        n=sh('shell','cat /proc/net/unix | grep -o webview_devtools_remote_$(pidof '+PK+') | head -1'); sh('forward','--remove','tcp:9333')
        if n: sh('forward','tcp:9333','localabstract:'+n)
    g=Page(9333,again=again); g.wait_for_function("window.MEAACC&&window.Capacitor&&document.readyState==='complete'"); return g,g
def go(g,u,sel): g.goto('http://localhost:8099/mrelectroai'+u); g.wait_for_selector(sel,state='attached')
def fill(g,**k):
    for a,v in k.items(): g.fill(f'[data-a={a}]',v)
    g.click('[data-a=g]')
PID="Capacitor.nativePromise('AppPrefs','phoneId',{}).then(r=>r.id)"
p=None
def main():
    sh('uninstall',PK); install(); b,g=opn(p)
    id1=g.evaluate(PID); ok(len(id1)==64,'كود التلفون بيطلع من أندرويد '+id1[:8]+'…')
    g.wait_for_selector('#onb [data-a=n]'); shot('1_first'); fill(g,n='أحمد خليل',p='03 111 222',k='4826')
    g.wait_for_function("document.querySelector('#onbBox').innerText.includes('خبرتك')"); ok(True,'سجّل وفات دغري'); shot('2_in')
    t0=time.time()
    while db.sql("select reg||'' from app_phones")!='true' and time.time()-t0<40: time.sleep(1)
    print('   وصل التسجيل بعد',round(time.time()-t0),'ثانية')
    ok(db.sql("select reg||'' from app_phones")=='true','التلفون انحفظ بلائحة لحالو')
    k=g.evaluate("Promise.race([Capacitor.nativePromise('AppPrefs','kept',{}).then(r=>'len='+r.v.length),new Promise(o=>setTimeout(()=>o('timeout'),9000))])"); print('   Block Store:',k)
    go(g,'/train/sumry/','[data-g=t]'); g.click('[data-g=t]'); g.wait_for_selector('[data-l]',state='attached')
    L=g.evaluate("[document.querySelectorAll('[data-l]').length,document.querySelectorAll('[data-pay]').length]"); ok(L[0]>0,f'التجربة فتحت (محتوى بديل للفحص) {L}'); shot('3_trial')
    go(g,'/train/growatt/','#gt'); time.sleep(3); ok(g.query_selector('[data-g=t]') is None or not g.is_visible('[data-g=t]'),'محاكي تاني مقفول'); b.close()
    remove(); install(); b,g=opn(p)
    id2=g.evaluate(PID); ok(id2==id1,'بعد الحذف والتنزيل: نفس كود التلفون'); g.wait_for_selector('#onb'); t0=time.time()
    while time.time()-t0<40 and not g.evaluate("localStorage.meaTok||''") and 'مسجّل من قبل' not in g.inner_text('#onb'): time.sleep(.5)
    print('   وصل الجواب بعد',round(time.time()-t0),'ثانية'); shot('4_back')
    auto=bool(g.evaluate("localStorage.meaTok||''")); print('   رجع لحالو من Block Store:',auto)
    if not auto:
        ok('مسجّل من قبل' in g.inner_text('#onb'),'التطبيق عرف التلفون وطلب دخول')
        g.click('#onb [data-m=new]'); ok(not g.is_visible('[data-a=g]'),'اسم جديد ممنوع عهالتلفون'); shot('5_blocked')
        g.click('#onb [data-m=in]'); fill(g,p='03111222',k='4826'); g.wait_for_function("!!localStorage.meaTok")
    ok('أحمد خليل' in g.evaluate("localStorage.mea_lead"),'رجع على نفس الاسم القديم')
    go(g,'/train/sumry/','[data-l]'); g.wait_for_selector('[data-l]',state='attached'); ok(db.sql('select count(*) from sim_trials')=='1','نفس التجربة كمّلت، ما انعملت وحدة جديدة'); shot('6_resume'); b.close()
    db.sql("update sim_trials set ends_at=now()-interval '1 minute'"); db.rpc('acc_signup',p_name='اسم جديد',p_cc='961',p_num='70555666',p_pin='5820',p_vid='')
    remove(); install(); b,g=opn(p); g.wait_for_selector('#onb'); time.sleep(8)
    if g.evaluate("localStorage.meaTok||''"): g.evaluate("MEAACC.logout()"); time.sleep(3); g.evaluate("onb('acc')")
    if g.query_selector('#onb [data-m=in]'): g.click('#onb [data-m=in]')
    fill(g,p='70555666',k='5820'); g.wait_for_function("!!localStorage.meaTok")
    go(g,'/train/growatt/','[data-g=t]'); g.click('[data-g=t]'); g.wait_for_function("document.querySelector('[data-g=te]').innerText.match(/هذا الهاتف|on this phone/)"); ok(db.sql('select count(*) from sim_trials')=='1','حساب تاني على نفس التلفون: التجربة مرفوضة'); shot('7_refused'); b.close()
    R=[json.loads(x) for x in open('emu_rpc.jsonl')]; ph=[x for x in R if 'p_h' in x[1]]; ok(ph and all(set(x[1])<={'p_h','p_tk'} for x in ph),'كود التلفون ما راح مع اسم أو رقم أو حساب')
try: main()
except Exception as e: bad.append('توقف: '+str(e)[:700]); print('stop')
print('   حالة الجهاز:',sh('get-state',t=20) or 'ما عم يردّ')
print('---',n,'فحص · أخطاء:',bad)
sys.exit(1 if bad else 0)
