# نفس سيرفر الفحص، بس بيبدّل العناوين لـ localhost، وبيسجّل كل طلب
import srv,json,time,re,os,db
L='http://localhost:8099'; O=srv.H.out
def out(s,o,c=200,t='application/json'):
    if isinstance(o,bytes) and ('html' in t or 'javascript' in t):
        o=o.replace(b'https://utjpvjnhffapbwpbkkuc.supabase.co',L.encode()).replace(b'https://mrelectroai-spec.github.io',L.encode())
    return O(s,o,c,t)
srv.H.out=out
P=srv.H.do_POST
def post(s):
    P(s)
    for e in srv.LOG[post.n:]: open('emu_rpc.jsonl','a').write(json.dumps(e,ensure_ascii=False)+'\n')
    post.n=len(srv.LOG)
post.n=0; srv.H.do_POST=post
if __name__=='__main__':
    db.fresh(); open('emu_rpc.jsonl','w').close(); srv.run(8099); print('up',flush=True)
    while 1: time.sleep(60)
