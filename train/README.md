# محاكيات «تعلّم برمجة الـInverter»

| المجلد | الجهاز | اسم المحاكي عالمفتاح |
|---|---|---|
| `deye/` | Deye 125 kW (شاشة لمس، بنيتو غير شكل) | `sim_deye` |
| `felicity/` | Felicity IVEM5048 (LCD + 4 كبسات). **القالب للأجهزة الجديدة** | `sim_fel` |

## كيف ماشية
- `demo.js`: العينة المجانية وأسامي الباقي. `full.bin`: كل الدروس والمشاريع، مشفّرة AES-256-GCM (المستودع مفتوح للكل، فما بينرفع أي درس مدفوع بلا تشفير).
- `gate.js`: بيقرا المفتاح، وبيجيب الدروس من Supabase Edge Function `mea-sim`، وبيكتب اسم الزبون ومفتاحو عالشاشة، وبيبعت النتيجة لـ `sim_report`.
- `SIMS_KEY`: بجدول `app_secrets` بـ Supabase. ما بينكتب بأي ملف ولا بأي رد.
- جوّا التطبيق (`MrElectroAIApp` بالـ user agent): ما في واتساب شراء ولا كلمة «مدفوعة» (قوانين Google Play).

## الدروس (`lessons.js`)
`LESSONS`: `{id,g:رقم المجموعة,name,p?:رقم البرنامج,n:[[مكان عالجهاز,عنوان,شرح,حالة؟]],q:[سؤال]}`
الأسئلة بلا اختيارات: `k` اكبس وين، `a` برمج {برنامج:قيمة}، `i` روح عصفحة القراءة، `pr` وصّل عالبرنامج، `m` فوت/اطلع، `c_` اكتب كود العطل، `t` اعمل بالجهاز.
`PROJECTS`: `{id,name,goal,story,data,init,c,f,ck:[[برنامج,قيمة أو [من,لـ],شو بيصير إذا غلط]]}`. آخر مشروع `blind:1`.

## زيادة جهاز جديد
1. خود `felicity/index.html` و`app.js` و`device.js` قالب. `node train/build.js --open felicity` بيفرجيك الدروس.
2. غيّر بـ `app.js`: `KEY` و`NAME`. وبـ `index.html`: العنوان و`window.SIM` و`window.SIMDIR`. وارسم وجّ الجهاز وشاشتو بـ `device.js` من كتاب الجهاز الرسمي بس.
3. ابني: `SIMS_KEY=… node train/build.js <مصدر> <مجلد> <نسخة>`.
4. زيد الاسم `sim_xxx` بـ: دالتين SQL `sim_check` و`sim_report`، و`DIR` بالـ Edge Function `mea-sim` (الكود عـ Supabase)، و`SIMS` بـ `app/path.js`، وبـ `app/index.html`: أزرار `kT` و`keB`، `KT`، `BN`، بطاقة بـ `#smG`، واسم الجهاز بـ `tmSim`، وبـ `sw.js`.
5. زيد `APPV` بـ `app/index.html` و`app/version.json` سوا، ورقم `?v=` لـ `path.js`.
6. جرّب كل الدروس والمشاريع بالكبس قبل ما ترفع.
