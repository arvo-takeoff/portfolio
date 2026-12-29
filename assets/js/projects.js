/* =========================================================================
   PROJECT DATA — the only file you edit to add or change a project.
   -------------------------------------------------------------------------
   HOW TO ADD A PROJECT (two steps, no layout code):
     1. Copy one object from the list below, paste it at the end, give it a
        new unique "id" (letters, digits, dashes) and the next "no" ("14").
     2. Put its images in assets/img/ and point "cover" / "gallery" at them.
   Everything else — the home grid, the filters, its own page at
   project.html?id=YOUR-ID, both languages, the spec table — is generated
   from here.
   -------------------------------------------------------------------------
   FIELD NOTES
     id        unique slug used in the URL: project.html?id=<id>
     no        the small index number printed on the card ("01")
     cat       filter key: "residential" | "commercial" | "exterior"
     featured  true = this card runs full width at the top of the grid
     title     {ar, en}
     subtitle  short category line under the card title, {ar, en}
     cover     image object: src, srcset, sizes, width, height, alt{ar,en}
     gallery   array of {src, width, height, alt{ar,en}, caption{ar,en}}
     focus     optional, for the full-screen scenes only: {x, y, zoom} — the
               point of the photo that must stay in frame when it is cropped
               to a phone screen, e.g. { x: '30%', y: '100%', zoom: 1.3}.
     overview  paragraphs describing the design IDEA (not the objects), {ar:[..], en:[..]}
     spec      client / year / area / tools / location — leave null to print "—".
               category is a {ar,en} label and is safe to fill.
   RULE: never invent a client, area, year, location, result figure or quote.
   Unknown values stay null and print as a dash until Amr confirms them.
   ========================================================================= */

