# بياخد خطوات البناء من الـ workflow الأساسي متل ما هي
import yaml,sys
w=yaml.safe_load(open('.github/workflows/build-mrelectroai-apk.yml')); s={x['name'][0]:x.get('run') for x in w['jobs']['build-apk']['steps']}
open('/tmp/s4.sh','w').write(s['4']); open('/tmp/s5.sh','w').write(s['5'].replace('${{ github.run_number }}','900'))
