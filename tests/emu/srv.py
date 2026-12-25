# سيرفر تجربة: ملفات التطبيق كما هي + نفس دوال القاعدة (Postgres محلي)
import http.server,json,os,sys,re,threading; import os; HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,HERE); import db
ROOT=os.path.abspath(HERE+'/../..'); DIR=dict(sim_deye='deye',sim_deye5='deye5',sim_deye110='deye110',sim_fel='felicity',sim_gro='growatt',sim_vol='voltronic',sim_must='must',sim_sum='sumry',sim_par='parallel',sim_bat='battery',sim_agri='agri')
LOG=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def out(s,o,c=200,t='application/json'):
        b=o if isinstance(o,bytes) else json.dumps(o,ensure_ascii=False).encode(); s.send_response(c)
        for k,v in {'Content-Type':t,'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, apikey, content-type, prefer, x-client-info','Content-Length':str(len(b)),'Cache-Control':'no-store'}.items(): s.send_header(k,v)
        s.end_headers(); s.wfile.write(b)
    def do_OPTIONS(s): s.out({})
    def do_GET(s):
        p=s.path.split('?')[0]
        if p.startswith('/rest/') or p.startswith('/functions/'): return s.out([])
        p=p.replace('/mrelectroai','',1); f=ROOT+p+('index.html' if p.endswith('/') else '')
        if not os.path.isfile(f): return s.out(b'',404,'text/plain')
        t={'html':'text/html; charset=utf-8','js':'text/javascript','json':'application/json','css':'text/css','webp':'image/webp','png':'image/png','svg':'image/svg+xml'}.get(f.rsplit('.',1)[-1],'application/octet-stream')
        b=open(f,'rb').read()
        s.out(b,200,t)
    def do_POST(s):
        b=json.loads(s.rfile.read(int(s.headers.get('Content-Length') or 0)) or b'{}'); p=s.path.split('?')[0]
        m=re.match(r'/rest/v1/rpc/(acc_\w+)$',p)
        try:
            if m:
                LOG.append((m[1],{k:v for k,v in b.items() if k!='p_data'}))
                return s.out(db.rpc(m[1],**b))
            if p=='/functions/v1/mea-sim':
                T=b.get('trial'); d=DIR[b['sim']]
                if T: r=db.rpc('sim_trial2',p_token=T['token'],p_sim=b['sim'],p_app=T.get('app') is True,p_tk=T.get('tk') or ''); f='tt'
                else: r={'ok':True,'tier':2,'name':'أحمد','code':b['code']} if b.get('code')=='MEA-AAAA-BBBB' else {'ok':False,'msg':'المفتاح غير صحيح','revoked':True}; f='t2'
                if r.get('ok') and not b.get('head'): r['js']=open(f'{HERE}/stub-sim.js').read()
                return s.out(r)
        except Exception as e: print('ERR',p,b,e,file=sys.stderr); return s.out({'e':str(e)},500)
        s.out(True if p.endswith('is_site_admin') else [])
def run(port=8099):
    h=http.server.ThreadingHTTPServer(('127.0.0.1',port),H); threading.Thread(target=h.serve_forever,daemon=True).start(); return h
