# محاكيات الـ Inverter

| المجلد | الاسم بالمفتاح | ضمن الباكيج `sim_all` |
|---|---|---|
| `deye/` `deye5/` `deye110/` | `sim_deye` `sim_deye5` `sim_deye110` | نعم |
| `felicity/` `growatt/` `voltronic/` `must/` | `sim_fel` `sim_gro` `sim_vol` `sim_must` | نعم |
| `parallel/` `battery/` | `sim_par` `sim_bat` | نعم |
| `agri/` | `sim_agri` | **لا**، بينباع لحالو |

## المستويات
- `sim_x` كامل. `sim_x_l` دروس وإعدادات بس (بلا أعطال ومشاريع). `sim_all` باكيج الأجهزة التسعة.
- بلا مفتاح: عينة (`t0.js`، أول 4 دروس). وتجربة 24 ساعة: محاكي واحد، مرة وحدة لكل تلفون (جدول `sim_trials`)، بمستوى الدروس.
- `t1.bin` و`t2.bin` مشفّرين AES-256-GCM لأن المستودع مفتوح للكل. بيفكّهم Edge Function `mea-sim` بعد `sim_check` أو `sim_trial`. المفتاح `SIMS_KEY` بـ `app_secrets`، وما بينكتب بأي ملف ولا رد.
- `full.bin` للنسخ القديمة المحفوظة عالتلفونات. فيك تمحيه بعد شهر.
- جوّا التطبيق: لا سعر ولا شراء ولا واتساب شراء (قوانين Google Play).

## تعديل محاكي
المصدر صفحة HTML وحدة لكل محاكي (Artifacts تبع أنور)، وما بتنرفع هون أبداً.
`SIMS_KEY=… ACORN=… node train/build.js <مجلد المصدر> <نسخة> [اسم]`، وبعدها زيد `APPV` بـ `app/index.html` و`app/version.json` سوا.

## محاكي جديد
زيدو بـ `S` بـ `build.js`، وبـ `sim_known` (SQL)، و`DIR` بـ `mea-sim`، و`SIMS` بـ `app/path.js`، و`SMN` و`KT` وبطاقتو بـ `app/index.html`، وبـ `sw.js`.

## الفصحى
`train/fusha.bin` مشفّر بنفس المفتاح: لائحة `[[النص القديم, النص بالفصحى], ...]`. `build.js` بيطبّقها عالمصدر لحالو (ومفاتيح الترجمة الفرنسي والإنجليزي كمان)، فإذا انعاد البناء من الـArtifacts بتضل النصوص بالفصحى. لا تحط فيها `عينة مجانية` (بيستعملها البناء).
