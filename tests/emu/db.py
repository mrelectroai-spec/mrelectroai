import subprocess,json,os
HERE=os.path.dirname(os.path.abspath(__file__))
BASE=['psql','-h','/tmp/pg','-p','5499','-U','postgres','-v','ON_ERROR_STOP=1','-qAt']
def sql(q,db='t'):
    r=subprocess.run(BASE+['-d',db],input=q,capture_output=True,text=True)
    if r.returncode: raise Exception(r.stderr)
    return r.stdout.strip()
def lit(v):
    if v is None: return 'null'
    if isinstance(v,bool): return str(v).lower()
    if isinstance(v,(dict,list)): v=json.dumps(v,ensure_ascii=False); return "$q$"+v+"$q$::jsonb"
    return "$q$"+str(v)+"$q$"
def rpc(fn,**a):
    cast=lambda k,v: lit(v)+('::uuid' if k=='p_id' and v else '')
    return json.loads(sql(f"set role {'service_role' if fn=='sim_trial2' else 'anon'}; select public.{fn}("+','.join(f'{k}=>{cast(k,v)}' for k,v in a.items())+')') or 'null')
def fresh():
    subprocess.run(BASE+['-d','postgres','-c','drop database if exists t'],check=True,capture_output=True); subprocess.run(BASE+['-d','postgres','-c','create database t'],check=True,capture_output=True)
    st=open(''+HERE+'/stub.sql').read().replace('create role anon; create role authenticated; create role service_role;','')
    sql(st); sql(open(''+HERE+'/mig.sql').read()); sql(open(''+HERE+'/mig.sql').read()); sql('grant usage on schema public to anon,service_role')
