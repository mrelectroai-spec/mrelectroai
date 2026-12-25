var LG=0;(()=>{const T=['ar','en','fr'],m=/[?#&]lang=(ar|en|fr)/.exec(location.href);let v=m&&m[1];if(!v)try{v=localStorage.getItem('simLang')||localStorage.getItem('siteLang')}catch{}
if(!T.includes(v)){v=String((navigator.languages&&navigator.languages[0])||navigator.language||'ar').slice(0,2).toLowerCase();if(!T.includes(v))v='en'}
LG=T.indexOf(v);const H=document.documentElement;H.lang=v;H.dir=LG?'ltr':'rtl';document.title=["محاكي Deye 125 kW","Deye 125 kW simulator","Simulateur Deye 125 kW"][LG]})();
const _L=[["الدليل لا يشرح هذه الأيقونة","يُغيَّر الوقت من Basic Setup","هذه قراءة فقط","ON يعني أنه يعمل جيداً","الدليل لا يشرح هذه الصفحة","ناقصة: دليل الجهاز لا يشرحها","فلا نخمّن وظيفتها","السحب فوق حدّ {0} kW، لأن الشمس والبطارية لم تكفيا","السحب محدود عند {0} kW","يبيع {0} kW لكهرباء الدولة","هناك شمس فائضة، والجهاز يخفّضها لأن التصدير ممنوع","البطارية تشحن {0} kW من كهرباء الدولة","الشمس تذهب إلى البطارية أولاً، وكهرباء الدولة تغذّي البيت","المولّد يعمل لكنه غير متّصل، لأن كهرباء الدولة موجودة","المولّد يعمل، لكن مدخل الـ GEN غير مضبوط لمولّد","فرغت البطارية تماماً وانطفأ البيت. لا توجد حماية Shut Down","وصلت البطارية إلى Shut Down ({0}%). البيت مطفأ حتى تعود إلى {1}%","البيت يطلب {0} kW، وأقصى ما يعطيه النظام {1}. انقطعت الكهرباء، خفّف السحب","لا بطارية ولا كهرباء دولة، والشمس وحدها لم تكفِ","المولّد يعمل بلا حمل، لأن الشمس كافية","المولّد يغذّي البيت ويشحن {0} kW","المولّد يغذّي البيت","المولّد يغذّي البيت فقط، والشحن منه غير مسموح","البطارية منخفضة، والصافرة تُطلق إنذاراً","الشمس والبطارية تغذّيان البيت","البطارية وحدها تغذّي البيت","الشمس تغذّي البيت وتشحن البطارية","كهرباء الدولة تغذّي البيت","الشمس تغذّي البيت","الشاشة الرئيسية","التاريخ والساعة","وقت الجهاز. جدول TOU كلّه يعمل وفقه، فإذا أخطأ الوقت أخطأ الجدول.","زر الإعدادات","يُدخلك إلى Setting، ومنها إلى كل الصفحات.","قدرة الألواح الآن، وهي موجبة دائماً. الدائرة من 0 إلى 125 kW، وتتلوّن بقدر القدرة.","الشبكة. الموجب يعني أنك تسحب منها، والسالب يعني أنك تصدّر. تظهر X حمراء على الخط حين تكون الشبكة غير موصولة. الضغط يفتح التفاصيل.","ON يعني أنه يعمل جيداً. إذا وُجد عطل، يظهر مكانها كود العطل.","قدرة البطارية. الموجب يعني أنها تفرّغ، والسالب يعني أنها تشحن. والنقطة على الخط تتحرّك في الاتجاه نفسه.","القدرة الداخلة من المولّد.","سحب الزبون الآن.","أيقونة i","موجودة على الشاشة، لكن الدليل لا يشرحها، فلا نخمّن.","النسبتان","نسبة شحن البطارية. الأرجح أن إحداهما لـ BAT1 والأخرى لـ BAT2. الدليل لا يشرحهما.","انطفأ النظام عند الزبون. أين يظهر كود العطل على الواجهة؟","أين ترى كم يسحب الزبون من كهرباء الدولة؟","أين تعرف إن كانت البطارية تشحن أم تفرّغ؟","أين ترى كم يستهلك البيت الآن؟","الشمس قويّة. أين ترى كم تعطي الألواح؟","شغّلت المولّد. أين تتأكّد أنه يعطي؟","أين تعرف كم بقي في البطارية؟","تريد تغيير إعداد. من أين تدخل؟","أين تتأكّد أن وقت الجهاز صحيح؟","قراءة البطارية","الحالة","Charging شحن، وDischarging تفريغ، وStand by متوقّفة.","نسبة الشحن.","فولت البطارية. هذا الجهاز High Voltage، من 160 إلى 1000 فولت.","الأمبير. السالب شحن.","القدرة: الفولت مضروباً في الأمبير.","حرارة البطارية.","يفتح قراءات البطارية نفسها. إذا كانت كلها أصفاراً، فلا يوجد تواصل مع الـ BMS.","أين تُكتب نسبة الشحن؟","تريد مقارنة فولت البطارية بقراءة الأفوميتر. أين؟","أين ترى كم أمبير يمرّ في كابل البطارية؟","تخشى أن تكون البطارية ساخنة. أين ترى ذلك؟","أين تتأكّد من وجود تواصل مع الـ BMS؟","أين يُكتب إن كانت تشحن أم متوقّفة؟","أين القدرة بالواط؟","قراءة الشبكة","تردد الشبكة. الصفر يعني أن الشبكة مقطوعة أو غير موصولة.","القدرة الكاملة من الشبكة أو إليها.","قراءة الـ CT أو الـ Meter الموجود خارج الجهاز.","قراءة الحسّاسات الموجودة داخل الجهاز.","ما اشتراه الزبون من الشبكة: اليوم والمجموع.","ما صُدِّر إلى الشبكة.","فولت وأمبير كل فاز.","الرسم البياني","يفتح رسم اليوم والشهر والسنة.","أين ترى كم اشترى من كهرباء الدولة اليوم؟","قالت شركة الكهرباء إنه يصدّر. أين تتأكّد؟","تشكّ في أن فازاً مقطوع. أين ترى ذلك؟","المولّد على مدخل الشبكة وسرعته غير ثابتة. أيّ رقم تراقب؟","ركّبت CT خارج الجهاز. أين ترى قراءته؟","أين قراءة الحسّاس الموجود داخل الجهاز؟","تريد رسم السحب خلال الشهر. أين تضغط؟","أين مجموع السحب من كهرباء الدولة الآن بالواط؟","قائمة Setting","الساعة واللغة والشاشة والـ Reset.","معيار الشبكة وحدود الفولت والتردد.","نوع البطارية وشحنها وحماية التفريغ.","3 أزرار سريعة.","الأعطال وتواريخها.","ما الموصول على مدخل الـ GEN.","البيع والأولوية وجدول الأوقات.","دليل الجهاز لا يشرحها، فلا نخمّن.","عنوان الشبكة (IP).","ربط أكثر من جهاز، والـ CT، وإعدادات خاصة.","انطفأ النظام أمس ليلاً. أين ترى السبب؟","البطارية تفرغ تماماً. أين تدخل؟","يريد الزبون إيقاف التصدير إلى الشبكة. أين تدخل؟","ركّبت مولّداً على مدخل الـ GEN. أين تعرّفه؟","ساعة الجهاز خاطئة. أين تدخل؟","الجهاز يفصل كلما انخفض الفولت. أين الحدود؟","تريد ربط جهازين معاً. أين تدخل؟","تريد تغيير عنوان الـ IP. أين تدخل؟","تريد تجربة المولّد بسرعة، بأقل عدد من الضغطات. أين؟","","","","","","","","","الساعة والتاريخ","","","","","","","","اللغة","","","","","","","الشاشة والصافرة","","","","","","","Reset والقفل","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","حدود الفولت (IP)","","","","","","","","","","حدود التردد (IP)","","","","","F(W) تردد مرتفع","","","","","","","","","","","","","","","","F(W) تردد منخفض","","","","","","V(W) حسب الفولت","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","حدود أمبير البطارية","","","","","","","","","","","","","","","","","","","","","","","","","","","وقت المولّد","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","جدول الأوقات TOU","","","","","","","","","","","","","","","","","الأيام وحدّ التصدير","","","","","","","","","مدخل الـ GEN","","","","","","","","","","","","","","","","","","","","","","","الأعطال","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","برمجة بطارية جديدة","","","","","","","","","","","","","","","","","","","","تخفيف السحب عن الزبون","","","","","","","","","","","","","","","","","","","","","","نظام Backup","","","","","","","","","","","","","","","","","","مولّد مع بطارية","","","المولّد","","","","","","","","","","","","","","","","","","","","","","","","الجهاز المضطرب","","","","","","","","","","","","","","","","","التعديل مقفل. تفتحه من صفحة Reset","محفوظ","كلمة سر Factory Reset","كلمة السر خاطئة","عاد إلى إعدادات المصنع","كلمة سر القفل","قُفل التعديل","فُتح القفل","التاريخ مضبوط","الوقت: 4 أرقام، ساعة ودقيقة","اكتب 4 أرقام، مثل 1420","العنوان غير مضبوط","من {0} إلى {1}{2}","يجب أن يكون بين {0} و {1}","لوحة الأرقام","إغلاق","الشمس","سحب البيت","لوحة التحكّم","الشبكة","موجودة","مقطوعة","يعمل","متوقّف","انتبه: السحب {0} kW، والاشتراك يحمل {1}. سيفصل القاطع.","شغّل الجهاز المولّد تلقائياً عند {0}%.","رجوع","لم يُحفظ","لم يُحفظ التعديل","يمكنك مشاهدة كل شيء في الجهاز. الحفظ يحتاج إلى مفتاح.","يمكنك مشاهدة كل شيء في الجهاز. لتحفظ وتبرمج، يجب أن تكون مشتركاً في النسخة الكاملة.","لديّ مفتاح","أريد النسخة الكاملة","تابع المشاهدة","","انتهيت","","","","","","","افتح النسخة الكاملة","","","","","","","","","الواجهة","المولّد والأعطال والشبكة","› التطبيق","محاكي Deye 125 kW","","اسمك","رقم الواتساب (اختياري)","ابدأ التعلّم","تابع:","تابع المشاريع","اعرض نتيجتك","نتيجتي","الصفحات","المشاريع","تُفتح عندما تُنهي كل الصفحات.","عن المحاكي","محاكٍ للتدريب من MrElectroAI، وليس من شركة Deye. أرقام المشاريع للتمرين. عند الزبون، خذ الأرقام من دليل الجهاز ودليل البطارية. وهناك 8 صفحات شكلها تقريبي من دليل الجهاز.","وضع المدرّب مفعّل","اكتب اسمك أولاً","المدرّب","وضع المدرّب: كل الصفحات مفتوحة","أغلق وضع المدرّب","السابق","التالي","اعرض الأسئلة","جرّبها بنفسك","{0} من {1}","أعِد الأرقام","سؤال {0} / {1}","مراجعة: ادخل من الواجهة وابحث عن الخانة","ادخل إلى الصفحة الصحيحة أولاً","اضغط على خانة من الشاشة","هذه ليست الصفحة. ابحث في مكان آخر","صحيح","خطأ","في صفحة","ضغطت على {0}{1}. هذه: {2}","كلها صحيحة. هذه الصفحة التالية","أنهيت كل الصفحات. ابدأ المشاريع","الأخطاء: {0}","يجب أن تكون كلها صحيحة لتنتقل. راجع الشرح لهذه الأسئلة:","ارجع إلى الشرح","أعِد الأسئلة","مشروع {0} / 5","المطلوب ومواصفات الجهاز","افحص عملي","من الأول","عاد الجهاز كما استلمته","الجهاز مبرمج بشكل صحيح","المشروع التالي","اعرض نتيجتك وأرسلها","صحيح {0} من {1}","غيّرت حماية يُمنع لمسها.","زرّ «من الأول» يعيدها.","راجع صفحة: {0}","ما زالت هناك أخطاء، وسيعاود الزبون الاتصال. ابحث أكثر. بعد 3 محاولات يظهر لك مكانها.","نتيجة محاكي Deye 125 kW","الاسم:","الرقم:","الصفحات: {0} من {1}","المشاريع: {0} من 5","أغلاط الأسئلة: {0}","ملاحظة: فُعّل وضع المدرّب","أكثر الصفحات التي أخطأ فيها:","المشاريع:","منجز","ليس بعد","- {0}: {1} بعد {2} محاولة","أخطأ في:","،","لمس حماية ممنوعة","أنهيت المشاريع الـ5","ما زلت في الطريق","أرسل النتيجة إلى أنور ليرى أين كنت تخطئ.","يمكنك أن ترسل إلى أنور ما وصلت إليه.","اعرض التفاصيل","أرسلها عبر واتساب","انسخها","ابدأ من جديد","نُسخت","تعذّر النسخ. حدّد النص وانسخه","متأكّد؟ سيُمحى كل شيء","","","","","","","قصر: سلكان متلامسان","","","","","","","","","","","Frequency منخفضة","","","Frequency مرتفعة","","","فرغت البطارية","","","فولت البطارية مرتفع","","","","","","انقطع كابل BMS","","","","","","","","","","","","","","","الألواح مقلوبة + و−","","","عزل الألواح ضعيف","","","تسريب إلى الأرض","","","قفزة مفاجئة في التسريب","","","شرارة على الألواح","","","توقّفت المروحة","","","الجهاز ساخن","","","بورد الـ DC: فولت مرتفع","","","بورد الـ DC: فولت منخفض","","","بورد الـ DC لم يقلع","","","بورد الـ DC غير متوازن","","","بورد الـ DC: أمبير مرتفع","","","","","","","","","","","","","","","","","","","","","","","","","","انفلت كابل الـ Parallel","","","انطفأ جهاز Parallel","","","زرّ الطوارئ","","","غيّر الجهاز وضعه","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],["The manual does not explain this icon","The time is changed from Basic Setup","This is read-only","ON means it is running fine","The manual does not explain this page","Missing: the device manual does not explain it","so we do not guess what it does","The draw is above the {0} kW limit, because solar and battery were not enough","The draw is limited to {0} kW","Selling {0} kW to the grid","There is extra solar, and the device limits it because export is not allowed","The battery is charging {0} kW from the grid","Solar goes to the battery first, and the grid fills in for the house","The generator is running but not connected, because the grid is present","The generator is running, but the GEN input is not set for a generator","The battery emptied completely and the house went off. There is no Shut Down protection","The battery reached Shut Down ({0}%). The house is off until it returns to {1}%","The house needs {0} kW and the system gives {1} at most. Power went off, lower the load","No battery and no grid, and solar alone was not enough","The generator is idling, because solar is enough","The generator feeds the house and charges {0} kW","The generator feeds the house","The generator feeds the house only, and charging from it is not allowed","The battery is low and the buzzer is beeping","Solar and battery feed the house","The battery alone feeds the house","Solar feeds the house and charges the battery","The grid feeds the house","Solar feeds the house","Main screen","Date and time","The device clock. The whole TOU table follows it, so a wrong time means a wrong table.","Settings button","Opens Setting, and from there every page.","Panel power now, always positive. The dial goes from 0 to 125 kW and fills with the power.","The grid. Positive means you draw from it, negative means you export. A red X on the line appears when the grid is not connected. Tap for details.","ON means it is running fine. If there is a fault, its code appears here.","Battery power. Positive means discharging, negative means charging. The dot on the line moves the same way.","Power coming in from the generator.","What the customer draws now.","The i icon","It is on the screen, but the manual does not explain it, so we do not guess.","The two percentages","Battery state of charge. Probably one for BAT1 and one for BAT2. The manual does not explain them.","The customer's system is off. Where does the fault code appear on the main screen?","Where do you see how much the customer draws from the grid?","Where do you see if the battery is charging or discharging?","Where do you see what the house uses now?","The sun is strong. Where do you see how much the panels give?","You started the generator. Where do you check that it gives power?","Where do you see what is left in the battery?","You want to change a setting. Where do you enter?","Where do you check that the device time is right?","Battery readings","Status","Charging: it charges. Discharging: it discharges. Stand by: idle.","State of charge.","Battery voltage. This device is High Voltage, from 160 to 1000 volts.","Current. Negative is charging.","Power: volts times amps.","Battery temperature.","Opens the battery's own readings. If they are all zero, there is no communication with the BMS.","Where is the state of charge written?","You want to compare the battery voltage with your multimeter. Where?","Where do you see how many amps flow in the battery cable?","You worry that the battery is hot. Where do you look?","Where do you check that the BMS communicates?","Where does it say if it is charging or idle?","Where is the power in watts?","Grid readings","Grid frequency. Zero means the grid is off or not connected.","Total power from or to the grid.","Reading of the CT or Meter outside the device.","Reading of the sensors inside the device.","What the customer bought from the grid: today and total.","What was exported to the grid.","Voltage and current of each phase.","Graph","Opens the day, month and year graph.","Where do you see how much was bought from the grid today?","The utility says he exports. Where do you check?","You suspect a cut phase. Where do you look?","The generator is on the grid input and its speed is unstable. Which number do you watch?","You installed an external CT. Where do you see its reading?","Where is the reading of the sensor inside the device?","You want the graph of the month's draw. Where do you tap?","Where is the total grid draw now in watts?","Setting menu","Clock, language, screen and Reset.","Grid standard and the voltage and frequency limits.","Battery type, charging and discharge protection.","3 quick buttons.","Faults and their dates.","What is connected to the GEN input.","Selling, priority and the time table.","The device manual does not explain it, so we do not guess.","Network address (IP).","Linking several devices, the CT and special settings.","The system went off last night. Where do you see why?","The battery empties completely. Where do you enter?","The customer wants to stop exporting to the grid. Where do you enter?","You connected a generator to the GEN input. Where do you set it?","The device clock is wrong. Where do you enter?","The device disconnects each time the voltage drops. Where are the limits?","You want to link two devices. Where do you enter?","You want to change the IP address. Where do you enter?","You want to test the generator fast, with the fewest taps. Where?","","","","","","","","","Time and date","","","","","","","","Language","","","","","","","Screen and buzzer","","","","","","","Reset and lock","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","Voltage limits (IP)","","","","","","","","","","Frequency limits (IP)","","","","","F(W) high frequency","","","","","","","","","","","","","","","","F(W) low frequency","","","","","","V(W) according to voltage","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","Battery current limits","","","","","","","","","","","","","","","","","","","","","","","","","","","Generator time","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","The TOU time table","","","","","","","","","","","","","","","","","Days and export limit","","","","","","","","","The GEN input","","","","","","","","","","","","","","","","","","","","","","","Faults","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","Programming a new battery","","","","","","","","","","","","","","","","","","","","Reducing the customer's draw","","","","","","","","","","","","","","","","","","","","","","Backup system","","","","","","","","","","","","","","","","","","Generator with battery","","","The generator","","","","","","","","","","","","","","","","","","","","","","","","The messed-up device","","","","","","","","","","","","","","","","","Changes are locked. Unlock them from the Reset page","Saved","Factory Reset password","Wrong password","Back to factory settings","Lock password","Changes are now locked","Unlocked","The date is correct","Time: 4 digits, hour and minute","Type 4 digits, for example 1420","The address is not valid","From {0} to {1}{2}","Must be between {0} and {1}","Keypad","Close","Solar","House load","Control panel","The grid","present","off","running","stopped","Careful: the draw is {0} kW and the subscription holds {1}. The breaker will trip.","The device started the generator by itself at {0}%.","Back","Not saved","The change was not saved","You can look at everything on the device. Saving needs a key.","You can look at everything on the device. To save and program, you need the full version.","I have a key","I want the full version","Keep looking","","Finish","","","","","","","Open the full version","","","","","","","","","Main screen","Generator, faults and network","‹ App","Deye 125 kW simulator","","Your name","WhatsApp number (optional)","Start learning","Continue:","Continue the projects","See your results","My results","Pages","Projects","They open when you finish all the pages.","About the simulator","A training simulator by MrElectroAI, not by Deye. The numbers in the projects are for practice. At the customer's site, take the numbers from the device and battery manuals. On 8 pages the look is approximate, based on the device manual.","Coach mode is on","Type your name first","Coach","Coach mode: all pages are open","Coach mode is off","Previous","Next","Go to the questions","Try it yourself","{0} of {1}","Reset the numbers","Question {0} / {1}","Review: enter from the main screen and find the field","Open the right page first","Tap a field on the screen","This is not the page. Look somewhere else","Correct","Wrong","on page","You tapped {0}{1}. This is: {2}","All correct. Here is the next page","You finished all the pages. Start the projects","{0} wrong","All must be correct to move on. Review the explanation for these questions:","Back to the explanation","Repeat the questions","Project {0} / 5","The task and the device sheet","Check my work","Start over","The device is back to how you received it","The device is programmed correctly","Next project","See your results and send them","{0} of {1} correct","You changed a protection that must not be touched.","The \"Start over\" button restores it.","Review page: {0}","There are still mistakes, and the customer will call again. Look harder. After 3 tries it shows you where.","Deye 125 kW simulator results","Name:","Number:","Pages: {0} of {1}","Projects: {0} of 5","Wrong answers: {0}","Note: coach mode was opened","Pages with the most mistakes:","Projects:","done","not yet","- {0}: {1} after {2} tries","Mistakes in:",",","Touched a forbidden protection","You finished all 5 projects","You are on your way","Send the results to Anwar so he can see where you went wrong.","You can send Anwar how far you got.","See the details","Send on WhatsApp","Copy","Start again","Copied","Copying did not work. Select the text and copy it","Sure? It erases everything","","","","","","","Short circuit","","","","","","","","","","","Low Frequency","","","High Frequency","","","The battery is empty","","","Battery voltage is high","","","","","","BMS cable cut","","","","","","","","","","","","","","","Panels reversed + and −","","","Weak panel insulation","","","Leakage to earth","","","Leakage jumped suddenly","","","Arc on the panels","","","The fan stopped","","","The device is hot","","","DC board: high voltage","","","DC board: low voltage","","","DC board did not start","","","DC board not balanced","","","DC board: high current","","","","","","","","","","","","","","","","","","","","","","","","","","The Parallel cable came off","","","A Parallel device went off","","","Emergency button","","","The device changed its mode","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],["Le manuel n'explique pas cette icône","L'heure se change dans Basic Setup","Lecture seule","ON : tout fonctionne bien","Le manuel n'explique pas cette page","Manquant : le manuel de l'appareil ne l'explique pas","donc on ne devine pas son rôle","Le soutirage dépasse la limite de {0} kW, car le solaire et la batterie n'ont pas suffi","Le soutirage est limité à {0} kW","Il vend {0} kW au réseau","Il y a trop de solaire, l'appareil le limite car l'injection est interdite","La batterie charge {0} kW depuis le réseau","Le solaire va d'abord à la batterie, et le réseau complète pour la maison","Le groupe tourne mais n'est pas connecté, car le réseau est présent","Le groupe tourne, mais l'entrée GEN n'est pas réglée pour un groupe","La batterie s'est vidée et la maison est coupée. Il n'y a pas de protection Shut Down","La batterie a atteint Shut Down ({0}%). La maison est coupée jusqu'au retour à {1}%","La maison demande {0} kW et le système donne {1} au maximum. Coupure, réduis la charge","Ni batterie ni réseau, et le solaire seul n'a pas suffi","Le groupe tourne à vide, car le solaire suffit","Le groupe alimente la maison et charge {0} kW","Le groupe alimente la maison","Le groupe alimente la maison seulement, la charge n'est pas autorisée","La batterie est basse et le buzzer sonne","Le solaire et la batterie alimentent la maison","La batterie seule alimente la maison","Le solaire alimente la maison et charge la batterie","Le réseau alimente la maison","Le solaire alimente la maison","Écran principal","Date et heure","L'horloge de l'appareil. Tout le tableau TOU la suit : si l'heure est fausse, le tableau l'est aussi.","Bouton des réglages","Ouvre Setting, et de là toutes les pages.","Puissance des panneaux, toujours positive. Le cadran va de 0 à 125 kW et se colore selon la puissance.","Le réseau. Positif : tu soutires. Négatif : tu injectes. Un X rouge apparaît sur la ligne si le réseau n'est pas là. Un appui ouvre les détails.","ON : tout va bien. En cas de défaut, son code s'affiche ici.","Puissance de la batterie. Positif : décharge. Négatif : charge. Le point sur la ligne va dans le même sens.","Puissance qui arrive du groupe.","Ce que le client consomme maintenant.","L'icône i","Elle est à l'écran, mais le manuel ne l'explique pas, donc on ne devine pas.","Les deux pourcentages","Niveau de charge de la batterie. Sans doute un pour BAT1 et un pour BAT2. Le manuel ne les explique pas.","Le système du client est éteint. Où s'affiche le code du défaut sur l'écran principal ?","Où vois-tu combien le client soutire du réseau ?","Où vois-tu si la batterie charge ou se décharge ?","Où vois-tu ce que la maison consomme maintenant ?","Le soleil est fort. Où vois-tu combien donnent les panneaux ?","Tu as démarré le groupe. Où vérifies-tu qu'il donne ?","Où vois-tu ce qu'il reste dans la batterie ?","Tu veux changer un réglage. Par où entres-tu ?","Où vérifies-tu l'heure de l'appareil ?","Mesures de la batterie","État","Charging : elle charge. Discharging : elle se décharge. Stand by : au repos.","Niveau de charge.","Tension de la batterie. Cet appareil est High Voltage, de 160 à 1000 volts.","Courant. Négatif : charge.","Puissance : volts fois ampères.","Température de la batterie.","Ouvre les mesures de la batterie elle-même. Si tout est à zéro, pas de communication avec le BMS.","Où est écrit le niveau de charge ?","Tu veux comparer la tension de la batterie avec ton multimètre. Où ?","Où vois-tu le courant qui passe dans le câble de la batterie ?","Tu crains que la batterie soit chaude. Où regardes-tu ?","Où vérifies-tu la communication avec le BMS ?","Où est-il écrit si elle charge ou si elle est au repos ?","Où est la puissance en watts ?","Lecture du réseau","Fréquence du réseau. Zéro : réseau coupé ou non branché.","Puissance totale du réseau ou vers le réseau.","Mesure du CT ou du Meter extérieur.","Mesure des capteurs internes.","Ce que le client a acheté au réseau : jour et total.","Ce qui a été injecté dans le réseau.","Tension et courant de chaque phase.","Graphique","Ouvre le graphique du jour, du mois et de l'année.","Où vois-tu combien a été acheté au réseau aujourd'hui ?","Le fournisseur dit qu'il injecte. Où vérifies-tu ?","Tu soupçonnes une phase coupée. Où regardes-tu ?","Le groupe est sur l'entrée réseau et sa vitesse n'est pas stable. Quelle valeur surveilles-tu ?","Tu as posé un CT extérieur. Où vois-tu sa mesure ?","Où est la mesure du capteur interne de l'appareil ?","Tu veux le graphique du mois. Où appuies-tu ?","Où est le soutirage total en watts ?","Menu Setting","Heure, langue, écran et Reset.","Norme du réseau, limites de tension et de fréquence.","Type de batterie, charge et protection de décharge.","3 boutons rapides.","Défauts et leurs dates.","Ce qui est branché sur l'entrée GEN.","Vente, priorité et tableau horaire.","Le manuel de l'appareil ne l'explique pas, donc on ne devine pas.","Adresse réseau (IP).","Liaison de plusieurs appareils, CT et réglages spéciaux.","Le système s'est coupé hier soir. Où vois-tu pourquoi ?","La batterie se vide complètement. Où entres-tu ?","Le client ne veut plus injecter. Où entres-tu ?","Tu as branché un groupe sur l'entrée GEN. Où le règles-tu ?","L'heure de l'appareil est fausse. Où entres-tu ?","L'appareil se déconnecte dès que la tension baisse. Où sont les limites ?","Tu veux relier deux appareils. Où entres-tu ?","Tu veux changer l'adresse IP. Où entres-tu ?","Tu veux tester le groupe vite, en peu d'appuis. Où ?","","","","","","","","","Heure et date","","","","","","","","Langue","","","","","","","Écran et buzzer","","","","","","","Reset et verrouillage","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","Limites de tension (IP)","","","","","","","","","","Limites de fréquence (IP)","","","","","F(W) fréquence haute","","","","","","","","","","","","","","","","F(W) fréquence basse","","","","","","V(W) selon la tension","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","Limites de courant de la batterie","","","","","","","","","","","","","","","","","","","","","","","","","","","Temps du groupe","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","Le tableau horaire TOU","","","","","","","","","","","","","","","","","Jours et limite d'injection","","","","","","","","","L'entrée GEN","","","","","","","","","","","","","","","","","","","","","","","Défauts","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","Programmer une nouvelle batterie","","","","","","","","","","","","","","","","","","","","Réduire le soutirage du client","","","","","","","","","","","","","","","","","","","","","","Système Backup","","","","","","","","","","","","","","","","","","Groupe avec batterie","","","Le groupe","","","","","","","","","","","","","","","","","","","","","","","","L'appareil déréglé","","","","","","","","","","","","","","","","","Modifications verrouillées. Déverrouille depuis la page Reset","Enregistré","Mot de passe Factory Reset","Mot de passe incorrect","Retour aux réglages d'usine","Mot de passe de verrouillage","Modifications verrouillées","Déverrouillé","La date est correcte","Heure : 4 chiffres, heure et minute","Tape 4 chiffres, par exemple 1420","L'adresse n'est pas valide","De {0} à {1}{2}","Doit être entre {0} et {1}","Clavier","Fermer","Solaire","Charge de la maison","Panneau de commande","Le réseau","présent","coupé","en marche","arrêté","Attention : soutirage de {0} kW, et l'abonnement supporte {1}. Le disjoncteur va sauter.","L'appareil a démarré le groupe tout seul à {0}%.","Retour","Non enregistré","La modification n'est pas enregistrée","Tu peux tout regarder sur l'appareil. Pour enregistrer, il faut une clé.","Tu peux tout regarder sur l'appareil. Pour enregistrer et programmer, il faut la version complète.","J'ai une clé","Je veux la version complète","Continuer à regarder","","Terminer","","","","","","","Ouvrir la version complète","","","","","","","","","Écran d'accueil","Groupe, défauts et réseau","‹ Application","Simulateur Deye 125 kW","","Ton nom","Numéro WhatsApp (facultatif)","Commencer","Continuer :","Continuer les projets","Voir tes résultats","Mes résultats","Pages","Projets","Ils s'ouvrent quand toutes les pages sont finies.","À propos du simulateur","Simulateur de formation de MrElectroAI, pas de Deye. Les valeurs des projets sont pour l'exercice. Chez le client, prends celles des manuels de l'appareil et de la batterie. Sur 8 pages, l'aspect est approximatif, d'après le manuel.","Mode formateur activé","Écris d'abord ton nom","Formateur","Mode formateur : toutes les pages sont ouvertes","Mode formateur désactivé","Précédent","Suivant","Passer aux questions","Essaie toi-même","{0} sur {1}","Remettre les valeurs","Question {0} / {1}","Révision : pars de l'écran principal et trouve le champ","Ouvre d'abord la bonne page","Appuie sur un champ de l'écran","Ce n'est pas la bonne page. Cherche ailleurs","Correct","Faux","à la page","Tu as appuyé sur {0}{1}. C'est : {2}","Tout est juste. Voici la page suivante","Tu as fini toutes les pages. Commence les projets","{0} erreurs","Tout doit être juste pour avancer. Revois l'explication de ces questions :","Revenir à l'explication","Refaire les questions","Projet {0} / 5","La demande et la fiche de l'appareil","Vérifier mon travail","Recommencer","L'appareil est revenu à l'état de départ","L'appareil est bien programmé","Projet suivant","Voir tes résultats et les envoyer","{0} sur {1} corrects","Tu as changé une protection interdite.","Le bouton « Recommencer » la remet.","Revois la page : {0}","Il reste des erreurs, et le client va rappeler. Cherche encore. Après 3 essais, il te montre où.","Résultats du simulateur Deye 125 kW","Nom :","Numéro :","Pages : {0} sur {1}","Projets : {0} sur 5","Erreurs aux questions : {0}","Remarque : le mode formateur a été ouvert","Pages avec le plus d'erreurs :","Projets :","terminé","pas encore","- {0} : {1} après {2} essais","Erreurs dans :",",","A touché une protection interdite","Tu as fini les 5 projets","Tu es en chemin","Envoie les résultats à Anwar pour qu'il voie tes erreurs.","Tu peux envoyer à Anwar où tu en es.","Voir les détails","Envoyer sur WhatsApp","Copier","Recommencer à zéro","Copié","La copie n'a pas marché. Sélectionne le texte et copie-le","Sûr ? Cela efface tout","","","","","","","Court-circuit","","","","","","","","","","","Frequency basse","","","Frequency haute","","","La batterie est vide","","","Tension de batterie haute","","","","","","Câble BMS coupé","","","","","","","","","","","","","","","Panneaux inversés + et −","","","Isolation des panneaux faible","","","Fuite à la terre","","","Fuite montée d'un coup","","","Arc sur les panneaux","","","Le ventilateur s'est arrêté","","","L'appareil est chaud","","","Carte DC : tension haute","","","Carte DC : tension basse","","","La carte DC n'a pas démarré","","","Carte DC déséquilibrée","","","Carte DC : courant élevé","","","","","","","","","","","","","","","","","","","","","","","","","","Le câble Parallel s'est débranché","","","Un appareil Parallel s'est éteint","","","Bouton d'urgence","","","L'appareil a changé de mode","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""]];
const _t=i=>_L[LG][i],_f=(i,...a)=>_L[LG][i].replace(/\{(\d+)\}/g,(m,n,o)=>LG&&o>0&&typeof a[n]=='string'&&/^(The|Le|La|Les|L') ?[a-zé]/.test(a[n])?a[n][0].toLowerCase()+a[n].slice(1):a[n]);
const _AR=f=>{const g=LG;if(!g)return f();LG=0;let t;try{t=f()}finally{LG=g}const R=_L[g].map((s,i)=>[s,_L[0][i]]).filter(p=>p[0].length>5&&!/\{\d/.test(p[0])).flatMap(p=>p[0].length>70?[p,[p[0].slice(0,70)+'…',p[1].slice(0,70)+(p[1].length>70?'…':'')]]:[p]).sort((a,b)=>b[0].length-a[0].length);for(const[a,b]of R)t=t.split(a).join(b);return t};;window.DEMO={"total":41,"pr":[_t(483),_t(503),_t(525),_t(543),_t(570)],"more":{"basic":"Basic Setup","time":_t(115),"lang":_t(123),"display":_t(130),"reset":_t(137),"gridsetup":"Grid Setup","gtype":"Grid Type","connect":"Connect","reconnect":"Reconnect After Trip","ip":_t(176),"ipf":_t(186),"fw":_t(191),"fwu":_t(207),"vw":_t(213),"vq":"V(Q)","pq":"P(Q)","ppf":"P(PF)","lvrt":"LVRT / HVRT","battery":"Battery Setup","battype":"Battery Type","batparam":_t(285),"charge":"Battery Charge","chparam":_t(312),"shutdown":"Shut Down","system":"System Mode","limited":"System Limited","tou":_t(356),"sysmode":_t(373),"gen":_t(382),"quick":"Quick Control","fault":_t(405),"net":"Network","advance":"Advance","multi":"Multi-Inverter","pshave":"P-Shave","wind":"Wind Turbine","ct":"CT Check"},"pitch":"","get":[]};window.NOSAVE=1;

;
// شاشات الجهاز على لوحة 560×340، بنفس أماكن الخانات عالجهاز
const FACTORY = {
  clock:'09:37', date:'2026-12-23', h24:true, sync:true, lang:'English', bright:100, sleep:true, beeper:true, beepOver:true, lock:false,
  gstd:0, freq:'50Hz', phase:'0/120/240', invV:'LN:230VAC LL:400VAC', ramp:10, reramp:10, retime:60,
  ov10:260, hv1:265, hv1t:.1, hv2:265, hv2t:.1, hv3:265, lv1:185, lv1t:.1, lv2:185, lv2t:.1, lv3:185,
  hf1:51.5, hf1t:.1, hf2:51.5, hf2t:.1, hf3:51.5, lf1:48, lf1t:.1, lf2:48, lf2t:.1, lf3:48,
  phf:false, plf:false, pn:true, droop:40, sf:50.2, sd:0, ef:50.2, ed:0, droopU:40, sfU:49.8, sdU:0, efU:49.8, edU:0,
  cosphi:1, pu:false, puT:6553.5, v1:109, v2:110, v3:111, v4:111, p1:100, p2:20, p3:20, p4:20,
  qu:false, quT:6553.5, qv1:0, qv2:0, qv3:0, qv4:0, qq1:0, qq2:0, qq3:0, qq4:0,
  fixQ:0, qpT:6553.5, qp:false, a1:655, a2:655, a3:655, a4:655, b1:0, b2:0, b3:0, b4:0,
  pf1:0, pf2:0, pf3:0, pf4:0, pp1:0, pp2:0, pp3:0, pp4:0, lockin:0, lockout:0,
  lvrt:false, hvrt:false, zero:true, r1:0, r2:0, r3:0, r4:0, r5:0, s1:0, s2:0, s3:0, s4:0, s5:0,
  batt:'Lithium', offbat:false, parbat:true, force:true, cap:200, maxCh:100, maxDis:100,
  genStart:20, genStop:95, genA:100, gridStart:95, gridStop:100, gridA:100, genCharge:true, genSignal:true, gridCharge:true, gridSS:false, cutoff:false,
  runMax:24, down:0, lith:0, shut:0, low:0, restart:0,
  mode:'Zero Export To Load', solarSell:false, prio:'Batt First', zeroW:150, maxPV:137500, maxSell:100, shave:true, shaveW:125000,
  useTimer:true, tou:['01:00','05:00','09:00','13:00','17:00','21:00'].map((t,i)=>({t,p:125000,b:20,g:i%5?80:100,grid:false,gen:false,sell:false})),
  days:[true,true,true,true,true,true,true], soft:true, softP:.1, hard:false, hardP:10.5,
  genPort:'Generator Input', genShave:true, genOnGrid:false, genW:60610, acGrid:true, acLoad:true,
  dhcp:'Manual', ip:'10.10.10.200', mask:'255.255.255.0', gw:'10.10.10.1',
  parallel:false, role:'Slave', addr:1, baud:'115200', exmeter:false, meter:'No Meter', meter2:false, mppt:false,
  arc:false, arcClr:false, self:false, drm:true, nbond:false, asym:false, cei:false, island:true, ups:'normal', ct:6000, varcomp:false, fiber:false,
  wind:Array(10).fill(false), ctcheck:false, ctph:['A','B','C'], ctpol:['+','+','+'], ctdone:false,
  faults:[['F56','BAT1_VoltLow_Fault','12-23 09:30'],['F56','BAT1_VoltLow_Fault','12-23 01:39'],['F56','BAT1_VoltLow_Fault','12-23 01:35'],['F56','BAT1_VoltLow_Fault','12-21 18:10'],['W03','Grid_phase_warn','12-21 11:39'],['F56','BAT1_VoltLow_Fault','12-20 23:45']],
  flow:{pv:30.97,load:38.6,bat:7.78,grid:0,gen:0,soc:62,u:498,gridOn:false}
};
// حدود كل رقم: [أقل، أعلى، الوحدة، منازل عشرية]
const LIM = {
  bright:[0,100,'%'], gstd:[0,37,''], ramp:[0,999,' S'], reramp:[0,999,' S'], retime:[0,999,' S'], droop:[0,100,' %Pmom/Hz'], droopU:[0,100,' %Pmom/Hz'],
  cap:[0,9999,' Ah'], maxCh:[0,200,' A'], maxDis:[0,200,' A'], genStart:[0,100,'%'], genStop:[0,100,'%'], genA:[0,200,' A'], gridStart:[0,100,'%'], gridStop:[0,100,'%'], gridA:[0,200,' A'],
  runMax:[0,24,' h',1], down:[0,24,' h',1], lith:[0,99,''], shut:[0,100,' %'], low:[0,100,' %'], restart:[0,100,' %'],
  zeroW:[0,1000,'W'], maxPV:[0,200000,' W'], maxSell:[0,137500,' W'], shaveW:[0,137500,'W'], softP:[0,110,'%Pmax',1], hardP:[0,110,'%Pmax',1], genW:[0,137500,' W'],
  addr:[1,99,''], ct:[1,9999,':1'], cosphi:[0,1,'',3], fixQ:[0,100,'%',1], lockin:[0,100,'%',1], lockout:[0,100,'%',1]
};
for (const k of ['ov10','hv1','hv2','hv3','lv1','lv2','lv3']) LIM[k]=[0,400,'V',1];
for (const k of ['hv1t','hv2t','lv1t','lv2t','hf1t','hf2t','lf1t','lf2t','s1','s2','s3','s4','s5']) LIM[k]=[0,100,'s',2];
for (const k of ['hf1','hf2','hf3','lf1','lf2','lf3','sf','ef','sfU','efU']) LIM[k]=[0,65,' Hz',2];
for (const k of ['sd','ed','sdU','edU']) LIM[k]=[0,100,' s',2];
for (const k of ['v1','v2','v3','v4','qv1','qv2','qv3','qv4']) LIM[k]=[0,150,' %Un',1];
for (const k of ['p1','p2','p3','p4','qq1','qq2','qq3','qq4','a1','a2','a3','a4','b1','b2','b3','b4','r1','r2','r3','r4','r5','pp1','pp2','pp3','pp4']) LIM[k]=[0,655,' %'];
for (const k of ['pf1','pf2','pf3','pf4']) LIM[k]=[0,1,'',3];
for (const k of ['puT','quT','qpT']) LIM[k]=[0,6553.5,'s',1];
const CYCLE = { freq:['50Hz','60Hz'], phase:['0/120/240','0/240/120'], invV:['LN:220VAC LL:380VAC','LN:230VAC LL:400VAC'], dhcp:['Manual','DHCP'], role:['Slave','Master'], meter:['No Meter','Meter 1'], baud:['9600','115200'] };

// أنواع الخانات: x و y بالنص العمودي، n = رقم الشرح
const T=(x,y,s,o={})=>({k:'t',x,y,s,...o});
const C=(x,y,key,s,n,o={})=>({k:'c',x,y,key,s,n,...o});            // مربّع
const R=(x,y,key,s,n,o={})=>({k:'r',x,y,key,s,n,v:o.v||s,...o});    // دائرة اختيار
const B=(x,y,w,key,s,n,o={})=>({k:'b',x,y,w,key,s,n,...o});         // شريط فيه مربّع
const F=(x,y,w,s,key,n,o={})=>({k:'f',x,y,w,h:o.h||38,s,key,n,...o}); // خانة رقم بسطر
const G=(x,y,w,s,key,n,o={})=>F(x,y,w,s,key,n,{h:58,col:1,...o});   // خانة بسطرين
const I=(x,y,ic,s,go,n)=>({k:'i',x,y,ic,s,go,n});

const tb=(...a)=>a;
const TABS={
  type:tb(['Mode','gtype'],['Frequency','gfreq'],['Type','gphase'],['INV Output Voltage','ginv']),
  con:tb(['Nominal Connect','connect'],['Reconnect After Trip','reconnect'],['Other','conother']),
  ip:tb(['Voltage','ip'],['Frequency','ipf']), fw:tb(['Over Frequency','fw'],['Under Frequency','fwu']),
  vw:tb(['V(W)','vw'],['V(Q)','vq']), pq:tb(['P(Q)','pq'],['P(PF)','ppf']),
  bt:tb(['Type Options','battype'],['Parameters','batparam']), bc:tb(['Gen/Grid','charge'],['Parameters','chparam']),
  tm:tb(['Time','time'],['Date','date']), wd:tb(['DC','wind'],['V/I','windvi'])
};
const SCREENS = {
  main:{ title:'', el:()=>[{k:'home'},
    {k:'h',x:18,y:6,w:40,h:34,msg:_t(0),s:'Info',n:9,b:[60,14]},{k:'h',x:74,y:6,w:232,h:34,msg:_t(1),s:'Time',n:1,b:[192,22]},{k:'h',x:500,y:2,w:46,h:42,go:'setting',s:'Setting',n:2,b:[496,34]},
    {k:'h',x:22,y:48,w:200,h:128,msg:_t(2),s:'PV',n:3,b:[34,62]},{k:'h',x:338,y:48,w:202,h:112,go:'grid',s:'Grid',n:4,b:[528,62]},
    {k:'h',x:238,y:156,w:88,h:58,msg:_t(3),s:'Inverter',n:5,b:[240,160]},{k:'h',x:22,y:200,w:200,h:120,go:'batread',s:'Battery',n:6,b:[34,214]},
    {k:'h',x:340,y:164,w:86,h:72,msg:_t(2),s:'Generator',n:7,b:[366,196]},{k:'h',x:340,y:240,w:200,h:90,msg:_t(2),s:'Load',n:8,b:[528,214]},
    {k:'h',x:12,y:322,w:166,h:18,go:'batread',s:'SOC',n:10,b:[94,324]}]},
  batread:{ title:'Battery', back:'main', approx:1, el:S=>[
    T(40,84,'Battery 1',{w:700,z:20}), T(40,122,S.flow.bat<0?'Charging':S.flow.bat>0?'Discharging':'Stand by',{n:1,c:1}), T(40,160,'SOC:  '+Math.round(S.flow.soc)+' %',{n:2,c:1}),
    T(40,198,'U:  '+S.flow.u+' V',{n:3,c:1}), T(40,236,'I:  '+(S.flow.bat*1000/S.flow.u).toFixed(1)+' A',{n:4,c:1}), T(40,274,'Power:  '+Math.round(S.flow.bat*1000)+' W',{n:5,c:1}),
    T(300,122,'Temp:  25.0 C',{n:6,c:1}), {k:'n',x:300,y:160,w:200,h:90,s:'BMS',v:'Li-BMS',n:7} ]},
  grid:{ title:'Grid', back:'main', el:S=>{const on=S.flow.gridOn,p=S.flow.grid*1000;return [
    {k:'p',x:18,y:52,w:250,h:96},{k:'p',x:284,y:52,w:236,h:204},{k:'p',x:18,y:158,w:250,h:98},{k:'p',x:18,y:264,w:424,h:60},
    T(30,74,'Fre:',{n:1}),T(134,74,on?'50.0 Hz':'0.0 Hz',{c:1}),T(30,122,'Power:',{n:2}),T(156,122,(on?p:0)+'W',{c:1}),
    ...[1,2,3].map((i,j)=>T(30,175+j*27,`CT${i}:`,{n:j?-3:3})),...[1,2,3].map((i,j)=>T(84,175+j*27,(on?Math.round(p/3):0)+'W',{c:1})),
    ...[1,2,3].map((i,j)=>T(150,175+j*27,`LD${i}:`,{n:j?-4:4})),...[1,2,3].map((i,j)=>T(204,175+j*27,(on?Math.round(p/3):0)+'W',{c:1})),
    {k:'pill',x:404,y:80,s:'BUY',n:5},T(310,110,'Today',{n:-5}),T(394,110,'23 KWh',{c:1,n:-5}),T(310,134,'Total',{n:-5}),T(394,134,'57 KWH',{c:1,n:-5}),
    {k:'pill',x:404,y:167,s:'SELL',n:6},T(310,195,'Today',{n:-6}),T(394,195,'57 KWh',{c:1,n:-6}),T(310,222,'Total',{n:-6}),T(394,222,'143 KWH',{c:1,n:-6}),
    ...[1,2,3].flatMap((i,j)=>[T(30+j*134,290,`L${i}:`,{n:j?-7:7}),T(60+j*134,277,on?'229V':'0V',{c:1}),T(60+j*134,302,on?Math.abs(p/3/229).toFixed(1)+'A':'0.0A',{c:1})]),
    {k:'chart',x:478,y:272,n:8} ]}},
  setting:{ title:'Setting', back:'main', el:()=>[
    I(88,112,'gear','Basic\nSetup','basic',1),I(180,112,'tower','Grid\nSetup','gridsetup',2),I(276,112,'bat','Battery\nSetup','battery',3),I(370,112,'switch','Quick\nControl','quick',4),I(464,112,'x','Fault\nCode','fault',5),
    I(88,236,'node','Aux\nLoad','gen',6),I(180,236,'grid4','System\nMode','system',7),I(276,236,'link','Smart\nLink','smart',8),I(370,236,'net','Net','net',9),I(464,236,'slide','Advance','advance',10)]},
  basic:{ title:'Basic Setup', back:'setting', el:()=>[I(118,160,'clock','Time\nDate','time',1),I(220,160,'lang','Language','lang',2),I(322,160,'eye','Display','display',3),I(424,160,'loop','Reset','reset',4)]},
  time:{ title:'Basic Setup', sub:'Time & Date', back:'basic', tabs:TABS.tm, el:S=>[
    T(140,88,'Hours',{m:1}),T(290,88,'Minutes',{m:1}),T(408,88,'Seconds',{m:1}),{k:'clock',x:88,y:150,w:386,key:'clock',n:1},
    T(270,222,'Use Side To Select A Number',{m:1,z:14,w:700}),C(136,254,'h24','24-Hour',2),C(310,254,'sync','Time Syncs',3)]},
  date:{ title:'Basic Setup', sub:'Time & Date', back:'basic', approx:1, tabs:TABS.tm, el:S=>[F(100,150,360,'Date','date',1,{h:60})]},
  lang:{ title:'Basic Setup', sub:'Language', back:'basic', el:()=>[...['English','French','Spanish','Portuguese'].map((l,i)=>R(172,110+i*53,'lang',l,i?-1:1,{bar:240})),T(280,316,'Select your default Language',{m:1,n:2,z:16})]},
  display:{ title:'Basic Setup', sub:'Display', back:'basic', el:S=>[{k:'bright',x:72,y:104,w:406,key:'bright',n:1},B(76,198,404,'sleep','LCD Auto Sleep Mode',2,{r:1}),B(76,254,404,'beeper','Beeper',3,{r:1})]},
  reset:{ title:'Basic Setup', sub:'Reset', back:'basic', el:()=>[B(102,136,360,'_reset','Factory Reset',1,{r:1}),B(102,196,360,'_lock','Lock All Changes',2,{r:1})]},
  gridsetup:{ title:'Grid Setup', back:'setting', el:()=>[
    I(168,120,'leaf','Type','gtype',1),I(290,120,'conn','Connect','connect',2),I(410,120,'shield','IP','ip',3),
    I(104,234,'pf','F(W)','fw',4),I(222,234,'vwq','V(W)\nV(Q)','vw',5),I(344,234,'pq','P(Q)\nP(PF)','pq',6),I(458,234,'rt','H/LVRT','lvrt',7)]},
  gtype:{ title:'Grid', sub:'Type', back:'gridsetup', tabs:TABS.type, tn:[2,3,4,5], el:S=>[T(280,102,'Press UP or DOWN button to switch option.',{m:1,z:17}),
    {k:'std',x:50,y:158,w:466,key:'gstd',n:1}]},
  gfreq:{ title:'Grid', sub:'Frequency', back:'gridsetup', approx:1, tabs:TABS.type, el:()=>[R(170,130,'freq','50Hz',1,{bar:220}),R(170,190,'freq','60Hz',2,{bar:220})]},
  gphase:{ title:'Grid', sub:'Type', back:'gridsetup', approx:1, tabs:TABS.type, el:()=>[R(170,130,'phase','0/120/240',1,{bar:220}),R(170,190,'phase','0/240/120',2,{bar:220})]},
  ginv:{ title:'Grid', sub:'INV Output Voltage', back:'gridsetup', approx:1, tabs:TABS.type, el:()=>[R(120,130,'invV','LN:220VAC LL:380VAC',1,{bar:330}),R(120,190,'invV','LN:230VAC LL:400VAC',2,{bar:330})]},
  connect:{ title:'Grid', sub:'Connect', back:'gridsetup', tabs:TABS.con, tn:[2,3,4], el:()=>[G(20,176,510,'Normal Ramp rate','ramp',1)]},
  reconnect:{ title:'Grid', sub:'Connect', back:'gridsetup', approx:1, tabs:TABS.con, el:()=>[G(20,120,510,'Reconnect Ramp rate','reramp',1),G(20,190,510,'Reconnection Time','retime',2)]},
  conother:{ title:'Grid', sub:'Connect', back:'gridsetup', approx:1, tabs:TABS.con, el:()=>[T(280,170,_t(4),{m:1,z:20})]},
  ip:{ title:'Grid', sub:'IP', back:'gridsetup', tabs:TABS.ip, tn:[0,5], el:()=>[
    F(36,96,482,'Over Voltage U (10min, running mean)','ov10',1),
    ...[1,2].flatMap((i,j)=>[F(36,146+j*52,232,'HV'+i,'hv'+i,j?-2:2,{k2:`hv${i}t`}),F(286,146+j*52,232,'LV'+i,'lv'+i,j?-3:3,{k2:`lv${i}t`})]),F(36,250,232,'HV3','hv3',4),F(286,250,232,'LV3','lv3',-4)]},
  ipf:{ title:'Grid', sub:'IP', back:'gridsetup', approx:1, tabs:TABS.ip, el:()=>[
    ...[1,2].flatMap((i,j)=>[F(36,116+j*56,232,'HF'+i,'hf'+i,j?-1:1,{k2:`hf${i}t`}),F(286,116+j*56,232,'LF'+i,'lf'+i,j?-2:2,{k2:`lf${i}t`})]),F(36,228,232,'HF3','hf3',-1),F(286,228,232,'LF3','lf3',-2)]},
  fw:{ title:'Grid', sub:'F(W)', back:'gridsetup', tabs:TABS.fw, tn:[0,9], el:()=>[C(24,70,'phf','P(Hf)',1),C(176,70,'plf','P(Lf)',2),C(336,70,'pn','Pn/Pmax',3),
    G(22,130,250,'Droop F','droop',4),G(22,194,250,'Start Frequency F','sf',5),G(284,194,250,'Start Delay F','sd',6),G(22,258,250,'Stop Frequency F','ef',7),G(284,258,250,'Stop Delay F','ed',8)]},
  fwu:{ title:'Grid', sub:'F(W)', back:'gridsetup', approx:1, tabs:TABS.fw, el:()=>[C(24,70,'phf','P(Hf)'),C(176,70,'plf','P(Lf)'),C(336,70,'pn','Pn/Pmax'),
    G(22,130,250,'Droop U','droopU',1),G(22,194,250,'Start Frequency U','sfU',2),G(284,194,250,'Start Delay U','sdU',0),G(22,258,250,'Stop Frequency U','efU',3),G(284,258,250,'Stop Delay U','edU',0)]},
  vw:{ title:'Grid', sub:'V(W) V(Q)', back:'gridsetup', tabs:TABS.vw, tn:[0,6], el:()=>[F(236,34,196,'Mincosphi','cosphi',1,{h:32}),C(36,88,'pu','P(U)',2),F(312,88,220,'R.T(3Tau)','puT',3),
    ...[1,2,3,4].flatMap((i,j)=>[F(36,134+j*47,246,'V'+i,'v'+i,j?-4:4),F(292,134+j*47,240,'P'+i,'p'+i,j?-5:5)])]},
  vq:{ title:'Grid', sub:'V(W) V(Q)', back:'gridsetup', approx:1, tabs:TABS.vw, el:()=>[C(36,88,'qu','Q(U)',1),F(312,88,220,'R.T(3Tau)','quT',0),
    ...[1,2,3,4].flatMap((i,j)=>[F(36,134+j*47,246,'V'+i,'qv'+i,j?-2:2),F(292,134+j*47,240,'Q'+i,'qq'+i,j?-3:3)])]},
  pq:{ title:'Grid', sub:'P(Q)P(PF)', back:'gridsetup', tabs:TABS.pq, tn:[0,6], el:()=>[F(30,78,164,'Fixed Q','fixQ',1),F(202,78,206,'R.T(3Tau)','qpT',2,{sm:1}),C(420,78,'qp','Q(P)',3),
    ...[1,2,3,4].flatMap((i,j)=>[F(30,132+j*47,226,'P'+i,'a'+i,j?-4:4),F(272,132+j*47,226,'Q'+i,'b'+i,j?-5:5)])]},
  ppf:{ title:'Grid', sub:'P(Q)P(PF)', back:'gridsetup', approx:1, tabs:TABS.pq, el:()=>[F(30,78,226,'Lock-in/Pn','lockin',1),F(272,78,226,'Lock-out/Pn','lockout',2),
    ...[1,2,3,4].flatMap((i,j)=>[F(30,132+j*47,226,'P'+i,'pp'+i,j?-3:3),F(272,132+j*47,226,'PF'+i,'pf'+i,j?-4:4)])]},
  lvrt:{ title:'Grid', sub:'LVRT', back:'gridsetup', el:()=>[C(20,82,'lvrt','LVRT',1),C(194,82,'hvrt','HVRT',2),C(356,82,'zero','Zero I enable',3),
    ...['HV3','HV2','HV1','LV1','LV2'].flatMap((s,j)=>[F(20,130+j*44,240,s,'r'+(j+1),j<3?(j?-4:4):j==3?6:-6),F(276,130+j*44,240,s+'_T','s'+(j+1),j?-5:5)])]},
  battery:{ title:'Battery Setup', back:'setting', el:()=>[I(142,138,'type','Battery\nType','battype',1),I(282,138,'plug','Battery\nCharge','charge',2),I(422,138,'power','Shut\nDown','shutdown',3)]},
  battype:{ title:'Battery', sub:'Type', back:'battery', tabs:TABS.bt, tn:[0,7], el:()=>[{k:'p',x:58,y:76,w:204,h:132},R(64,100,'batt','No Battery',1),R(64,140,'batt','Lithium',2),R(64,180,'batt','Use Batt V',3),
    C(302,100,'offbat','Off INV off battery',4),C(302,142,'parbat','Parallel bat1&bat2',5),C(302,184,'force','Gen Force',6)]},
  batparam:{ title:'Battery', sub:'Type', back:'battery', approx:1, tabs:TABS.bt, el:()=>[G(40,110,480,'Battery Capacity','cap',1),G(40,178,480,'Max A Charge','maxCh',2),G(40,246,480,'Max A Discharge','maxDis',3)]},
  charge:{ title:'Battery', sub:'Charge', back:'battery', tabs:TABS.bc, tn:[0,10], el:()=>[
    T(18,72,'Gen Start'),T(142,72,'Stop'),F(14,112,112,'','genStart',1),F(140,112,96,'','genStop',2),F(14,152,112,'','genA',3),
    T(14,194,'Grid start'),T(142,194,'Stop'),F(14,230,112,'','gridStart',4),F(140,230,96,'','gridStop',-4),F(14,270,112,'','gridA',5),
    B(246,102,300,'genCharge','Gen Charge',6,{r:1}),B(246,150,300,'genSignal','Gen Signal',7,{r:1}),B(246,200,300,'gridCharge','Grid Charge',8,{r:1}),B(246,240,300,'gridSS','Enable Grid Start &Stop Value',9,{r:1,sm:1,h:36}),B(246,278,300,'cutoff','Cut off Grid @SOC>Stop',-9,{r:1,sm:1,h:36})]},
  chparam:{ title:'Battery', sub:'Charge', back:'battery', approx:1, tabs:TABS.bc, el:()=>[G(40,130,480,'Gen Max Run Time','runMax',1),G(40,206,480,'Gen Down Time','down',2)]},
  shutdown:{ title:'Battery', sub:'Shut Down', back:'battery', el:()=>[G(38,96,226,'Lithium Mode','lith',1,{pad:2}),G(286,96,226,'Shut Down','shut',2),G(38,172,226,'Low Battery','low',3),G(286,172,226,'Restart','restart',4),
    T(48,262,'this will totally discharge battery,',{w:600,z:19,cl:'warn',n:5}),T(48,290,"and have risk let battery cann't recover!!!",{w:600,z:19,cl:'warn'})]},
  system:{ title:'System Mode', back:'setting', el:()=>[I(156,160,'info','System\nLimited','limited',1),I(284,160,'tou','System\nTOU','tou',2),I(406,160,'grid4','System\nMode','sysmode',3)]},
  limited:{ title:'System', sub:'Limited', back:'system', el:()=>[{k:'p',x:14,y:70,w:296,h:148},{k:'p',x:14,y:232,w:236,h:90},
    R(18,90,'mode','Selling First',1),R(18,128,'mode','Zero Export To Load',2),R(18,166,'mode','Zero Export To CT',3),C(46,202,'solarSell','Solar Sell',4),
    R(26,256,'prio','Batt First',5),R(26,298,'prio','Load First',6),
    F(318,84,220,'Zero Export Power','zeroW',7,{h:54,col:1}),F(318,142,220,'Max Solar Power','maxPV',8,{h:54,col:1}),F(318,200,220,'Max Sell Power','maxSell',9,{h:54,col:1}),
    {k:'p',x:266,y:236,w:274,h:88},C(276,262,'shave','Grid Peak Shaving',10),F(400,302,138,'','shaveW',11,{h:32,nb:1})]},
  tou:{ title:'System', sub:'TOU', back:'system', el:S=>[C(12,70,'useTimer','Use Timer',1),
    ...[['Time',52,2],['Power',152,3],['Batt',246,4],['Gen',332,5],['Grid',412,6],['Gen',474,7],['Sell',534,8]].map(([s,x,n])=>T(x,103,s,{m:1,n,z:16})),
    ...S.tou.flatMap((r,i)=>{const y=132+i*36.4,p=`tou.${i}.`;return [F(8,y,84,'',p+'t',0,{h:32,ctr:1}),F(98,y,108,'',p+'p',0,{h:32,ctr:1}),F(212,y,72,'',p+'b',0,{h:32,ctr:1}),F(290,y,82,'',p+'g',0,{h:32,ctr:1}),C(398,y,p+'grid',''),C(460,y,p+'gen',''),C(520,y,p+'sell','')]})]},
  sysmode:{ title:'System', sub:'Mode', back:'system', el:()=>[...['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].flatMap((d,i)=>[T(74+i*61,92,d,{m:1,n:i?-1:1,z:16}),C(60+i*61,118,'days.'+i,'',-1)]),
    C(58,168,'soft','Soft export control set',2),F(56,204,310,'P','softP',3),C(58,244,'hard','Hard export control set',4),F(56,280,310,'P','hardP',-3)]},
  gen:{ title:'Gen & Aux Load', back:'setting', el:()=>[R(12,114,'genPort','Generator Input',1,{bar:240}),R(12,164,'genPort','SmartLoad Output',2,{bar:240}),R(12,212,'genPort','ON-Grid Inverter',3,{bar:240}),
    {k:'p',x:276,y:62,w:272,h:262},C(286,86,'genShave','Gen Peak Shaving',4),C(286,128,'genOnGrid','GEN connect to Grid input',5),T(290,166,'Rated Power',{n:6}),F(410,192,134,'','genW',-6,{h:32,nb:1}),
    C(286,230,'acGrid','AC Couple On Grid Side',7,{o:1}),C(286,270,'acLoad','AC Couple On Load Side',8,{o:1})]},
  quick:{ title:'Quick Control', back:'setting', el:()=>[B(80,138,392,'force','Force Generator',1),B(80,190,392,'beepOver','Beeper Override',2),B(80,240,392,'sleep','LCD Auto Sleep Mode (5 mins)',3)]},
  fault:{ title:'Info & Fault Code', back:'setting', el:S=>[{k:'p',x:6,y:54,w:232,h:94},{k:'p',x:242,y:54,w:170,h:94},{k:'p',x:418,y:54,w:132,h:94},
    T(12,72,'ID: ••••••••••',{n:1,z:16}),T(12,100,'COMM:0002-200C-C03D',{n:-1,z:15}),T(12,130,'MCU:3501-1053-0F11',{n:-1,z:15}),T(248,72,'ARC:0000',{n:2,z:16}),T(248,102,'Grid Standard: '+S.gstd,{n:-2,z:16}),T(424,72,'BMS1: 6107',{n:3,z:16}),T(424,102,'BMS2:',{n:-3,z:16}),
    {k:'bar',x:6,y:168,w:546,h:32},T(78,168,'Fault Code',{z:19,cl:'wh',n:4}),T(386,168,'Occurred',{z:19,cl:'wh',n:5}),
    ...S.faults.slice(0,6).flatMap((f,i)=>[T(8,198+i*25,f[0],{n:-4,z:16}),T(78,198+i*25,f[1],{n:-4,z:16}),T(386,198+i*25,'2026-'+f[2],{n:-5,z:16})])]},
  net:{ title:'Network', back:'setting', el:()=>[F(60,112,436,'','dhcp',1,{h:46,sel:1}),F(60,180,436,'IP Address','ip',2,{h:42}),F(60,228,436,'Subnet Mask','mask',3,{h:42}),F(60,274,436,'Gateway','gw',4,{h:42})]},
  smart:{ title:'Smart Link', back:'setting', approx:1, el:()=>[T(280,160,_t(5),{m:1,z:20}),T(280,196,_t(6),{m:1,z:18})]},
  advance:{ title:'Advance', back:'setting', el:()=>[I(106,164,'inv','Multi-\nInverter','multi',1),I(216,164,'peak','P-Shave','pshave',2),I(334,164,'fan','Wind\nTurbine','wind',3),I(448,164,'ctc','CT\nCheck','ct',4)]},
  multi:{ title:'Advance', sub:'Multi-Inverter', back:'advance', el:S=>[C(62,92,'parallel','Parallel',1),F(292,88,222,'Baud Rate','baud',2,{h:46}),
    {k:'slave',x:38,y:148,w:478,n:3},{k:'hr',x:10,y:188},C(62,216,'exmeter','Ex_Meter for CT',4),{k:'meter',x:52,y:272,w:236,n:5},C(304,254,'meter2','Grid Tie Meter2',6),C(304,298,'mppt','MPPT_Scan',7)]},
  pshave:{ title:'Advance', sub:'P-Shave', back:'advance', el:()=>[{k:'p',x:16,y:66,w:222,h:78},{k:'p',x:270,y:62,w:276,h:84},
    C(28,86,'arc','Solar Arc Fault ON',1),C(42,122,'arcClr','Clear Arc_Fault',2),C(22,166,'self','System Selfcheck',3),C(22,204,'drm','DRM',4),C(22,242,'nbond','Neutral to earth bonding',5),C(22,280,'asym','Asymmetric phase feeding',6),C(22,319,'cei','CEI Report',7),
    C(202,319,'island','Island Enable',8),T(280,78,'UPS delay',{n:9}),R(284,115,'ups','0ms\nSwitch',-9,{v:'0ms'}),R(414,115,'ups','normal',-9),F(270,196,276,'CT Ratio','ct',10),C(336,242,'varcomp','Grid Var Comp',11),C(336,284,'fiber','fiber for parallel',12)]},
  wind:{ title:'Advance', sub:'Wind Turbine', back:'advance', tabs:TABS.wd, tn:[0,2], el:()=>[...Array(10).keys()].map(i=>C(i<5?20:290,100+(i%5)*42,'wind.'+i,`DC${i+1} for Wind Turbine`,i?-1:1))},
  windvi:{ title:'Advance', sub:'Wind Turbine', back:'advance', approx:1, tabs:TABS.wd, el:()=>[{k:'curve',x:60,y:70,w:440,h:220}]},
  ct:{ title:'Advance', sub:'CT Check', back:'advance', el:S=>[C(34,72,'ctcheck','CT Check',1),{k:'btn',x:380,y:72,w:130,s:'Start',act:'ct',n:2},T(186,152,'CT Phase',{m:1,n:3}),T(306,152,'Polarity',{m:1,n:4}),T(464,142,'Check\nResult Information',{m:1,n:5}),
    ...['A','B','C'].flatMap((p,i)=>[T(20,194+i*58,p+' Phase -'),F(114,192+i*58,136,'','ctph.'+i,-3,{ctr:1,cyc:['A','B','C'],h:44}),F(284,192+i*58,44,'','ctpol.'+i,-4,{ctr:1,cyc:['+','-'],h:40}),S.ctdone?T(464,192+i*58,'OK',{m:1,c:1}):T(464,192+i*58,'')])]}
};

;
// كيف بيوزّع الجهاز الطاقة حسب إعداداتو. كلو بالـ kW. البطارية: موجب تفريغ، سالب شحن
// c = اللوحة: {pv, load, grid, gen} | S = إعدادات الجهاز | f = الحالة (soc, full, out...)
const BAT_KWH=100, MOTOR=80, LOSS=.15;
function curRow(S){
  const t=S.clock, day=new Date(+S.date.slice(0,4),+S.date.slice(5,7)-1,+S.date.slice(8)).getDay();
  if(!S.useTimer||!S.days[(day+6)%7])return null;
  let r=S.tou[5];for(const x of S.tou)if(x.t<=t)r=x;return r;
}
function energy(S,c,f){
  const has=S.batt!='No Battery', u=f.u||500, kw=a=>a*u/1000, row=curRow(S), L=c.load+LOSS;
  if(f.soc>=100)f.full=true;else if(f.soc<96)f.full=false;
  const pvA=Math.min(c.pv,S.maxPV/1000), ch=has&&!f.full?kw(S.maxCh):0, dm=has?kw(S.maxDis):0;
  const o={pv:0,load:c.load,bat:0,grid:0,gen:0,gridOn:c.grid,code:'',alarm:false,note:''};
  let b=0,d=0,x=0,pvL=0,note=[];
  if(c.grid){
    f.out='';
    const floor=Math.max(S.low,row?row.b:0), above=f.soc>floor+(f.dis?0:.6);
    if(S.prio=='Batt First'){b=Math.min(pvA,ch);pvL=Math.min(pvA-b,L)}else{pvL=Math.min(pvA,L);b=Math.min(pvA-pvL,ch)}
    const need=L-pvL; if(b<.01&&above)d=Math.min(need,dm);
    if(S.gridCharge&&(!row||row.grid)&&f.soc<(row?row.b:100)&&d<.01)x=Math.max(0,Math.min(kw(S.gridA),ch)-b);
    let g=need-d+x;const lim=S.shaveW/1000;
    if(S.shave&&g>lim){let v=Math.min(g-lim,x);x-=v;g-=v;v=Math.min(g-lim,b);b-=v;pvL+=v;g-=v;if(above&&b<.01){v=Math.min(g-lim,dm-d);d+=v;g-=v}
      note.push(g>lim+.1?`${_f(7,lim)}`:`${_f(8,lim)}`)}
    const extra=pvA-pvL-b, may=S.mode=='Selling First'||S.solarSell||(row&&row.sell), sell=may?Math.min(extra,S.maxSell/1000):0;
    if(!may&&g<S.zeroW/1000){const z=Math.min(S.zeroW/1000-g,pvL);pvL-=z;g+=z}
    o.pv=pvL+b+sell;o.grid=sell>.01?-sell:g;
    if(sell>.01)note.push(`${_f(9,sell.toFixed(1))}`);else if(extra>.5)note.push(_t(10));
    if(x>.01)note.push(`${_f(11,x.toFixed(1))}`);
    if(b>.01&&g>1&&S.prio=='Batt First')note.push(_t(12));
    if(c.gen)note.push(_t(13));
  }else{
    const wired=S.genPort=='Generator Input'&&!S.genOnGrid, run=c.gen&&wired;
    if(c.gen&&!wired)note.push(_t(14));
    if(has&&!f.out&&f.soc<=S.shut+.01){f.out=S.shut<1?'F56':'shut'}
    if(f.out&&f.soc>=(f.out=='F56'?Math.max(5,S.restart):Math.max(S.restart,S.shut+1)))f.out='';
    const cap=run?(S.genShave?Math.min(MOTOR,S.genW/1000):MOTOR):0;
    pvL=f.out&&!run?0:Math.min(pvA,L);const need=(f.out&&!run?0:L)-pvL;
    let g=Math.min(need,cap);if(!f.out)d=Math.min(need-g,f.soc>S.shut?dm:0);
    b=Math.min(pvA-pvL,ch);
    if(run&&S.genCharge&&(!row||row.gen)&&f.soc<S.genStop&&d<.01)x=Math.max(0,Math.min(kw(S.genA),ch-b,cap-g));
    const short=need-g-d, max=Math.min(pvA,L)+cap+(f.out?0:dm);
    if(f.out&&!run){o.load=0;o.alarm=true;if(f.out=='F56'){o.code='F56';note.push(_t(15))}else note.push(`${_f(16,S.shut,S.restart)}`)}
    else if(short>.05){o.load=0;o.alarm=true;pvL=0;d=0;g=0;b=Math.min(pvA,ch);note.push(has?`${_f(17,c.load.toFixed(0),(max-LOSS).toFixed(0))}`:_t(18))}
    o.pv=pvL+b;o.gen=run?g+x:0;
    if(run&&!note.length)note.push(g+x<.01?_t(19):x>.01?`${_f(20,x.toFixed(1))}`:S.genCharge&&(!row||row.gen)?_t(21):_t(22));
    if(!o.alarm&&has&&d>.01&&f.soc<=S.low)note.push(_t(23));
  }
  o.bat=d-b-x;f.dis=d>.01;
  if(!note.length)note.push(d>1?(pvL>1?_t(24):_t(25)):b>.5?_t(26):c.grid&&o.grid>1?_t(27):_t(28));
  o.note=note.join('. ');
  return o;
}

;
// كل درس: n = شرح الأرقام، tap = [رقم الخانة، السؤال، 0 إذا ما بينفع للمراجعة]
const LESSONS = [{id:"main",name:_t(29),
 n:[[_t(30),_t(31)],
  [_t(32),_t(33)],
  ["PV",_t(34)],
  ["Grid",_t(35)],
  ["Inverter",_t(36)],
  ["Battery",_t(37)],
  ["Generator",_t(38)],
  ["Load",_t(39)],
  [_t(40),_t(41)],
  [_t(42),_t(43)]],
 tap:[[5,_t(44)],
  [4,_t(45)],
  [6,_t(46)],
  [8,_t(47)],
  [3,_t(48)],
  [7,_t(49)],
  [10,_t(50)],
  [2,_t(51)],
  [1,_t(52)]]},
{id:"batread",name:_t(53),
 n:[[_t(54),_t(55)],
  ["SOC",_t(56)],
  ["U",_t(57)],
  ["I",_t(58)],
  ["Power",_t(59)],
  ["Temp",_t(60)],
  ["Li-BMS",_t(61)]],
 tap:[[2,_t(62)],
  [3,_t(63)],
  [4,_t(64)],
  [6,_t(65)],
  [7,_t(66)],
  [1,_t(67)],
  [5,_t(68)]]},
{id:"grid",name:_t(69),
 n:[["Fre",_t(70)],
  ["Power",_t(71)],
  ["CT",_t(72)],
  ["LD",_t(73)],
  ["BUY",_t(74)],
  ["SELL",_t(75)],
  ["L1 / L2 / L3",_t(76)],
  [_t(77),_t(78)]],
 tap:[[5,_t(79)],
  [6,_t(80)],
  [7,_t(81)],
  [1,_t(82)],
  [3,_t(83)],
  [4,_t(84)],
  [8,_t(85)],
  [2,_t(86)]]},
{id:"setting",name:_t(87),
 n:[["Basic Setup",_t(88)],
  ["Grid Setup",_t(89)],
  ["Battery Setup",_t(90)],
  ["Quick Control",_t(91)],
  ["Fault Code",_t(92)],
  ["Aux Load",_t(93)],
  ["System Mode",_t(94)],
  ["Smart Link",_t(95)],
  ["Net",_t(96)],
  ["Advance",_t(97)]],
 tap:[[5,_t(98)],
  [3,_t(99)],
  [7,_t(100)],
  [6,_t(101)],
  [1,_t(102)],
  [2,_t(103)],
  [10,_t(104)],
  [9,_t(105)],
  [4,_t(106)]]}];

;
// المشاريع: init = شو متغيّر عن وضع المصنع، ck = الفحوصات [الشرط، شو بيصير هيك، الصفحة]
const every=(S,f)=>S.tou.every(f);
const PROJECTS=[];
// حمايات ما لازم تتغيّر بأي مشروع
const GUARD=['gstd','freq','ov10','hv1','hv1t','hv2','hv2t','hv3','lv1','lv1t','lv2','lv2t','lv3','hf1','hf1t','hf2','hf2t','hf3','lf1','lf1t','lf2','lf2t','lf3','nbond','self'];

;
{
const $=s=>document.querySelector(s), app=$('#app'), WA='96179434479', KEY='deye125-v1';
const clone=o=>JSON.parse(JSON.stringify(o));
const get=(o,k)=>k.split('.').reduce((a,b)=>a[b],o);
const put=(o,k,v)=>{const p=k.split('.'),l=p.pop();p.reduce((a,b)=>a[b],o)[l]=v};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// الكلمات الإنجليزية والأرقام بتنقرا من الشمال لليمين جوّا النص العربي
const ar=s=>LG?esc(s):esc(s).replace(/(?:‎?-)?[A-Za-z0-9](?:(?:&amp;|[A-Za-z0-9.,:%()\/_+×=@ −-])*[A-Za-z0-9%)])?/g,m=>{const x=m.endsWith(')')&&!m.includes('(')?')':'';return `<bdi dir="ltr">${x?m.slice(0,-1):m}</bdi>${x}`});
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let D={name:'',phone:'',done:{},err:{},pr:{},coach:false,t0:0,t1:0};
try{D={...D,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
let tt;const toast=s=>{const t=$('#toast');t.innerHTML=ar(s);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
const IC={gear:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',tower:'<path d="M7 22 11 3h2l4 19M8 16h8M5 9h14M7 22l8-9M17 22l-8-9"/>',bat:'<rect x="6" y="4" width="12" height="18" rx="2"/><path d="M10 2h4M9 10h6M9 15h6"/>',switch:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 7v6"/>',x:'<circle cx="12" cy="12" r="10"/><path d="m9 9 6 6M15 9l-6 6"/>',node:'<circle cx="12" cy="12" r="3"/><circle cx="4" cy="5" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="19" r="2"/><path d="m6 6 4 4M18 6l-4 4M6 18l4-4M18 18l-4-4"/>',grid4:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><path d="M6.500 14v7M3 17.500h7"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l1-1"/>',net:'<path d="M3 4h18v13h-4v3H7v-3H3zM8 4v5M12 4v5M16 4v5"/>',slide:'<path d="M2 6h20M2 12h20M2 18h20"/><circle cx="7" cy="6" r="2" fill="#1c22d6"/><circle cx="16" cy="12" r="2" fill="#1c22d6"/><circle cx="10" cy="18" r="2" fill="#1c22d6"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6h5"/>',lang:'<path d="M3 3h18v15h-7l-2 3-2-3H3zM13 15l3-8 3 8M14 12h4M6 9h4M6 13h4"/>',eye:'<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',loop:'<path d="M20 10A8 8 0 0 0 5 7M4 14a8 8 0 0 0 15 3M5 2v5h5M19 22v-5h-5"/>',leaf:'<circle cx="7" cy="7" r="4"/><circle cx="17" cy="7" r="4"/><circle cx="7" cy="17" r="4"/><circle cx="17" cy="17" r="4"/>',conn:'<circle cx="5" cy="19" r="3"/><circle cx="19" cy="5" r="3"/><path d="M7 17 17 7"/>',shield:'<path d="M12 2 4 5v7c0 5 4 8 8 10 4-2 8-5 8-10V5zM13 7l-3 5h4l-3 5"/>',pf:'<path d="M7 12V3h5a3 3 0 0 1 0 6H7M3 18h4l2-3 3 6 3-6 2 3h4"/>',vwq:'<path d="m8 2 4 7 4-7M3 12h18M3 15l2 6 2-5 2 5 2-6"/><circle cx="17" cy="18" r="3"/>',pq:'<path d="M9 9V2h4a2 2 0 0 1 0 4H9M3 12h18"/><circle cx="6" cy="18" r="3"/><path d="M12 21v-6h2M17 21v-6h4"/>',rt:'<circle cx="12" cy="12" r="6"/><path d="M2 16h6L16 8h6"/>',type:'<rect x="1" y="6" width="20" height="12" rx="2"/><path d="M23 10v4M5 10h4M7 10v5M12 10l2 2 2-2M14 12v3"/>',plug:'<rect x="4" y="6" width="9" height="13" rx="1"/><path d="M6 3v3M11 3v3M9 9l-2 4h3l-2 3M13 17c3 4 4 0 4-4s1-6 4-6v14"/>',power:'<path d="M12 2v9M6.500 6a8 8 0 1 0 11 0"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7v.5"/>',tou:'<path d="M5 6a10 10 0 1 0 5-4M5 2v5h5M12 8v5l-2 3"/>',inv:'<rect x="4" y="2" width="16" height="20" rx="1"/><circle cx="12" cy="9" r="3.500"/><path d="M8 17h8"/>',peak:'<path d="M2 20l5-8 2 3 4-12 6 18M2 8h20"/>',fan:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/><path d="M12 10V3M14 13l6 4M10 13l-6 4"/>',ctc:'<rect x="3" y="4" width="12" height="17" rx="1"/><path d="M6 9h6M6 13h4M7 2v3M11 2v3"/><circle cx="17" cy="15" r="4"/><path d="m20 18 3 3"/>'};

/* ---------- الجهاز ---------- */
const V={S:clone(FACTORY),scr:'main',nums:false,sel:0,tap:null,guide:null,changed:null};
const fmt=k=>{const v=get(V.S,k),l=LIM[k];if(/^tou\..\.p$/.test(k))return v+'W';if(/^tou\..\.[bg]$/.test(k))return v+'%';if(k=='lith')return String(v).padStart(2,'0');return typeof v=='number'?(l&&l[3]?v.toFixed(l[3]):v)+(l?l[2]:''):v};
const at=(x,y,x2='')=>`style="left:${x}px;top:${y}px;${x2}"`;
// الواجهة الرئيسية: 4 عدّادات من 0 لـ125 kW، وخطوط بتتحرّك حسب اتجاه الطاقة
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// النقط بتمشي من ساعة وحدة، فما بتنطّ لمّا تنرسم الشاشة من جديد
let DOTS=[];
const dots=()=>{const q=calm?.5:performance.now()%2400/2400;for(const[c,p,n]of DOTS){const o=p.getPointAtLength(n*q);c.setAttribute('cx',o.x);c.setAttribute('cy',o.y)}};
const grab=()=>{DOTS=[...document.querySelectorAll('.home .dot')].map(c=>{const p=c.previousElementSibling;return[c,p,p.getTotalLength()]});dots()};
if(!calm)(function run(){if(DOTS.length)dots();requestAnimationFrame(run)})();
function homeSVG(){
  const S=V.S,f=S.flow,pt=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y+r*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');
  const arc=(x,y,q,st)=>{const e=122+296*q;return `<path d="M${pt(x,y,58,122)}A58 58 0 ${296*q>180?1:0} 1 ${pt(x,y,58,e)}" stroke="${st}" stroke-width="10" fill="none" stroke-linecap="round"/>`};
  const g=(x,y,v,ic)=>`<circle cx="${x}" cy="${y}" r="53" fill="#c3cdea"/><circle cx="${x}" cy="${y}" r="32" fill="#e2e9f2"/>${arc(x,y,1,'#26343d')}${Math.abs(v)>.4?arc(x,y,Math.min(1,Math.abs(v)/125),'url(#gg)'):''}<g transform="translate(${x} ${y})" stroke="#1d2a30" fill="none" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${ic}</g><text x="${x-36}" y="${y+65}">0</text><text x="${x+35}" y="${y+65}">125</text>`;
  const num=(x,y,v,a,u)=>`<text class="nm" x="${x}" y="${y}" text-anchor="${a}">${v.toFixed(2)}</text><text class="kw" x="${u}" y="${y+20}">kw</text>`;
  const ln=(d,v,rev)=>{const on=Math.abs(v)>.004,go=v>=0?d:rev;return `<path d="${d}" class="ln" />`+(on?`<path d="${go}" class="ln" marker-end="url(#ah)"/><circle r="5.5" fill="#2f62d9" class="dot"/>`:'')};
  const d=S.date.split('-'),wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(d[0],d[1]-1,d[2]).getDay()];
  return `<svg class="home" width="560" height="340" viewBox="0 0 560 340" aria-hidden="true"><defs><linearGradient id="gg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#45c3f3"/><stop offset="1" stop-color="#1f4fe0"/></linearGradient><marker id="ah" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 8 4 0 8z" fill="#33507e"/></marker></defs>
  <circle cx="37" cy="22" r="13.5" fill="none" stroke="#26343d" stroke-width="3"/><path d="M37 21v8" stroke="#26343d" stroke-width="4"/><circle cx="37" cy="15" r="2.4" fill="#26343d"/>
  <text x="127" y="28" class="tp">${d[1]} ${d[2]} ${d[0]}</text><text x="212" y="27" class="tp">|</text><text x="267" y="28" class="tp">${S.clock}:55</text><text x="453" y="28" class="tp" font-weight="700">${wd}</text>
  <g transform="translate(522 21)" fill="none" stroke="#26343d" stroke-width="3"><circle r="6"/><circle r="12.5"/><g stroke-width="5">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-13v-3" transform="rotate(${a})"/>`).join('')}</g></g><path d="M28 43H540" stroke="#76838a" stroke-width="1.5"/>
  ${g(88,109,f.pv,'<path d="M-18-12h36l6 21h-48zM-21-2h42M-7-12l-2 21M7-12l2 21M-14 14h28"/>')}${g(473,109,f.gridOn?f.grid:0,'<path d="M-13 23-4-20h8l9 43M-19-12h38M-21-1h42M-10 9 13 23M10 9-13 23M-4-20 8-1M4-20-8-1"/>')}
  ${g(88,260,f.bat,'<rect x="-23" y="-7" width="46" height="21" rx="2"/><path d="M-18-7v-4h9v4M9-7v-4h9v4M-14 2h7M7 2h7M10.500-1.500v7"/>')}${g(473,260,f.load,'<path d="M-23 3 0-17 23 3M-16-2v19h32V-2"/><path d="m3-9-8 13H3l-3 9 8-13H1z" fill="#1d2a30" stroke-width="1"/>')}
  ${ln('M164 110H268Q273 110 273 116V150',f.pv,'')}${ln('M400 110H294Q288 110 288 116V152',f.gridOn?f.grid:0,'M288 152V116Q288 110 294 110H398')}${f.gridOn?'':'<g transform="translate(354 110)"><circle r="8.500" fill="#d3404a"/><path d="m-3.500-3.500 7 7m0-7-7 7" stroke="#fff" stroke-width="2.500"/></g>'}
  ${ln('M164 260H268Q273 260 273 254V218',f.bat,'M273 216V254Q273 260 268 260H166')}${ln('M288 216V254Q288 260 294 260H400',f.load,'')}${ln('M372 186H330',f.gen,'')}
  <rect x="238" y="157" width="87" height="57" rx="13" fill="${f.alarm?'#d3404a':'#1f63ee'}"/><text x="282" y="196" class="on" ${f.code?'style="font-size:25px"':''}>${f.code||(f.alarm?'!':'ON')}</text>
  <g transform="translate(395 186)" stroke="#1d2a30" stroke-width="2.600" fill="none"><rect x="-18" y="-11" width="36" height="20" rx="2"/><path d="M-14 13h28M-15-18h8M7-18h8"/><path d="m2-8-7 8h5l-2 7 7-8H0z" fill="#1d2a30" stroke="none"/></g>
  ${num(154,138,f.pv,'start',185)}${num(406,138,f.gridOn?f.grid:0,'end',382)}${num(155,287,f.bat,'start',185)}${num(407,287,f.load,'end',382)}<text class="nm sm2" x="397" y="217" text-anchor="middle">${f.gen.toFixed(2)}</text><text class="kw" x="399" y="232">kw</text>
  <text x="34" y="337">${Math.round(f.soc)}%</text><text x="154" y="337">${Math.round(f.soc)}%</text></svg>`}
function elHTML(e,i){
  const a=e.key?`data-k="${e.key}"`:'',st=(w,h)=>`${w?`width:${w}px;`:''}${h?`height:${h}px;`:''}`,on=e.key&&e.key[0]!='_'?get(V.S,e.key):e.key=='_lock'&&V.S.lock;
  switch(e.k){
  case't':return `<div class="e ${e.m?'m':''} ${e.c?'v':''} ${e.cl||''}" ${at(e.x,e.y,(e.z?`font-size:${e.z}px;`:'')+(e.w?`font-weight:${e.w};`:''))}>${esc(e.s)}</div>`;
  case'c':return `<button class="e c hit ${on?'on':''}" ${a} data-t="c" ${at(e.x,e.y)} aria-label="${esc(e.s||e.key)}"><span class="bx ${e.o?'rd':''}"></span><span>${esc(e.s||'')}</span></button>`;
  case'r':return `<button class="e c hit ${on===e.v?'on':''}" ${a} data-t="r" data-v="${esc(e.v)}" ${at(e.x,e.y,e.bar?`width:${e.bar}px;height:44px;background:#f3f2de;border-radius:22px;padding-left:8px`:'')}><span class="bx rd"></span><span>${esc(e.s)}</span></button>`;
  case'b':return `<button class="e b ${e.r?'r':''} ${e.sm?'sm':''} ${on?'on':''}" ${a} data-t="c" ${at(e.x,e.y,st(e.w,e.h))}><span class="bx"></span><span>${esc(e.s)}</span></button>`;
  case'f':return `<button class="e f ${e.col?'col':''} ${e.nb?'nb':''} ${e.ctr?'ctr':''} ${e.sm?'sm':''}" ${a} data-t="${e.cyc?'cyc':'f'}" ${e.cyc?`data-c="${e.cyc}"`:''} ${at(e.x,e.y,st(e.w,e.h))} aria-label="${esc(e.s||e.key)}">${e.s?`<span>${esc(e.s)}</span>`:''}<span class="v">${esc(fmt(e.key))}${e.sel?'  ⌄':''}</span>${e.k2?`<span class="v hit" data-k="${e.k2}" data-t="f" style="position:relative">${esc(fmt(e.k2))}</span>`:''}</button>`;
  case'i':return `<button class="e i" data-go="${e.go}" ${at(e.x,e.y)}><svg viewBox="0 0 24 24">${IC[e.ic]}</svg>${esc(e.s)}</button>`;
  case'p':return `<div class="p" ${at(e.x,e.y,st(e.w,e.h))}></div>`;
  case'gear':return `<button class="e i hit" data-go="${e.go}" ${at(e.x+14,e.y+22,'width:44px;margin-left:-22px')} aria-label="Setting"><svg style="width:42px;height:42px;padding:8px" viewBox="0 0 24 24">${IC.gear}</svg></button>`;
  case'n':return `<button class="p node ${e.go?'go':''} ${e.big?'big1':''}" ${e.go?`data-go="${e.go}"`:'data-ro="1"'} ${at(e.x,e.y,st(e.w,e.h)+'border:0;font-family:inherit')}><b>${esc(e.s)}</b><span class="${e.big?'v':'v'}">${esc(e.v)}</span></button>`;
  case'pill':return `<div class="e m pill" ${at(e.x,e.y)}>${e.s}</div>`;
  case'chart':return `<div class="e" ${at(e.x,e.y)}><svg width="42" height="36" viewBox="0 0 42 36" fill="none" stroke="#3a3fd0" stroke-width="3"><path d="M2 2v30h38M12 27V15M20 27v-8M28 27V12M36 27V7"/></svg></div>`;
  case'clock':return `<button class="e f ctr" data-k="clock" data-t="f" ${at(e.x,e.y,st(e.w,70))}><span class="v big">${V.S.clock.replace(':',' : ')} : 54</span></button>`;
  case'bright':return `<button class="e" data-k="bright" data-t="f" ${at(e.x,e.y,st(e.w,70))}><span class="v">Brightness</span><span style="display:block;height:18px;border-radius:9px;background:#c5cbd0;margin:4px 0"><span style="display:block;height:18px;border-radius:9px;background:#1c22d6;width:${V.S.bright}%"></span></span><span style="display:flex;justify-content:space-between"><span>0%</span><span>${V.S.bright}%</span></span></button>`;
  case'std':return `<button class="e f" data-k="gstd" data-t="f" ${at(e.x,e.y,st(e.w,96)+'flex-direction:column;justify-content:center;gap:12px')}><span class="v" style="font-size:29px;font-weight:700">${V.S.gstd?'Standard '+V.S.gstd:'General Standard'}</span><span>${V.S.gstd}/37</span></button>`;
  case'bar':return `<div class="e barx" ${at(e.x,e.y,st(e.w,e.h))}></div>`;
  case'hr':return `<div class="e" ${at(e.x,e.y,'width:530px;height:2px;background:#8b9196')}></div>`;
  case'slave':return `<div class="p" ${at(e.x,e.y-28,st(e.w,56))}></div><button class="e v hit" data-k="role" data-t="f" ${at(e.x+50,e.y,'font-size:29px;font-weight:700;width:220px')}>${V.S.role}</button><button class="e v hit" data-k="addr" data-t="f" ${at(e.x+390,e.y,'font-size:29px;font-weight:700;width:70px')}>${String(V.S.addr).padStart(2,'0')}</button>`;
  case'meter':return `<button class="e f col" data-k="meter" data-t="f" ${at(e.x,e.y,st(e.w,76))}><span>Meter Select</span><span class="v" style="text-align:center;font-weight:700">${V.S.meter}</span></button>`;
  case'btn':return `<button class="e f ctr" data-act="${e.act}" ${at(e.x,e.y,st(e.w,40))}><span class="v" style="font-weight:600;font-size:20px">${e.s}</span></button>`;
  case'home':return homeSVG();
  case'h':return `<button class="hs" ${e.go?`data-go="${e.go}"`:`data-msg="${esc(e.msg)}"`} style="left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px" aria-label="${e.s}"></button>`;
  case'curve':return `<div class="p" ${at(e.x,e.y,st(e.w,e.h))}><svg width="440" height="220" fill="none" stroke="#1c22d6" stroke-width="3"><path stroke="#777" stroke-width="2" d="M40 15v175h380"/><path d="M50 185Q200 170 270 90T400 30"/></svg></div><div class="e" ${at(68,86)}>I/A</div><div class="e" ${at(452,276)}>U/V</div>`}
  return''}
const badge=(x,y,n)=>`<button class="n ${V.sel===n?'on':''}" data-n="${n}" style="left:${x}px;top:${y}px" aria-label="${n}">${n}</button>`;
function badgePos(e){if(e.b)return e.b;if(e.k=='i')return[e.x+30,e.y-27];if(e.k=='gear')return[e.x-14,e.y];if(e.k=='n')return[e.x+13,e.y+13];if(e.k=='t')return e.m?[e.x,e.y-(e.s.includes('\n')?34:21)]:[Math.max(13,e.x-15),e.y-(e.x<30?11:0)];if(e.k=='pill')return[e.x-46,e.y];if(e.k=='chart')return[e.x+20,e.y-28];
  if(e.k=='c')return[e.x+3,e.y-15];if(e.k=='r')return[e.x+(e.bar?6:3),e.y-16];if(e.k=='b')return[e.x+2,e.y-14];if(e.k=='slave')return[e.x+4,e.y-20];if(e.k=='clock'||e.k=='std'||e.k=='meter'||e.k=='bright')return[e.x+3,e.y-30];return[e.x+1,e.y-(e.h||38)/2+(e.s?9:3)]}
function draw(){
  const box=$('.lcd');if(!box)return;const s=SCREENS[V.scr],els=s.el(V.S);
  box.className='lcd'+(V.nums?' num':'');
  let h=s.title?`<div class="e ttl">${esc(s.title)}${s.sub?`<em> | ${esc(s.sub)}</em>`:''}</div><button class="e bk" data-back="1" aria-label="Back">&lt;</button>`:'';
  h+=els.map(elHTML).join('');
  if(s.tabs)h+=`<div class="tabs">${s.tabs.map(([t,id])=>`<button data-go="${id}" data-tab="1" class="${id==V.scr?'on':''}">${esc(t)}</button>`).join('')}</div>`;
  if(V.nums){h+=els.filter(e=>e.n>0).map(e=>badge(...badgePos(e),e.n)).join('')}
  box.innerHTML=h;grab();
  if(V.nums&&s.tn){const r=box.getBoundingClientRect(),k=r.width/560;box.querySelectorAll('.tabs button').forEach((b,i)=>{if(!s.tn[i])return;const q=b.getBoundingClientRect();box.insertAdjacentHTML('beforeend',badge((q.left-r.left)/k+q.width/k/2,(q.top-r.top)/k-1,s.tn[i]))})}
  leds();
}
function leds(){const L=document.querySelectorAll('.leds i'),f=V.S.flow;if(L.length){L[0].className=f.pv>0?'on':'';L[1].className=f.gridOn?'on':'';L[2].className=f.alarm?'':'on';L[3].className=f.alarm?'red':''}}
const device=()=>`<div class="dev"><div class="leds">${['DC','AC','Normal','Alarm'].map(x=>`<span><i></i>${x}</span>`).join('')}</div><div class="fit"><div class="lcd"></div></div><div class="keys">${['Esc','Up','Down','Enter'].map(x=>`<button data-key="${x}">${x}</button>`).join('')}</div></div>`;
const fitRO=new ResizeObserver(es=>{for(const e of es){const w=e.contentRect.width,l=e.target.firstElementChild;l.style.transform=`scale(${w/560})`}draw()});
function mount(){fitRO.disconnect();const f=$('.fit');if(!f)return;f.style.aspectRatio='560/340';const w=f.clientWidth;f.firstElementChild.style.transform=`scale(${w/560})`;fitRO.observe(f)}
const nav=id=>{V.scr=id;draw();V.onNav&&V.onNav(id)};
const setv=(k,v)=>{if(window.NOSAVE)return noSave();if(V.S.lock&&k!='lock')return toast(_t(587));put(V.S,k,v);V.live&&V.flow();draw();V.changed&&V.changed()};
// ربط الأزرار
app.addEventListener('click',ev=>{
  const t=ev.target,box=t.closest('.lcd'),key=t.closest('[data-key]');
  if(key){if(V.nums||(V.tap&&!V.find))return;const s=SCREENS[V.scr],k=key.dataset.key;
    if(k=='Esc')s.back&&nav(s.back);else if(k=='Enter')toast(_t(588));
    else if(V.scr=='gtype'){const d=k=='Up'?1:-1;setv('gstd',(V.S.gstd+d+38)%38)}
    else if(s.tabs){const i=s.tabs.findIndex(x=>x[1]==V.scr)+(k=='Up'?-1:1);s.tabs[i]&&nav(s.tabs[i][1])}return}
  if(!box)return;
  if(V.tap&&!(V.find&&t.closest('[data-go],[data-back]'))){const r=box.getBoundingClientRect(),k=r.width/560;return V.tap((ev.clientX-r.left)/k,(ev.clientY-r.top)/k,t)}
  const n=t.closest('.n');if(n)return V.pick&&V.pick(+n.dataset.n);
  if(V.nums){const r=box.getBoundingClientRect(),k=r.width/560,m=nearest((ev.clientX-r.left)/k,(ev.clientY-r.top)/k,t);return m&&V.pick&&V.pick(m)}
  if(t.closest('[data-back]'))return nav(SCREENS[V.scr].back);
  const g=t.closest('[data-go]');if(g)return nav(g.dataset.go);
  const ms=t.closest('[data-msg]');if(ms)return toast(ms.dataset.msg);
  if(t.closest('[data-ro]'))return toast(_t(2));
  if(t.closest('[data-act]')){V.S.ctdone=true;V.S.ctcheck=true;return draw()}
  const f=t.closest('[data-k]');if(!f)return;const k=f.dataset.k,ty=f.dataset.t;
  if(k=='_reset')return keypad(_t(589),'',v=>{if(v!='9999')return _t(590);if(window.NOSAVE)return void noSave();const fl=V.S.flow,fa=V.S.faults;V.S=clone(FACTORY);V.S.flow=fl;V.S.faults=fa;V.live&&V.flow();draw();V.changed&&V.changed();toast(_t(591))});
  if(k=='_lock')return keypad(_t(592),'',v=>{if(v!='7777')return _t(590);if(window.NOSAVE)return void noSave();V.S.lock=!V.S.lock;draw();V.changed&&V.changed();toast(V.S.lock?_t(593):_t(594))});
  if(ty=='c')return setv(k,!get(V.S,k));if(ty=='r')return setv(k,f.dataset.v);
  if(ty=='cyc'){const c=f.dataset.c.split(',');return setv(k,c[(c.indexOf(get(V.S,k))+1)%c.length])}
  if(CYCLE[k]){const c=CYCLE[k];return setv(k,c[(c.indexOf(get(V.S,k))+1)%c.length])}
  if(V.S.lock)return toast(_t(587));
  if(k=='date')return toast(_t(595));
  if(k=='clock'||/\.t$/.test(k))return keypad(_t(596),get(V.S,k).replace(':',''),v=>{if(!/^([01]\d|2[0-3])[0-5]\d$/.test(v))return _t(597);setv(k,v.slice(0,2)+':'+v.slice(2))});
  if(['ip','mask','gw'].includes(k))return keypad(k=='ip'?'IP Address':k=='mask'?'Subnet Mask':'Gateway',get(V.S,k),v=>{if(!/^(\d{1,3}\.){3}\d{1,3}$/.test(v)||v.split('.').some(x=>x>255))return _t(598);setv(k,v)},1);
  const l=/^tou\..\.p$/.test(k)?[0,137500,'W']:/^tou/.test(k)?[0,100,'%']:LIM[k];if(!l)return;
  keypad(`${_f(599,l[0],l[1],l[2])}`,String(get(V.S,k)),v=>{const x=+v;if(v===''||isNaN(x)||x<l[0]||x>l[1])return`${_f(600,l[0],l[1])}`;setv(k,+x.toFixed(l[3]||0))},1);
});
function nearest(x,y,t){const s=SCREENS[V.scr];if(s.tn&&y>284&&s.tabs){const b=$('.lcd').getBoundingClientRect(),i=[...document.querySelectorAll('.lcd .tabs button')].findIndex(q=>{const r=q.getBoundingClientRect(),X=b.left+x*b.width/560;return X>=r.left&&X<=r.right});if(y>297)return s.tn[i]||0}
  let best=0,bd=1e9;for(const e of hits(s))if(x>=e.x0&&x<=e.x1&&y>=e.y0&&y<=e.y1){const d=Math.hypot(x-(e.x0+e.x1)/2,y-(e.y0+e.y1)/2);if(d<bd){bd=d;best=e.n}}
  if(!best)for(const e of hits(s)){const d=Math.hypot(Math.max(e.x0-x,0,x-e.x1),Math.max(e.y0-y,0,y-e.y1));if(d<60&&d<bd){bd=d;best=e.n}}return best}
// مساحة كل خانة مرقّمة، من العناصر المرسومة نفسها
function hits(s){const box=$('.lcd'),r=box.getBoundingClientRect(),k=r.width/560,out=[];const add=(el,n)=>{const q=el.getBoundingClientRect(),m=8;out.push({n,x0:(q.left-r.left)/k-20,x1:(q.right-r.left)/k+m,y0:(q.top-r.top)/k-20,y1:(q.bottom-r.top)/k+m})};
  const kids=[...box.children].slice(s.title?2:0);let j=0;for(const e of s.el(V.S)){if(e.n&&e.k!='p')add(kids[j],Math.abs(e.n));j+=e.k=='slave'||e.k=='curve'?3:1}
  if(V.scr=='tou'){const X=[[2,8,92],[3,98,206],[4,212,284],[5,290,372],[6,392,432],[7,454,494],[8,514,554]];for(const[n,a,b]of X)out.push({n,x0:a,x1:b,y0:92,y1:334})}
  return out}
function keypad(title,val,ok,dot){
  let v='',first=val;const p=$('#pop');const show=()=>{p.querySelector('.disp').textContent=v||first||' '};
  p.innerHTML=`<div class="sheet"><div role="dialog" aria-label="${_t(601)}"><div class="top"><h2>${ar(title)}</h2><button class="x" data-c="x" aria-label="${_t(602)}">×</button></div><div class="disp"></div><p class="why" id="kerr" hidden></p><div class="pad">${[1,2,3,4,5,6,7,8,9,dot?'.':'',0,'⌫'].map(x=>x===''?'<span></span>':`<button data-c="${x}">${x}</button>`).join('')}</div><div class="row"><button class="btn go" data-c="ok">OK</button></div></div></div>`;
  show();p.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(e.target.classList.contains('sheet')||c=='x'){p.innerHTML='';return}if(!c)return;
    if(c=='ok'){const r=ok(v||first);if(r){const k=$('#kerr');k.hidden=false;k.innerHTML=ar(r);v='';first='';show()}else p.innerHTML='';return}
    if(c=='⌫'){v=v?v.slice(0,-1):String(first).slice(0,-1);first=''}else if(v.length<15)v+=c;show()}}

/* ---------- لوحة التحكّم: شمس، بيت، دولة، موتور ---------- */
const KN={pv:[_t(603),137],load:[_t(604),125]};
const panel=()=>`<section class="pan" aria-label="${_t(605)}">${Object.entries(KN).map(([k,[t,m]])=>`<div class="kb"><div class="knob" data-kn="${k}" role="slider" tabindex="0" aria-label="${t}" aria-valuemin="0" aria-valuemax="${m}"><svg viewBox="0 0 100 100"><path class="tr" d="M21.700 78.300A40 40 0 1 1 78.300 78.300"/><path class="fl" d="M21.700 78.300A40 40 0 1 1 78.300 78.300" pathLength="100"/><g class="hd"><circle cx="50" cy="50" r="30"/><path d="M50 24v11"/></g></svg><b></b></div><span>${t}</span></div>`).join('')}
  <div class="kb"><button class="tg" data-sw="grid"><i></i><b></b></button><span>${_t(606)}</span></div><div class="kb"><button class="tg" data-sw="gen"><i></i><b></b></button><span>${_t(546)}</span></div><p id="nt_"></p></section>`;
function power(){
  const S=V.S,f=S.flow;f.ctl??={pv:f.pv,load:f.load,grid:f.gridOn,gen:f.gen>0};const c=f.ctl;V.live=true;V.force=S.force;
  const ui=()=>{for(const k in KN){const e=$(`[data-kn=${k}]`);if(!e)return;const q=c[k]/KN[k][1];e.querySelector('.hd').setAttribute('transform',`rotate(${-135+270*q} 50 50)`);e.querySelector('.fl').style.strokeDasharray=`${q*100} 200`;e.querySelector('b').textContent=Math.round(c[k])+' kW';e.setAttribute('aria-valuenow',Math.round(c[k]))}
    for(const k of['grid','gen']){const e=$(`[data-sw=${k}]`);e.classList.toggle('on',c[k]);e.setAttribute('aria-pressed',c[k]);e.querySelector('b').textContent=k=='grid'?(c[k]?_t(607):_t(608)):(c[k]?_t(609):_t(610))}};
  const sig=o=>[o.pv,o.load,o.bat,o.grid,o.gen].map(v=>v.toFixed(2)).join()+Math.round(f.soc)+o.gridOn+o.code+o.alarm;
  V.flow=(dt=0)=>{const S=V.S;
    if(S.force!==V.force){c.gen=S.force;V.auto=false;V.force=S.force}
    if(!c.grid&&S.genSignal&&S.genPort=='Generator Input'&&!S.genOnGrid&&S.batt!='No Battery'){const r=curRow(S),stop=Math.min(S.genStop,r?r.g-1:100);if(f.soc>S.genStart)V.noAuto=false;if(!c.gen&&!V.noAuto&&f.soc<=S.genStart){c.gen=true;V.auto=true}else if(c.gen&&V.auto&&f.soc>=stop){c.gen=false;V.auto=false}}
    else if(V.auto&&c.gen){c.gen=false;V.auto=false}
    const o=energy(S,c,f);
    if(o.code&&f.code!=o.code)S.faults.unshift([o.code,'BAT1_VoltLow_Fault',S.date.slice(5)+' '+S.clock]);
    if(dt&&S.batt!='No Battery')f.soc=Math.max(0,Math.min(100,f.soc-o.bat*dt/BAT_KWH*100));
    Object.assign(f,o);const lim=V.lim&&f.grid>V.lim?`${_f(611,f.grid.toFixed(1),V.lim)} `:'';
    const n=$('#nt_');if(n){const h=ar(lim+(V.auto&&c.gen?`${_f(612,S.genStart)} `:'')+o.note);if(n._h!==h){n._h=h;n.innerHTML=h}n.classList.toggle('bad',!!(lim||o.alarm))}
    ui();const s=sig(o);if(s!==V.sig){V.sig=s;if(['main','batread','grid','fault'].includes(V.scr)&&!V.down)draw();else leds()}};
  app.querySelectorAll('.knob').forEach(e=>{const k=e.dataset.kn,m=KN[k][1];let la=0;const an=ev=>{const r=e.getBoundingClientRect();return Math.atan2(ev.clientY-r.top-r.height/2,ev.clientX-r.left-r.width/2)*180/Math.PI};
    const set=v=>{c[k]=Math.max(0,Math.min(m,v));V.flow()};
    e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);la=an(ev);e.focus({preventScroll:true})};
    e.onpointermove=ev=>{if(!e.hasPointerCapture(ev.pointerId))return;const n=an(ev);let dA=n-la;if(dA>180)dA-=360;if(dA<-180)dA+=360;la=n;set(c[k]+dA/270*m)};
    e.onpointerup=e.onpointercancel=()=>{c[k]=Math.round(c[k]);V.flow();V.changed&&V.changed()};
    e.onkeydown=ev=>{const s={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:10,PageDown:-10}[ev.key];if(s){ev.preventDefault();set(Math.round(c[k])+s)}}});
  app.querySelectorAll('[data-sw]').forEach(e=>e.onclick=()=>{const k=e.dataset.sw;c[k]=!c[k];if(k=='gen'){V.auto=false;V.noAuto=!c.gen}V.flow();V.changed&&V.changed()});
  V.sig='';V.flow();
}
app.addEventListener('pointerdown',e=>{if(e.target.closest('.lcd'))V.down=true});
for(const x of['pointerup','pointercancel'])addEventListener(x,()=>setTimeout(()=>{V.down=false},60));
// كل ثانية = 3 دقايق حقيقية للبطارية
setInterval(()=>{if(V.live&&!document.hidden)V.flow(.05)},1000);

/* ---------- الصفحات ---------- */
const go=(f,...a)=>{V.live=false;V.lim=0;V.auto=V.noAuto=false;V.tap=null;V.find=false;V.nums=false;V.sel=0;V.pick=null;V.changed=null;V.onNav=null;$('#pop').innerHTML='';f(...a);scrollTo(0,0)};
const top_=(t,sub)=>`<div class="top"><button class="x" data-h="home" aria-label="${_t(613)}">›</button><h2>${ar(t)}</h2>${sub?`<small>${ar(sub)}</small>`:''}</div>`;
const isOpen=i=>(D.coach&&!window.DEMO)||i==0||D.done[LESSONS[i-1].id];
const nDone=()=>LESSONS.filter(l=>D.done[l.id]).length, pDone=()=>PROJECTS.filter(p=>D.pr[p.id]?.ok).length;
const pOpen=i=>D.coach||(nDone()==LESSONS.length&&(i==0||D.pr[PROJECTS[i-1].id]?.ok));
function on(sel,f){app.querySelectorAll(sel).forEach(b=>b.addEventListener('click',()=>f(b)))}
function back(){on('[data-h=home]',()=>go(home))}

// العينة المجانية: باقي الدروس مش موجودة بالملف أصلاً، بس أساميها
const DM=window.DEMO, LOCK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const lockLi=n=>`<button class="li pay" data-pay="1"><i>${LOCK}</i><b>${ar(n)}</b></button>`;
// العينة: بيتفرّج وبيغيّر، بس الحفظ بالنسخة الكاملة
const noSave=()=>{setTimeout(()=>{const p=$('#pop'),k=window.GATE?.inapp;p.innerHTML=`<div class="sheet"><div role="dialog" aria-label="${_t(614)}"><h2>${_t(615)}</h2><p>${ar(k?_t(616):_t(617))}</p><div class="row"><button class="btn go" data-c="buy">${k?_t(618):_t(619)}</button><button class="btn" data-c="x">${_t(620)}</button></div></div></div>`;p.onclick=e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(c=='buy')return go(pay,'save');if(c=='x'||e.target.classList.contains('sheet'))p.innerHTML=''}},0)};
function pay(why){home();GATE.lock(why||(nDone()==LESSONS.length?'end':'lesson'))}
const GROUPS=[[_t(638),['main','batread','grid','setting']],['Basic Setup',['basic','time','lang','display','reset']],['Grid Setup',['gridsetup','gtype','connect','reconnect','ip','ipf','fw','fwu','vw','vq','pq','ppf','lvrt']],['Battery Setup',['battery','battype','batparam','charge','chparam','shutdown']],['System Mode',['system','limited','tou','sysmode']],[_t(639),['gen','quick','fault','net']],['Advance',['advance','multi','pshave','wind','ct']]];
function home(){
  const d=nDone(),p=pDone(),nx=LESSONS.findIndex(l=>!D.done[l.id]);V.S=clone(FACTORY);V.scr='main';
  app.innerHTML=`${window.GATE?`<a class="bk2" href="../../app/#tools">${_t(640)}</a>`:''}<h1 id="ttl" style="margin:8px 0 10px">${ar(_t(641))}</h1>${DM?`<p class="tag" style="margin:0 0 4px">${GATE.tag}</p>`:''}${panel()}${device()}
  ${!D.name?`<div id="who" hidden><label>${_t(643)}<input class="tx" id="nm" autocomplete="name"></label><label>${_t(644)}<input class="tx" id="ph" inputmode="tel" autocomplete="tel" dir="ltr"></label></div><div class="row"><button class="btn go" id="start">${_t(645)}</button></div>`:
  `<div class="row"><button class="btn go" id="cont">${nx>=0?(""+_t(646)+" ")+ar(LESSONS[nx].name):DM?_t(629):p<5?_t(647):_t(648)}</button></div><div class="row"><button class="btn" id="rep">${_t(649)}</button></div>`}
  <div class="bar" style="margin-top:20px"><i style="width:${(d+p)/((DM?DM.total:LESSONS.length)+5)*100}%"></i></div>
  <details class="grp" id="pgs"><summary><b>${_t(650)}</b><span>${d} / ${DM?DM.total:LESSONS.length}</span></summary><div class="in">${GROUPS.map(([t,ids])=>{const n=ids.filter(x=>D.done[x]).length;return `<details class="grp" name="g"><summary><b>${ar(t)}</b><span>${n} / ${ids.length}</span></summary>${ids.map(id=>{const i=LESSONS.findIndex(l=>l.id==id),l=LESSONS[i];return i<0?lockLi(DM.more[id]):`<button class="li ${D.done[id]?'ok':i==nx?'now':''}" data-l="${i}" ${D.name&&isOpen(i)?'':'disabled'}><i>${D.done[id]?'✓':i+1}</i><b>${ar(l.name)}</b></button>`}).join('')}</details>`}).join('')}</div></details>
  <details class="grp" id="prs"><summary><b>${_t(651)}</b><span>${p} / 5</span></summary>${PROJECTS.map((q,i)=>`<button class="li ${D.pr[q.id]?.ok?'ok':''}" data-p="${i}" ${D.name&&pOpen(i)?'':'disabled'}><i>${D.pr[q.id]?.ok?'✓':i+1}</i><b>${ar(q.name)}</b></button>`).join('')}${DM?DM.pr.map(lockLi).join(''):`<p class="dim">${_t(652)}</p>`}</details>
  <details class="grp"><summary><b>${_t(653)}</b><span></span></summary><p class="dim">${ar(_t(654))}</p></details>${D.coach?`<p class="tag">${_t(655)}</p>`:''}`;
  mount();power();
  const st=()=>{if($('#who').hidden){$('#who').hidden=false;return $('#nm').focus()}const n=$('#nm').value.trim();if(n.length<2){$('#nm').focus();return toast(_t(656))}D.name=n.slice(0,40);D.phone=$('#ph').value.trim().slice(0,20);D.t0=Date.now();save();go(learn,0)};
  $('#start')?.addEventListener('click',st);
  $('#cont')?.addEventListener('click',()=>nx>=0?go(learn,nx):DM?go(pay):p<5?go(project,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)):go(report));$('#rep')?.addEventListener('click',()=>go(report));
  on('[data-l]',b=>go(learn,+b.dataset.l));on('[data-p]',b=>go(project,+b.dataset.p));
  on('[data-pay]',()=>go(pay));let c=0;$('#ttl').addEventListener('click',()=>{if(++c>=5&&!DM){c=0;D.coach=!D.coach;if(D.coach)D.coachUsed=true;if(!D.name)D.name=_t(657);save();go(home);toast(D.coach?_t(658):_t(659))}});
}
function learn(i){
  const l=LESSONS[i],N=l.n.length;V.S=clone(FACTORY);V.scr=l.id;V.nums=true;
  app.innerHTML=top_(l.name,`${i+1} / ${LESSONS.length}`)+device()+`<div class="card" id="exp" aria-live="polite"></div><div class="row"><button class="btn" id="pv">${_t(660)}</button><button class="btn" id="nt">${_t(661)}</button></div><div class="row"><button class="btn go" id="quiz">${_t(662)}</button><button class="btn" id="tryit">${_t(663)}</button></div>`;
  mount();back();
  V.pick=n=>{V.sel=n;draw();const x=l.n[n-1];$('#exp').innerHTML=`<i>${n}</i><div><b>${ar(x[0])}</b><small>${_f(664,n,N)}</small><p>${ar(x[1])}</p></div>`;$('#pv').disabled=n==1;$('#nt').disabled=n==N};
  V.pick(1);$('#pv').onclick=()=>V.pick(V.sel-1);$('#nt').onclick=()=>V.pick(V.sel+1);
  $('#tryit').onclick=e=>{V.nums=!V.nums;V.scr=l.id;e.target.textContent=V.nums?_t(663):_t(665);$('#pv').disabled=$('#nt').disabled=!V.nums;if(V.nums)V.pick(V.sel);else draw()};
  $('#quiz').onclick=()=>go(quiz,i);
}
// أسئلة الصفحة + مراجعة: بيبلّش من الواجهة وبيفتّش عن خانة من صفحة قديمة
const REVIEW=LESSONS.map(l=>l.id=='main'?[]:l.tap.filter(t=>t[2]!==0&&!(SCREENS[l.id].tn||[]).includes(t[0])&&!SCREENS[l.id].el(FACTORY).some(e=>e.n===t[0]&&(e.go||e.k=='chart'))));
function quiz(i){
  const l=LESSONS[i],old=LESSONS.slice(0,i).flatMap((o,j)=>REVIEW[j].map(t=>({t,l:o,find:true})));
  const qs=[...shuffle(l.tap.map(t=>({t,l}))),...shuffle(old).slice(0,i<6?1:2)];let k=0,bad=[];
  const next=()=>{V.tap=null;V.find=false;if(k>=qs.length)return end();const it=qs[k],[want,label]=it.t;
    app.innerHTML=top_(l.name,`${_f(666,k+1,qs.length)}`)+`<div class="bar"><i style="width:${k/qs.length*100}%"></i></div>${it.find?`<span class="tag">${_t(667)}</span>`:''}<p class="q">${ar(label)}</p>`+device()+'<div id="fb"></div>';
    back();scrollTo(0,0);V.S=clone(FACTORY);V.scr=it.find?'main':l.id;V.nums=false;V.find=!!it.find;mount();
    V.tap=(x,y,t)=>{if(it.find&&V.scr=='main')return toast(_t(668));const n=nearest(x,y,t);if(!n)return toast(_t(669));
      const cur=LESSONS.find(o=>o.id==V.scr);if(!cur)return toast(_t(670));
      const ok=V.scr==it.l.id&&n===want,x_=cur.n[n-1];V.tap=()=>{};V.find=false;V.sel=n;$('.lcd').insertAdjacentHTML('beforeend',badge(x,y,ok?'✓':'✗'));
      if(!ok){bad.push(label);const E=D.err[it.l.id]??={};E[label]=(E[label]||0)+1;save()}
      $('#fb').innerHTML=`<div class="why"><b style="color:${ok?'var(--g)':'var(--bad)'}">${ok?_t(671):_t(672)}</b><br>${ar(ok?`${x_[0]}: ${x_[1]}`:`${_f(674,x_[0],it.find?(" "+_t(673)+" ")+cur.name:'',x_[1])}`)}</div><div class="row"><button class="btn go" id="nx">${k+1<qs.length?_t(661):_t(622)}</button></div>`;$('#nx').onclick=()=>{k++;next()};$('#nx').scrollIntoView({block:'nearest'})}};
  const end=()=>{const ok=!bad.length;D.tries??={};D.tries[l.id]=(D.tries[l.id]||0)+(D.done[l.id]?0:1);if(ok)D.done[l.id]=true;save();
    if(ok){const m=i+1<LESSONS.length;if(!m&&DM)return go(pay);m?go(learn,i+1):go(project,Math.max(0,PROJECTS.findIndex(q=>!D.pr[q.id]?.ok)));return toast(m?_t(675):_t(676))}
    app.innerHTML=top_(l.name)+`<h1 style="margin:24px 0 8px">${_f(677,bad.length)}</h1><p>${_t(678)}</p>${bad.map(b=>`<div class="miss">${ar(b)}</div>`).join('')}<div class="row"><button class="btn go" id="r">${_t(679)}</button><button class="btn" id="g">${_t(680)}</button></div>`;
    back();$('#r')?.addEventListener('click',()=>go(learn,i));$('#g')?.addEventListener('click',()=>go(quiz,i));scrollTo(0,0)};
  next();
}
const initP=q=>({...clone(FACTORY),...clone(q.init)});
function project(i){
  const q=PROJECTS[i],P=D.pr[q.id]??={tries:0,miss:{},ok:false};V.S=P.S&&!P.ok?clone(P.S):initP(q);V.scr='main';
  app.innerHTML=top_(q.name,`${_f(681,i+1)}`)+`<p>${ar(q.story)}</p><details class="grp" id="need"><summary><b>${_t(682)}</b><span></span></summary><table>${q.data.map(r=>`<tr><td>${ar(r[0])}</td><td>${ar(r[1])}</td></tr>`).join('')}</table></details>`+panel()+device()+`<div class="row"><button class="btn go" id="chk">${_t(683)}</button><button class="btn" id="re">${_t(684)}</button></div><div id="res" aria-live="polite"></div>`;
  mount();back();V.changed=()=>{P.S=clone(V.S);save()};V.lim=q.lim||0;power();
  $('#re').onclick=()=>{V.S=initP(q);V.scr='main';P.S=null;save();V.auto=false;power();draw();$('#res').innerHTML='';toast(_t(685))};
  $('#chk').onclick=()=>{const S=V.S,fail=q.ck.map((c,j)=>[c,j]).filter(([c])=>!c[0](S)),I=initP(q),g=GUARD.filter(k=>S[k]!==I[k]);if(!P.ok)P.tries++;
    if(!P.ok){for(const[,j]of fail)P.miss[j]=(P.miss[j]||0)+1;if(g.length)P.guard=(P.guard||0)+1}
    const tot=q.ck.length+1,bad=fail.length+(g.length?1:0);
    if(!bad){P.ok=true;P.S=null;if(pDone()==5&&!D.t1)D.t1=Date.now();save();$('#res').innerHTML=`<h2 style="margin-top:20px;color:var(--g)">${_t(686)}</h2><p>${ar(q.goal)}</p><div class="row"><button class="btn go" id="n2">${i<4?_t(687):_t(688)}</button></div>`;$('#n2').onclick=()=>i<4?go(project,i+1):go(report)}
    else{save();const names=!q.blind||P.tries>2;$('#res').innerHTML=`<h2 style="margin-top:20px">${_f(689,tot-bad,tot)}</h2>${g.length?`<div class="miss"><b>${_t(690)}</b> ${ar(_t(691))}</div>`:''}${names?fail.map(([c])=>`<details class="grp"><summary><b>${ar(c[1])}</b><span></span></summary><p class="dim">${_f(692,ar(LESSONS.find(l=>l.id==c[2]).name))}</p></details>`).join(''):`<p>${ar(_t(693))}</p>`}`}
    $('#res').scrollIntoView({block:'start'})};
}
function reportText(){
  const name=id=>(LESSONS.find(l=>l.id==id)||{name:id}).name,E=Object.entries(D.err).map(([id,o])=>[id,Object.values(o).reduce((a,b)=>a+b,0),o]).sort((a,b)=>b[1]-a[1]),tot=E.reduce((a,b)=>a+b[1],0);
  const L=[_t(694),(""+_t(695)+" ")+D.name];if(D.phone)L.push((""+_t(696)+" ")+D.phone);
  L.push(`${_f(697,nDone(),LESSONS.length)}`,`${_f(698,pDone())}`,`${_f(699,tot)}`);if(D.coachUsed)L.push(_t(700));
  if(E.length){L.push('',_t(701));for(const[id,n,o]of E.slice(0,6)){L.push(`- ${name(id)}: ${n}`);const w=Object.entries(o).sort((a,b)=>b[1]-a[1])[0];L.push('  '+(w[0].length>70?w[0].slice(0,70)+'…':w[0]))}}
  const pr=PROJECTS.filter(p=>D.pr[p.id]?.tries);if(pr.length){L.push('',_t(702));for(const p of pr){const x=D.pr[p.id];L.push(`${_f(705,p.name,x.ok?_t(703):_t(704),x.tries)}`);const m=Object.entries(x.miss).sort((a,b)=>b[1]-a[1]);if(m.length)L.push(("  "+_t(706)+" ")+[...new Set(m.map(([j])=>name(p.ck[j][2])))].join((""+_t(707)+" ")));if(x.guard)L.push(("  "+_t(708)+""))}}
  return L.join('\n')}
function report(){
  const t=reportText(),_ta=_AR(()=>reportText()),all=pDone()==5;
  app.innerHTML=top_(_t(649))+`<h1>${all?_t(709):_t(710)}</h1><p>${all?_t(711):_t(712)}</p><details class="grp"><summary><b>${_t(713)}</b><span></span></summary><pre id="rt"></pre></details><div class="row"></div><a class="btn go" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(_ta)}">${_t(714)}</a><div class="row"><button class="btn" id="cp">${_t(715)}</button><button class="btn" id="rs">${_t(716)}</button></div>`;
  $('#rt').innerHTML=ar(t);back();
  $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(t);toast(_t(717))}catch{toast(_t(718))}};
  let c=0;$('#rs').onclick=e=>{if(!c++){e.target.textContent=_t(719);return}D={name:'',phone:'',done:{},err:{},pr:{},coach:false,t0:0,t1:0};save();go(home)};
}
if(window.GATE?.name&&!D.name){D.name=GATE.name.slice(0,40);save()}
window.SIMSTAT=()=>({lessons:nDone(),total:LESSONS.length,projects:pDone(),mistakes:Object.values(D.err).reduce((a,o)=>a+Object.values(o).reduce((x,y)=>x+y,0),0),data:{text:_AR(reportText)}});
document.fonts?.ready.then(draw);
const FXD={};
// [الاسم، الرسمة، الاسم بالإنجليزي، شو صار، شو بتعمل، صيانة؟]
const FXL={};
const FXI=(()=>{const s=(c,b)=>`<svg class="fi ${c}" viewBox="0 0 64 44" aria-hidden="true">${b}</svg>`,sp='<path class="sp" d="M32 6l3 9 9-3-5 8 9 4-9 3 4 8-9-4-3 9-3-9-9 4 5-8-9-3 9-4-5-8 9 3z"/>';
return{
short:s('i-sh',`<g class="wa"><path class="r" d="M2 14H18Q26 14 29 20"/><path class="cu" d="M29 20l3 4"/></g><g class="wb"><path class="b" d="M62 34H46Q38 34 35 28"/><path class="cu" d="M35 28l-3-4"/></g>${sp}`),
over:s('i-ov','<path d="M12 36a20 20 0 1 1 40 0"/><path class="r" d="M45 21a20 20 0 0 1 7 15"/><path class="nd" d="M32 36V20"/><circle cx="32" cy="36" r="3" class="f"/>'),
surge:s('i-su','<path class="dm" d="M4 38H60"/><path class="wv" d="M4 30h14l5-4 6-20 6 28 5-6h20"/>'),
fan:s('i-fa','<rect x="13" y="3" width="38" height="38" rx="5"/><g class="bl"><circle cx="32" cy="22" r="3" class="f"/><path d="M32 19q-7-9 1-13 7 4-1 13M35 22q9-7 13 1-4 7-13-1M32 25q7 9-1 13-7-4 1-13M29 22q-9 7-13-1 4-7 13 1"/></g><path class="x" d="M20 10l24 24M44 10 20 34"/>'),
heat:s('i-he','<path d="M27 26V8a5 5 0 0 1 10 0v18a9 9 0 1 1-10 0z"/><path class="mr" d="M32 33V12"/><circle class="rf" cx="32" cy="33" r="5"/><path class="dm" d="M42 10h6M42 17h6M42 24h6"/>'),
low:s('i-lo','<path class="dm" d="M6 22H58" stroke-dasharray="4 4"/><path class="wl" d="M6 22q6.500-26 13 0t13 0 13 0 13 0"/>'),
high:s('i-hi','<path class="dm" d="M6 22H58" stroke-dasharray="4 4"/><path class="wh" d="M6 22q6.500-14 13 0t13 0 13 0 13 0"/>'),
freq:s('i-fr','<path class="wf" d="M4 22q4-20 8 0t8 0 8 0 8 0 8 0 8 0 8 0"/>'),
blow:s('i-bl','<rect x="10" y="10" width="40" height="24" rx="4"/><path d="M54 18v8"/><path class="lv" d="M15 15v14M22 15v14M29 15v14M36 15v14M43 15v14"/>'),
bhigh:s('i-bh','<rect x="10" y="10" width="40" height="24" rx="4"/><path d="M54 18v8M30 16v12M24 22h12"/><path class="up" d="M10 6l6-4 6 4M42 6l6-4 6 4"/>'),
bcut:s('i-bc','<rect x="4" y="12" width="26" height="20" rx="4"/><path d="M34 18v8"/><path class="r cl" d="M34 22h10"/><path class="r" d="M50 22h12"/><path class="x" d="M44 14l6 16M50 14l-6 16"/>'),
pv:s('i-pv','<path d="M16 8H54L46 34H8zM29 8l-8 26M41 8l-8 26M12 21H50"/><path class="x" d="M50 24l10 14M60 24 50 38"/>'),
iso:s('i-is','<path class="r" d="M4 14H60"/><path class="dr" d="M32 14c-6 8-6 12 0 12s6-4 0-12"/><path d="M22 34h20M26 38h12M30 42h4"/>'),
arc:s('i-ar',`<path class="r" d="M2 22h20M20 16v12M42 22h20M44 16v12"/>${sp}`),
bus:s('i-bu',`<rect x="6" y="6" width="52" height="32" rx="3"/><rect x="24" y="15" width="16" height="14" rx="2"/><path d="M28 15V6M36 15V6M28 29v9M36 29v9M24 22H6M40 22h18"/><circle cx="14" cy="13" r="3"/><circle cx="50" cy="31" r="3"/>${sp}`),
sens:s('i-se','<circle cx="32" cy="22" r="15"/><circle cx="32" cy="22" r="7"/><path class="r" d="M2 22h23M39 22h23"/><path class="x" d="M20 10l24 24M44 10 20 34"/>'),
relay:s('i-re','<rect x="8" y="6" width="48" height="32" rx="3"/><path d="M8 28h14M42 28h14"/><path class="ct" d="M22 28 42 28"/><path d="M26 12h12v6H26z"/>'),
comm:s('i-co','<rect x="2" y="12" width="16" height="20" rx="3"/><rect x="46" y="12" width="16" height="20" rx="3"/><path class="g c1" d="M18 22h9"/><path class="g c2" d="M46 22h-9"/><path class="x" d="M27 15l10 14M37 15 27 29"/>'),
stop:s('i-st','<circle cx="32" cy="22" r="17"/><circle class="rf" cx="32" cy="22" r="10"/>')}})();
/* ---------- قسم الأعطال: كل كبسة بتعمل عطل، وكبسة تانية بتصلّح السبب ---------- */
const FX=(()=>{const L=[["short",_t(726),"short"],["over","Overload","over"],["surge","Over current","surge"],["of",_t(740),"freq"],["uf",_t(737),"freq"],["fan",_t(782),"fan"],["heat",_t(785),"heat"],["bus",_t(788),"bus"],["buslo",_t(791),"bus"],["busst",_t(794),"bus"],["busun",_t(797),"bus"],["dcoc",_t(800),"bus"],["blow",_t(743),"blow"],["bhigh",_t(746),"bhigh"],["bms",_t(752),"comm"],["pvpol",_t(767),"pv"],["iso",_t(770),"iso"],["leak",_t(773),"iso"],["leak2",_t(776),"iso"],["arc",_t(779),"arc"],["can",_t(826),"comm"],["par",_t(829),"stop"],["estop",_t(832),"stop"],["mode",_t(835),"stop"]],h0=home;home=(...a)=>{h0(...a);$('.pan').insertAdjacentHTML('afterend','<section class="flt" aria-label="'+['الأعطال','Faults','Défauts'][LG]+'"><div class="flh"><h2>'+['الأعطال <small>في النسخة الكاملة</small>','Faults <small>in the full version</small>','Défauts <small>dans la version complète</small>'][LG]+'</h2></div><div class="fls">'+L.map(x=>'<button class="fch" data-fx="'+x[0]+'" style="opacity:.6">'+FXI[x[2]]+'<span>'+ar(x[1])+'</span></button>').join('')+'</div></section>');app.querySelectorAll('[data-fx]').forEach(b=>b.addEventListener('click',()=>GATE.lock('fault')));$('.fls').scrollLeft=0};return{}})();
const SHD={};
/* ---------- ورقة البطارية وورقة الزبون ---------- */
const SHT={};
home();
}
