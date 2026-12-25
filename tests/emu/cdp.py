# وصلة مباشرة بـ WebView (CDP)، بنفس أسماء دوال Playwright يلّي منستعملها
import json,time,urllib.request,websocket
class Page:
    def __init__(s,port,timeout=150,again=None):
        end=time.time()+timeout; err=None
        while time.time()<end:
            try:
                L=json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/json',timeout=15)); t=[x for x in L if x.get('type')=='page'][0]
                s.ws=websocket.create_connection(t['webSocketDebuggerUrl'],timeout=60,suppress_origin=True); s.i=0; return
            except Exception as e:
                err=e; time.sleep(1)
                if again: again()
        raise Exception(f'CDP: {err!r}')
    def cmd(s,m,**p):
        s.i+=1; s.ws.send(json.dumps({'id':s.i,'method':m,'params':p}))
        while 1:
            r=json.loads(s.ws.recv())
            if r.get('id')==s.i:
                if 'error' in r: raise Exception(m+' '+str(r['error']))
                return r['result']
    def evaluate(s,x):
        r=s.cmd('Runtime.evaluate',expression=x,awaitPromise=True,returnByValue=True)
        if 'exceptionDetails' in r: raise Exception(str(r['exceptionDetails'])[:400])
        return r['result'].get('value')
    def wait_for_function(s,x,timeout=90):
        end=time.time()+timeout; e=None
        while time.time()<end:
            try:
                if s.evaluate('!!('+x+')'): return
            except websocket.WebSocketException: raise
            except Exception as q: e=q
            time.sleep(.4)
        try: st=s.evaluate("location.href+' | '+document.body.innerText.slice(0,400)")
        except Exception as q: st=repr(q)
        raise Exception(f'timeout: {x} {e} | {st}')
    q=staticmethod(lambda c:'document.querySelector('+json.dumps(c)+')')
    def wait_for_selector(s,c,state=None): s.wait_for_function(s.q(c)+('' if state=='attached' else '&&'+s.q(c)+'.offsetWidth>0'))
    def is_visible(s,c): return bool(s.evaluate(f'(e=>!!e&&e.offsetWidth>0)({s.q(c)})'))
    def query_selector(s,c): return s.evaluate('!!'+s.q(c)) or None
    def inner_text(s,c): return s.evaluate(s.q(c)+'.innerText')
    def click(s,c): s.wait_for_selector(c); s.evaluate(s.q(c)+'.click()'); time.sleep(.3)
    def fill(s,c,v):
        s.wait_for_selector(c); s.evaluate(f"(e=>{{e.focus();e.value=''}})({s.q(c)})"); s.cmd('Input.insertText',text=v)
        if s.evaluate(s.q(c)+'.value')!=v: s.evaluate(f"(e=>{{e.value={json.dumps(v)};e.dispatchEvent(new Event('input',{{bubbles:true}}))}})({s.q(c)})")
    def goto(s,u): s.cmd('Page.navigate',url=u); path=u.split('8099')[1]; s.wait_for_function(f"location.pathname==={json.dumps(path)}&&document.readyState==='complete'")
    def close(s): s.ws.close()
