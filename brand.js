/* =========================================================================
   VERSION B — ARVO studio brand.
   Same layout and design system as A; different hero, tone and priority.
   ========================================================================= */
window.BRAND = {
  id: 'b',
  name: { ar: 'ARVO', en: 'ARVO' },
  waNumber: '201132284783',
  phone: '+201132284783',
  overrides: {
    'brand.name': { ar: 'ARVO', en: 'ARVO' },
    'brand.sub': { ar: 'استوديو تصميم وتنفيذ', en: 'Design & build studio' },

    'nav.about': { ar: 'الاستوديو', en: 'Studio' },

    'hero.loc': { ar: 'القاهرة · التجمع · المعادي · أكتوبر', en: 'Cairo · Tagamoa · Maadi · October' },
    'hero.h1a': { ar: 'مساحات مصمّمة', en: 'Spaces designed' },
    'hero.h1b': { ar: 'ومنفّذة بدقة', en: 'built to the drawing' },
    'hero.lede': {
      ar: 'ARVO استوديو تصميم داخلي وتنفيذ تشطيبات في القاهرة. من توزيع المساحة والرندر 3D لحد آخر تفصيلة على الأرض — تصميم وتنفيذ تحت سقف واحد.',
      en: 'ARVO is an interior design and finishing studio in Cairo. From space planning and 3D renders to the last detail on site — design and execution under one roof.'
    },
    'hero.cta1': { ar: 'شوف المشاريع', en: 'See the projects' },
    'hero.cta2': { ar: 'اطلب عرض سعر', en: 'Request a quote' },
    'hero.figcap': { ar: 'مشروع 01 — غرفة نوم رئيسية', en: 'Project 01 — Master bedroom' },

    'scope.label': { ar: 'بنشتغل في', en: 'We work in' },
    'scope.1': { ar: 'التجمع', en: 'Tagamoa' },
    'scope.2': { ar: 'المعادي', en: 'Maadi' },
    'scope.3': { ar: '6 أكتوبر', en: '6th of October' },

    'svc.title': { ar: 'إيه اللي بنعمله', en: 'What we do' },
    'svc.note': {
      ar: 'تصميم وتنفيذ تحت سقف واحد: نفس اللي بيرسم هو اللي بيتابع على الأرض.',
      en: 'Design and execution under one roof: the people who draw are the people on site.'
    },

    'work.title': { ar: 'مشاريع مختارة', en: 'Selected projects' },

    'about.kicker': { ar: 'الشركة', en: 'Company' },
    'about.title': { ar: 'نبذة عن الشركة', en: 'About the company' },
    'about.p1': {
      ar: 'نحن شركة متخصصة في التصميم الداخلي والتشطيبات المتكاملة، نجمع بين الإبداع المعماري والدقة الهندسية لنحول المساحات الفارغة إلى واقع ينبض بالحياة والفخامة.',
      en: 'We are a company specialised in interior design and integrated finishing: we bring architectural creativity together with engineering precision to turn empty spaces into a reality that lives and breathes luxury.'
    },
    'about.p2': {
      ar: 'بداية من الفكرة والتصميم ثلاثي الأبعاد، وصولاً إلى أدق تفاصيل التنفيذ والتسليم النهائي، نضع الجودة والالتزام في مقدمة أولوياتنا.',
      en: 'From the first idea and the 3D design through to the finest detail of execution and final handover, we put quality and commitment at the top of our priorities.'
    },
    'b.facts.model': { ar: 'نموذج العمل', en: 'Model' },
    'b.facts.model.v': { ar: 'تصميم وتنفيذ تحت سقف واحد', en: 'Design and execution under one roof' },
    'b.facts.svc': { ar: 'الخدمات', en: 'Services' },
    'b.facts.svc.v': { ar: 'تصميم 2D و3D · إشراف تنفيذ · تشطيبات', en: '2D & 3D design · Site supervision · Finishing' },
    'b.facts.area': { ar: 'نطاق العمل', en: 'Working area' },
    'b.facts.area.v': { ar: 'القاهرة — التجمع، المعادي، 6 أكتوبر', en: 'Cairo — Tagamoa, Maadi, 6th of October' },
    'b.facts.lang': { ar: 'اللغة', en: 'Languages' },
    'b.facts.lang.v': { ar: 'عربي · إنجليزي', en: 'Arabic · English' },

    'ex.kicker': { ar: 'التنفيذ', en: 'Execution' },
    'ex.title': { ar: 'التنفيذ على الأرض', en: 'Executed on site' },
    'ex.lede': {
      ar: 'مشاهد من وحدات سلمناها — قبل وبعد، وتفاصيل من الموقع، ولقطات من مرحلة التصميم.',
      en: 'Clips from units we handed over — before and after, site detail, and a look at the design stage.'
    },
    'bio.kicker': { ar: 'مين أنا', en: 'Who I am' },
    'bio.role': { ar: 'مدير مشروعات · Project Manager', en: 'Project Manager' },
    'bio.p1': { ar: 'أنا مهندس معماري، وشغلي في التصميم الداخلي وتنفيذ التشطيبات.', en: "I'm an architect working in interior design and finishing execution." },
    'bio.p2': { ar: 'في ARVO بمسك المشروع من أول رفع المقاسات وفهم احتياجات العميل وذوقه، لحد التصميم ثلاثي الأبعاد والمقايسة، وبعدها التنفيذ والتسليم.', en: 'At ARVO I take a project from measuring the space and understanding what the client actually needs, through 3D design and the estimate, to execution and handover.' },
    'bio.p3': { ar: 'اللي بيفرق عندي إن الشغل مش بيخلص برسم حلو. المشروع بيتقفل لما الوحدة تتسلم على المفتاح، وكل بند يكون مستلم على أرض الواقع بمعايير مكتوبة مش بالعين.', en: "A project doesn't end with a good render. It ends when the unit is handed over on the key, and every item has been received on site against written criteria, not by eye." },
    'bio.p4': { ar: 'وعشان كده عملت شيك ليست لكل مرحلة من رفع المقاسات للتسليم، بنستلم عليها البنود بند بند.', en: "That's why I built a handover checklist for every stage, from measuring to delivery, and we receive the work item by item against it." },
    'bio.p5': { ar: 'أهتم بالتفاصيل اللي بتتحس من غير ما تبان: منسوب الأرضيات، أماكن المفاتيح بالنسبة للأثاث، وعرض الغلايق في السيراميك.', en: 'The details I chase are the ones you feel before you notice them: floor levels, switch positions against the furniture, and the width of the tile cuts at the edges.' },
    'bio.p6': { ar: 'الهدف إن العميل يبقى مطمّن على فلوسه ووقته من أول يوم لحد التسليم.', en: 'The goal is simple: the client stays confident about their money and their time from day one to handover.' },
    'ftr.role': { ar: 'مدير مشروعات — ARVO · القاهرة', en: 'Project Manager — ARVO · Cairo' },
    'contact.title': { ar: 'مشروع جديد؟', en: 'New project?' },
    'contact.note': {
      ar: 'ابعت تفاصيل المكان والمساحة، وهنرد بعرض سعر وخطوات واضحة.',
      en: 'Send the place and its area, and we will come back with a quote and clear next steps.'
    },
    'form.title': { ar: 'طلب عرض سعر', en: 'Request a quote' },

    'ftr.studio': { ar: 'استوديو تصميم وتنفيذ — القاهرة', en: 'Design and build studio — Cairo' },

    /* ---- from ARVO company profile (verbatim, both languages) ---- */
    'svc.title': { ar: 'خدماتنا', en: 'Our services' },
    'svc.note': {
      ar: 'من استلام الوحدة على الطوب الأحمر لحد تسليمها على المفتاح — تصميم وتنفيذ وإشراف تحت سقف واحد.',
      en: 'From taking the unit over on red brick to handing it back turnkey — design, execution and supervision under one roof.'
    },
    'svc.1.t': { ar: 'التشطيبات المتكاملة', en: 'Integrated finishing' },
    'svc.1.p': {
      ar: 'استلام الوحدات على الطوب الأحمر وتسليمها على المفتاح، شاملة المحارة، الأرضيات، الدهانات، الأسقف المعلقة، والديكورات.',
      en: 'We take units over on red brick and hand them back turnkey: plastering, flooring, paint, suspended ceilings and decorative works included.'
    },
    'svc.2.t': { ar: 'أعمال التأسيس والبنية التحتية', en: 'Infrastructure and MEP works' },
    'svc.2.p': {
      ar: 'تنفيذ كافة أعمال الكهرباء، السباكة، التكييف، والشبكات الذكية (Smart Home) بأعلى معايير الأمان والجودة.',
      en: 'All electrical, plumbing, air-conditioning and smart-home network works, executed to the highest standards of safety and quality.'
    },
    'svc.3.t': { ar: 'التصميم الداخلي والـ 3D', en: 'Interior design and 3D' },
    'svc.3.p': {
      ar: 'نصمم مساحتك برؤية عصرية تتيح لك رؤية بيتك أو مكتبك بكل تفاصيله وألوانه قبل البدء في التنفيذ.',
      en: 'We design your space with a contemporary vision that lets you see your home or office in every detail and colour before execution begins.'
    },
    'svc.4.t': { ar: 'الإشراف الهندسي وإدارة المشروعات', en: 'Engineering supervision and project management' },
    'svc.4.p': {
      ar: 'متابعة دقيقة لكل مراحل التنفيذ لضمان الالتزام بالمواصفات الفنية والجدول الزمني المحدد.',
      en: 'Close monitoring of every execution stage to guarantee adherence to the technical specifications and the fixed time schedule.'
    },

    'why.kicker': { ar: 'لماذا نحن', en: 'Why us' },
    'why.title': { ar: 'لماذا تختارنا؟', en: 'Why choose us?' },
    'why.note': { ar: 'أربعة التزامات بنقيس بيها شغلنا، مش شعارات.', en: 'Four commitments we measure our work by, not slogans.' },
    'why.1.t': { ar: 'التزام صارم بالمواعيد', en: 'A firm commitment to deadlines' },
    'why.1.p': { ar: 'جدول زمني واضح ومحدد لكل مرحلة من مراحل التشطيب.', en: 'A clear, fixed time schedule for every stage of the finishing.' },
    'why.2.t': { ar: 'شفافية في التكاليف', en: 'Transparency in cost' },
    'why.2.p': {
      ar: 'مقايسات دقيقة وتفصيلية تضمن لك استغلال ميزانيتك بأفضل شكل بدون مصاريف مفاجئة.',
      en: 'Accurate, detailed quotations that get the best out of your budget with no surprise costs.'
    },
    'why.3.t': { ar: 'جودة الخامات', en: 'Quality of materials' },
    'why.3.p': {
      ar: 'نستخدم خامات معتمدة تضمن لك عمراً افتراضياً طويلاً ومظهراً يدوم.',
      en: 'We use certified materials that give you a long service life and a finish that lasts.'
    },
    'why.4.t': { ar: 'إشراف هندسي متخصص', en: 'Specialised engineering supervision' },
    'why.4.p': {
      ar: 'فريق من المهندسين والفنيين المحترفين لضمان تنفيذ التصميم كما هو في الواقع.',
      en: 'A team of professional engineers and technicians, so the design is delivered exactly as it is in reality.'
    },

    'jr.kicker': { ar: 'الرحلة', en: 'The journey' },
    'jr.title': { ar: 'رحلتك معنا', en: 'Your journey with us' },
    'jr.note': { ar: 'أربع مراحل من أول معاينة لحد التسليم والضمان.', en: 'Four stages, from the first site visit to handover and warranty.' },
    'jr.1.t': { ar: 'المعاينة والاستشارة', en: 'Site visit and consultation' },
    'jr.1.p': { ar: 'رفع المقاسات وفهم احتياجاتك وذوقك الخاص.', en: 'Taking measurements and understanding your needs and your own taste.' },
    'jr.2.t': { ar: 'التصميم والمقايسة', en: 'Design and quotation' },
    'jr.2.p': { ar: 'تقديم تصميم 3D متكامل مع جدول زمني وتكلفة واضحة.', en: 'A complete 3D design with a clear time schedule and cost.' },
    'jr.3.t': { ar: 'التنفيذ والإشراف', en: 'Execution and supervision' },
    'jr.3.p': { ar: 'بدء أعمال التأسيس والتشطيب تحت إشراف هندسي كامل.', en: 'Infrastructure and finishing works begin under full engineering supervision.' },
    'jr.4.t': { ar: 'التسليم والضمان', en: 'Handover and warranty' },
    'jr.4.p': { ar: 'تسليم وحدتك جاهزة على المفتاح مع ضمان شامل على الأعمال.', en: 'Your unit is delivered ready and turnkey, with a comprehensive warranty on the works.' },

    'contact.phone2': { ar: 'تليفون', en: 'Phone' },
    'contact.addr': { ar: 'العنوان', en: 'Address' },
    'contact.addr.v': { ar: '١١٧ الدور الأول مول فاليو القاهرة الجديدة', en: '117, first floor, Value Mall, New Cairo' },
    'contact.profile': { ar: 'البروفايل', en: 'Profile' },
    'contact.profile.v': { ar: 'بروفايل الشركة (PDF)', en: 'Company profile (PDF)' },

    /* ---- interface strings that used to be Arabic-only in the English build ---- */
    'ui.skip.work': { ar: 'تخطَّ إلى المشاريع', en: 'Skip to the projects' },
    'ui.skip.project': { ar: 'تخطَّ إلى المشروع', en: 'Skip to the project' },
    'ui.nav': { ar: 'التنقل', en: 'Navigation' },
    'ui.lang': { ar: 'اللغة', en: 'Language' },
    'ui.menu': { ar: 'القائمة', en: 'Menu' },
    'ui.filters': { ar: 'تصفية الأعمال', en: 'Filter work' },
    'ui.links': { ar: 'روابط', en: 'Links' },
    'ui.video': { ar: 'فيديو التنفيذ', en: 'Execution clip' },
    'ui.image': { ar: 'صورة المشروع', en: 'Project image' },
    'ui.close': { ar: 'إغلاق', en: 'Close' },
    'img.hero': {
      ar: 'غرفة نوم رئيسية من تصميم ARVO — حائط سرير بشرائح بني وثريا نحاسية',
      en: 'Master bedroom by ARVO — brown slat headboard wall and a brass chandelier'
    },
    'ex.cap.lead': { ar: 'قبل وبعد — نفس الوحدة', en: 'Before & after — the same unit' },
    'ex.cap.1': { ar: 'صالة المعيشة', en: 'Living room' },
    'ex.cap.2': { ar: 'جولة في الوحدة: صالة وسفرة ومطبخ', en: 'A walk through the unit: living room, dining, kitchen' },
    'ex.cap.3': { ar: 'حائط التلفزيون والمطبخ والسفرة', en: 'TV wall, kitchen and dining' },
    'ex.cap.4': { ar: 'مونتاج بلوجو ARVO مع لقطات من الوحدة', en: 'ARVO logo edit with shots from the unit' },
    'ex.cap.5': { ar: 'المطبخ', en: 'Kitchen' },
    'ex.cap.6': { ar: 'لقطات من الوحدة: مطبخ وسفرة وصالة', en: 'Shots from the unit: kitchen, dining, living room' },
    'ex.more.lead': { ar: 'شوف الفيديو كامل · 1:25', en: 'Watch the full clip · 1:25' },
    'ex.more.6': { ar: 'الفيديو كامل · 1:24', en: 'Full clip · 1:24' },
    'ex.play.aria': {
      ar: 'شوف الفيديو كامل — قبل وبعد، 1:25',
      en: 'Watch the full clip — before & after, 1:25'
    },
  }
};

/* Floating WhatsApp steps aside while the hero scope strip is on screen. */
(function () {
  var f = document.querySelector('.wa-float'), s = document.querySelector('.scope');
  if (!f || !s || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (es) {
    es.forEach(function (e) { f.classList.toggle('wa-away', e.isIntersecting); });
  }, { threshold: 0.15 }).observe(s);
})();
