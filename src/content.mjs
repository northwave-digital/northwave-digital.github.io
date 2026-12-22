// All text on the site. Edit here, then run: node src/build.mjs

export const config = {
  siteUrl: 'https://northwave-digital.github.io',      // e.g. 'https://northwave.example' — turns on canonical, hreflang and share-image tags
  linkedin: 'https://www.linkedin.com/company/northwave-digital',     // full LinkedIn page URL — the LinkedIn link appears once this is filled in
  email: 'momen.ryan99@gmail.com',
  phone: '+20 1016 331744',
  liner: 'https://chartering-tracker.onrender.com',
};

export const content = {
  en: {
    dir: 'ltr', name: 'English',
    title: 'Northwave Digital: websites, designs and marketing',
    desc: 'Northwave Digital is a digital agency in Port Said, Egypt, working worldwide. We design and build websites, create social media designs, write content and run digital marketing.',
    skip: 'Skip to content', menu: 'Menu', langs: 'Language',
    nav: { about: 'About', services: 'Services', help: 'How we help', work: 'Work', process: 'Process', contact: 'Contact' },
    hero: { h: 'Websites, designs & marketing that <em>bring you clients.</em>', p: 'A digital agency in Port Said, Egypt, working with businesses worldwide.', cta: 'Chat on WhatsApp', work: 'See our work' },
    statement: 'One team for your website, your visuals and your marketing.',
    about: {
      p: ['Northwave Digital is a digital agency that helps businesses look great online and turn visitors into customers. We design and build websites that fit each business, then create the content and visuals that bring people to them.',
        'Because the same team builds your site, writes your copy and plans your marketing, your website, your social media and your ads all speak the same language, in English and Arabic.'],
      do: [['We build', 'Custom web apps, WordPress sites and landing pages.'], ['We design', 'Social posts, ad creatives, menus, posters and brand visuals.'], ['We write', 'Website copy, posts and video scripts that sound like you.'], ['We grow', 'Branding, content plans and lead generation.']],
      mission: ['Our mission', 'Give every business, big or small, an online presence that works as hard as they do.'],
      vision: ['Our vision', 'To be the go-to digital partner for growing businesses across the region and beyond.'],
    },
    services: {
      h: 'Four services. One clear result: more clients.',
      list: [
        ['Website design & development', ['Business & corporate websites', 'Online stores & ordering', 'Custom web apps & dashboards', 'Landing pages for campaigns', 'WordPress builds & redesigns']],
        ['Graphic & social media design', ['Social media posts & stories', 'Ad creatives for Meta & LinkedIn', 'Menus, flyers & posters', 'Brand visuals & templates', 'Promo & product videos']],
        ['Content & copywriting', ['Website copy that sells', 'LinkedIn & social posts', 'Video scripts', 'Company profiles & brochures', 'Arabic & English content']],
        ['Digital marketing', ['Brand identity & positioning', 'Monthly content plans', 'Lead generation', 'Page setup & optimisation', 'Basic SEO & Google Business']],
      ],
      plan: 'A month of content, planned ahead',
    },
    help: {
      h: 'How can we help you?', p: 'Pick what sounds like your business. We’ll write the WhatsApp message for you.',
      list: [
        ['I don’t have a website yet', 'We design and build one that fits your business, and set up your domain and email.', 'A new website'],
        ['My website looks outdated', 'We redesign it to be fast, mobile-friendly and easy to update.', 'Redesigning our website'],
        ['My posts don’t look professional', 'We create posts, stories and ads that match your brand.', 'Social media designs'],
        ['I don’t know what to write', 'We write your website copy, posts and video scripts.', 'Content and copywriting'],
        ['I’m not getting enough clients', 'We plan your content and marketing around enquiries and bookings.', 'Marketing and lead generation'],
        ['I need a system for my work', 'We build custom web apps, dashboards and customer portals.', 'A custom web app'],
      ],
      hi: 'Hello Northwave Digital, I’d like help with:', hi0: 'Hello Northwave Digital, I’d like to talk about my business.', preview: 'Your message', send: 'Send on WhatsApp',
    },
    work: {
      h: 'Every business gets its own look and its own voice.', note: 'Concept designs by Northwave Digital',
      list: [
        ['Restaurants & cafés', 'Ember & Oak', 'Warm dark theme, full menu with prices, online ordering on mobile and a reservation form confirmed on WhatsApp.'],
        ['Fashion & retail', 'NOIR Atelier', 'Editorial look, best-seller grid, quick add to bag and a checkout with card, Apple Pay and cash on delivery.'],
        ['Gyms & fitness', 'PULSE', 'Bold neon style with membership plans people can join online.'],
        ['Real estate', 'Haven Homes', 'Search by area, type and budget, with listing cards and viewing requests.'],
        ['Shipping & logistics', 'BlueRoute', 'Instant sea freight quote form and live shipment tracking on a route map.'],
      ],
      more: ['…and many more', 'Beauty salons, bakeries, clinics, schools, consultants, travel and local services.'],
    },
    liner: {
      h: '<em>Liner:</em> a logistics web app built from scratch', p: 'A full logistics hub for a maritime company: customers request container rates, browse open vessel tonnage and follow their requests in their own portal.',
      stats: [['15+', 'modules'], ['30+', 'REST API routes']], list: ['Instant container rate requests', 'Open tonnage board', 'Customer accounts & portal', 'Installable app (PWA)'], link: 'Open the live project',
      alt: ['Liner: container rates search page', 'Liner: open vessel tonnage board'],
    },
    studio: { h: 'Social posts, ads & brand visuals', p: 'Designs that match your website, so your brand looks the same everywhere. Concept samples.', alt: 'Sample social media designs: restaurant, fashion, gym, real estate, shipping, café, beauty and bakery', kit: 'Logos, colours, cover images and post templates, all in one brand kit. Like the identity we made for Northwave Digital itself.' },
    film: { h: 'Northwave in 45 seconds', play: 'Play the video' },
    process: {
      h: 'From first call to launch, in four clear steps.',
      list: [['Discover', 'We learn your business, your clients and your goals, and agree on scope, timeline and budget.'], ['Design', 'You see the look of your site and visuals first, and we refine it with you before building.'], ['Build & write', 'We develop the website, write the content and prepare your launch posts and creatives.'], ['Launch & grow', 'We go live, hand over everything and keep supporting your marketing month after month.']],
      getH: 'With every website you get', get: ['Mobile-friendly design', 'Your domain & business email setup', 'WhatsApp & contact buttons', 'Google Maps & Business profile', 'Basic SEO setup', 'Training on how to update it'],
      why: [['One team, one voice', 'No juggling a developer, a designer and a writer. We do all three together.'], ['Built around your clients', 'Every page and post is made to bring enquiries, orders and bookings.'], ['Clear and on time', 'Agreed scope, timeline and price up front, with updates at every step.']],
    },
    contact: {
      h: 'Let’s build something <em>that works.</em>', p: 'Tell us about your business and we’ll send you a clear proposal with scope, timeline and price.',
      wa: 'WhatsApp', call: 'Call', mail: 'Email', li: 'Northwave Digital on LinkedIn', copy: 'Copy', copied: 'Copied',
      role: 'Founder', name: 'Mo’men Rayan', bio: 'Web developer, designer and content creator. M.Sc. in International Transport & Logistics. Works in Arabic, English, French, Italian and Turkish.', place: 'Port Said, Egypt · Worldwide',
    },
  },

  ar: {
    dir: 'rtl', name: 'العربية',
    title: 'نورث ويف ديجيتال: مواقع وتصميمات وتسويق',
    desc: 'نورث ويف ديجيتال وكالة رقمية في بورسعيد، مصر، تعمل مع العملاء حول العالم. نصمم ونبرمج المواقع، ونصمم السوشيال ميديا، ونكتب المحتوى، وندير التسويق الرقمي.',
    skip: 'انتقل إلى المحتوى', menu: 'القائمة', langs: 'اللغة',
    nav: { about: 'من نحن', services: 'خدماتنا', help: 'كيف نساعدك', work: 'أعمالنا', process: 'طريقة العمل', contact: 'تواصل معنا' },
    hero: { h: 'مواقع، وتصميمات، وتسويق <em>يجلب لك العملاء.</em>', p: 'وكالة رقمية في بورسعيد، مصر، تعمل مع الشركات حول العالم.', cta: 'راسلنا على واتساب', work: 'شاهد أعمالنا' },
    statement: 'فريق واحد لموقعك وتصميماتك وتسويقك.',
    about: {
      p: ['نورث ويف ديجيتال وكالة رقمية تساعد الشركات على الظهور بأفضل شكل على الإنترنت وتحويل الزوار إلى عملاء. نصمم ونبني مواقع تناسب كل نشاط، ثم نصنع المحتوى والتصميمات التي تجذب الناس إليها.',
        'ولأن نفس الفريق يبني موقعك ويكتب محتواه ويخطط تسويقك، يتحدث موقعك وحساباتك على السوشيال ميديا وإعلاناتك بنفس اللغة، بالعربية والإنجليزية.'],
      do: [['نبني', 'تطبيقات ويب مخصصة، ومواقع ووردبريس، وصفحات هبوط.'], ['نصمم', 'بوستات السوشيال ميديا، والإعلانات، والمنيوهات، والبوسترات، وهوية البراند.'], ['نكتب', 'محتوى المواقع والبوستات وسكريبتات الفيديو بأسلوبك أنت.'], ['نُنمّي', 'بناء البراند، وخطط المحتوى، وجلب العملاء المحتملين.']],
      mission: ['رسالتنا', 'أن نمنح كل نشاط تجاري، كبيرًا كان أو صغيرًا، حضورًا رقميًا يعمل بنفس اجتهاده.'],
      vision: ['رؤيتنا', 'أن نكون الشريك الرقمي الأول للشركات النامية في المنطقة وخارجها.'],
    },
    services: {
      h: 'أربع خدمات، ونتيجة واحدة واضحة: عملاء أكثر.',
      list: [
        ['تصميم وبرمجة المواقع', ['مواقع الشركات والأعمال', 'المتاجر الإلكترونية والطلب أونلاين', 'تطبيقات ويب ولوحات تحكم مخصصة', 'صفحات هبوط للحملات', 'مواقع ووردبريس وإعادة تصميمها']],
        ['التصميم الجرافيكي والسوشيال ميديا', ['بوستات وستوريز السوشيال ميديا', 'تصميمات إعلانات ميتا ولينكدإن', 'منيوهات وفلايرز وبوسترات', 'هوية بصرية وقوالب جاهزة', 'فيديوهات دعائية وللمنتجات']],
        ['كتابة المحتوى', ['محتوى مواقع يبيع', 'بوستات لينكدإن والسوشيال ميديا', 'سكريبتات الفيديو', 'ملفات تعريفية وبروشورات', 'محتوى عربي وإنجليزي']],
        ['التسويق الرقمي', ['هوية البراند وتموضعه', 'خطط محتوى شهرية', 'جلب العملاء المحتملين', 'إعداد الصفحات وتحسينها', 'أساسيات SEO وملف جوجل للأعمال']],
      ],
      plan: 'محتوى شهر كامل، مخطط مسبقًا',
    },
    help: {
      h: 'كيف نقدر نساعدك؟', p: 'اختر ما يشبه وضع نشاطك، وسنكتب لك رسالة الواتساب.',
      list: [
        ['ليس لدي موقع حتى الآن', 'نصمم ونبني لك موقعًا يناسب نشاطك، ونجهز الدومين والإيميل الرسمي.', 'موقع جديد'],
        ['موقعي شكله قديم', 'نعيد تصميمه ليصبح سريعًا ومتوافقًا مع الموبايل وسهل التعديل.', 'إعادة تصميم موقعنا'],
        ['بوستاتي لا تبدو احترافية', 'نصمم بوستات وستوريز وإعلانات بنفس هوية البراند.', 'تصميمات السوشيال ميديا'],
        ['لا أعرف ماذا أكتب', 'نكتب محتوى موقعك وبوستاتك وسكريبتات الفيديو.', 'كتابة المحتوى'],
        ['لا يصلني عدد كافٍ من العملاء', 'نخطط محتواك وتسويقك بهدف جلب الاستفسارات والحجوزات.', 'التسويق وجلب العملاء'],
        ['أحتاج نظامًا لإدارة شغلي', 'نبني تطبيقات ويب ولوحات تحكم وبوابات عملاء مخصصة.', 'تطبيق ويب مخصص'],
      ],
      hi: 'مرحبًا نورث ويف ديجيتال، أحتاج مساعدة في:', hi0: 'مرحبًا نورث ويف ديجيتال، أريد التحدث معكم عن نشاطي.', preview: 'رسالتك', send: 'أرسل على واتساب',
    },
    work: {
      h: 'لكل نشاط شكله الخاص وصوته الخاص.', note: 'تصميمات تجريبية من نورث ويف ديجيتال',
      list: [
        ['المطاعم والكافيهات', 'Ember & Oak', 'ثيم داكن ودافئ، ومنيو كامل بالأسعار، وطلب أونلاين من الموبايل، ونموذج حجز يتأكد على واتساب.'],
        ['الأزياء والتجزئة', 'NOIR Atelier', 'شكل أنيق كالمجلات، وشبكة للأكثر مبيعًا، وإضافة سريعة للسلة، والدفع بالكارت أو Apple Pay أو عند الاستلام.'],
        ['الجيم واللياقة', 'PULSE', 'ستايل نيون جريء وباقات اشتراك يمكن التسجيل فيها أونلاين.'],
        ['العقارات', 'Haven Homes', 'بحث بالمنطقة والنوع والميزانية، مع كروت للوحدات وطلبات معاينة.'],
        ['الشحن واللوجستيات', 'BlueRoute', 'نموذج فوري لطلب سعر الشحن البحري وتتبع مباشر للشحنة على الخريطة.'],
      ],
      more: ['…وغيرها الكثير', 'صالونات التجميل، والمخابز، والعيادات، والمدارس، والاستشاريون، والسياحة، والخدمات المحلية.'],
    },
    liner: {
      h: '<em>Liner:</em> تطبيق ويب لوجستي مبني من الصفر', p: 'منصة لوجستية متكاملة لشركة ملاحية: يطلب العملاء أسعار الحاويات، ويتصفحون السفن المتاحة، ويتابعون طلباتهم من بوابتهم الخاصة.',
      stats: [['15+', 'وحدة'], ['30+', 'مسار REST API']], list: ['طلب فوري لأسعار الحاويات', 'لوحة السفن المتاحة', 'حسابات وبوابة للعملاء', 'تطبيق قابل للتثبيت (PWA)'], link: 'افتح المشروع الحقيقي',
      alt: ['Liner: صفحة البحث عن أسعار الحاويات', 'Liner: لوحة السفن المتاحة'],
    },
    studio: { h: 'بوستات سوشيال وإعلانات وهوية بصرية', p: 'تصميمات بنفس هوية موقعك، ليظهر البراند بنفس الشكل في كل مكان. نماذج تجريبية.', alt: 'نماذج تصميمات سوشيال ميديا لمطعم وأزياء وجيم وعقارات وشحن وكافيه وتجميل ومخبز', kit: 'لوجو، وألوان، وصور غلاف، وقوالب بوستات، كلها في براند كيت واحد. مثل الهوية التي صممناها لنورث ويف ديجيتال نفسها.' },
    film: { h: 'نورث ويف في 45 ثانية', play: 'شغّل الفيديو' },
    process: {
      h: 'من أول مكالمة حتى الإطلاق، في أربع خطوات واضحة.',
      list: [['نتعرّف', 'نفهم نشاطك وعملاءك وأهدافك، ونتفق على نطاق العمل والمدة والميزانية.'], ['نصمّم', 'ترى شكل موقعك وتصميماتك أولًا، ونعدّلها معك قبل البدء في البرمجة.'], ['نبني ونكتب', 'نبرمج الموقع، ونكتب المحتوى، ونجهّز بوستات وتصميمات الإطلاق.'], ['نطلق وننمو', 'نطلق الموقع، ونسلّمك كل شيء، ونستمر في دعم تسويقك شهرًا بعد شهر.']],
      getH: 'مع كل موقع تحصل على', get: ['تصميم متوافق مع الموبايل', 'إعداد الدومين والإيميل الرسمي', 'أزرار واتساب وتواصل', 'خرائط جوجل وملف الأعمال', 'إعداد SEO أساسي', 'تدريب على تعديل الموقع'],
      why: [['فريق واحد، وصوت واحد', 'لا داعي للتنقل بين مبرمج ومصمم وكاتب. نقدّم الثلاثة معًا.'], ['مصمم حول عملائك', 'كل صفحة وكل بوست هدفه جلب استفسارات وطلبات وحجوزات.'], ['وضوح والتزام بالمواعيد', 'نطاق ومدة وسعر متفق عليها من البداية، مع تحديثات في كل خطوة.']],
    },
    contact: {
      h: 'لنبنِ معًا شيئًا <em>يحقق النتائج.</em>', p: 'حدّثنا عن نشاطك وسنرسل لك عرضًا واضحًا بنطاق العمل والمدة والسعر.',
      wa: 'واتساب', call: 'اتصال', mail: 'الإيميل', li: 'نورث ويف ديجيتال على لينكدإن', copy: 'نسخ', copied: 'تم النسخ',
      role: 'المؤسس', name: 'مؤمن ريان', bio: 'مطوّر مواقع ومصمم وصانع محتوى. حاصل على ماجستير النقل الدولي واللوجستيات. يعمل بالعربية والإنجليزية والفرنسية والإيطالية والتركية.', place: 'بورسعيد، مصر · حول العالم',
    },
  },

  de: {
    dir: 'ltr', name: 'Deutsch',
    title: 'Northwave Digital: Websites, Designs und Marketing',
    desc: 'Northwave Digital ist eine Digitalagentur in Port Said, Ägypten, und arbeitet weltweit. Wir gestalten und entwickeln Websites, Social-Media-Designs, Texte und digitales Marketing.',
    skip: 'Zum Inhalt springen', menu: 'Menü', langs: 'Sprache',
    nav: { about: 'Über uns', services: 'Leistungen', help: 'So helfen wir', work: 'Beispiele', process: 'Ablauf', contact: 'Kontakt' },
    hero: { h: 'Websites, Designs & Marketing, die <em>Kunden bringen.</em>', p: 'Eine Digitalagentur in Port Said, Ägypten, für Unternehmen weltweit.', cta: 'Per WhatsApp schreiben', work: 'Beispiele ansehen' },
    statement: 'Ein Team für Ihre Website, Ihre Designs und Ihr Marketing.',
    about: {
      p: ['Northwave Digital ist eine Digitalagentur, die Unternehmen online überzeugend auftreten lässt und Besucher zu Kunden macht. Wir gestalten und entwickeln Websites, die zu jedem Unternehmen passen, und erstellen die Inhalte und Visuals, die Menschen dorthin bringen.',
        'Da dasselbe Team Ihre Website baut, Ihre Texte schreibt und Ihr Marketing plant, sprechen Website, Social Media und Anzeigen dieselbe Sprache, auf Englisch und Arabisch.'],
      do: [['Wir entwickeln', 'Individuelle Web-Apps, WordPress-Seiten und Landingpages.'], ['Wir gestalten', 'Social-Posts, Werbemittel, Speisekarten, Poster und Markenvisuals.'], ['Wir texten', 'Website-Texte, Posts und Videoskripte, die nach Ihnen klingen.'], ['Wir lassen wachsen', 'Branding, Content-Pläne und Lead-Generierung.']],
      mission: ['Unsere Mission', 'Jedem Unternehmen, ob groß oder klein, eine Online-Präsenz geben, die genauso hart arbeitet wie es selbst.'],
      vision: ['Unsere Vision', 'Der erste digitale Partner für wachsende Unternehmen in der Region und darüber hinaus zu sein.'],
    },
    services: {
      h: 'Vier Leistungen. Ein klares Ergebnis: mehr Kunden.',
      list: [
        ['Webdesign & Entwicklung', ['Unternehmenswebsites', 'Onlineshops & Bestellsysteme', 'Web-Apps & Dashboards', 'Landingpages für Kampagnen', 'WordPress-Websites & Redesigns']],
        ['Grafik- & Social-Media-Design', ['Social-Media-Posts & Stories', 'Anzeigen für Meta & LinkedIn', 'Speisekarten, Flyer & Poster', 'Markenvisuals & Vorlagen', 'Werbe- & Produktvideos']],
        ['Content & Texterstellung', ['Website-Texte, die verkaufen', 'LinkedIn- & Social-Posts', 'Videoskripte', 'Firmenprofile & Broschüren', 'Inhalte auf Arabisch & Englisch']],
        ['Digitales Marketing', ['Markenidentität & Positionierung', 'Monatliche Content-Pläne', 'Lead-Generierung', 'Einrichtung & Optimierung von Seiten', 'SEO-Grundlagen & Google Business']],
      ],
      plan: 'Ein Monat Content, im Voraus geplant',
    },
    help: {
      h: 'Wie können wir Ihnen helfen?', p: 'Wählen Sie aus, was auf Ihr Unternehmen zutrifft. Wir formulieren die WhatsApp-Nachricht für Sie.',
      list: [
        ['Ich habe noch keine Website', 'Wir gestalten und entwickeln eine passende Website und richten Domain und E-Mail ein.', 'Eine neue Website'],
        ['Meine Website wirkt veraltet', 'Wir machen sie schnell, mobilfreundlich und leicht zu pflegen.', 'Redesign unserer Website'],
        ['Meine Posts wirken nicht professionell', 'Wir erstellen Posts, Stories und Anzeigen passend zu Ihrer Marke.', 'Social-Media-Designs'],
        ['Ich weiß nicht, was ich schreiben soll', 'Wir schreiben Website-Texte, Posts und Videoskripte.', 'Content und Texte'],
        ['Ich gewinne zu wenige Kunden', 'Wir richten Content und Marketing auf Anfragen und Buchungen aus.', 'Marketing und Lead-Generierung'],
        ['Ich brauche ein System für meine Arbeit', 'Wir entwickeln individuelle Web-Apps, Dashboards und Kundenportale.', 'Eine individuelle Web-App'],
      ],
      hi: 'Hallo Northwave Digital, ich wünsche mir Unterstützung bei:', hi0: 'Hallo Northwave Digital, ich möchte mit Ihnen über mein Unternehmen sprechen.', preview: 'Ihre Nachricht', send: 'Per WhatsApp senden',
    },
    work: {
      h: 'Jedes Unternehmen bekommt seinen eigenen Look und seine eigene Stimme.', note: 'Konzeptdesigns von Northwave Digital',
      list: [
        ['Restaurants & Cafés', 'Ember & Oak', 'Warmes dunkles Design, komplette Speisekarte mit Preisen, mobile Onlinebestellung und Reservierung mit Bestätigung per WhatsApp.'],
        ['Mode & Handel', 'NOIR Atelier', 'Editorial-Look, Bestseller-Raster, schnelles Hinzufügen zum Warenkorb und Checkout mit Karte, Apple Pay und Nachnahme.'],
        ['Fitnessstudios', 'PULSE', 'Kräftiger Neon-Stil mit Mitgliedschaften, die online abgeschlossen werden können.'],
        ['Immobilien', 'Haven Homes', 'Suche nach Lage, Typ und Budget, mit Objektkarten und Besichtigungsanfragen.'],
        ['Spedition & Logistik', 'BlueRoute', 'Sofort-Angebotsformular für Seefracht und Live-Sendungsverfolgung auf der Karte.'],
      ],
      more: ['…und viele mehr', 'Kosmetiksalons, Bäckereien, Praxen, Schulen, Berater, Reisen und lokale Dienstleister.'],
    },
    liner: {
      h: '<em>Liner:</em> eine Logistik-Web-App, von Grund auf entwickelt', p: 'Eine komplette Logistikplattform für ein Schifffahrtsunternehmen: Kunden fragen Containerraten an, sehen verfügbare Schiffstonnage und verfolgen ihre Anfragen im eigenen Portal.',
      stats: [['15+', 'Module'], ['30+', 'REST-API-Routen']], list: ['Sofortige Containerraten-Anfragen', 'Übersicht freier Tonnage', 'Kundenkonten & Portal', 'Installierbare App (PWA)'], link: 'Live-Projekt öffnen',
      alt: ['Liner: Suche nach Containerraten', 'Liner: Übersicht freier Schiffstonnage'],
    },
    studio: { h: 'Social-Posts, Anzeigen & Markenvisuals', p: 'Designs passend zu Ihrer Website, damit Ihre Marke überall gleich aussieht. Konzeptbeispiele.', alt: 'Beispiele für Social-Media-Designs: Restaurant, Mode, Fitness, Immobilien, Schifffahrt, Café, Kosmetik und Bäckerei', kit: 'Logos, Farben, Titelbilder und Post-Vorlagen in einem Brand-Kit. Wie die Identität, die wir für Northwave Digital selbst entworfen haben.' },
    film: { h: 'Northwave in 45 Sekunden', play: 'Video abspielen' },
    process: {
      h: 'Vom ersten Gespräch bis zum Launch in vier klaren Schritten.',
      list: [['Verstehen', 'Wir lernen Ihr Unternehmen, Ihre Kunden und Ziele kennen und legen Umfang, Zeitplan und Budget fest.'], ['Gestalten', 'Sie sehen zuerst das Design Ihrer Website und Visuals, und wir verfeinern es mit Ihnen vor der Umsetzung.'], ['Umsetzen & Texten', 'Wir entwickeln die Website, schreiben die Inhalte und bereiten Launch-Posts und Werbemittel vor.'], ['Launch & Wachstum', 'Wir gehen live, übergeben alles und unterstützen Ihr Marketing Monat für Monat.']],
      getH: 'Zu jeder Website erhalten Sie', get: ['Mobilfreundliches Design', 'Einrichtung von Domain & E-Mail', 'WhatsApp- & Kontakt-Buttons', 'Google Maps & Unternehmensprofil', 'SEO-Grundeinrichtung', 'Einweisung in die Pflege'],
      why: [['Ein Team, eine Stimme', 'Kein Jonglieren zwischen Entwickler, Designer und Texter. Wir machen alles zusammen.'], ['Auf Ihre Kunden ausgerichtet', 'Jede Seite und jeder Post soll Anfragen, Bestellungen und Buchungen bringen.'], ['Klar und pünktlich', 'Umfang, Zeitplan und Preis vorab vereinbart, mit Updates bei jedem Schritt.']],
    },
    contact: {
      h: 'Bauen wir etwas, <em>das wirkt.</em>', p: 'Erzählen Sie uns von Ihrem Unternehmen, und wir senden Ihnen ein klares Angebot mit Umfang, Zeitplan und Preis.',
      wa: 'WhatsApp', call: 'Anrufen', mail: 'E-Mail', li: 'Northwave Digital auf LinkedIn', copy: 'Kopieren', copied: 'Kopiert',
      role: 'Gründer', name: 'Mo’men Rayan', bio: 'Webentwickler, Designer und Content Creator. M.Sc. in Internationalem Transport & Logistik. Arbeitet auf Arabisch, Englisch, Französisch, Italienisch und Türkisch.', place: 'Port Said, Ägypten · Weltweit',
    },
  },

  fr: {
    dir: 'ltr', name: 'Français',
    title: 'Northwave Digital : sites web, designs et marketing',
    desc: 'Northwave Digital est une agence digitale à Port-Saïd, en Égypte, qui travaille dans le monde entier. Sites web, design pour réseaux sociaux, contenus et marketing digital.',
    skip: 'Aller au contenu', menu: 'Menu', langs: 'Langue',
    nav: { about: 'À propos', services: 'Services', help: 'Vous aider', work: 'Exemples', process: 'Méthode', contact: 'Contact' },
    hero: { h: 'Sites web, designs & marketing qui <em>vous apportent des clients.</em>', p: 'Une agence digitale à Port-Saïd, en Égypte, au service des entreprises du monde entier.', cta: 'Écrire sur WhatsApp', work: 'Voir les exemples' },
    statement: 'Une seule équipe pour votre site, vos visuels et votre marketing.',
    about: {
      p: ['Northwave Digital est une agence digitale qui aide les entreprises à briller en ligne et à transformer leurs visiteurs en clients. Nous concevons et développons des sites adaptés à chaque activité, puis créons les contenus et visuels qui y attirent du monde.',
        'Comme la même équipe crée votre site, rédige vos textes et planifie votre marketing, votre site, vos réseaux sociaux et vos publicités parlent le même langage, en anglais et en arabe.'],
      do: [['Nous développons', 'Applications web sur mesure, sites WordPress et landing pages.'], ['Nous concevons', 'Posts, créations publicitaires, menus, affiches et visuels de marque.'], ['Nous rédigeons', 'Textes de site, posts et scripts vidéo qui vous ressemblent.'], ['Nous faisons grandir', 'Branding, plans de contenu et génération de leads.']],
      mission: ['Notre mission', 'Offrir à chaque entreprise, grande ou petite, une présence en ligne qui travaille aussi dur qu’elle.'],
      vision: ['Notre vision', 'Devenir le partenaire digital de référence des entreprises en croissance, dans la région et au-delà.'],
    },
    services: {
      h: 'Quatre services. Un résultat clair : plus de clients.',
      list: [
        ['Conception & développement web', ['Sites vitrines & corporate', 'Boutiques & commande en ligne', 'Applications web & tableaux de bord', 'Landing pages pour campagnes', 'Sites WordPress & refontes']],
        ['Design graphique & réseaux sociaux', ['Posts & stories réseaux sociaux', 'Publicités Meta & LinkedIn', 'Menus, flyers & affiches', 'Visuels de marque & modèles', 'Vidéos promo & produit']],
        ['Contenu & rédaction', ['Textes de site qui vendent', 'Posts LinkedIn & réseaux sociaux', 'Scripts vidéo', 'Plaquettes & brochures', 'Contenus en arabe & anglais']],
        ['Marketing digital', ['Identité & positionnement', 'Plans de contenu mensuels', 'Génération de leads', 'Création & optimisation de pages', 'SEO de base & Google Business']],
      ],
      plan: 'Un mois de contenu, planifié à l’avance',
    },
    help: {
      h: 'Comment pouvons-nous vous aider ?', p: 'Choisissez ce qui correspond à votre entreprise. Nous rédigeons le message WhatsApp pour vous.',
      list: [
        ['Je n’ai pas encore de site', 'Nous créons un site adapté à votre activité et configurons votre domaine et votre e-mail.', 'Un nouveau site web'],
        ['Mon site paraît dépassé', 'Nous le refaisons : rapide, adapté au mobile et facile à mettre à jour.', 'La refonte de notre site'],
        ['Mes posts ne font pas professionnels', 'Nous créons des posts, stories et publicités fidèles à votre marque.', 'Des visuels pour les réseaux sociaux'],
        ['Je ne sais pas quoi écrire', 'Nous rédigeons vos textes de site, posts et scripts vidéo.', 'Le contenu et la rédaction'],
        ['Je n’ai pas assez de clients', 'Nous orientons vos contenus et votre marketing vers les demandes et réservations.', 'Le marketing et la génération de leads'],
        ['J’ai besoin d’un outil pour mon activité', 'Nous développons applications web, tableaux de bord et espaces clients sur mesure.', 'Une application web sur mesure'],
      ],
      hi: 'Bonjour Northwave Digital, j’aimerais être accompagné(e) pour :', hi0: 'Bonjour Northwave Digital, j’aimerais vous parler de mon entreprise.', preview: 'Votre message', send: 'Envoyer sur WhatsApp',
    },
    work: {
      h: 'Chaque entreprise a son propre style et sa propre voix.', note: 'Designs conceptuels par Northwave Digital',
      list: [
        ['Restaurants & cafés', 'Ember & Oak', 'Thème sombre et chaleureux, menu complet avec prix, commande mobile et réservation confirmée sur WhatsApp.'],
        ['Mode & commerce', 'NOIR Atelier', 'Style éditorial, grille des meilleures ventes, ajout rapide au panier et paiement par carte, Apple Pay ou à la livraison.'],
        ['Salles de sport', 'PULSE', 'Style néon audacieux avec des abonnements à souscrire en ligne.'],
        ['Immobilier', 'Haven Homes', 'Recherche par quartier, type et budget, avec fiches de biens et demandes de visite.'],
        ['Transport & logistique', 'BlueRoute', 'Devis instantané de fret maritime et suivi des expéditions en direct sur carte.'],
      ],
      more: ['…et bien d’autres', 'Instituts de beauté, boulangeries, cliniques, écoles, consultants, tourisme et services de proximité.'],
    },
    liner: {
      h: '<em>Liner :</em> une application web logistique créée de A à Z', p: 'Une plateforme logistique complète pour une société maritime : les clients demandent des tarifs conteneurs, consultent les navires disponibles et suivent leurs demandes dans leur propre espace.',
      stats: [['15+', 'modules'], ['30+', 'routes API REST']], list: ['Demandes instantanées de tarifs conteneurs', 'Tableau des navires disponibles', 'Comptes & espace clients', 'Application installable (PWA)'], link: 'Ouvrir le projet en ligne',
      alt: ['Liner : recherche de tarifs conteneurs', 'Liner : tableau des navires disponibles'],
    },
    studio: { h: 'Posts, publicités & visuels de marque', p: 'Des visuels assortis à votre site, pour une marque cohérente partout. Exemples conceptuels.', alt: 'Exemples de visuels : restaurant, mode, sport, immobilier, transport maritime, café, beauté et boulangerie', kit: 'Logos, couleurs, images de couverture et modèles de posts, réunis dans un kit de marque. Comme l’identité que nous avons créée pour Northwave Digital.' },
    film: { h: 'Northwave en 45 secondes', play: 'Lire la vidéo' },
    process: {
      h: 'Du premier appel au lancement, en quatre étapes claires.',
      list: [['Comprendre', 'Nous découvrons votre activité, vos clients et vos objectifs, puis fixons ensemble périmètre, délais et budget.'], ['Concevoir', 'Vous voyez d’abord le design de votre site et de vos visuels, et nous l’affinons avec vous avant de développer.'], ['Développer & rédiger', 'Nous développons le site, rédigeons les contenus et préparons vos posts et visuels de lancement.'], ['Lancer & grandir', 'Nous mettons en ligne, vous remettons tout et accompagnons votre marketing mois après mois.']],
      getH: 'Avec chaque site, vous recevez', get: ['Design adapté au mobile', 'Domaine & e-mail professionnel', 'Boutons WhatsApp & contact', 'Google Maps & fiche d’établissement', 'Configuration SEO de base', 'Formation à la mise à jour'],
      why: [['Une équipe, une voix', 'Fini de jongler entre développeur, designer et rédacteur. Nous faisons les trois.'], ['Pensé pour vos clients', 'Chaque page et chaque post vise à générer demandes, commandes et réservations.'], ['Clair et dans les délais', 'Périmètre, délais et prix fixés dès le départ, avec un suivi à chaque étape.']],
    },
    contact: {
      h: 'Construisons quelque chose <em>qui marche.</em>', p: 'Parlez-nous de votre activité et nous vous enverrons une proposition claire avec périmètre, délais et prix.',
      wa: 'WhatsApp', call: 'Appeler', mail: 'E-mail', li: 'Northwave Digital sur LinkedIn', copy: 'Copier', copied: 'Copié',
      role: 'Fondateur', name: 'Mo’men Rayan', bio: 'Développeur web, designer et créateur de contenu. Master en transport international & logistique. Travaille en arabe, anglais, français, italien et turc.', place: 'Port-Saïd, Égypte · Monde entier',
    },
  },
};
