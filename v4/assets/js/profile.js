/* =========================================================================
   PROFILE — الملف الوحيد اللي بيتعدّل. كل حاجة شخصية في الموقع من هنا:
   الاسم، الدراسة، الخبرة، البرامج، التواصل، والنبذة.
   مفيش أي بيانات شخصية مكتوبة في HTML أو CSS.
   -------------------------------------------------------------------------
   القيم اللي تحت جاية من أمْر (٢٩ ديسمبر). أي خانة تفضل فاضية ('')
   بتختفي من الصفحة لوحدها، مش بتطبع فراغ.
   ========================================================================= */

window.PROFILE = {
  placeholder: false,                // true = يظهر تنبيه «بيانات مؤقتة»

  name:     { ar: 'م. عمرو عبدالرحيم', en: 'Amr Abdelrahim' },
  fullName: { ar: 'م. عمرو عبدالرحيم', en: 'Amr Abdelrahim' },
  role:     { ar: 'مهندس معماري', en: 'Architect' },
  line:     { ar: 'تصميم معماري وتنفيذ تشطيبات — القاهرة', en: 'Architecture and finishing — Cairo' },

  /* نبذة قصيرة بضمير المتكلم */
  bio: {
    ar: [
      'مهندس معماري، متخرّج سنة ٢٠٢١، وليّ خمس سنين شغل على مساحات سكنية من أول الفكرة لحد آخر لمسة تشطيب.',
      'بحب الفراغ الهادي اللي بيشرح نفسه من غير زحمة، وبيهمّني إن اللي اترسم هو اللي بيتسلّم فعلاً.',
      'الخزانة دي فيها المشاريع اللي اشتغلت عليها — كل مجسم باب لمشروع.'
    ],
    en: [
      'Architect, graduated in 2021, five years working on residential space from the first idea to the last finished detail.',
      'I like a quiet space that explains itself, and I care that what was drawn is what actually gets built.',
      'This cabinet holds the projects I have worked on — every model opens one.'
    ]
  },

  /* الدراسة والخبرة */
  timeline: [
    { year: '2021', ar: 'بكالوريوس الهندسة — قسم الهندسة المعمارية', en: 'BSc Engineering — Architecture',
      place: { ar: '', en: '' } },   // اسم الجامعة لسه مش معروف — تتضاف هنا
    { year: '٥ سنين', ar: 'خبرة عملية في التصميم المعماري والتشطيبات', en: 'Five years of practice in architecture and finishing',
      place: { ar: 'القاهرة', en: 'Cairo' } }
  ],

  /* صندوق العدة — البرامج زي ما هي لاتيني */
  tools: [
    { ar: 'AutoCAD', en: 'AutoCAD' },
    { ar: '3ds Max', en: '3ds Max' },
    { ar: 'Revit', en: 'Revit' },
    { ar: 'Lumion', en: 'Lumion' }
  ],

  /* التواصل */
  contact: {
    email: 'newamr95@gmail.com',
    phone: '01026831375',
    instagram: { handle: '', url: '' },
    linkedin: { label: '', url: '' }
  },

  portrait: '',                      // صورة البورتريه لما تيجي
  initials: { ar: 'ع', en: 'A' }
};