window.PROJECTS = [
  /* ---------------------------------------------------------------------
     PROJECT 01 — Master Bedroom
     Modern-classic bedroom: panelled walls, a brass-strip slat wall, a ring chandelier.
     --------------------------------------------------------------------- */
  {
    id: 'master-bedroom',
    no: '01',
    cat: 'residential',
    status: 'published',
    featured: true,
    title: { ar: 'غرفة نوم رئيسية', en: 'Master Bedroom' },
    subtitle: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
    cover: {
      src: 'assets/img/p01-2-1600.jpg',
      srcset: 'assets/img/p01-2-900.jpg 900w, assets/img/p01-2-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, (max-width: 1300px) 88vw, 1200px',
      width: 1600, height: 1332,
      alt: { ar: 'غرفة نوم رئيسية بحائط سرير من شرائح بني مدخّن وأشرطة نحاسية، وثريا حلقية نحاسية فوق السرير', en: 'Master bedroom with a smoked-brown slatted headboard wall, brass strips and a brass ring chandelier above the bed' }
    },
    gallery: [
      {
        src: 'assets/img/p01-2-1600.jpg', width: 1600, height: 1332,
        alt: { ar: 'اللقطة الواسعة للغرفة: الحوائط المقسّمة وحائط السرير والثريا', en: 'Wide view of the room: panelled walls, bed wall and chandelier' },
        caption: { ar: 'اللقطة الواسعة — حائط السرير والثريا', en: 'Wide view — bed wall and chandelier' }
      },
      {
        src: 'assets/img/p01-1-1600.jpg', width: 1600, height: 1332,
        alt: { ar: 'تفصيلة الكومودينو: لمبة سودا، لوحة تجريدية بالأبيض والأسود، كتب ومزهرية', en: 'Nightstand detail: black lamp, black-and-white abstract artwork, books and a vase' },
        caption: { ar: 'تفصيلة — الكومودينو واللوحة', en: 'Detail — nightstand and artwork' }
      }
    ],
    overview: {
      ar: ['الغرفة مبنية على تباين محسوب: حوائط كلاسيكية مقسّمة (panelling) بلون فاتح هادي، وفي نصّها حائط السرير بخامات دافئة — شرائح رأسية بلون بني مدخّن، بينها أشرطة نحاسية رفيعة بتلمع مع النور.', 'المعدن هو الخيط اللي رابط المكان: نفس النحاس بيتكرر في الثريا الحلقية فوق السرير، وفي اللمبات الجانبية، وفي الطربيزة الصغيرة. الأرضية باركيه بنمط herringbone بتدي إيقاع بصري، والسجادة والمقعد المنخفض بالرمادي الداكن بيسيبوا المعدن والخامات الدافئة هي البطل.', 'اللوحة التجريدية بالأبيض والأسود فوق الكومودينو بتقطع الهدوء اللوني وتضيف طبقة فنية، ومعاها كتب ومزهرية وفازة بسيطة — تفاصيل صغيرة بتخلي المكان يبان مسكون مش معروض.'],
      en: ['The room is built on a measured contrast: calm, light-toned classical panelling across the walls, and at its centre a bed wall in warm materials — smoked-brown vertical slats separated by thin brass strips that catch the light.', 'Metal is the thread that ties the space together: the same brass returns in the ring chandelier above the bed, in the bedside lamps and in the small side table. Herringbone parquet gives the floor its rhythm, while the dark grey rug and the low bench let the metal and the warm materials lead.', 'The black-and-white abstract canvas above the nightstand breaks the colour calm and adds an artistic layer, with books, a vase and a single branch — small details that make the room feel lived in rather than staged.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '24 م²', en: '24 m²' },
      tools: null,
      location: { ar: 'التجمع الخامس، القاهرة الجديدة', en: 'Fifth Settlement, New Cairo' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 02 — Living Room
     One colour mass: a curved green sofa against a bare earth-toned wall, lit by a single arc lamp.
     --------------------------------------------------------------------- */
  {
    id: 'living-room',
    no: '02',
    cat: 'residential',
    status: 'published',
    featured: false,
    title: { ar: 'صالة معيشة', en: 'Living Room' },
    subtitle: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
    cover: {
      src: 'assets/img/p02-1-1600.jpg',
      srcset: 'assets/img/p02-1-900.jpg 900w, assets/img/p02-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 1187,
      alt: { ar: 'صالة معيشة بكنبة خضرا منحنية، لمبة قوس سودا، ترابيزة خشب دائرية وسجادة رمادية على باركيه', en: 'Living room with a curved green sofa, black arc floor lamp, round wooden coffee table and grey rug on parquet' }
    },
    gallery: [],
    /* the sofa and the coffee table sit in the lower band of this wide render,
       so the frame opens on them instead of the bare wall above */
    focus: { x: '50%', y: '50%', zoom: 1 },
    overview: {
      ar: ['الصالة بتشتغل على كتلة واحدة لونية: كنبة خضرا منحنية بتمسك العين من أول لحظة، وراها حيطة فاضية بلون ترابي دافي — الفراغ حوالين الكنبة هو اللي بيديها وزنها.', 'الإضاءة كلها جاية من مصدر واحد منخفض: لمبة قوس سودا رفيعة رأسها بيطل على الكنبة، فالضوء بيقع من فوق والظل بيتجمّع تحتها. الخشب الداكن في الترابيزة والطربيزة الجانبية بيوازن الأخضر، والسجادة الرمادية بتفصل الكنبة عن الباركيه.', 'كل الاختيارات منحنية وناعمة — الكنبة، الترابيزة الدائرية، قاعدة اللمبة — عشان الصالة تفضل هادية ومفيش خط حاد ينافس الكنبة.'],
      en: ['The living room works around a single colour mass: a curved green sofa takes the eye first, set against a warm earth-toned wall left almost bare — the space around it is what gives it weight.', 'All the light comes from one low source: a slim black arc lamp whose shade reaches over the sofa, so light falls from above and shadow gathers underneath. Dark wood in the coffee table and the side table balances the green, and the grey rug separates the sofa from the parquet.', 'Every choice is curved and soft — the sofa, the round table, the lamp base — so the room stays calm and nothing sharp competes with the sofa.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '42 م²', en: '42 m²' },
      tools: null,
      location: { ar: 'المعادي، القاهرة', en: 'Maadi, Cairo' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 03 — Corporate Office — Reception & Workspace
     Office reception and open workspace, zoned with planting and fluted glass instead of walls.
     --------------------------------------------------------------------- */
  {
    id: 'corporate-office',
    no: '03',
    cat: 'commercial',
    status: 'published',
    featured: false,
    title: { ar: 'مكتب إداري — استقبال ومساحة عمل', en: 'Corporate Office — Reception & Workspace' },
    subtitle: { ar: 'تجاري · مساحة عمل', en: 'Commercial · Workspace' },
    cover: {
      src: 'assets/img/p03-1-1600.jpg',
      srcset: 'assets/img/p03-1-900.jpg 900w, assets/img/p03-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 900,
      alt: { ar: 'استقبال مكتب إداري: كنبة بيضاء منحنية، حوض نبات أسود كفاصل، مكتب خشب وزجاج مضلّع بإطارات سودا', en: 'Office reception: curved white chaise, black planter divider, wood desk and fluted glass partitions with black frames' }
    },
    gallery: [
      {
        src: 'assets/img/p03-1-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'منطقة الانتظار بحوض النبات الفاصل والزجاج المضلّع', en: 'Waiting area with the planting divider and fluted glass' },
        caption: { ar: 'الاستقبال — الكنبة المنحنية وحوض النبات', en: 'Reception — curved chaise and planter' }
      },
      {
        src: 'assets/img/p03-2-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'مكتب الاستقبال بلوجو الشركة على حائط حجري أبيض', en: 'Reception desk with the company mark on a white stone wall' },
        caption: { ar: 'مكتب الاستقبال', en: 'Reception desk' }
      },
      {
        src: 'assets/img/p03-5-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'مساحة العمل المفتوحة بالمكاتب الخشب والزجاج الفاصل والنباتات', en: 'Open workspace with wooden desks, glass partitions and planting' },
        caption: { ar: 'مساحة العمل المفتوحة', en: 'Open workspace' }
      },
      {
        src: 'assets/img/p03-9-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'زاوية الاستقبال بالكراسي المنحنية والنجفة الحلقية السودا', en: 'Reception corner with curved chairs and a black ring chandelier' },
        caption: { ar: 'زاوية الاستقبال', en: 'Reception corner' }
      }
    ],
    overview: {
      ar: ['المكتب متبني على قشرة واحدة فاتحة — أبيض ورمادي فاتح — وجواها منطقتين واضحتين: استقبال وانتظار، ومساحة عمل مفتوحة، من غير حوائط بينهم.', 'الفاصل بين المنطقتين نبات طبيعي في حوض أسود طويل، وزجاج مضلّع بإطارات سودا بيفصل عن الممرات ويسمح بالضوء يدخل. الكنبة البيضاء المنحنية والكراسي المكتبية السودا بيعملوا التباين الوحيد في المكان، والسجادة الرمادية بتوحّد الأرضية تحت المنطقتين.', 'الخامات قليلة عن قصد — خشب، حجر أبيض، معدن أسود — عشان المكتب يبان هادي ومحترف، واللوجو على الحائط يبقى هو نقطة التركيز.'],
      en: ['The office is built on one pale shell — white and light grey — with two clear zones inside it: reception and waiting, and an open workspace, with no walls between them.', 'The divider between the two is living planting in a long black planter, and fluted glass in black frames that separates the circulation while letting light through. The curved white chaise and the black task chairs are the only contrast in the room, and a grey carpet tile unifies the floor under both zones.', 'The material list is deliberately short — wood, white stone, black metal — so the office reads calm and professional and the mark on the wall stays the focal point.']
    },
    spec: {
      client: { ar: 'عميل قطاع خاص', en: 'Private-sector client' },
      year: '2026',
      category: { ar: 'تجاري · تصميم داخلي', en: 'Commercial · Interior design' },
      area: { ar: '210 م²', en: '210 m²' },
      tools: null,
      location: { ar: 'مدينة السادات، مول الديب', en: 'Sadat City, Mall El-Deeb' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 04 — Executive Office & Meeting Room
     Executive office and meeting room: walnut, textured stone, one gold sign.
     --------------------------------------------------------------------- */
  {
    id: 'executive-office',
    no: '04',
    cat: 'commercial',
    status: 'published',
    featured: false,
    title: { ar: 'مكتب تنفيذي وقاعة اجتماعات', en: 'Executive Office & Meeting Room' },
    subtitle: { ar: 'تجاري · مكتب تنفيذي', en: 'Commercial · Executive office' },
    cover: {
      src: 'assets/img/p04-2-1600.jpg',
      srcset: 'assets/img/p04-2-900.jpg 900w, assets/img/p04-2-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 900,
      alt: { ar: 'مكتب تنفيذي: علامة ذهبية على حائط خشب جوز، أعمدة حجر، ترابيزة اجتماعات رمادية وكراسي جلد فاتح', en: 'Executive office: gold mark on a walnut wall, stone columns, grey meeting table and tan leather chairs' }
    },
    gallery: [
      {
        src: 'assets/img/p04-2-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'المكتب التنفيذي وقاعة الاجتماعات في مشهد واحد', en: 'Executive office and meeting room in one view' },
        caption: { ar: 'المكتب وقاعة الاجتماعات', en: 'Office and meeting room' }
      },
      {
        src: 'assets/img/p04-1-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'مكتب المدير بكرسيين ورفوف سودا مفتوحة وحائط خشب داكن', en: 'Manager desk with two chairs, open black shelving and a dark wood wall' },
        caption: { ar: 'مكتب المدير', en: 'Manager desk' }
      },
      {
        src: 'assets/img/p04-3-1600.jpg', width: 1600, height: 887,
        alt: { ar: 'الحائط الخشبي بالعلامة الذهبية وباب زجاجي على المدينة', en: 'Wood wall with the gold mark and a glass door onto the city' },
        caption: { ar: 'الحائط الرئيسي', en: 'Feature wall' }
      },
      {
        src: 'assets/img/p04-6-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'منطقة جلوس بكنب رمادي أزرق ورفوف عرض', en: 'Lounge area with blue-grey sofas and display shelving' },
        caption: { ar: 'منطقة الجلوس', en: 'Lounge area' }
      }
    ],
    overview: {
      ar: ['المكتب التنفيذي مبني على تباين الخامات مش على الزخرفة: أعمدة حجر خشن، وخشب جوز داكن على الحائط ورا المكتب، وعلامة ذهبية واحدة هي نقطة التركيز في المكان.', 'قاعة الاجتماعات جنب المكتب بنفس اللغة: ترابيزة رمادية كبيرة، كراسي جلد فاتح، وسجادة رمادية واحدة بتفرش الاتنين وتخليهم غرفة واحدة. الرفوف السودا المفتوحة بتشيل قطع عرض، فالحيطة بتبقى فيها عمق من غير ما تبقى مزدحمة.', 'الشبابيك الكبيرة اتسابت مكشوفة على المدينة، والستائر الرأسية بتضبط الضوء من غير ما تقفل المشهد — الإطلالة بقت جزء من التصميم.'],
      en: ['The executive office is built on material contrast rather than ornament: rough stone columns, dark walnut on the wall behind the desk, and a single gold mark as the focal point of the room.', 'The meeting room sits beside it in the same language: a long grey table, tan leather chairs, and one grey carpet that runs under both so they read as a single room. Open black shelving carries display pieces, giving the wall depth without crowding it.', 'The full-height windows were left open to the city and vertical blinds tune the light without closing the view — the outlook became part of the design.']
    },
    spec: {
      client: { ar: 'عميل قطاع خاص', en: 'Private-sector client' },
      year: '2026',
      category: { ar: 'تجاري · تصميم داخلي', en: 'Commercial · Interior design' },
      area: { ar: '96 م²', en: '96 m²' },
      tools: null,
      location: { ar: 'مدينة السادات، مول الديب', en: 'Sadat City, Mall El-Deeb' }
    }
  },

    /* ---------------------------------------------------------------------
     PROJECT 05 — Bedroom with a Study Corner
     One 26 m² room holding sleeping and study together, with a built-in
     wardrobe, a slatted study wall and one white chandelier.
     --------------------------------------------------------------------- */
  {
    id: 'bedroom-study',
    no: '05',
    cat: 'residential',
    status: 'published',
    featured: false,
    title: { ar: 'غرفة نوم بركن دراسة', en: 'Bedroom with a Study Corner' },
    subtitle: { ar: 'سكني · نوم ودراسة', en: 'Residential · Bedroom & study' },
    cover: {
      src: 'assets/img/p14-1-1600.jpg',
      srcset: 'assets/img/p14-1-900.jpg 900w, assets/img/p14-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 1759,
      alt: { ar: 'غرفة نوم برأس مقوّس على حيطة شرائح خشب داكنة ونجفة بيضاء كبيرة', en: 'Bedroom with an arched headboard against a dark timber slat wall and a large white chandelier' }
    },
    gallery: [
      {
        src: 'assets/img/p05-1-1600.jpg', width: 1500, height: 1650,
        alt: { ar: 'السرير والمكتب تحت الشباك في مشهد واحد', en: 'The bed and the desk under the window in one view' },
        caption: { ar: 'السرير والمكتب', en: 'Bed and desk' }
      },
      {
        src: 'assets/img/p05-2-1600.jpg', width: 1500, height: 1650,
        alt: { ar: 'ركن الدراسة: مكتب طويل وخزانة مدمجة وحيطة شرائح وساعة دائرية', en: 'Study corner: long desk, built-in wardrobe, slatted wall and round clock' },
        caption: { ar: 'ركن الدراسة والخزانة', en: 'Study corner and wardrobe' }
      },
      {
        src: 'assets/img/p14-2-1600.jpg', width: 1500, height: 1650,
        alt: { ar: 'الخزانة المدمجة برفوف مفتوحة والمكتب تحت الشباك', en: 'The built-in wardrobe with open shelves and the desk under the window' },
        caption: { ar: 'الخزانة والرفوف', en: 'Wardrobe and shelves' }
      }
    ],
    overview: {
      ar: ['الغرفة ٢٦ م² وبتشيل النوم والدراسة مع بعض من غير ما تبان مقسومة: السرير على حيطة شرائح خشب داكنة برأس مقوّس، والمرآة المقوّسة جنبه، والمكتب الطويل تحت الشباك على الحيطة اللي قصاده.', 'ركن الدراسة بياخد حيطة شرائح كاملة وخزانة مدمجة بطول الحيطة المقابلة، برفوف مفتوحة بعلامات عشان كل حاجة تبقى في مكانها. الخامات كلها فاتحة — أبيض، بيج، خشب فاتح — عشان المساحة تبان أوسع.', 'الإضاءة مخفية في السقف الجبس، والنجفة البيضاء الكبيرة هي نقطة التركيز الوحيدة، والساعة الدائرية واللمبة بيعملوا النقط الصغيرة. الخزانة مدمجة في الحيطة بنفس لون الجدار فمش باينة كقطعة زيادة — وده اللي بيخلي الغرفة تفضل مرتبة.'],
      en: ['The room is 26 m² and holds sleeping and study together without feeling divided: the bed sits against a dark timber slat wall with an arched upholstered headboard, an arched mirror beside it, and the long desk runs under the window on the wall opposite.', 'The study corner takes a full slatted wall and a built-in wardrobe the length of the opposite wall, with open labelled shelves so everything has a place. Every material is pale — white, beige, light wood — so the space reads wider.', 'The lighting is hidden in the plaster ceiling, the large white chandelier is the only focal point, and the round clock and the desk lamp carry the small ones. The wardrobe is built into the wall in the wall\'s own tone, so it does not read as an added object — which is what keeps the room tidy.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '26 م²', en: '26 m²' },
      tools: null,
      location: { ar: '٦ أكتوبر', en: '6th of October' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 06 — Bedroom with a Palm Mural
     A bedroom organised around one palm mural, with rattan and fluted timber around it.
     --------------------------------------------------------------------- */
  {
    id: 'palm-bedroom',
    no: '06',
    cat: 'residential',
    status: 'published',
    featured: false,
    title: { ar: 'غرفة نوم رئيسية', en: 'Master Bedroom' },
    subtitle: { ar: 'سكني · غرفة نوم', en: 'Residential · Bedroom' },
    cover: {
      src: 'assets/img/p06-2-1600.jpg',
      srcset: 'assets/img/p06-2-900.jpg 900w, assets/img/p06-2-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 1455,
      alt: { ar: 'غرفة نوم بجدارية نخيل بلون بني فاتح، سرير بقماش مضلّع، نجفة كرات زجاج وستائر بني', en: 'Bedroom with a sepia palm mural, channel-tufted bed, glass globe chandelier and brown curtains' }
    },
    gallery: [
      {
        src: 'assets/img/p06-2-1600.jpg', width: 1600, height: 1455,
        alt: { ar: 'السرير أمام الجدارية والنافذة على اليمين', en: 'The bed against the mural, window to the right' },
        caption: { ar: 'الجدارية والسرير', en: 'Mural and bed' }
      },
      {
        src: 'assets/img/p06-1-1600.jpg', width: 1600, height: 1455,
        alt: { ar: 'زاوية الغرفة بالستائر البنية والنجفة الكروية', en: 'Room corner with brown curtains and the globe chandelier' },
        caption: { ar: 'زاوية الغرفة', en: 'Room corner' }
      },
      {
        src: 'assets/img/p06-3-1600.jpg', width: 1600, height: 1455,
        alt: { ar: 'الخزانة المدمجة بمرآة دائرية مضلّعة وأرضية رخام', en: 'Built-in wardrobe with a round fluted mirror and marble floor' },
        caption: { ar: 'الخزانة والمرآة', en: 'Wardrobe and mirror' }
      }
    ],
    overview: {
      ar: ['الغرفة مبنية على جدارية واحدة: نخيل وطيور بألوان ترابية على الحيطة ورا السرير، وكل حاجة تانية بتتراجع عنها — بيج، راتان، خشب فاتح.', 'السرير بقماش مضلّع (channel) بلون البيج، والكومودينوهات راتان بخطوط بسيطة، والنجفة كرات زجاج على أذرع نحاس رفيعة مع سلاسل لمبات صغيرة على الجناب. حيطة الشرائح الخشبية على الشمال بتكرر الخط الرأسي اللي في النخيل.', 'الخزانة بحواف خشب فاتح ومرآة دائرية مضلّعة، فبقت جزء من الغرفة مش صندوق مخبّي — والأرضية الرخام والسجادة الخشنة بيسيبوا الجدارية هي البطل.'],
      en: ['The room is organised around a single mural: palms and birds in earth tones on the wall behind the bed, with everything else stepping back — beige, rattan, pale wood.', 'The bed is channel-tufted in beige, the nightstands are rattan with simple lines, and the chandelier is glass globes on slim brass arms with small pendant drops at each side. The timber slat wall on the left repeats the vertical rhythm of the palms.', 'The wardrobe has pale wood edges and a round fluted mirror, so it reads as part of the room rather than a hidden box — and the marble floor and coarse rug leave the mural to lead.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '23 م²', en: '23 m²' },
      tools: null,
      location: { ar: 'التجمع الخامس، القاهرة الجديدة', en: 'Fifth Settlement, New Cairo' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 07 — Apartment — Living & Dining
     Apartment living and dining in one warm envelope, with a gold ring light and olive velvet.
     --------------------------------------------------------------------- */
  {
    id: 'apartment-living',
    no: '07',
    cat: 'residential',
    status: 'published',
    featured: false,
    title: { ar: 'شقة — صالة وسفرة', en: 'Apartment — Living & Dining' },
    subtitle: { ar: 'سكني · صالة وسفرة', en: 'Residential · Living & dining' },
    cover: {
      src: 'assets/img/p07-3-1600.jpg',
      srcset: 'assets/img/p07-3-900.jpg 900w, assets/img/p07-3-1600.jpg 1250w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1250, height: 833,
      alt: { ar: 'صالة وسفرة بلون بيج: كنبة منحنية، ترابيزة مرمر دائرية، كراسي سفرة مخمل زيتوني ونجفة حلقات ذهبية', en: 'Beige living and dining: curved sofa, round marble coffee table, olive velvet dining chairs and a gold ring chandelier' }
    },
    gallery: [
      {
        src: 'assets/img/p07-3-1600.jpg', width: 1250, height: 833,
        alt: { ar: 'الصالة والسفرة في مشهد واحد مع الستائر الوردية والنجفة الذهبية', en: 'Living and dining in one view with blush curtains and the gold chandelier' },
        caption: { ar: 'الصالة والسفرة', en: 'Living and dining' }
      },
      {
        src: 'assets/img/p07-2-1600.jpg', width: 1250, height: 833,
        alt: { ar: 'الكنب المنحني والترابيزة الدائرية تحت النجفة الذهبية', en: 'Curved sofas and round table under the gold chandelier' },
        caption: { ar: 'منطقة الجلوس', en: 'Seating area' }
      },
      {
        src: 'assets/img/p07-1-1600.jpg', width: 1250, height: 833,
        alt: { ar: 'سفرة بترابيزة مرمر بيضاوية وكراسي مخمل ونجفة سلكية', en: 'Dining with an oval marble table, velvet chairs and a wire chandelier' },
        caption: { ar: 'السفرة', en: 'Dining' }
      },
      {
        src: 'assets/img/p07-4-1600.jpg', width: 1250, height: 833,
        alt: { ar: 'حيطة التلفزيون بلوح مرمر وشرائح خشبية وإضاءة مخفية', en: 'TV wall with a marble slab, timber slats and hidden lighting' },
        caption: { ar: 'حيطة التلفزيون', en: 'TV wall' }
      }
    ],
    overview: {
      ar: ['الشقة كلها في غلاف لوني واحد: بيج ورملي، ودرجات الورد الجاف في الستائر، مع خطوط ذهبية رفيعة في النجف والترابيزات.', 'النجفة حلقة ذهبية مفتوحة معلّقة فوق منطقة الجلوس، والترابيزة الدائرية بمرمر وأرضية سودا، وكراسي السفرة المخملية بلون الزيتون بيكسروا اللون الواحد من غير ما يخرجوا عنه. الأرضية رخام فاتح ببلاطات كبيرة، والمرايا المقوّسة على حيطة السفرة بتوسّع المكان من غير ما تضيف لون.', 'حيطة التلفزيون بتجمّع لوح مرمر وشرائح خشبية وإضاءة مخفية في حيطة واحدة، فبتبقى هي الخلفية الهادية للصالة كلها.'],
      en: ['The apartment sits inside one warm envelope: beige and sand, blush tones in the curtains, and thin gold lines in the lighting and the tables.', 'An open gold ring chandelier hangs over the seating, the round coffee table is marble on a dark base, and the olive velvet dining chairs break the single tone without leaving it. The floor is large-format pale marble, and the arched mirrors on the dining wall widen the room without adding colour.', 'The TV wall gathers a marble slab, timber slats and hidden lighting into one surface, so it becomes the quiet backdrop for the whole space.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '58 م²', en: '58 m²' },
      tools: null,
      location: { ar: 'المعادي، القاهرة', en: 'Maadi, Cairo' }
    }
  },
  /* ---------------------------------------------------------------------
     PROJECT 08 — Living & Dining with Green Accents
     Cream living and dining with one green note carried through chairs, curtain and stone.
     --------------------------------------------------------------------- */
  {
    id: 'green-living',
    no: '08',
    cat: 'residential',
    status: 'published',
    featured: false,
    title: { ar: 'صالة وسفرة', en: 'Living & Dining' },
    subtitle: { ar: 'سكني · صالة وسفرة', en: 'Residential · Living & dining' },
    cover: {
      src: 'assets/img/p08-3-1600.jpg',
      srcset: 'assets/img/p08-3-900.jpg 900w, assets/img/p08-3-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 1111,
      alt: { ar: 'صالة وسفرة فاتحة: كنب كريمي، كراسي مخمل أخضر، حيطة رخام، ساعة سودا كبيرة ونجفة كرات زجاج', en: 'Pale living and dining: cream sofas, green velvet chairs, marble wall, large black clock and globe chandelier' }
    },
    gallery: [
      {
        src: 'assets/img/p08-3-1600.jpg', width: 1600, height: 1111,
        alt: { ar: 'الصالة والسفرة مع الكراسي الخضرا والساعة السودا', en: 'Living and dining with the green chairs and the black clock' },
        caption: { ar: 'الصالة والسفرة', en: 'Living and dining' }
      },
      {
        src: 'assets/img/p08-1-1600.jpg', width: 1600, height: 1111,
        alt: { ar: 'حيطة التلفزيون بلوح مرمر ورفوف زجاجية وكنب كريمي', en: 'TV wall with a marble slab, glass shelving and cream sofas' },
        caption: { ar: 'حيطة التلفزيون', en: 'TV wall' }
      },
      {
        src: 'assets/img/p08-4-1600.jpg', width: 1600, height: 1111,
        alt: { ar: 'السفرة: ترابيزة مرمر بيضاوية وكراسي مخمل أخضر وخزانة عرض', en: 'Dining: oval marble table, green velvet chairs and a display cabinet' },
        caption: { ar: 'السفرة', en: 'Dining' }
      }
    ],
    overview: {
      ar: ['الصالة فاتحة وهادية، واللون بيتكلم في مكانين بس: كراسي مخمل أخضر، وستارة زيتوني، وحيطة رخام فيها عروق بنفس الدرجة.', 'الكنب كريمي بخطوط ناعمة، والسجادة الرمادية الفاتحة بتفصل الكنب عن الأرضية. ساعة سودا كبيرة على الحيطة الفاضية بتعمل نقطة تركيز من غير زحمة، والنجفة كرات زجاج بتوزّع الضوء على السقف.', 'حيطة التلفزيون بتجمع لوح مرمر ورفوف زجاجية بإطارات سودا في حيطة واحدة، فبتدي عمق للمكان من غير ما تسرق الانتباه من الكنب.'],
      en: ['The living room is pale and quiet, and colour appears in only two places: green velvet chairs and an olive curtain, against a marble wall whose veins carry the same tone.', 'The sofas are cream with soft lines, and a pale grey rug separates them from the floor. A large black clock on the bare wall makes a focal point without clutter, and a globe chandelier spreads light across the ceiling.', 'The TV wall gathers a marble slab and glass shelving in black frames into one surface, which gives the room depth without pulling attention away from the seating.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '46 م²', en: '46 m²' },
      tools: null,
      location: { ar: '٦ أكتوبر', en: '6th of October' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 09 — Master Bedroom — Contemporary Classic
     Contemporary classic bedroom built on texture: stone-look panel, fluted timber, crystal.
     --------------------------------------------------------------------- */
  {
    id: 'classic-bedroom',
    no: '09',
    cat: 'residential',
    status: 'published',
    featured: false,
    title: { ar: 'غرفة نوم رئيسية — كلاسيك معاصر', en: 'Master Bedroom — Contemporary Classic' },
    subtitle: { ar: 'سكني · غرفة نوم رئيسية', en: 'Residential · Master bedroom' },
    cover: {
      src: 'assets/img/p09-1-1600.jpg',
      srcset: 'assets/img/p09-1-900.jpg 900w, assets/img/p09-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 1000,
      alt: { ar: 'غرفة نوم رئيسية بحيطة حجرية فاتحة وشرائح خشب، سرير رمادي ونجفة كريستال طويلة', en: 'Master bedroom with a pale stone wall, timber slats, grey bed and a long crystal chandelier' }
    },
    gallery: [
      {
        src: 'assets/img/p09-1-1600.jpg', width: 1600, height: 1000,
        alt: { ar: 'السرير والحيطة الحجرية والشرائح الخشبية والنجفة', en: 'Bed, stone wall, timber slats and chandelier' },
        caption: { ar: 'الغرفة كاملة', en: 'The room' }
      },
      {
        src: 'assets/img/p09-2-1600.jpg', width: 1600, height: 1000,
        alt: { ar: 'وحدة التلفزيون الخشب الفاتح مع إضاءة مخفية', en: 'Pale wood TV unit with hidden lighting' },
        caption: { ar: 'وحدة التلفزيون', en: 'TV unit' }
      },
      {
        src: 'assets/img/p09-3-1600.jpg', width: 1600, height: 1788,
        alt: { ar: 'زاوية الغرفة بالنجفة الكريستال والمرايا على الحيطة', en: 'Room corner with the crystal chandelier and wall mirror' },
        caption: { ar: 'زاوية الغرفة', en: 'Room corner' }
      }
    ],
    overview: {
      ar: ['الغرفة بتشتغل على الخامة بدل اللون: حيطة السرير لوح رخامي بلمعة خفيفة، وعلى جنبها شرائح خشب رأسية، والسرير بقماش مضلّع رمادي — كله في نفس الدرجة الفاتحة.', 'النجفة كريستال طويلة بتمسك السقف، والإضاءة المخفية في الأسقف بتعمل إطار دافي حوالين الغرفة. الدولاب مبني على الحيطة بلون الخشب الفاتح، ووحدة التلفزيون خشب فاتح بدرج مخفي — كل حاجة مدمجة عشان مفيش حاجة واقفة في النص.', 'النتيجة إن الغرفة بتبان غنية بالخامات وهادية في نفس الوقت — الفخامة جاية من السطح نفسه، مش من إضافة قطع.'],
      en: ['The room works on texture instead of colour: a stone-look panel behind the bed with a soft sheen, timber slats beside it, and a grey channel-tufted bed — all held in the same pale range.', 'A long crystal chandelier anchors the ceiling and hidden cove lighting draws a warm frame around the room. The wardrobe is built into the wall in the pale wood tone, and the TV unit is pale wood with push-to-open drawers — everything integrated so nothing stands in the middle of the room.', 'The result reads rich in material and quiet at the same time: the luxury comes from the surfaces themselves rather than from added pieces.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '28 م²', en: '28 m²' },
      tools: null,
      location: { ar: 'التجمع الخامس، القاهرة الجديدة', en: 'Fifth Settlement, New Cairo' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 10 — Living Room in Walnut & Marble
     A walnut and marble block behind the seating, lit by open brass rings.
     --------------------------------------------------------------------- */
  {
    id: 'walnut-living',
    no: '10',
    cat: 'residential',
    status: 'published',
    featured: false,
    title: { ar: 'صالة معيشة بتصميم فاخر', en: 'Living Room, Luxurious Design' },
    subtitle: { ar: 'سكني · صالة معيشة', en: 'Residential · Living room' },
    cover: {
      src: 'assets/img/p10-1-1600.jpg',
      srcset: 'assets/img/p10-1-900.jpg 900w, assets/img/p10-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 1067,
      alt: { ar: 'صالة معيشة بحائط خشب جوز رأسي ولوح مرمر، كنب كريمي ونجف حلقات نحاسية مفتوحة', en: 'Living room with vertical walnut panelling, a marble slab, cream sofas and open brass ring chandeliers' }
    },
    gallery: [
      {
        src: 'assets/img/p10-1-1600.jpg', width: 1600, height: 1067,
        alt: { ar: 'الحيطة الخشبية والمرمر ورا الكنب مع الرفوف المفتوحة', en: 'Walnut and marble wall behind the sofas with open shelving' },
        caption: { ar: 'الحائط الرئيسي', en: 'Feature wall' }
      },
      {
        src: 'assets/img/p10-2-1600.jpg', width: 1600, height: 1067,
        alt: { ar: 'حيطة التلفزيون بنفس الخشب والمرمر والرفوف', en: 'TV wall in the same walnut and marble with shelving' },
        caption: { ar: 'حيطة التلفزيون', en: 'TV wall' }
      }
    ],
    overview: {
      ar: ['الصالة مبنية على كتلة واحدة ورا الكنب: خشب جوز رأسي، وبلاطة مرمر فاتحة في النص، ورفوف مفتوحة على الجناب — الحائط هو اللي بيعمل الشخصية، مش الأثاث.', 'الكنب كريمي فاتح عشان الكتلة الداكنة تبان، والسجادة البني الغامق بتثبّت الأرضية تحتهم. النجف حلقات نحاسية مفتوحة بتلف في الهوا، والترابيزات الدائرية بمرمر ونحاس بتكرر نفس الخامات في مستوى منخفض.', 'الإضاءة مخفية تحت بلاطة المرمر وفوق الرفوف، فالخشب بيبان دافي بدل ما يبقى تقيل.'],
      en: ['The living room is built around one mass behind the seating: vertical walnut, a pale marble slab at its centre, and open shelving at the edges — the wall carries the character, not the furniture.', 'The sofas are pale cream so the dark mass reads, and a deep brown rug pins the floor beneath them. Open brass rings float overhead, and the round tables repeat the same marble and brass at a lower level.', 'Lighting is hidden under the marble slab and above the shelves, so the walnut reads warm rather than heavy.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '45 م²', en: '45 m²' },
      tools: null,
      location: { ar: 'المعادي، القاهرة', en: 'Maadi, Cairo' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 11 — Grand Reception Salon
     A double-height salon: dark olive, gold fins, one crystal chandelier and a single red note.
     --------------------------------------------------------------------- */
  {
    id: 'grand-salon',
    no: '11',
    cat: 'residential',
    status: 'published',
    featured: false,
    title: { ar: 'صالة استقبال كبيرة', en: 'Grand Reception Salon' },
    subtitle: { ar: 'سكني · صالة استقبال', en: 'Residential · Reception salon' },
    cover: {
      src: 'assets/img/p11-1-1600.jpg',
      srcset: 'assets/img/p11-1-900.jpg 900w, assets/img/p11-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 1000,
      alt: { ar: 'صالة استقبال كبيرة بحوائط زيتوني داكنة وشرائح ذهبية، نجفة كريستال، كنبة بيج ومقعد أحمر مخمل', en: 'Grand salon with dark olive walls and gold fins, a crystal chandelier, beige sofa and a red velvet chair' }
    },
    gallery: [],
    focus: { x: '50%', y: '50%', zoom: 1 },
    overview: {
      ar: ['الصالة الكبيرة بتستخدم الارتفاع: حوائط داكنة بلون زيتوني، وشرائح ذهبية طويلة من الأرض للسقف، ونجفة كريستال كبيرة في النص — الحجم هو الفكرة.', 'الكنب بيج فاتح ومقعد واحد أحمر غامق هو نقطة اللون الوحيدة، والمرمر في الأرضية والسجادة الفاتحة بيعكسوا الضوء ويخلّوا المكان مش مظلم رغم الحوائط الغامقة. جدارية كبيرة على الحيطة بتعمل خلفية هادية للصالة كلها.', 'الشرائح الذهبية مش زخرفة: هي اللي بتحمل الإضاءة وتعمل خطوط رأسية بتقصّر المسافة البصرية وتخلي السقف يبان أعلى.'],
      en: ['The salon uses its height: dark olive walls, tall gold fins running from floor to ceiling, and one large crystal chandelier at the centre — scale is the idea.', 'The seating is pale beige and a single deep red chair is the only colour note; the marble floor and the pale rug bounce light, so the room is not dark despite the deep walls. A large mural panel gives the whole space a quiet backdrop.', 'The gold fins are not ornament: they carry the lighting and draw vertical lines that stretch the space and make the ceiling read higher.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '72 م²', en: '72 m²' },
      tools: null,
      location: { ar: '٦ أكتوبر', en: '6th of October' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 12 — Formal Classic Living Room
     A formal room built on symmetry, book-matched marble and brass inlay in the floor.
     --------------------------------------------------------------------- */
  {
    id: 'formal-living',
    no: '12',
    cat: 'residential',
    status: 'published',
    featured: false,
    title: { ar: 'صالة رسمية كلاسيك', en: 'Formal Classic Living Room' },
    subtitle: { ar: 'سكني · صالة رسمية', en: 'Residential · Formal living' },
    cover: {
      src: 'assets/img/p12-2-1600.jpg',
      srcset: 'assets/img/p12-2-900.jpg 900w, assets/img/p12-2-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 960,
      alt: { ar: 'صالة رسمية متماثلة: كنب كريمي مشغول، ألواح مرمر على الحيطة، شرايط نحاس في الأرضية ونجف نحاسي', en: 'Symmetrical formal living room: cream tufted sofas, marble wall panels, brass floor inlay and brass chandeliers' }
    },
    gallery: [
      {
        src: 'assets/img/p12-2-1600.jpg', width: 1600, height: 960,
        alt: { ar: 'الصالة من المدخل: الكنب المتماثل والألواح المرمرية', en: 'The room from the entrance: symmetrical seating and marble panels' },
        caption: { ar: 'الصالة من المدخل', en: 'The room from the entrance' }
      },
      {
        src: 'assets/img/p12-1-1600.jpg', width: 1600, height: 960,
        alt: { ar: 'الحيطة الرئيسية بلوح مرمر كتابي (book-matched) وكنب على الجانبين', en: 'Feature wall with a book-matched marble panel and seating either side' },
        caption: { ar: 'الحيطة الرئيسية', en: 'Feature wall' }
      },
      {
        src: 'assets/img/p12-3-1600.jpg', width: 1600, height: 960,
        alt: { ar: 'الجانب المقابل: ألواح مرمر وسلاسل إضاءة على الحيطة', en: 'The opposite side: marble panels and wall lights' },
        caption: { ar: 'الجانب المقابل', en: 'Opposite side' }
      },
      {
        src: 'assets/img/p12-7-1600.jpg', width: 1600, height: 960,
        alt: { ar: 'الصالة باتجاه النافذة والستائر الذهبية', en: 'The room toward the window and gold curtains' },
        caption: { ar: 'باتجاه النافذة', en: 'Toward the window' }
      }
    ],
    overview: {
      ar: ['الصالة الرسمية متعمولة على التماثل: كنبتين متقابلين، وحيطة في النص بلوح مرمر كبير، وأربع ألواح مرمر على الجناب بنفس التقسيمة — العين بتمشي في خط واحد.', 'الأرضية رخام أبيض وفيه شرايط نحاس مدمجة بترسم إطار المكان، والنجف النحاسي والشمعدانات على الحيطة بيكرروا نفس المعدن. الكنب كريمي بقماش مشغول (capitonné)، والترابيزة سودا لامعة في النص بتعمل نقطة تقيلة تحت النجف.', 'كل حاجة في الصالة ليها توأم على الجهة التانية — ده اللي بيخليها رسمية وواقفة، ومناسبة للاستقبال مش للاستخدام اليومي.'],
      en: ['The formal room is built on symmetry: two facing sofas, a large marble panel at the centre and four more panels on the side walls in the same rhythm — the eye travels on one axis.', 'The floor is white marble with brass strips inlaid to draw the frame of the room, and the brass chandeliers repeat the same metal as the wall lights. The sofas are cream and deeply tufted, and the glossy black table at the centre gives weight under the lights.', 'Every element has its twin on the opposite side, which is what makes the room formal and composed — right for receiving guests rather than for daily use.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: { ar: '64 م²', en: '64 m²' },
      tools: null,
      location: { ar: 'التجمع الخامس، القاهرة الجديدة', en: 'Fifth Settlement, New Cairo' }
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 13 — Chalet — Exterior & Pool
     Chalet exterior: a plain white volume with a timber screen, glass railing and a pool deck.
     --------------------------------------------------------------------- */
  {
    id: 'villa-exterior',
    no: '13',
    cat: 'exterior',
    status: 'published',
    featured: false,
    title: { ar: 'شاليه — واجهة خارجية وحمام سباحة', en: 'Chalet — Exterior & Pool' },
    subtitle: { ar: 'خارجي · واجهات ولاندسكيب', en: 'Exterior · Facade & landscape' },
    cover: {
      src: 'assets/img/p13-1-1600.jpg',
      srcset: 'assets/img/p13-1-900.jpg 900w, assets/img/p13-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 1000,
      alt: { ar: 'شاليه خارجي بكتلة بيضاء، برجولة وشرائح خشب، حمام سباحة وأرضية خشب وديك', en: 'Chalet exterior with a white volume, timber screen, swimming pool and timber deck' }
    },
    gallery: [],
    focus: { x: '25%', y: '55%', zoom: 1 },
    overview: {
      ar: ['الشاليه مبني ككتلة بيضاء بسيطة، والتفاصيل هي اللي بتفرقها: شريط حجر داكن على الواجهة، برجولة خشب على البلكونة، وشرائح رأسية على النافذة، وسور زجاج شفاف على حمام السباحة.', 'الأرضية حوالين الحمام خشب دافي بيدخل جوه البيت من غير قطع، والنباتات محيطة بالحدود عشان تدي خصوصية من غير سور عالي. الألوان محدودة: أبيض، خشب، وأخضر — عشان المية تبقى هي نقطة اللون الوحيدة.', 'الفرق بين الكتلة البيضاء والخشب هو اللي بيعمل التباين، والنتيجة إن الواجهة بتبان هادية من بره ومفتوحة من جوه.'],
      en: ['The chalet is built as a plain white volume, and the details are what separate it: a dark stone strip on the facade, a timber pergola on the balcony, vertical slats over a window, and a frameless glass edge at the pool.', 'The deck around the pool is warm timber that runs into the house without a break, and planting sits on the boundaries to give privacy without a high wall. The palette is limited to white, timber and green — so the water stays the only colour note.', 'The contrast between the white mass and the timber does the work, and the result reads calm from the street and open from inside.']
    },
    spec: {
      client: null,
      year: '2026',
      category: { ar: 'خارجي · تصميم واجهات', en: 'Exterior · Facade design' },
      area: { ar: '420 م²', en: '420 m²' },
      tools: null,
      location: { ar: '٦ أكتوبر', en: '6th of October' }
    }
  },

  


  /* ---------------------------------------------------------------------
     PROJECT 14 — Furniture pavilion (from the Behance profile)
     A small glazed exhibition pavilion on a concrete plinth.
     --------------------------------------------------------------------- */
  {
    id: 'furniture-pavilion',
    no: '14',
    cat: 'interior',
    status: 'published',
    featured: false,
    title: { ar: 'جناح عرض أثاث', en: 'Furniture Exhibition Pavilion' },
    subtitle: { ar: 'تجاري · جناح عرض', en: 'Commercial · Exhibition pavilion' },
    cover: {
      src: 'assets/img/p14-1-1600.jpg',
      srcset: 'assets/img/p14-1-900.jpg 900w, assets/img/p14-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 1000,
      alt: { ar: 'جناح عرض أثاث زجاجي على قاعدة خرسانية بإطارات نحاسي ولافتة فوق المدخل', en: 'Glazed furniture pavilion on a concrete plinth with brass frames and a sign band above the entrance' }
    },
        gallery: [
      { src: 'assets/img/p14-2-1600.jpg', width: 1600, height: 1000,
        alt: { ar: 'نفس الجناح باللون الأحمر: نفس الشكل ونفس اللافتة والإطارات', en: 'The same pavilion in red: same shape, sign band and frames' },
        caption: { ar: 'النسخة الحمرا', en: 'The red version' } },
      { src: 'assets/img/p14-3-1600.jpg', width: 1600, height: 1000,
        alt: { ar: 'النسخة السودا بأحمر: نفس الجناح بلون تالت', en: 'The black and red version of the same pavilion' },
        caption: { ar: 'النسخة السودا بأحمر', en: 'The black and red version' } }
    ],
    focus: { x: '50%', y: '50%', zoom: 1 },
    overview: {
      ar: ['جناح عرض صغير واقف على قاعدة خرسانية، واجهته زجاج على تلات جهات بإطارات نحاسي، وشريط لافتات فوق المدخل بلوجو دائري في النص وإضاءة مخفية تحت الشريط.',
        'من جوّه، التقسيمات مخططة بلونين وأركان جلوس وترابيزات عرض، والسقف مقسوم بعروق خشب والإضاءة جاية من الكورنيش.',
        'نفس التصميم معمول بتلات ألوان: نحاسي، أحمر، وأسود بأحمر — نفس الشكل ونفس التفاصيل، واللون هو اللي بيتغيّر.'],
      en: ['A small exhibition pavilion standing on a concrete plinth, glazed on three sides with brass frames, and a sign band above the entrance carrying a round emblem at its centre with hidden light beneath it.',
        'Inside, the partitions are striped in two colours with seating groups and display tables, and the ceiling is split by timber battens with light coming from the cornice.',
        'The same design is built in three colours: brass, red, and black with red — same shape and details, only the colour changes.']
    },
    spec: {
      client: null,
      year: null,
      category: { ar: 'تجاري · جناح عرض', en: 'Commercial · Exhibition pavilion' },
      area: null,
      tools: null,
      location: null
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 15 — Bedroom, contemporary tone (from the Behance profile)
     --------------------------------------------------------------------- */
  {
    id: 'blush-bedroom',
    no: '15',
    cat: 'interior',
    status: 'published',
    featured: false,
    title: { ar: 'غرفة نوم — طابع معاصر', en: 'Bedroom — Contemporary' },
    subtitle: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
    cover: {
      src: 'assets/img/p15-1-1600.jpg',
      srcset: 'assets/img/p15-1-900.jpg 900w, assets/img/p15-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 900,
      alt: { ar: 'غرفة نوم بحيطة وردية وظهر سرير مخمل تركواز وجدار تلفزيون بخشب ومرمر', en: 'Bedroom with a blush wall, a teal velvet headboard and a timber and marble TV wall' }
    },
        gallery: [
      { src: 'assets/img/p15-2-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'السرير من قريب: ظهر مخمل تركواز وحيطة وردية ومراية دائرية', en: 'The bed close up: teal velvet headboard, blush wall and round mirror' },
        caption: { ar: 'السرير من قريب', en: 'The bed close up' } },
      { src: 'assets/img/p15-3-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'الغرفة من الجهة التانية: جدار التلفزيون والنيشات والكرسي التركواز', en: 'The room from the other side: TV wall, niches and the teal chair' },
        caption: { ar: 'من الجهة التانية', en: 'From the other side' } }
    ],
    focus: { x: '50%', y: '50%', zoom: 1 },
    overview: {
      ar: ['غرفة نوم بطابع معاصر: الحيطة ورى السرير لونها وردي هادي، وظهر السرير مخمل تركواز، والأرضية خشب دافي بيفصل بينهم.',
        'الحيطة المقابلة جدار تلفزيون بخشب ومرمر ورفوف مضاءة من جوه، والركن فيه تسريحة بمراية دائرية وكرسي تركواز، وفيه نيشات على الحيطة بخشب ومرمر.',
        'النحاس متكرر في الإضاءة والمقابض والساق، واللمسة الوحيدة القوية هي التركواز على الوردي.'],
      en: ['A bedroom in a contemporary tone: the wall behind the bed is a soft blush, the headboard is teal velvet, and a warm timber floor separates them.',
        'The opposite wall is a TV wall in timber and marble with shelves lit from inside, and the corner holds a vanity with a round mirror and a teal stool, with timber-and-marble niches on the wall.',
        'Brass repeats in the lighting, handles and legs, and the one strong note is the teal against the blush.']
    },
    spec: {
      client: null,
      year: null,
      category: { ar: 'سكني · تصميم داخلي', en: 'Residential · Interior design' },
      area: null,
      tools: null,
      location: null
    }
  },

  /* ---------------------------------------------------------------------
     PROJECT 16 — Hotel apartment building (from the Behance profile)
     --------------------------------------------------------------------- */
  {
    id: 'hotel-apartment-building',
    no: '16',
    cat: 'exterior',
    status: 'published',
    featured: false,
    title: { ar: 'عمارة سكني فندقي', en: 'Hotel Apartment Building' },
    subtitle: { ar: 'خارجي · مبنى متعدد الأدوار', en: 'Exterior · Multi-storey building' },
    cover: {
      src: 'assets/img/p16-1-1600.jpg',
      srcset: 'assets/img/p16-1-900.jpg 900w, assets/img/p16-1-1600.jpg 1600w',
      sizes: '(max-width: 760px) 92vw, 46vw',
      width: 1600, height: 900,
      alt: { ar: 'برجين سكنيين بواجهة ألواح ذهبية وشرائح معدنية، منظر ليلي بين الأشجار', en: 'Two residential towers with gold panels and metal screens, seen at dusk between trees' }
    },
        gallery: [
      { src: 'assets/img/p16-2-1600.jpg', width: 1600, height: 1129,
        alt: { ar: 'الماستر بلان: مسطح المبنى والكتل والأفنية المحيطة', en: 'The master plan: building footprint, masses and surrounding courtyards' },
        caption: { ar: 'الماستر بلان', en: 'Master plan' } },
      { src: 'assets/img/p16-3-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'الدور الأرضي: واجهات زجاج تجارية وممر مشاة وظل برجولة', en: 'Ground floor: commercial glassfronts, walking path and pergola shade' },
        caption: { ar: 'الدور الأرضي', en: 'Ground floor' } },
      { src: 'assets/img/p16-4-1600.jpg', width: 1600, height: 900,
        alt: { ar: 'المدخل بالليل: بلاطات ضوء على الحيطة والواجهة المثقبة', en: 'The entrance at night: light panels on the wall and the perforated facade' },
        caption: { ar: 'المدخل بالليل', en: 'Entrance at night' } },
      { src: 'assets/img/p16-5-1600.jpg', width: 1600, height: 1380,
        alt: { ar: 'واجهة البرجين بالمقاسات: الألواح الذهبية والشرائح المعدنية', en: 'Dimensioned elevation of the two towers: gold panels and metal screens' },
        caption: { ar: 'واجهة بالمقاسات', en: 'Dimensioned elevation' } },
      { src: 'assets/img/p16-6-1600.jpg', width: 1600, height: 2200,
        alt: { ar: 'الواجهة الجانبية كاملة: أدوار متكررة وكوبري الربط', en: 'Full side elevation: repeating floors and the link bridge' },
        caption: { ar: 'الواجهة الجانبية', en: 'Side elevation' } }
    ],
    focus: { x: '50%', y: '50%', zoom: 1 },
    overview: {
      ar: ['برجين متلاصقين بارتفاع مختلف، الواجهة ألواح ذهبية وشرائح معدنية مثقبة بتشتغل زي ستارة شمسية، وكوبري زجاجي بيربط الاتنين في الدور العلوي.',
        'الدور الأرضي تجاري بواجهات زجاج وممر مشاة وظل pergola، والمدخل معمول ببلاطات ضوء على الحيطة.',
        'البورد فيه الماستر بلان والواجهات والقطاعات: المبنى متعمول على أرض فضاء محيطة، والكتل متدرجة عشان الشمس تدخل من غير ما الواجهة تسخن.'],
      en: ['Two adjoining towers of different heights, the facade in gold panels and perforated metal screens that work as sun shading, with a glazed link bridging the two at the upper level.',
        'The ground floor is commercial with glass shopfronts, a walking path and pergola shade, and the entrance is marked by light panels on the wall.',
        'The board carries the master plan, elevations and sections: the building sits inside surrounding open ground, and the masses step back so daylight enters without the facade overheating.']
    },
    spec: {
      client: null,
      year: null,
      category: { ar: 'خارجي · تصميم معماري', en: 'Exterior · Architectural design' },
      area: null,
      tools: null,
      location: null
    }
  },

];
