/*
 * Arabic text. English lives in data/profile.js, data/projects.js and the HTML.
 * Technical terms stay in English where they are clearer.
 * Keep the keys and data structures aligned with the English source.
 */
window.AR = {
  ui: {
    "Skip to content": "تخطَّ إلى المحتوى",
    "Home": "الرئيسية",
    "About": "نبذة عني",
    "Skills": "المهارات",
    "Projects": "المشاريع",
    "Contact": "تواصل معي",
    "Download CV": "تحميل السيرة الذاتية",
    "Based in Egypt · Open to opportunities": "مقيم في مصر · متاح لفرص العمل",
    "Flutter Developer": "مطوّر Flutter",
    "Flutter apps, from architecture to release builds.": "أطوّر تطبيقات Flutter، من تنظيم الكود إلى تجهيز نسخ الإصدار.",
    "I build cross-platform mobile apps with Clean Architecture, Cubit and BLoC, and REST or Firebase backends.": "أطوّر تطبيقات موبايل متعددة المنصات باستخدام Flutter، مع الاهتمام ببنية التطبيق وإدارة الحالة والتكامل مع REST APIs وFirebase.",
    "See my projects": "استعرض مشاريعي",
    "Get in touch": "تواصل معي",
    "Email me": "راسلني عبر البريد الإلكتروني",
    "Egypt": "مصر",
    "What I use across the projects below.": "التقنيات التي استخدمتها في مشاريعي.",
    "Each project links to a case study with my role, the architecture and the decisions I made.": "تعرّف على تفاصيل كل مشروع ودوري فيه وأبرز القرارات التقنية.",
    "Engineering approach": "منهجي في تطوير التطبيقات",
    "Each practice below comes from one of the projects above.": "أمثلة على ممارسات طبّقتها في مشاريعي.",
    "Background": "المؤهلات",
    "Education": "التعليم",
    "Training": "التدريب",
    "Languages": "اللغات",
    "Let's work together": "لنعمل معًا",
    "I'm open to Flutter development roles and happy to talk with teams building software products.": "أبحث عن فرصة للعمل في تطوير تطبيقات Flutter.",
    "Featured project": "المشروع المميز",
    "Read case study": "اقرأ تفاصيل المشروع",
    "View details": "عرض التفاصيل",
    "All projects": "كل المشاريع",
    "Case study": "دراسة حالة",
    "Role": "الدور",
    "Period": "الفترة",
    "Team": "الفريق",
    "Stack": "التقنيات",
    "Overview": "نبذة عن المشروع",
    "Problem": "التحدي",
    "Solution": "الحل",
    "My role and responsibilities": "دوري ومسؤولياتي",
    "My role in the project": "مساهمتي في المشروع",
    "Built by teammates": "تنفيذ زملائي في الفريق",
    "System architecture": "بنية النظام",
    "What I implemented": "ما نفذته",
    "Engineering decisions": "القرارات التقنية",
    "Screenshots": "لقطات من التطبيق",
    "Next project": "المشروع التالي",
    "View project": "عرض المشروع",
    "Live demo": "التجربة المباشرة",
    "View code on GitHub": "عرض الكود على GitHub",
    "Project not found": "المشروع غير موجود",
    "Back to projects": "العودة إلى المشاريع",
    "app screens": "شاشات التطبيق",
    "preview": "معاينة",
    "screens": "الشاشات",
    "cover image": "صورة الغلاف",
    "Open": "فتح",
    "Open image": "فتح الصورة",
    "screenshots": "لقطات الشاشة",
    "Previous screenshot": "اللقطة السابقة",
    "Next screenshot": "اللقطة التالية",
    "Image viewer": "عارض الصور",
    "Close image": "إغلاق الصورة",
    "Previous image": "الصورة السابقة",
    "Next image": "الصورة التالية",
    "Toggle menu": "فتح القائمة أو إغلاقها",
    "Primary": "التنقل الرئيسي",
    "Main technologies": "التقنيات الأساسية",
    "Portrait of Shehab Saber": "صورة شخصية لـ Shehab Saber",
    "Shehab Saber, home": "Shehab Saber، الصفحة الرئيسية",
    "This section could not load. Please refresh the page, or see the CV for the full details.": "تعذّر تحميل هذا القسم. حدّث الصفحة أو راجع السيرة الذاتية للاطلاع على التفاصيل."
  },
  profile: {
    location: "مصر",
    about: [
      "أنا مطوّر Flutter من مصر. أركّز على بناء تطبيقات موبايل متعددة المنصات بكود منظم وبنية واضحة، مع الاهتمام بسهولة صيانة التطبيق وموثوقية تكامله مع الخدمات.",
      "عملت على مشاريع فردية وشاركت ضمن فريق من أربعة مطوّرين في PlantDoctor، حيث تولّيت تطوير تطبيق Flutter والتعاون مع أعضاء الفريق باستخدام Git وGitHub Pull Requests."
    ],
    aboutPoints: [
      "تنظيم التطبيق باستخدام Feature-Based Architecture وClean Architecture",
      "التكامل مع REST APIs وFirebase",
      "التخزين المحلي ومزامنة البيانات عند عودة الاتصال"
    ],
    engineering: [
      { title: "فصل المسؤوليات", text: "قسّمت التطبيق إلى طبقات data وdomain وpresentation. وفي مشروع E-Commerce استخدمت 7 use cases لفصل منطق التطبيق عن الواجهات وطلبات Dio.", example: "E-Commerce" },
      { title: "التصميم مع أولوية العمل دون اتصال", text: "يدمج تطبيق PlantDoctor موديل TensorFlow Lite للتشخيص على الجهاز، ويحفظ البلاغات محليًا في Hive لمزامنتها مع Cloud Firestore عند عودة الاتصال.", example: "PlantDoctor" },
      { title: "Pagination وحالات التحميل", text: "استخدمت limit/offset لتحميل المنتجات تدريجيًا، مع اكتشاف نهاية القائمة والتعامل بوضوح مع أخطاء تحميل الصفحات الإضافية.", example: "E-Commerce" },
      { title: "Dependency Injection", text: "استخدمت GetIt لربط الـ repositories والـ use cases والـ Cubits، بما يساعد على فصل المكونات واختبارها.", example: "E-Commerce" },
      { title: "التنقل وDeep Linking", text: "أضفت روابط مباشرة للمنتجات باستخدام GoRouter وAndroid intent filter، مع إمكانية مشاركة الرابط من شاشة المنتج.", example: "E-Commerce" },
      { title: "CI/CD", text: "يستخدم المشروع GitHub Actions لبناء نسخة release APK، بينما تُستخدم Shorebird لإيصال تحديثات التطبيق إلى المختبرين.", example: "PlantDoctor" }
    ],
    education: {
      degree: "بكالوريوس التجارة، تخصص نظم المعلومات والسياسات العامة (PPIS)",
      school: "كلية التجارة، جامعة أسيوط",
      date: "التخرج: يونيو 2026",
      detail: "التقدير: جيد جدًا (B+) · المعدل التراكمي: 3.13 من 4.0"
    },
    training: { name: "Flutter Training Program", org: "HumaVolve", date: "أكتوبر 2026" },
    languages: [{ name: "العربية", level: "اللغة الأم" }, { name: "الإنجليزية", level: "B2" }]
  },
  skills: {
    "Flutter development": "تطوير تطبيقات Flutter",
    "Architecture and state": "بنية التطبيقات وإدارة الحالة",
    "API integration and Firebase": "التكامل مع APIs وFirebase",
    "Networking and backend": "التكامل مع APIs وFirebase",
    "Storage and offline": "التخزين والعمل دون اتصال",
    "On-device ML": "دمج الذكاء الاصطناعي في التطبيقات",
    "Tools and DevOps": "الأدوات وDevOps"
  },
  projects: {
    plantdoctor: {
      tagline: "تطبيق لمساعدة المزارعين على تشخيص أمراض النبات ومتابعتها",
      short: "تطبيق Flutter يدمج التشخيص على الجهاز دون اتصال، مع حفظ البلاغات ومزامنتها عند توفر الإنترنت.",
      period: "أكتوبر 2025 – يوليو 2026",
      role: "مطوّر Flutter",
      team: "فريق من 4 مطوّرين",
      githubLabel: "مستودع تطبيق Flutter",
      metrics: [{ value: "7", label: "وحدات وظيفية" }, { value: "33", label: "فئة نباتية" }, { value: "10", label: "محاصيل" }],
      overview: "PlantDoctor منصة لمساعدة المزارعين في مصر على اكتشاف أمراض النبات ومتابعتها. يتكوّن المشروع من تطبيق Flutter للموبايل، ومكوّنات للذكاء الاصطناعي، وخدمات Backend، ولوحة متابعة مبنية باستخدام React.",
      problem: "قد لا يتوفر اتصال إنترنت مستقر في الحقول، لذلك يجب أن تتم عملية التشخيص دون اتصال. أما الإرشادات العلاجية ومزامنة البلاغات فيمكن توفيرهما عند عودة الاتصال.",
      solution: "يدمج تطبيق Flutter موديل TensorFlow Lite الذي يعمل على الجهاز لتشخيص المرض دون إنترنت. تُحفظ البلاغات محليًا ثم تُزامن عند عودة الاتصال، كما يتصل التطبيق بخدمة RAG التي طوّرها أحد أعضاء الفريق لعرض معلومات المرض وإرشادات العلاج والوقاية.",
      decisions: [
        { title: "التشخيص على الجهاز", text: "دمجت موديل TensorFlow Lite الذي طوّره زميلي، حتى تعمل عملية التشخيص الأساسية دون الحاجة إلى اتصال بالإنترنت." },
        { title: "مزامنة البلاغات لاحقًا", text: "تُحفظ البلاغات محليًا أولًا، ثم تُزامن مع Cloud Firestore عند عودة الاتصال." },
        { title: "تقسيم التطبيق إلى Features", text: "نُظّم التطبيق في 7 وحدات وظيفية، لكل منها طبقاتها وCubit الخاص بها، لتقليل الترابط بين أجزاء التطبيق." },
        { title: "استخدام الموقع بإذن المستخدم", text: "لا يُرفق موقع المستخدم بالبلاغ إلا بعد الحصول على إذنه." }
      ],
      architecture: {
        note: "الأجزاء الأخرى من المنصة طوّرها زملائي في الفريق. يوضّح هذا القسم حدود مساهمتي في تطبيق Flutter وبقية مكونات المشروع.",
        mine: { title: "تطبيق Flutter للموبايل", items: [
          "بناء التطبيق باستخدام 7 feature modules وفق Clean Architecture وCubit، ومنها authentication وchat وreports.",
          "دمج موديل TensorFlow Lite الذي طوّره زميلي لتشخيص 33 فئة من أمراض النباتات عبر 10 محاصيل على الجهاز.",
          "ربط التطبيق بخدمة RAG التي طوّرها الفريق لعرض معلومات الأمراض وإرشادات العلاج والوقاية.",
          "تنفيذ تخزين البلاغات محليًا باستخدام Hive، والاستفادة من Firestore offline persistence لمزامنتها عند عودة الاتصال.",
          "دمج Firebase Authentication، وإضافة الموقع إلى البلاغ بعد موافقة المستخدم، ورفع الصور عبر Cloudinary.",
          "إعداد مسار CI/CD لبناء release APK باستخدام GitHub Actions، واستخدام Shorebird لإيصال التحديثات إلى المختبرين.",
          "التعاون مع الفريق باستخدام Git وGitHub وPull Requests."
        ]},
        others: [
          { title: "AI classification model", owner: "مطوّر الذكاء الاصطناعي", items: ["تصنيف 33 فئة عبر 10 محاصيل", "تجهيز النموذج بصيغة TensorFlow Lite"] },
          { title: "RAG system", owner: "مطوّر الذكاء الاصطناعي", items: ["توفير معلومات الأمراض وإرشادات العلاج والوقاية"] },
          { title: "Backend", owner: "فريق Backend", items: ["تطوير الخدمات التي يستخدمها التطبيق ولوحة المتابعة"] },
          { title: "لوحة المتابعة باستخدام React", owner: "فريق Frontend", items: ["عرض توزيع الأمراض في مصر"] }
        ]
      },
      captions: ["تسجيل الدخول", "محادثة التشخيص", "إرشادات العلاج من RAG", "سجل المحادثات", "الملف الشخصي والإعدادات"]
    },
    ecommerce: {
      tagline: "مشروع ضمن برنامج HumaVolve للتدريب على Flutter",
      short: "تطبيق متجر بـ Flutter ربطت فيه واجهة جاهزة بـ DummyJSON REST API، مع تسجيل الدخول وPagination وروابط مباشرة للمنتجات.",
      period: "أكتوبر 2026",
      role: "مطوّر Flutter",
      team: null,
      overview: "تطبيق متجر طوّرته باستخدام Flutter ضمن برنامج HumaVolve التدريبي. كانت واجهة المستخدم جاهزة، وتولّيت ربطها بـ DummyJSON REST API وتنظيم التطبيق باستخدام Clean Architecture.",
      problem: "كان المطلوب تحويل واجهة ثابتة إلى تطبيق متجر يتعامل مع البيانات، ويدعم تسجيل الدخول وتحميل المنتجات تدريجيًا ومشاركة روابطها.",
      solution: "نظّمت التطبيق في طبقات data وdomain وpresentation، واستخدمت Cubit لإدارة الحالة وGetIt لحقن الاعتماديات. كما استخدمت Dio للتعامل مع API، وSecure Storage لحفظ بيانات الجلسة، وGoRouter للتنقل وDeep Linking.",
      features: [
        "ربط واجهة المستخدم بـ DummyJSON REST API باستخدام Dio لتنفيذ تسجيل الدخول وإنشاء الحساب وجلب المنتجات.",
        "حفظ رموز المصادقة في Secure Storage واستعادة جلسة المستخدم عند فتح التطبيق.",
        "تنظيم الكود باستخدام Clean Architecture و7 use cases، مع Cubit وGetIt.",
        "تنفيذ Infinite Scroll باستخدام limit/offset، مع اكتشاف نهاية القائمة والتعامل مع أخطاء تحميل المزيد.",
        "إضافة Deep Links للمنتجات باستخدام GoRouter وAndroid intent filter، مع إمكانية مشاركة الروابط."
      ],
      decisions: [
        { title: "فصل منطق التطبيق في Use Cases", text: "استخدمت 7 use cases لفصل منطق التطبيق عن عناصر الواجهة وطلبات Dio." },
        { title: "حالات واضحة للتحميل التدريجي", text: "فصلت بين تحميل القائمة أول مرة، وتحميل المزيد، والوصول إلى نهاية القائمة، وحدوث خطأ أثناء تحميل صفحة إضافية." },
        { title: "حفظ بيانات الجلسة بأمان", text: "حُفظت رموز المصادقة في Secure Storage بدلًا من التخزين العادي، مع استعادة الجلسة عند تشغيل التطبيق." }
      ],
      captions: ["تسجيل الدخول", "استكشاف المنتجات", "تصفّح الفئات", "تفاصيل المنتج", "الإضافة إلى السلة", "السلة وملخص الدفع", "الملف الشخصي"]
    },
    notes: {
      tagline: "تطبيق ملاحظات يعمل دون اتصال ويدعم العربية والإنجليزية",
      short: "تطبيق ملاحظات بـ Flutter يدعم تحرير النصوص المنسقة، والتخزين في SQLite، وتخصيص المظهر.",
      period: "يوليو 2025 – أكتوبر 2025",
      role: "مطوّر Flutter",
      overview: "تطبيق ملاحظات يتيح كتابة النصوص وتنسيقها، مع حفظ البيانات محليًا وإمكانية استخدامها دون اتصال بالإنترنت. يدعم التطبيق اللغتين العربية والإنجليزية.",
      problem: "يحتاج تطبيق الملاحظات إلى إتاحة الملاحظات دون إنترنت، مع توفير خيارات مناسبة للغة والمظهر وحجم الخط.",
      solution: "استخدمت SQLite لحفظ الملاحظات على الجهاز، وFlutter Quill لتحرير النصوص المنسقة، وGoRouter للتنقل بين الشاشات، مع واجهة متجاوبة مع أحجام الشاشات المختلفة.",
      features: [
        "تنفيذ محرر نصوص منسقة باستخدام Flutter Quill، مع دعم المفضلة والتنقل عبر GoRouter.",
        "حفظ الملاحظات محليًا في SQLite لتظل متاحة دون اتصال، مع دعم العربية والإنجليزية.",
        "تصميم واجهة Responsive، مع خيارات للتحكم في حجم الخط واختيار Light أو Dark أو System Theme."
      ],
      decisions: [
        { title: "التخزين المحلي أولًا", text: "تُحفظ الملاحظات على الجهاز باستخدام SQLite، لذلك تظل متاحة دون اتصال بالإنترنت." },
        { title: "دعم اللغتين", text: "يدعم التطبيق العربية والإنجليزية لتناسب الواجهة مستخدمي اللغتين." }
      ],
      captions: ["قائمة الملاحظات – الوضع الفاتح", "قائمة الملاحظات – الوضع الداكن", "محرر النصوص المنسقة", "إعدادات المظهر واللغة وحجم الخط", "الشاشة الفارغة"]
    },
    mymap: {
      tagline: "تطبيق خرائط لعرض الموقع والبحث عن الأماكن",
      short: "تطبيق Flutter يعرض موقع المستخدم، ويقترح الأماكن أثناء البحث، ويتيح إضافة علامات على الخريطة.",
      period: "2025",
      role: "مطوّر Flutter",
      githubLabel: "عرض الكود على GitHub",
      overview: "MyMap تطبيق خرائط مبني باستخدام Flutter. يعرض موقع المستخدم على OpenStreetMap، ويتيح البحث عن الأماكن وإضافة علامات (Markers) مباشرة على الخريطة.",
      problem: "يعتمد عرض الموقع على أذونات المستخدم وإشارة GPS، وقد لا يتوفر أي منهما. لذلك يحتاج التطبيق إلى التعامل مع حالات السماح والرفض وتعذّر تحديد الموقع، مع الحفاظ على سهولة استخدام الخريطة.",
      solution: "يتحقق التطبيق من أذونات الموقع عند فتحه، ثم يعرض الخريطة وموقع المستخدم بعد تحديده. كما يوفر شريط بحث يعتمد على Geoapify Autocomplete API، وأدوات للعودة إلى الموقع الحالي وإضافة علامات على الخريطة.",
      features: [
        "عرض OpenStreetMap باستخدام flutter_map، وتحديث علامة الموقع عبر position stream من Geolocator.",
        "التعامل مع أذونات الموقع، بما في ذلك الرفض المؤقت والرفض الدائم، مع توفير خيار فتح إعدادات التطبيق.",
        "عرض خيار لإعادة المحاولة عند تعذّر تحديد الموقع، واستخدام Lottie animation أثناء التحميل.",
        "تنفيذ البحث عن الأماكن باستخدام Geoapify REST API مع debounce لتقليل الطلبات أثناء الكتابة.",
        "إتاحة إضافة Markers بالضغط على الخريطة، ثم تأكيد العلامة أو إلغائها.",
        "إضافة زر للعودة إلى الموقع الحالي، مع توضيح حالة خدمة الموقع من خلال الأيقونة.",
        "استخدام flutter_screenutil لدعم أحجام الشاشات المختلفة، مع Light Theme وخط مخصص."
      ],
      decisions: [
        { title: "التحكم في متابعة الموقع", text: "تتوقف الخريطة عن متابعة الموقع تلقائيًا عندما يبدأ المستخدم بتحريكها، ويمكنه تفعيل المتابعة مجددًا من زر Recenter." },
        { title: "تقليل طلبات البحث", text: "ينتظر البحث 500 ms بعد توقف المستخدم عن الكتابة قبل إرسال الطلب إلى Geoapify." },
        { title: "التعامل مع حالات الأذونات", text: "تظهر رسالة وإرشادات مناسبة حسب ما إذا كان المستخدم قد رفض الإذن مؤقتًا أو رفضه نهائيًا." },
        { title: "التعامل مع أخطاء الموقع", text: "يتعامل التطبيق مع أخطاء position stream حتى لا تتوقف الخريطة عن العمل عند تعذّر تحديث الموقع." },
        { title: "الحفاظ على بساطة التطبيق", text: "استخدمت local state في تطبيق ذي شاشة خريطة واحدة، مع إبقاء أنماط المعمارية الأكثر تفصيلًا في مشروعي PlantDoctor وE-Commerce." }
      ],
      captions: ["الخريطة مع الموقع الحالي", "عرض الموقع على الخريطة", "اقتراحات البحث عن الأماكن"]
    }
  }
};
