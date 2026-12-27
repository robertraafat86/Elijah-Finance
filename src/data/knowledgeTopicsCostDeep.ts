import { KnowledgeTopic } from './knowledgeBankTypes';

/**
 * Phase 2 — 10 Deep Cost Accounting Topics (zero duplication with Phase 1 overviews).
 * All numeric examples are educational illustrations in EGP with explicit assumptions.
 */
export const COST_DEEP_TOPICS: KnowledgeTopic[] = [
  // 1. تصميم دليل مراكز التكلفة
  {
    id: 'cost-center-chart-design',
    categoryId: 'cost',
    titleAr: 'تصميم دليل مراكز التكلفة وربطه بدليل الحسابات المالي',
    titleEn: 'Designing a Cost Center Chart & GL Integration',
    summaryAr: 'منهجية عملية لبناء هيكل هرمي لمراكز التكلفة (إنتاجية، خدمية، بيعية، إدارية، مشاريع) وربطه بالبرامج المحاسبية.',
    summaryEn: 'Practical framework for structuring hierarchical cost centers (production, service, selling, admin, projects) inside ERP.',
    keywords: ['مراكز التكلفة', 'دليل مراكز التكلفة', 'هيكل التكاليف', 'cost center', 'cost center coding', 'erp cost centers'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 39,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['cost-elements-centers', 'overhead-allocation-methods', 'product-customer-profitability-analysis'],
    existingPageLinks: [
      { path: '/cost-accounting', labelAr: 'صفحة محاسبة التكاليف', labelEn: 'Cost Accounting Page' },
    ],
    definitionAr: 'دليل مراكز التكلفة هو هيكل ترميزي هرمي يُقسم المنشأة إلى وحدات تنظيمية أو تشغيلية مستقلة (خطوط إنتاج، فروع، مشاريع، أقسام إدارية) لتجميع تكاليف كل وحدة وقياس كفاءتها بشكل منفصل عن تبويب نوع المصروف في دليل الحسابات المالي.',
    definitionEn: 'A cost center hierarchy segments the business into operational units (lines, branches, projects, admin departments) so costs can be tracked by responsibility independently from natural GL accounts.',
    objectiveAr: 'توفير تقارير ربحية ومساءلة إدارية دقيقة لكل فرع أو مشروع أو قسم دون تضخيم دليل الحسابات بعشرات الحسابات المكررة.',
    objectiveEn: 'Deliver departmental accountability and profitability without bloating the GL chart of accounts.',
    whenToUseAr: 'عند تأسيس ERP جديد، أو توسع الشركة لعدة فروع أو خطوط إنتاج أو مشاريع.',
    whenToUseEn: 'During ERP setup or expansion into multiple branches, lines, or projects.',
    requiredDocuments: [
      { ar: 'الهيكل التنظيمي المعتمد وقائمة الفروع والمشاريع وخطوط الإنتاج', en: 'Approved org chart and list of branches, projects, and lines' },
    ],
    steps: [
      { ar: 'تقسيم المستوى الأول إلى مجموعات: 1- مراكز إنتاج/تشغيل، 2- خدمات إنتاجية، 3- بيع وتسويق، 4- إدارة عامة.', en: 'Define level-1 groups: 1- Production, 2- Service, 3- Selling, 4- Admin.' },
      { ar: 'ترك فواصل رقمية للتوسع المستقبلي (مثل 1010، 1020) وإلزام تحديد مركز التكلفة على كل قيد مصروف.', en: 'Leave numeric gaps (1010, 1020) and make cost center mandatory on expense postings.' },
      { ar: 'تعيين مدير مسؤول عن موازنة كل مركز تكلفة ومتابعة انحرافاته شهرياً.', en: 'Assign a budget owner per cost center for monthly variance reviews.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد تحميل مصروف صيانة مباشرة على مركز تكلفة خط التعبئة (1020)',
        titleEn: 'Tagging maintenance expense to Packaging Line Cost Center (1020)',
        noteAr: 'المدين: حساب مصروف الصيانة مع ربطه بمركز التكلفة 1020 (دون فتح حساب مستقل لكل خط). الدائن: المورد/البنك.',
        noteEn: 'Debit Maintenance Expense tagged to CC-1020; Credit AP/Bank.',
        lines: [
          { accountAr: 'مصروف صيانة آلات [مركز: 1020]', accountEn: 'Machinery Maintenance Expense [CC: 1020]', debit: 14000 },
          { accountAr: 'الموردون / النقدية بالبنك', accountEn: 'AP / Cash at Bank', credit: 14000 },
        ],
      },
    ],
    example: {
      titleAr: 'نموذج هيكل ترميز مبسط لدليل مراكز تكلفة (مثال إرشادي)',
      titleEn: 'Sample Cost Center Coding Structure (Educational)',
      scenarioAr: 'مثال مصنع يضم خطي إنتاج وورشة صيانة وقسمي مبيعات وإدارة:',
      scenarioEn: 'Factory with two lines, maintenance shop, sales, and HQ admin:',
      rows: [
        { labelAr: '1010 — خط الإنتاج الأول (إنتاجي)', labelEn: '1010 — Production Line A', valueAr: 'مباشر / إنتاج', valueEn: 'Direct / Prod.' },
        { labelAr: '1020 — خط التعبئة (إنتاجي)', labelEn: '1020 — Packaging Line', valueAr: 'مباشر / إنتاج', valueEn: 'Direct / Prod.' },
        { labelAr: '2010 — الصيانة والجودة (خدمي إنتاجي)', labelEn: '2010 — Maintenance & QC', valueAr: 'يُوزع لاحقاً', valueEn: 'Allocated' },
        { labelAr: '3010 — المبيعات والتوزيع', labelEn: '3010 — Sales & Distribution', valueAr: 'مصروف فترة', valueEn: 'Period cost' },
        { labelAr: '4010 — الإدارة العامة والمالية', labelEn: '4010 — General & Finance HQ', valueAr: 'مصروف فترة', valueEn: 'Period cost' },
      ],
      noteAr: 'إجمالي المصروفات على جميع المراكز يجب أن يطابق تماماً أرصدة المصروفات في الأستاذ العام.',
      noteEn: 'Sum of all cost center reports must strictly reconcile to GL expense totals.',
    },
    financialStatementsImpact: [
      { statementAr: 'تقارير الإدارة ومراكز المسؤولية', statementEn: 'Management Reporting', effectAr: 'يكشف أي فرع أو خط إنتاج رابح أو خاسر بدقة وسرعة.', effectEn: 'Reveals profitable vs. loss-making units instantaneously.' },
    ],
    commonMistakes: [
      { mistakeAr: 'فتح عشرات الحسابات في دليل الحسابات لكل فرع بدلاً من استخدام بُعد «مركز التكلفة».', mistakeEn: 'Duplicating GL accounts for each branch instead of using cost centers.', fixAr: 'إبقاء دليل الحسابات نظيفاً (نوع المصروف) وفصل المكان/المشروع في مراكز التكلفة.', fixEn: 'Separate expense nature (GL) from location/project (cost center).' },
    ],
    auditChecklist: [
      { ar: 'التأكد من عدم وجود قيود مصروفات بدون مركز تكلفة (Unassigned = 0).', en: 'Verify zero unassigned expense postings exist at close.' },
    ],
    quiz: [
      {
        questionAr: 'ما الفائدة الأهم من فصل «حساب المصروف» عن «مركز التكلفة»؟',
        questionEn: 'What is the main benefit of separating GL account from Cost Center?',
        optionsAr: [
          'تبسيط دليل الحسابات مع القدرة على تحليل المصروفات حسب كل فرع أو خط أو مشروع',
          'إلغاء الحاجة لقائمة الدخل',
          'منع دفع الضرائب',
          'إخفاء تكاليف المبيعات',
        ],
        optionsEn: [
          'Keeps GL compact while enabling multi-dimensional analysis by branch/project',
          'Eliminates the income statement',
          'Avoids taxes',
          'Hides sales costs',
        ],
        correctIndex: 0,
        explanationAr: 'الفصل يجمع بين نظافة الدليل المالي وعمق التحليل الإداري.',
        explanationEn: 'Separation keeps the chart clean while unlocking flexible management reporting.',
      },
    ],
    references: [
      { labelAr: 'صفحة محاسبة التكاليف في إيليجا', labelEn: 'ELIJAH Cost Accounting Page' },
    ],
  },

  // 2. توزيع التكاليف غير المباشرة
  {
    id: 'overhead-allocation-methods',
    categoryId: 'cost',
    titleAr: 'طرق توزيع التكاليف الصناعية غير المباشرة ومعدل التحميل',
    titleEn: 'Manufacturing Overhead Allocation Methods & Rates',
    summaryAr: 'كيفية توزيع مراكز الخدمات على الإنتاج (الطريقة المباشرة والتنازلية) وحساب معدل تحميل التكاليف غير المباشرة ومعالجة فروق التحميل.',
    summaryEn: 'Direct vs. step-down service department allocation, predetermined overhead rates, and over/under-applied variances.',
    keywords: ['توزيع التكاليف غير المباشرة', 'معدل التحميل', 'الطريقة المباشرة', 'الطريقة التنازلية', 'overhead allocation', 'absorption rate', 'underapplied'],
    level: 'advanced',
    readTimeMinutes: 8,
    popularityRank: 40,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['cost-center-chart-design', 'cost-elements-centers', 'job-order-costing-deep-dive'],
    definitionAr: 'توزيع التكاليف غير المباشرة هو عملية نقل تكاليف مراكز الخدمات (مثل الصيانة، الكهرباء، المخازن) إلى مراكز الإنتاج ثم تحميلها على وحدات المنتج باستخدام أساس تحميل عادل (ساعات تشغيل الآلات، ساعات العمل المباشر، أو المساحة).',
    definitionEn: 'Overhead allocation assigns service-center costs (maintenance, power, warehouse) to production centers and applies them to products via logical cost drivers (machine hours, labor hours).',
    objectiveAr: 'تحديد التكلفة الصناعية الكاملة العادلة لكل منتج وتفادي تسعير منتجات بأقل من تكلفتها الحقيقية.',
    objectiveEn: 'Achieve fair product costing and prevent distorted pricing decisions.',
    whenToUseAr: 'في المصانع متعددة الخطوط أو المنشآت التي تضم مراكز خدمات مشتركة.',
    whenToUseEn: 'Used in multi-line plants sharing common service departments.',
    requiredDocuments: [
      { ar: 'بيانات أسس التوزيع (ساعات آلة، ساعات عمالة، مساحة م²، عدد عاملين)', en: 'Activity driver logs (machine hours, labor hours, floor area)' },
    ],
    steps: [
      { ar: 'تجميع تكاليف مراكز الخدمات والمصروفات غير المباشرة الفعلية/التقديرية.', en: 'Pool actual/budgeted service and overhead costs.' },
      { ar: 'اختيار أساس التوزيع الأقرب سببياً للخدمة وتوزيع الخدمات على الإنتاج (مباشرة أو تنازلية).', en: 'Allocate service pools to production using causal cost drivers.' },
      { ar: 'حساب معدل التحميل التقديري ومقارنة المحمَّل بالفعلي آخر الفترة لتسوية فروق التحميل.', en: 'Calculate predetermined rate and reconcile over/under-applied overhead.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد تحميل تكاليف غير مباشرة مقدّرة على الإنتاج تحت التشغيل (120,000 ج.م)',
        titleEn: 'Applying budgeted overhead to WIP (120,000 EGP)',
        noteAr: 'المدين: إنتاج تحت التشغيل. الدائن: تكاليف صناعية غير مباشرة محمّلة.',
        noteEn: 'Debit WIP; Credit Applied Manufacturing Overhead.',
        lines: [
          { accountAr: 'إنتاج تحت التشغيل (ت.ص.غ.م محملة)', accountEn: 'Work-in-Progress (Applied OH)', debit: 120000 },
          { accountAr: 'تكاليف صناعية غير مباشرة محمّلة', accountEn: 'Manufacturing Overhead Applied', credit: 120000 },
        ],
      },
      {
        titleAr: 'تسوية نقص التحميل نهاية الفترة (الفعلي 126,000 > المحمل 120,000)',
        titleEn: 'Closing under-applied overhead (6,000 EGP) to COGS',
        noteAr: 'المدين: زيادة تكلفة المبيعات بفرق النقص (6,000). الدائن: إقفال مراقبة التكاليف.',
        noteEn: 'Debit COGS for under-applied variance; Credit Overhead Control.',
        lines: [
          { accountAr: 'تكلفة البضاعة المباعة', accountEn: 'Cost of Goods Sold', debit: 6000 },
          { accountAr: 'فروق تحميل ت.ص.غ.م (مراقبة)', accountEn: 'Overhead Control (Under-applied)', credit: 6000 },
        ],
      },
    ],
    example: {
      titleAr: 'توزيع تكلفة الصيانة وحساب معدل تحميل الآلة (مثال تعليمي)',
      titleEn: 'Maintenance Allocation & Machine-Hour Rate (Educational)',
      scenarioAr: 'تكلفة قسم الصيانة 100,000 ج.م تُوزع حسب ساعات الصيانة: خط (أ) 600 ساعة، خط (ب) 400 ساعة، وساعات تشغيل آلات خط (أ) 2,000 ساعة:',
      scenarioEn: 'Maintenance pool 100,000 EGP allocated by service hours (Line A 600h, Line B 400h); Line A runs 2,000 machine hours:',
      rows: [
        { labelAr: 'نصيب خط (أ) (100,000 × 600/1,000)', labelEn: 'Line A share (60%)', valueAr: '60,000 ج.م', valueEn: '60,000 EGP' },
        { labelAr: 'نصيب خط (ب) (100,000 × 400/1,000)', labelEn: 'Line B share (40%)', valueAr: '40,000 ج.م', valueEn: '40,000 EGP' },
        { labelAr: 'معدل تحميل ساعة آلة في خط (أ) (60,000 ÷ 2,000)', labelEn: 'Line A rate per machine hour', valueAr: '30 ج.م / ساعة', valueEn: '30 EGP / hr' },
      ],
      noteAr: 'وفق IAS 2 يجب استبعاد الطاقة العاطلة غير الطبيعية من معدل تحميل التكاليف الثابتة.',
      noteEn: 'Under IAS 2, unallocated overhead from abnormal idle capacity is expensed immediately.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل والمركز المالي', statementEn: 'IS & Balance Sheet', effectAr: 'تؤثر دقة التحميل على تقييم المخزون التام وعلى مجمل الربح.', effectEn: 'Affects finished goods inventory valuation and gross margin.' },
    ],
    commonMistakes: [
      { mistakeAr: 'استخدام أساس توزيع غير مرتبط سببياً بالتكلفة (مثل توزيع كهرباء الماكينات بعدد الموظفين).', mistakeEn: 'Picking arbitrary allocation bases unrelated to actual cost drivers.', fixAr: 'ربط كل مجمع تكلفة بمحرّك سببي حقيقي (ساعات آلة للكهرباء والصيانة، مساحة للإيجار).', fixEn: 'Match each cost pool to its causal driver.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة إقفال فروق التحميل في نهاية العام وعدم ترك حساب مراقبة التكاليف مفتوحاً.', en: 'Confirm Overhead Control closes to zero at year-end.' },
    ],
    quiz: [
      {
        questionAr: 'إذا كانت التكاليف غير المباشرة الفعلية 126,000 ج.م والمحمَّلة 120,000 ج.م، فما حالة التحميل؟',
        questionEn: 'If actual overhead is 126,000 EGP and applied overhead is 120,000 EGP, overhead is:',
        optionsAr: ['نقص تحميل بمقدار 6,000 ج.م', 'زيادة تحميل بمقدار 6,000 ج.م', 'تحميل مطابق تماماً', 'ربح رأسمالي'],
        optionsEn: ['Under-applied by 6,000 EGP', 'Over-applied by 6,000 EGP', 'Exact match', 'Capital gain'],
        correctIndex: 0,
        explanationAr: 'لأن ما حُمّل على الإنتاج أقل من الفعلي بمقدار 6,000 ج.م (يُضاف لتكلفة المبيعات عند الإقفال).',
        explanationEn: 'Applied is below actual by 6,000 EGP, requiring an upward COGS adjustment.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — تحميل التكاليف الصناعية الثابتة', labelEn: 'IAS 2 — Fixed Overhead Allocation', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 3. التكاليف الثابتة والمتغيرة والمختلطة
  {
    id: 'fixed-variable-mixed-costs',
    categoryId: 'cost',
    titleAr: 'التكاليف الثابتة والمتغيرة والمختلطة وفصلها بطريقة أعلى وأدنى مستوى',
    titleEn: 'Fixed, Variable & Mixed Costs (High-Low Separation Method)',
    summaryAr: 'تصنيف سلوك التكلفة مع تغير حجم النشاط، وتطبيق عملي لفصل الشق الثابت والمتغير في التكاليف المختلطة.',
    summaryEn: 'Cost behavior analysis across activity volumes and applying the High-Low method to split semi-variable costs.',
    keywords: ['تكاليف ثابتة', 'تكاليف متغيرة', 'تكاليف مختلطة', 'أعلى وأدنى مستوى', 'fixed costs', 'variable costs', 'mixed costs', 'high-low method'],
    level: 'beginner',
    readTimeMinutes: 6,
    popularityRank: 41,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['breakeven-variance-analysis', 'cost-elements-centers', 'product-customer-profitability-analysis'],
    relatedTools: [
      { id: 'breakeven', labelAr: 'حاسبة نقطة التعادل', labelEn: 'Break-Even Calculator' },
    ],
    definitionAr: 'التكلفة المتغيرة تتغير طردياً مع حجم الإنتاج (وتبقى ثابتة للوحدة)، والتكلفة الثابتة لا تتغير بإجماليها ضمن المدى الملائم (لكن نصيب الوحدة يقل بزيادة الإنتاج). أما التكلفة المختلطة فتجمع جزءاً ثابتاً وجزءاً متغيراً (مثل الكهرباء أو رواتب البيع بعمولة).',
    definitionEn: 'Variable costs move proportionally with volume (fixed per unit). Fixed costs stay constant in total within the relevant range. Mixed costs contain both a fixed base and a variable component.',
    objectiveAr: 'بناء موازنات مرنة دقيقة وحساب نقطة التعادل وهامش المساهمة دون تحريف.',
    objectiveEn: 'Build accurate flexible budgets and break-even/CVP models.',
    whenToUseAr: 'قبل إعداد الموازنات السنوية أو تسعير الطلبيات الخاصة أو استخدام حاسبة نقطة التعادل.',
    whenToUseEn: 'Used for budgeting, special order pricing, and CVP modeling.',
    requiredDocuments: [
      { ar: 'بيانات تاريخية للتكلفة وحجم النشاط (وحدات أو ساعات) لآخر 6–12 شهراً', en: '6–12 months of historical cost and volume records' },
    ],
    steps: [
      { ar: 'استخراج أعلى مستوى نشاط وأدنى مستوى نشاط خلال الفترة مع تكلفة كل منهما.', en: 'Identify highest and lowest activity points and their costs.' },
      { ar: 'حساب المعدل المتغير للوحدة = (التكلفة عند الأعلى − التكلفة عند الأدنى) ÷ (الوحدات الأعلى − الأدنى).', en: 'Variable rate = (High Cost − Low Cost) ÷ (High Units − Low Units).' },
      { ar: 'حساب الجزء الثابت = إجمالي التكلفة عند الأعلى − (المعدل المتغير × الوحدات الأعلى).', en: 'Fixed cost = High Cost − (Variable Rate × High Units).' },
    ],
    journalEntries: [
      {
        titleAr: 'إثبات فاتورة كهرباء مصنع مختلطة (اشتراك ثابت 10,000 + استهلاك متغير 25,000)',
        titleEn: 'Recording mixed factory utility bill (10k fixed + 25k variable)',
        noteAr: 'يمكن التتبع الإداري للفصل عبر مراكز/أكواد تحليلية دون تعقيد الأستاذ العام.',
        noteEn: 'Analytical cost tags separate fixed vs. variable portions for CVP tracking.',
        lines: [
          { accountAr: 'مصروف كهرباء ومرافق — شق ثابت', accountEn: 'Utilities Expense — Fixed', debit: 10000 },
          { accountAr: 'مصروف كهرباء ومرافق — شق متغير', accountEn: 'Utilities Expense — Variable', debit: 25000 },
          { accountAr: 'الموردون / مصروفات مستحقة', accountEn: 'AP / Accrued Utilities', credit: 35000 },
        ],
      },
    ],
    example: {
      titleAr: 'فصل تكلفة صيانة مختلطة بطريقة أعلى وأدنى مستوى (مثال تعليمي)',
      titleEn: 'High-Low Method Walkthrough (Educational)',
      scenarioAr: 'أدنى نشاط: 1,000 ساعة بتكلفة 22,000 ج.م | أعلى نشاط: 3,000 ساعة بتكلفة 46,000 ج.م:',
      scenarioEn: 'Low: 1,000 hrs @ 22,000 EGP | High: 3,000 hrs @ 46,000 EGP:',
      rows: [
        { labelAr: 'المعدل المتغير للساعة ((46,000 − 22,000) ÷ 2,000)', labelEn: 'Variable cost per hour', valueAr: '12 ج.م / ساعة', valueEn: '12 EGP / hr' },
        { labelAr: 'الجزء الثابت (46,000 − 3,000×12)', labelEn: 'Fixed monthly base', valueAr: '10,000 ج.م', valueEn: '10,000 EGP' },
        { labelAr: 'التكلفة المتوقعة عند 2,000 ساعة', labelEn: 'Estimated cost @ 2,000 hrs', valueAr: '34,000 ج.م', valueEn: '34,000 EGP' },
      ],
      noteAr: 'المعادلة: Y = 10,000 + 12X. تحقق عند 1,000 ساعة: 10,000 + 12,000 = 22,000 ج.م.',
      noteEn: 'Formula: Y = 10,000 + 12X. Verified at both low and high points.',
    },
    financialStatementsImpact: [
      { statementAr: 'تقارير الإدارة والموازنة', statementEn: 'Management & CVP Reports', effectAr: 'يمكّن من التنبؤ الدقيق بالتكلفة عند أي حجم إنتاج متوقع.', effectEn: 'Enables reliable cost forecasting across volumes.' },
    ],
    commonMistakes: [
      { mistakeAr: 'اختيار شهر شاذ (به عطل كبير أو صيانة سنوية) كنقطة أعلى أو أدنى.', mistakeEn: 'Using an outlier month in the High-Low calculation.', fixAr: 'استبعاد الأشهر الشاذة أو استخدام الانحدار الخطي عند توافر بيانات كافية.', fixEn: 'Filter outliers before applying High-Low.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة ثبات التكاليف الثابتة ضمن المدى الإنتاجي المعتاد (Relevant Range).', en: 'Verify fixed cost assumptions remain inside relevant capacity range.' },
    ],
    quiz: [
      {
        questionAr: 'إذا زاد حجم الإنتاج من 1,000 إلى 2,000 وحدة مع ثبات الإيجار الشهري للمصنع (40,000 ج.م)، ماذا يحدث لنصيب الوحدة من الإيجار؟',
        questionEn: 'When volume doubles from 1,000 to 2,000 units while factory rent stays 40,000 EGP, rent per unit:',
        optionsAr: ['ينخفض من 40 ج.م إلى 20 ج.م للوحدة', 'يرتفع إلى 80 ج.م', 'يبقى 40 ج.م', 'يصبح صفراً'],
        optionsEn: ['Drops from 40 EGP to 20 EGP per unit', 'Doubles to 80 EGP', 'Stays 40 EGP', 'Becomes zero'],
        correctIndex: 0,
        explanationAr: 'التكلفة الثابتة الإجمالية لا تتغير، فيتوزع نفس المبلغ على ضعف عدد الوحدات.',
        explanationEn: 'Total fixed cost spreads over twice as many units, halving unit cost.',
      },
    ],
    references: [
      { labelAr: 'حاسبة نقطة التعادل التفاعلية في إيليجا', labelEn: 'ELIJAH Break-Even Calculator' },
    ],
  },

  // 4. نظام تكاليف الأوامر الإنتاجية
  {
    id: 'job-order-costing-deep-dive',
    categoryId: 'cost',
    titleAr: 'نظام تكاليف الأوامر الإنتاجية: بطاقة الأمر ودورة القيود الكاملة',
    titleEn: 'Job Order Costing: Job Cost Sheet & Full Journal Cycle',
    summaryAr: 'تطبيق شامل لتتبع المواد المباشرة والأجور والتكاليف المحملة على بطاقة كل أمر تشغيل من الفتح حتى التسليم والبيع.',
    summaryEn: 'End-to-end job cost tracking across direct materials, direct labor, applied overhead, completion, and sale.',
    keywords: ['الأوامر الإنتاجية', 'بطاقة أمر تشغيل', 'أمر شغل', 'job order costing', 'job cost sheet', 'custom manufacturing'],
    level: 'advanced',
    readTimeMinutes: 8,
    popularityRank: 42,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['job-order-and-process-costing', 'process-costing-equivalent-units', 'wip-finished-goods-cost-statement'],
    definitionAr: 'نظام تكاليف الأوامر الإنتاجية يجمع التكاليف لكل طلبية أو عقد مخصص مستقل داخل «بطاقة أمر تشغيل» (Job Cost Sheet) تحتوي على 3 عناصر: المواد المباشرة المنصرفة، الأجور المباشرة من بطاقات الوقت، والتكاليف الصناعية غير المباشرة المحملة بمعدل تحميل.',
    definitionEn: 'Job order costing tracks costs per unique customer order on a dedicated Job Cost Sheet capturing Direct Materials, Direct Labor, and Applied Overhead.',
    objectiveAr: 'قياس ربحية كل عقد أو عميل مخصص فور تسليمه ومقارنة التكلفة الفعلية بالمقايسة التقديرية.',
    objectiveEn: 'Determine actual margin per custom order and benchmark against initial quotes.',
    whenToUseAr: 'في المطابع، ورش التصنيع، شركات الدعاية والأثاث المخصص، والمقاولات.',
    whenToUseEn: 'Used in printing, fabrication, custom furniture, agencies, and contracting.',
    requiredDocuments: [
      { ar: 'أمر تشغيل مرقّم، أذون صرف خامات مرتبطة بالأمر، وكشوف ساعات العمال', en: 'Job order sheet, material requisitions, and job time tickets' },
    ],
    steps: [
      { ar: 'فتح بطاقة مستقلة برقم الأمر (Job #205).', en: 'Open a unique Job Cost Sheet (e.g., Job #205).' },
      { ar: 'تحميل المواد المباشرة والأجور المباشرة والتكاليف غير المباشرة المحملة لحساب الإنتاج تحت التشغيل.', en: 'Charge DM, DL, and Applied OH to WIP for Job #205.' },
      { ar: 'عند الاكتمال يُنقل للتام، وعند التسليم للعميل يُقفل في تكلفة البضاعة المباعة.', en: 'Transfer completed job to Finished Goods, then to COGS upon delivery.' },
    ],
    journalEntries: [
      {
        titleAr: 'تحميل عناصر تكلفة الأمر #205 إلى الإنتاج تحت التشغيل',
        titleEn: 'Charging DM, DL, and OH to Job #205 WIP',
        noteAr: 'المدين: إجمالي تكلفة الأمر تحت التشغيل (110,000). الدائن: المصادر الثلاثة للتكلفة.',
        noteEn: 'Debit WIP Job #205; Credit Materials, Wages, and Applied Overhead.',
        lines: [
          { accountAr: 'إنتاج تحت التشغيل — أمر #205', accountEn: 'WIP — Job #205', debit: 110000 },
          { accountAr: 'مخزون المواد الخام', accountEn: 'Raw Materials Inventory', credit: 60000 },
          { accountAr: 'الأجور المباشرة المستحقة', accountEn: 'Direct Wages Payable', credit: 30000 },
          { accountAr: 'تكاليف صناعية غير مباشرة محمّلة', accountEn: 'Applied Manufacturing Overhead', credit: 20000 },
        ],
      },
      {
        titleAr: 'تحويل الأمر #205 بعد اكتماله إلى مخزون الإنتاج التام',
        titleEn: 'Completing Job #205 into Finished Goods',
        noteAr: 'المدين: زيادة مخزون الإنتاج التام. الدائن: تصفير الأمر في الإنتاج تحت التشغيل.',
        noteEn: 'Debit Finished Goods; Credit WIP Job #205.',
        lines: [
          { accountAr: 'مخزون الإنتاج التام — أمر #205', accountEn: 'Finished Goods — Job #205', debit: 110000 },
          { accountAr: 'إنتاج تحت التشغيل — أمر #205', accountEn: 'WIP — Job #205', credit: 110000 },
        ],
      },
    ],
    example: {
      titleAr: 'تحليل ربحية الأمر #205 (مثال تعليمي)',
      titleEn: 'Job #205 Margin Summary (Educational)',
      scenarioAr: 'سعر بيع الأمر المتعاقد عليه مع العميل 150,000 ج.م (قبل الضريبة)، وتكلفة الأمر المكتملة 110,000 ج.م:',
      scenarioEn: 'Contract price 150,000 EGP (pre-tax) vs. total accumulated cost 110,000 EGP:',
      rows: [
        { labelAr: 'المواد المباشرة', labelEn: 'Direct Materials', valueAr: '60,000 ج.م', valueEn: '60,000 EGP' },
        { labelAr: 'الأجور المباشرة', labelEn: 'Direct Labor', valueAr: '30,000 ج.م', valueEn: '30,000 EGP' },
        { labelAr: 'ت.ص.غ.م محملة', labelEn: 'Applied Overhead', valueAr: '20,000 ج.م', valueEn: '20,000 EGP' },
        { labelAr: 'مجمل ربح الأمر (150,000 − 110,000)', labelEn: 'Job Gross Margin', valueAr: '40,000 ج.م (26.7%)', valueEn: '40,000 EGP (26.7%)' },
      ],
      noteAr: 'تُقارن نسبة الربح الفعلية (26.7%) مع المقايسة المبدئية لكشف أي انحراف في الخامات أو الساعات.',
      noteEn: 'Compare 26.7% actual margin against initial bid margin.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي والدخل', statementEn: 'BS & IS', effectAr: 'الأوامر المفتوحة تظهر في WIP بالأصول، والمباعة في COGS بقائمة الدخل.', effectEn: 'Open jobs sit in WIP asset; delivered jobs hit COGS.' },
    ],
    commonMistakes: [
      { mistakeAr: 'صرف خامات من المخزن دون تسجيل رقم أمر التشغيل في إذن الصرف.', mistakeEn: 'Issuing materials without tagging the specific job number.', fixAr: 'رفض الصرف المخزني دون رقم أمر شغل معتمد في النظام.', fixEn: 'Make job number mandatory on warehouse issue vouchers.' },
    ],
    auditChecklist: [
      { ar: 'تطابق مجموع بطاقات الأوامر المفتوحة مع رصيد حساب WIP في الأستاذ العام.', en: 'Reconcile open job sheets total to GL WIP account.' },
    ],
    quiz: [
      {
        questionAr: 'ما مجموع تكلفة أمر شغل إذا كانت المواد المباشرة 60,000 والأجور 30,000 وغير المباشرة المحملة 20,000؟',
        questionEn: 'Total job cost for DM 60,000, DL 30,000, and Applied OH 20,000 equals:',
        optionsAr: ['110,000 ج.م', '90,000 ج.م', '80,000 ج.م', '50,000 ج.م'],
        optionsEn: ['110,000 EGP', '90,000 EGP', '80,000 EGP', '50,000 EGP'],
        correctIndex: 0,
        explanationAr: 'تكلفة الأمر = مواد مباشرة + أجور مباشرة + ت.ص.غ.م محملة = 110,000 ج.م.',
        explanationEn: '60,000 + 30,000 + 20,000 = 110,000 EGP.',
      },
    ],
    references: [
      { labelAr: 'صفحة محاسبة التكاليف في إيليجا', labelEn: 'ELIJAH Cost Accounting Page' },
    ],
  },

  // 5. نظام تكاليف المراحل الإنتاجية
  {
    id: 'process-costing-equivalent-units',
    categoryId: 'cost',
    titleAr: 'نظام تكاليف المراحل الإنتاجية والوحدات المعادلة (المكافئة)',
    titleEn: 'Process Costing & Equivalent Units of Production',
    summaryAr: 'كيفية احتساب الوحدات المعادلة لتوزيع تكلفة المرحلة الإنتاجية بعدالة بين الوحدات التامة والوحدات تحت التشغيل آخر المدة.',
    summaryEn: 'Calculating equivalent units to allocate stage costs accurately between completed units and ending WIP.',
    keywords: ['المراحل الإنتاجية', 'الوحدات المعادلة', 'الوحدات المكافئة', 'process costing', 'equivalent units', 'mass production'],
    level: 'advanced',
    readTimeMinutes: 8,
    popularityRank: 43,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['job-order-and-process-costing', 'job-order-costing-deep-dive', 'wip-finished-goods-cost-statement'],
    definitionAr: 'في الإنتاج النمطي المتجانس عبر مراحل متتابعة (خلط ← طهي ← تعبئة)، لا تكون كل الوحدات مكتملة بنسبة 100% آخر الشهر؛ لذا يُستخدم مفهوم «الوحدات المعادلة» لتحويل الوحدات غير التامة إلى ما يعادلها من وحدات تامة (مثلاً: 1,000 وحدة مكتملة 40% = 400 وحدة معادلة).',
    definitionEn: 'In continuous homogeneous stages, equivalent units convert partially completed WIP into full-unit equivalents (e.g., 1,000 units at 40% = 400 equivalent units) to compute accurate unit costs.',
    objectiveAr: 'توزيع تكلفة المرحلة بعدالة بين الإنتاج التام والمخزون تحت التشغيل دون تشويه تكلفة الوحدة.',
    objectiveEn: 'Allocate stage costs equitably between completed goods and ending WIP.',
    whenToUseAr: 'في مصانع الأغذية، الأدوية، الأسمنت، الدهانات، النسيج، والصناعات الكيميائية.',
    whenToUseEn: 'Used in food, pharma, cement, paint, textile, and chemical plants.',
    requiredDocuments: [
      { ar: 'تقرير حركة الإنتاج بالمرحلة ونسب الإتمام الفنية للمواد وتكاليف التشكيل', en: 'Stage production report and engineer completion % estimates' },
    ],
    steps: [
      { ar: 'حصر التدفق المادي للوحدات (التام + تحت التشغيل آخر المدة).', en: 'Account for physical units (completed + ending WIP).' },
      { ar: 'حساب الوحدات المعادلة منفصلة للمواد وتكاليف التشكيل (الأجور + ت.ص.غ.م).', en: 'Compute equivalent units separately for materials and conversion costs.' },
      { ar: 'قسمة إجمالي التكاليف على الوحدات المعادلة وتقييم التام وتحت التشغيل.', en: 'Compute cost per equivalent unit and value completed vs. ending WIP.' },
    ],
    journalEntries: [
      {
        titleAr: 'نقل تكلفة الإنتاج التام من مرحلة الخلط إلى مرحلة التعبئة (180,000 ج.م)',
        titleEn: 'Transferring completed units from Mixing to Packaging stage',
        noteAr: 'المدين: استلام المرحلة الثانية للتكلفة. الدائن: تخفيض WIP المرحلة الأولى.',
        noteEn: 'Debit WIP Packaging; Credit WIP Mixing.',
        lines: [
          { accountAr: 'إنتاج تحت التشغيل — مرحلة التعبئة', accountEn: 'WIP — Packaging Stage', debit: 180000 },
          { accountAr: 'إنتاج تحت التشغيل — مرحلة الخلط', accountEn: 'WIP — Mixing Stage', credit: 180000 },
        ],
      },
    ],
    example: {
      titleAr: 'حساب تكلفة الوحدة المعادلة (مثال تعليمي — المتوسط المرجح)',
      titleEn: 'Equivalent Unit Cost Calculation (Educational)',
      scenarioAr: 'إجمالي تكلفة التشكيل بالمرحلة 198,000 ج.م | أُتمّت 9,000 وحدة | تبقى 2,000 وحدة بنسبة إتمام 45%:',
      scenarioEn: 'Conversion costs 198,000 EGP | 9,000 completed | 2,000 ending WIP at 45% complete:',
      rows: [
        { labelAr: 'الوحدات المعادلة لآخر المدة (2,000 × 45%)', labelEn: 'Ending WIP equiv. units', valueAr: '900 وحدة', valueEn: '900 units' },
        { labelAr: 'إجمالي الوحدات المعادلة (9,000 + 900)', labelEn: 'Total equivalent units', valueAr: '9,900 وحدة', valueEn: '9,900 units' },
        { labelAr: 'تكلفة التشكيل للوحدة المعادلة (198,000 ÷ 9,900)', labelEn: 'Cost per equivalent unit', valueAr: '20 ج.م', valueEn: '20 EGP' },
        { labelAr: 'تكلفة التام (9,000×20) / آخر المدة (900×20)', labelEn: 'Completed / Ending WIP split', valueAr: '180,000 / 18,000 ج.م', valueEn: '180k / 18k EGP' },
      ],
      noteAr: 'تحقق: 180,000 + 18,000 = 198,000 ج.م (تطابق كامل).',
      noteEn: 'Check: 180,000 + 18,000 = 198,000 EGP exact allocation.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي والدخل', statementEn: 'BS & IS', effectAr: 'تقييم سليم لمخزون تحت التشغيل في الميزانية والإنتاج التام في تكلفة المبيعات.', effectEn: 'Accurate split between WIP asset and COGS.' },
    ],
    commonMistakes: [
      { mistakeAr: 'خلط نسبة إتمام المواد (غالباً 100% بداية المرحلة) مع نسبة إتمام تكاليف التشكيل.', mistakeEn: 'Applying one blended % when materials enter at 100% upfront.', fixAr: 'حساب عمود مستقل للمواد وعمود مستقل لتكاليف التشكيل.', fixEn: 'Track Materials and Conversion equivalent units separately.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة تقديرات نسب الإتمام من مهندس الإنتاج ومقارنتها بجرد خط الإنتاج.', en: 'Validate engineering completion % via floor observation.' },
    ],
    quiz: [
      {
        questionAr: 'ما عدد الوحدات المعادلة لـ 2,000 وحدة تحت التشغيل بنسبة إتمام 45%؟',
        questionEn: 'Equivalent units for 2,000 WIP units that are 45% complete equal:',
        optionsAr: ['900 وحدة معادلة', '2,000 وحدة', '1,000 وحدة', '450 وحدة'],
        optionsEn: ['900 equivalent units', '2,000 units', '1,000 units', '450 units'],
        correctIndex: 0,
        explanationAr: '2,000 × 45% = 900 وحدة معادلة.',
        explanationEn: '2,000 × 0.45 = 900 equivalent units.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — تكاليف التحويل', labelEn: 'IAS 2 — Costs of Conversion', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 6. تكلفة المواد والأجور الصناعية
  {
    id: 'direct-materials-labor-costing',
    categoryId: 'cost',
    titleAr: 'الرقابة المحاسبية على تكلفة المواد والأجور الصناعية المباشرة وغير المباشرة',
    titleEn: 'Accounting & Control of Industrial Materials and Labor Costs',
    summaryAr: 'إجراءات صرف الخامات وإرجاعها للمخزن، وتحليل الأجور (أساسي، إضافي، عطل، حوافز) وفصل المباشر عن غير المباشر.',
    summaryEn: 'Controlling raw material issues/returns and splitting factory payroll (base, overtime, idle time) into direct vs. indirect.',
    keywords: ['المواد الصناعية', 'الأجور الصناعية', 'الوقت الضائع', 'الأجر الإضافي', 'direct materials', 'direct labor', 'idle time', 'overtime'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 44,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['cost-elements-centers', 'wip-finished-goods-cost-statement', 'standard-cost-variance-analysis'],
    relatedTools: [
      { id: 'payroll', labelAr: 'حاسبة المرتبات والأجور', labelEn: 'Payroll Calculator' },
    ],
    definitionAr: 'تشكل المواد والأجور التكلفة الأولية للإنتاج (Prime Cost). في المواد تُراقب الأذون بين المخزن وصالة الإنتاج. وفي الأجور تُفصل ساعات التشغيل الفعلية للمنتج (أجر مباشر) عن ساعات الصيانة/الانتظار/الوقت الضائع وعلاوة العمل الإضافي العامة (أجر غير مباشر).',
    definitionEn: 'Direct materials and direct labor form Prime Cost. Labor costing separates productive direct hours from indirect support, idle time, and general overtime premiums.',
    objectiveAr: 'منع تضخم تكلفة الوحدة بسبب هدر الخامات أو ساعات التوقف غير المنتجة.',
    objectiveEn: 'Prevent hiding waste or unproductive idle hours inside direct product costs.',
    whenToUseAr: 'يومياً في المصانع وخطوط الإنتاج والورش الإنتاجية.',
    whenToUseEn: 'Applied daily across factories and workshops.',
    requiredDocuments: [
      { ar: 'أذون صرف وإرجاع المواد الخام، وبصمة الحضور، وبطاقات تشغيل الساعات', en: 'Material requisitions/returns, attendance logs, and job time tickets' },
    ],
    steps: [
      { ar: 'توثيق كل خامة منصرفة بأمر تشغيل أو مركز إنتاج، ورد الفائض بمستند إرجاع مخزني.', en: 'Issue materials against orders/centers and document returns of unused stock.' },
      { ar: 'توزيع إجمالي أجور المصنع إلى: أجور مباشرة (WIP)، وأجور غير مباشرة/إضافي (OH Control)، وعطل غير طبيعي (خسارة فترة).', en: 'Split factory wages into WIP (direct), OH Control (indirect), and Period Loss (abnormal idle).' },
    ],
    journalEntries: [
      {
        titleAr: 'توزيع إجمالي أجور عمال المصنع (80,000 مباشر + 15,000 غير مباشر + 5,000 عطل غير طبيعي)',
        titleEn: 'Allocating factory payroll (80k direct, 15k indirect, 5k abnormal idle)',
        noteAr: 'المدين: تصنيف كل جزء لموضعه الصحيح. الدائن: إقفال حساب مراقبة الأجور الصناعية.',
        noteEn: 'Debit WIP, OH Control, and Abnormal Idle Loss; Credit Factory Payroll Control.',
        lines: [
          { accountAr: 'إنتاج تحت التشغيل (أجور مباشرة)', accountEn: 'WIP (Direct Labor)', debit: 80000 },
          { accountAr: 'مراقبة ت.ص.غ.م (أجور غير مباشرة)', accountEn: 'Overhead Control (Indirect Labor)', debit: 15000 },
          { accountAr: 'خسائر وقت ضائع غير طبيعي (مصروف فترة)', accountEn: 'Abnormal Idle Time Loss', debit: 5000 },
          { accountAr: 'مراقبة الأجور الصناعية', accountEn: 'Factory Payroll Control', credit: 100000 },
        ],
      },
    ],
    example: {
      titleAr: 'حساب التكلفة الأولية (Prime Cost) للدفعة (مثال تعليمي)',
      titleEn: 'Prime Cost & Conversion Cost Split (Educational)',
      scenarioAr: 'مواد مباشرة 140,000 ج.م، أجور مباشرة 80,000 ج.م، تكاليف صناعية غير مباشرة 45,000 ج.م:',
      scenarioEn: 'DM 140k, DL 80k, Overhead 45k:',
      rows: [
        { labelAr: 'التكلفة الأولية (140,000 + 80,000)', labelEn: 'Prime Cost (DM + DL)', valueAr: '220,000 ج.م', valueEn: '220,000 EGP' },
        { labelAr: 'تكلفة التحويل/التشكيل (80,000 + 45,000)', labelEn: 'Conversion Cost (DL + OH)', valueAr: '125,000 ج.م', valueEn: '125,000 EGP' },
        { labelAr: 'إجمالي التكلفة الصناعية (140 + 80 + 45)', labelEn: 'Total Manufacturing Cost', valueAr: '265,000 ج.م', valueEn: '265,000 EGP' },
      ],
      noteAr: 'الأجور المباشرة تدخل في كلٍ من التكلفة الأولية وتكلفة التحويل (لا تُجمع مرتين عند حساب الإجمالي).',
      noteEn: 'Direct labor sits in both Prime and Conversion costs (never double-counted).',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل والمركز المالي', statementEn: 'IS & BS', effectAr: 'الوقت الضائع غير الطبيعي يُعالج كمصروف فترة مباشرة بدلاً من تضخيم المخزون.', effectEn: 'Abnormal idle time hits profit immediately rather than inflating WIP.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تحميل رواتب مشرفي المصنع أو حراس الأمن مباشرة على منتج واحد.', mistakeEn: 'Charging supervisor or security wages directly to one product.', fixAr: 'إدراجهم ضمن التكاليف غير المباشرة وتوزيعهم بعدالة.', fixEn: 'Pool indirect support wages into overhead.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة ساعات العمل المدفوعة بالكشوف مع ساعات الإنتاج الفعلية وساعات التوقف.', en: 'Reconcile paid payroll hours to productive + logged idle hours.' },
    ],
    quiz: [
      {
        questionAr: 'ما مكونات «التكلفة الأولية» (Prime Cost) للمنتج؟',
        questionEn: 'What makes up Prime Cost?',
        optionsAr: ['المواد المباشرة + الأجور المباشرة', 'الأجور + ت.ص.غ.م', 'المصروفات الإدارية والبيعية', 'المواد غير المباشرة فقط'],
        optionsEn: ['Direct Materials + Direct Labor', 'Direct Labor + Overhead', 'Admin & Selling costs', 'Indirect materials only'],
        correctIndex: 0,
        explanationAr: 'التكلفة الأولية = المواد المباشرة + الأجور المباشرة (وإن وجدت خدمات مباشرة).',
        explanationEn: 'Prime Cost equals Direct Materials plus Direct Labor.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — عناصر تكلفة التصنيع', labelEn: 'IAS 2 — Cost of Conversion', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 7. تكلفة الإنتاج التام وتحت التشغيل
  {
    id: 'wip-finished-goods-cost-statement',
    categoryId: 'cost',
    titleAr: 'إعداد قائمة تكاليف الإنتاج التام وتحت التشغيل (COGM)',
    titleEn: 'Statement of Cost of Goods Manufactured (COGM)',
    summaryAr: 'بناء قائمة التكاليف الصناعية الكاملة من الخامات المستخدمة وحتى تكلفة الإنتاج التام خلال الفترة وتكلفة المبيعات الصناعية.',
    summaryEn: 'Preparing the full COGM schedule linking raw materials, WIP opening/ending, finished goods, and COGS.',
    keywords: ['تكلفة الإنتاج التام', 'إنتاج تحت التشغيل', 'COGM', 'قائمة التكاليف الصناعية', 'work in progress', 'finished goods'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 45,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['cost-of-goods-sold-calculation', 'job-order-costing-deep-dive', 'process-costing-equivalent-units'],
    definitionAr: 'قائمة تكاليف الإنتاج التام (COGM) هي جدول مالي صناعي يوضح إجمالي تكلفة المنتجات التي اكتمل تصنيعها وحُولت إلى مخزن الإنتاج التام خلال الفترة، وتربط حسابات المخزون الثلاثة (خامات، تحت التشغيل، إنتاج تام).',
    definitionEn: 'The COGM schedule summarizes total manufacturing costs of goods completed and transferred to Finished Goods during the period, bridging raw materials, WIP, and COGS.',
    objectiveAr: 'تزويد الإدارة بقيمة التكلفة الحقيقية لكل وحدة مصنعة قبل انتقالها إلى قائمة الدخل.',
    objectiveEn: 'Provide management accurate manufactured unit costs feeding the income statement.',
    whenToUseAr: 'شهرياً وسنوياً في جميع الشركات الصناعية.',
    whenToUseEn: 'Prepared every period across manufacturing entities.',
    requiredDocuments: [
      { ar: 'محاضر جرد أول وآخر المدة للخامات والإنتاج تحت التشغيل والإنتاج التام', en: 'Opening/ending counts of raw materials, WIP, and finished goods' },
    ],
    steps: [
      { ar: 'حساب الخامات المباشرة المستخدمة = أول + مشتريات − آخر.', en: 'Raw Materials Used = Open + Purchases − End.' },
      { ar: 'إضافة الأجور المباشرة وت.ص.غ.م لاستخراج إجمالي التكاليف الصناعية.', en: 'Add Direct Labor and Overhead for Total Manufacturing Costs.' },
      { ar: 'إضافة WIP أول المدة وطرح WIP آخر المدة = تكلفة الإنتاج التام (COGM).', en: 'Add Open WIP and subtract End WIP = COGM.' },
    ],
    journalEntries: [
      {
        titleAr: 'إقفال تكلفة الإنتاج التام المباع في تكلفة المبيعات الصناعية (355,000 ج.م)',
        titleEn: 'Recognizing industrial COGS upon sale of finished goods',
        noteAr: 'المدين: تكلفة البضاعة المباعة. الدائن: تخفيض مخزون الإنتاج التام.',
        noteEn: 'Debit COGS; Credit Finished Goods Inventory.',
        lines: [
          { accountAr: 'تكلفة البضاعة المباعة (صناعي)', accountEn: 'Cost of Goods Sold', debit: 355000 },
          { accountAr: 'مخزون الإنتاج التام', accountEn: 'Finished Goods Inventory', credit: 355000 },
        ],
      },
    ],
    example: {
      titleAr: 'قائمة COGM وCOGS الصناعية متكاملة (مثال تعليمي)',
      titleEn: 'Full Industrial COGM to COGS Schedule (Educational)',
      scenarioAr: 'خامات مستخدمة 180k + أجور مباشرة 100k + ت.ص.غ.م 70k | WIP أول 40k وآخر 30k | تام أول 55k وآخر 60k:',
      scenarioEn: 'DM used 180k + DL 100k + OH 70k | Open/End WIP 40k/30k | Open/End FG 55k/60k:',
      rows: [
        { labelAr: 'إجمالي التكاليف الصناعية المضافة', labelEn: 'Total Mfg. Costs Added', valueAr: '350,000 ج.م', valueEn: '350,000 EGP' },
        { labelAr: 'تكلفة الإنتاج التام COGM (350 + 40 − 30)', labelEn: 'Cost of Goods Manufactured', valueAr: '360,000 ج.م', valueEn: '360,000 EGP' },
        { labelAr: 'تكلفة الإنتاج التام المباع COGS (360 + 55 − 60)', labelEn: 'Industrial COGS', valueAr: '355,000 ج.م', valueEn: '355,000 EGP' },
      ],
      noteAr: 'يظهر في قائمة المركز المالي مخزون آخر المدة من الخامات + WIP (30k) + الإنتاج التام (60k).',
      noteEn: 'Balance sheet displays ending raw materials + WIP (30k) + Finished Goods (60k).',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي والدخل', statementEn: 'BS & IS', effectAr: 'تفصل المخزون الصناعي إلى 3 بنود وتضبط تكلفة المبيعات الفعلية.', effectEn: 'Breaks inventory into 3 classes and ties cleanly to COGS.' },
    ],
    commonMistakes: [
      { mistakeAr: 'نسيان تعديل التغير في WIP أو إدراج المصروفات الإدارية في COGM.', mistakeEn: 'Omitting WIP change or adding HQ admin costs to COGM.', fixAr: 'قصر القائمة على التكاليف الصناعية وتعديل WIP أول وآخر بدقة.', fixEn: 'Restrict COGM strictly to manufacturing costs plus WIP rollforward.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة أرصدة المخازن الثلاثة في القائمة مع محاضر الجرد الفعلية آخر السنة.', en: 'Tie all three inventory lines to signed physical count sheets.' },
    ],
    quiz: [
      {
        questionAr: 'إذا بلغ إجمالي التكاليف الصناعية 350,000 وWIP أول 40,000 وآخر 30,000، فما تكلفة الإنتاج التام؟',
        questionEn: 'Mfg. costs 350k, Open WIP 40k, End WIP 30k. COGM equals:',
        optionsAr: ['360,000 ج.م', '340,000 ج.م', '380,000 ج.م', '320,000 ج.م'],
        optionsEn: ['360,000 EGP', '340,000 EGP', '380,000 EGP', '320,000 EGP'],
        correctIndex: 0,
        explanationAr: '350,000 + 40,000 − 30,000 = 360,000 ج.م.',
        explanationEn: '350k + 40k − 30k = 360,000 EGP.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — عرض المخزون الصناعي', labelEn: 'IAS 2 — Manufacturing Inventories', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 8. تحليل الانحرافات الفعلية والمعيارية
  {
    id: 'standard-cost-variance-analysis',
    categoryId: 'cost',
    titleAr: 'تحليل الانحرافات الفعلية والمعيارية للمواد والأجور (سعر وكمية وكفاءة)',
    titleEn: 'Standard Cost Variance Analysis (Price, Quantity & Efficiency)',
    summaryAr: 'التفكيك الرياضي والعملي لانحراف المواد (انحراف سعر + انحراف كمية) وانحراف الأجور (انحراف معدل + انحراف كفاءة).',
    summaryEn: 'Breaking down material price/quantity variances and labor rate/efficiency variances with favorable vs. unfavorable interpretation.',
    keywords: ['تحليل الانحرافات', 'التكاليف المعيارية', 'انحراف السعر', 'انحراف الكمية', 'انحراف الكفاءة', 'variance analysis', 'standard costing'],
    level: 'advanced',
    readTimeMinutes: 8,
    popularityRank: 46,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['breakeven-variance-analysis', 'direct-materials-labor-costing', 'product-customer-profitability-analysis'],
    definitionAr: 'التكاليف المعيارية تحدد التكلفة المفترضة علمياً لكل وحدة قبل الإنتاج. وعند مقارنة الأداء الفعلي بالمعياري يظهر «انحراف» يُحلل إلى: انحراف سعر (مسؤولية المشتريات/الموارد البشرية) وانحراف كمية/كفاءة (مسؤولية الإنتاج والتشغيل).',
    definitionEn: 'Standard costing sets target unit costs ahead of production. Variances split into price/rate (procurement/HR responsibility) and quantity/efficiency (operations responsibility).',
    objectiveAr: 'توجيه المساءلة الإدارية للجهة الصحيحة بدلاً من الاكتفاء برقـم انحراف إجمالي غامض.',
    objectiveEn: 'Pinpoint operational accountability rather than reacting to raw aggregate variances.',
    whenToUseAr: 'شهرياً في المصانع والمطاعم المركزية التي تطبق موازنات معيارية أو وصفات BOM.',
    whenToUseEn: 'Monthly across factories and central kitchens using standard BOMs.',
    requiredDocuments: [
      { ar: 'بطاقة التكلفة المعيارية المعتمدة وتقارير الاستهلاك الفعلي وفواتير الشراء', en: 'Standard cost card, actual usage reports, and purchase invoices' },
    ],
    steps: [
      { ar: 'انحراف سعر المواد = (السعر الفعلي − السعر المعياري) × الكمية الفعلية.', en: 'Material Price Variance = (Actual Price − Std Price) × Actual Qty.' },
      { ar: 'انحراف كمية المواد = (الكمية الفعلية − الكمية المعيارية المسموحة) × السعر المعياري.', en: 'Material Qty Variance = (Actual Qty − Std Qty) × Std Price.' },
      { ar: 'تصنيف النتيجة: أقل من المعياري = مفضّل (F)، أعلى من المعياري = غير مفضّل (U).', en: 'Below standard = Favorable (F); above standard = Unfavorable (U).' },
    ],
    journalEntries: [
      {
        titleAr: 'إثبات شراء خامات معيارياً بوجود انحراف سعر غير مفضل (1,000 كجم)',
        titleEn: 'Recording raw material purchase with unfavorable price variance',
        noteAr: 'المدين: المخزون بالتكلفة المعيارية (20,000) + انحراف سعر غير مفضل (2,000). الدائن: المورد بالفعلي (22,000).',
        noteEn: 'Debit Inventory at standard and unfavorable variance; Credit AP at actual.',
        lines: [
          { accountAr: 'مخزون المواد الخام (بالمعياري)', accountEn: 'Raw Materials (Standard)', debit: 20000 },
          { accountAr: 'انحراف سعر مواد (غير مفضل)', accountEn: 'Material Price Variance (U)', debit: 2000 },
          { accountAr: 'الموردون (بالفعلي)', accountEn: 'Accounts Payable (Actual)', credit: 22000 },
        ],
      },
    ],
    example: {
      titleAr: 'تحليل انحراف مواد خام متكامل (مثال تعليمي)',
      titleEn: 'Complete Material Variance Decomposition (Educational)',
      scenarioAr: 'المعياري المسموح للإنتاج 950 كجم × 20 ج.م (= 19,000) | الفعلي المستهلك والمشترى 1,000 كجم × 22 ج.م (= 22,000):',
      scenarioEn: 'Standard allowed: 950 kg @ 20 EGP (19k) | Actual used & bought: 1,000 kg @ 22 EGP (22k):',
      rows: [
        { labelAr: 'انحراف السعر ((22 − 20) × 1,000)', labelEn: 'Price Variance', valueAr: '2,000 ج.م (غير مفضل)', valueEn: '2,000 EGP (U)' },
        { labelAr: 'انحراف الكمية ((1,000 − 950) × 20)', labelEn: 'Quantity Variance', valueAr: '1,000 ج.م (غير مفضل)', valueEn: '1,000 EGP (U)' },
        { labelAr: 'إجمالي الانحراف (22,000 − 19,000)', labelEn: 'Total Variance', valueAr: '3,000 ج.م (غير مفضل)', valueEn: '3,000 EGP (U)' },
      ],
      noteAr: 'إجمالي الانحراف = 2,000 + 1,000 = 3,000 ج.م (تحقق رياضي دقيق).',
      noteEn: 'Check: 2,000 (U) + 1,000 (U) = 3,000 (U).',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'تُقفل الانحرافات غير الجوهرية في تكلفة المبيعات في نهاية الفترة.', effectEn: 'Immaterial variances close directly to COGS.' },
    ],
    commonMistakes: [
      { mistakeAr: 'شراء خامات رخيصة رديئة تحقق انحراف سعر مفضلاً لكنها تسبب هالكاً كبيراً وانحراف كمية ضخماً.', mistakeEn: 'Chasing favorable price variance with poor quality that spikes waste.', fixAr: 'تحليل انحراف السعر والكمية معاً لتقييم الكفاءة الكلية.', fixEn: 'Evaluate price and usage variances together.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة تحديث التكاليف المعيارية عند تغير أسعار السوق بشكل دائم.', en: 'Update standard costs when market prices shift structurally.' },
    ],
    quiz: [
      {
        questionAr: 'من هو القسم الأكثر مسؤولية عادةً عن «انحراف كمية وكفاءة استخدام الخامات»؟',
        questionEn: 'Which department is typically accountable for material quantity variance?',
        optionsAr: ['إدارة الإنتاج والتشغيل', 'قسم العلاقات العامة', 'إدارة التسويق', 'شؤون المساهمين'],
        optionsEn: ['Production & Operations', 'Public Relations', 'Marketing', 'Shareholder Relations'],
        correctIndex: 0,
        explanationAr: 'إدارة الإنتاج تتحكم في معدلات الهالك وكفاءة تشغيل الماكينات.',
        explanationEn: 'Production controls waste, scrap, and material utilization efficiency.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — التكاليف المعيارية', labelEn: 'IAS 2 — Standard Cost Method', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 9. تكلفة الخدمات غير الصناعية
  {
    id: 'service-sector-cost-accounting',
    categoryId: 'cost',
    titleAr: 'محاسبة تكاليف الخدمات غير الصناعية (الاستشارات، الصحة، البرمجة، النقل)',
    titleEn: 'Service Sector Cost Accounting (Advisory, Tech, Healthcare, Logistics)',
    summaryAr: 'كيف تقيس المنشآت الخدمية تكلفة الساعة القابلة للفوترة وتكلفة العقد دون وجود مخزون سلعي أو خط تصنيع.',
    summaryEn: 'Measuring billable-hour costs, contract margins, and capacity utilization in service businesses with no physical goods.',
    keywords: ['تكلفة الخدمات', 'الشركات الخدمية', 'الساعة القابلة للفوترة', 'تكلفة العقد', 'service costing', 'billable hour', 'time tracking'],
    level: 'intermediate',
    readTimeMinutes: 6,
    popularityRank: 47,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['commercial-service-retail-accounting', 'healthcare-clinics-pharmacy-accounting', 'product-customer-profitability-analysis'],
    definitionAr: 'تركز محاسبة تكاليف الخدمات على «الزمن والموارد البشرية» بدلاً من المواد الخام؛ حيث تُقاس تكلفة الخدمة أو العقد بضرب ساعات العمل المسجلة (Timesheets) في معدل تكلفة الساعة الشامل (راتب + تأمينات + نصيب من المصروفات العامة غير المباشرة) مضافاً إليها المصروفات المباشرة الخاصة بالعميل.',
    definitionEn: 'Service costing revolves around labor hours rather than raw materials: contract cost equals tracked billable hours × fully loaded hourly rate (salary + benefits + allocated overhead) plus direct reimbursables.',
    objectiveAr: 'تسعير العقود الخدمية بواقعية ومنع قبول مشاريع تستنزف فريق العمل بخسارة مخفية.',
    objectiveEn: 'Price service engagements profitably and prevent unbilled scope creep.',
    whenToUseAr: 'في مكاتب المحاسبة والاستشارات، شركات البرمجة والتسويق، العيادات، شركات الشحن والسياحة.',
    whenToUseEn: 'Used in consultancies, IT agencies, clinics, logistics, and hospitality.',
    requiredDocuments: [
      { ar: 'سجلات تتبع الساعات (Timesheets) حسب كل مشروع أو عميل', en: 'Per-project/client timesheets' },
      { ar: 'ميزانية تكاليف الفريق والمصروفات غير المباشرة القابلة للتحميل', en: 'Team payroll and indirect overhead budget' },
    ],
    steps: [
      { ar: 'حساب الساعات المتاحة للفوترة سنوياً/شهرياً لكل تخصص.', en: 'Determine realistic billable hours per employee/role.' },
      { ar: 'استخراج معدل تكلفة الساعة الشامل (مباشر + نصيب من غير المباشر).', en: 'Compute fully loaded hourly cost rate.' },
      { ar: 'مقارنة إيراد العقد الفعلي بتكلفته الكاملة لقياس الربحية ومعدل استغلال الطاقة.', en: 'Compare engagement revenue vs. full cost and utilization %.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد تحميل تكلفة ساعات استشارية مباشرة على عقد العميل #12 (32,000 ج.م)',
        titleEn: 'Charging direct consulting hours to Client Engagement #12',
        noteAr: 'المدين: تكلفة أداء الخدمات (عقد #12). الدائن: مراقبة رواتب وموارد فريق الاستشارات.',
        noteEn: 'Debit Cost of Services Rendered; Credit Payroll/Time Cost Pool.',
        lines: [
          { accountAr: 'تكلفة خدمات استشارية [عقد #12]', accountEn: 'Cost of Services [Contract #12]', debit: 32000 },
          { accountAr: 'مراقبة أجور وتكاليف فريق العمل', accountEn: 'Team Labor Cost Control', credit: 32000 },
        ],
      },
    ],
    example: {
      titleAr: 'حساب تكلفة ساعة استشاري وربحية عقد (مثال تعليمي)',
      titleEn: 'Loaded Hourly Rate & Engagement Profit (Educational)',
      scenarioAr: 'تكلفة مستشار شهرية شاملة 40,000 ج.م | ساعات قابلة للفوترة شهرياً 125 ساعة | عقد عميل استغرق 100 ساعة مقابل 55,000 ج.م:',
      scenarioEn: 'Loaded consultant cost 40,000 EGP/mo | 125 billable hrs/mo | Contract used 100 hrs billed at 55,000 EGP:',
      rows: [
        { labelAr: 'تكلفة الساعة الشاملة (40,000 ÷ 125)', labelEn: 'Loaded cost per hour', valueAr: '320 ج.م / ساعة', valueEn: '320 EGP / hr' },
        { labelAr: 'تكلفة العقد (100 × 320)', labelEn: 'Contract full cost', valueAr: '32,000 ج.م', valueEn: '32,000 EGP' },
        { labelAr: 'هامش ربح العقد (55,000 − 32,000)', labelEn: 'Contract margin', valueAr: '23,000 ج.م (41.8%)', valueEn: '23,000 EGP (41.8%)' },
      ],
      noteAr: 'نسبة الاستغلال الفعلية هي المحدد الأكبر لربحية شركات الخدمات.',
      noteEn: 'Utilization rate is the primary lever of profitability in service firms.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'تظهر تكلفة الخدمات المؤداة مباشرة مقابل إيرادات الخدمات دون بند COGS سلعي.', effectEn: 'Shows Cost of Services directly against Service Revenue.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تسعير الساعة بناءً على الراتب الأساسي فقط وتجاهل الإجازات والتأمينات والإيجار والأجهزة.', mistakeEn: 'Pricing solely off net salary ignoring benefits, non-billable time, and overhead.', fixAr: 'الاعتماد دائماً على معدل تكلفة الساعة الشامل مقسوماً على الساعات القابلة للفوترة فعلياً.', fixEn: 'Use fully loaded cost divided by realistic billable hours.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة دقة إدخال الساعات الأسبوعية ومقارنة الطاقة الفائضة بالمبيعات.', en: 'Review weekly timesheet compliance and idle capacity ratios.' },
    ],
    quiz: [
      {
        questionAr: 'ما الأداة الأساسية لقياس تكلفة العقد الواحد داخل شركة استشارات أو برمجة؟',
        questionEn: 'What is the core tracking tool for measuring project cost in a service firm?',
        optionsAr: ['سجلات تتبع الساعات (Timesheets) ومعدل تكلفة الساعة الشامل', 'محاضر جرد المخازن السلعية', 'فواتير الشحن البحري', 'بطاقات الخامات الثقيلة'],
        optionsEn: ['Timesheets & fully loaded hourly rate', 'Physical inventory counts', 'Ocean bills of lading', 'Heavy raw material cards'],
        correctIndex: 0,
        explanationAr: 'الزمن البشري هو مورد التكلفة الرئيسي في الشركات الخدمية.',
        explanationEn: 'Human hours represent the core cost driver in service businesses.',
      },
    ],
    references: [
      { labelAr: 'معيار IFRS 15 — الإيراد من عقود الخدمات', labelEn: 'IFRS 15 — Service Contracts', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 10. تحليل ربحية المنتجات والعملاء
  {
    id: 'product-customer-profitability-analysis',
    categoryId: 'cost',
    titleAr: 'تحليل ربحية المنتجات والعملاء (Customer & Product Profitability)',
    titleEn: 'Product & Customer Profitability Analysis (Net Margin Waterfall)',
    summaryAr: 'اكتشاف المنتجات والعملاء الأعلى ربحاً فعلياً بعد خصم تكاليف الخدمة والشحن والخصومات ومرتجعات كل عميل.',
    summaryEn: 'Uncovering true net profitability per SKU and customer after discounts, returns, delivery, and servicing costs.',
    keywords: ['ربحية المنتجات', 'ربحية العملاء', 'هامش المساهمة', 'تكلفة خدمة العميل', 'product profitability', 'customer profitability', 'margin waterfall'],
    level: 'advanced',
    readTimeMinutes: 7,
    popularityRank: 48,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['breakeven-variance-analysis', 'cost-center-chart-design', 'fixed-variable-mixed-costs'],
    relatedTools: [
      { id: 'breakeven', labelAr: 'حاسبة نقطة التعادل', labelEn: 'Break-Even Calculator' },
    ],
    definitionAr: 'لا يعني أن العميل ذو المبيعات الأعلى هو الأكثر ربحية؛ فتحليل ربحية العملاء والمنتجات يتتبع هامش كل عميل أو منتج بعد طرح الخصومات، المرتجعات، تكلفة الشحن المتكرر، خدمة ما بعد البيع، وتكلفة تمويل فترات الائتمان الطويلة.',
    definitionEn: 'Highest-revenue customers are not always the most profitable. Customer/product profitability deducts discounts, returns, custom shipping, support, and credit-term costs to find true net contribution.',
    objectiveAr: 'توجيه جهود المبيعات والموازنة نحو المنتجات والعملاء ذوي الربحية الحقيقية وإعادة تسعير الحسابات المستنزفة.',
    objectiveEn: 'Focus sales resources on truly profitable segments and reprice draining accounts.',
    whenToUseAr: 'ربع سنوياً وسنوياً عند مراجعة خطط التسعير أو منح الخصومات لكبار العملاء.',
    whenToUseEn: 'Quarterly/annually when reviewing pricing tiers and key account rebates.',
    requiredDocuments: [
      { ar: 'تقارير المبيعات والمرتجعات والخصومات وتكلفة المبيعات لكل عميل وصنف', en: 'Per-customer/SKU sales, discounts, returns, and COGS' },
      { ar: 'بيانات تكاليف الشحن والدعم الفني ومتوسط فترة التحصيل لكل عميل', en: 'Delivery frequency, support tickets, and DSO per client' },
    ],
    steps: [
      { ar: 'بدء إجمالي المبيعات وطرح الخصومات والمرتجعات للوصول لصافي الإيراد.', en: 'Start with gross sales minus discounts and returns = Net Revenue.' },
      { ar: 'طرح تكلفة البضاعة المباعة لاستخراج مجمل الربح.', en: 'Subtract COGS to obtain Gross Profit.' },
      { ar: 'طرح تكاليف الخدمة المباشرة (توصيل، عمولات، دعم، تمويل الائتمان) لقياس صافي هامش المساهمة.', en: 'Deduct cost-to-serve (freight, support, commissions) for true Net Margin.' },
    ],
    journalEntries: [
      {
        titleAr: 'ملاحظة: تحليل إداري استراتيجي يعتمد على البيانات التحليلية (مثال إثبات عمولة مبيعات خاصة لعميل)',
        titleEn: 'Note: Analytical reporting tool (sample direct customer commission)',
        noteAr: 'الربط بالعميل/المنتج يتم عبر الأبعاد التحليلية في ERP ولا ينشئ قيوداً مزدوجة.',
        noteEn: 'Margin analysis uses ERP dimensions without duplicate ledger entries.',
        lines: [
          { accountAr: 'مصروف عمولات بيع وتوزيع [عميل: أ]', accountEn: 'Sales Commission Expense [Client A]', debit: 12000 },
          { accountAr: 'عمولات مستحقة / النقدية', accountEn: 'Accrued Commissions / Cash', credit: 12000 },
        ],
      },
    ],
    example: {
      titleAr: 'مقارنة عميل كبير المبيعات بعميل أصغر (مثال تعليمي)',
      titleEn: 'High-Volume vs. Profitable Customer Comparison (Educational)',
      scenarioAr: 'العميل (أ) مبيعاته 500,000 ج.م لكن خصوماته وشحنه ومرتجعاته مرتفعة، مقابل العميل (ب) مبيعاته 300,000 ج.م:',
      scenarioEn: 'Client A (500k sales, heavy servicing/discounts) vs. Client B (300k sales, lean servicing):',
      rows: [
        { labelAr: 'العميل (أ): 500k − 80k خصم − 320k تكلفة − 75k شحن ودعم', labelEn: 'Client A Net Contribution', valueAr: '25,000 ج.م (5%)', valueEn: '25,000 EGP (5%)' },
        { labelAr: 'العميل (ب): 300k − 15k خصم − 190k تكلفة − 20k شحن ودعم', labelEn: 'Client B Net Contribution', valueAr: '75,000 ج.م (25%)', valueEn: '75,000 EGP (25%)' },
      ],
      noteAr: 'رغم أن العميل (ب) أقل مبيعات بنسبة 40%، إلا أنه يحقق 3 أضعاف صافي مساهمة العميل (أ).',
      noteEn: 'Client B delivers 3× the net profit contribution on 40% lower revenue.',
    },
    financialStatementsImpact: [
      { statementAr: 'تقارير الإدارة الاستراتيجية', statementEn: 'Executive Analytics', effectAr: 'تحسن المزيج البيعي وتضاعف صافي الربح دون زيادة رأس المال العامل.', effectEn: 'Optimizes sales mix and lifts net margin sustainably.' },
    ],
    commonMistakes: [
      { mistakeAr: 'مكافأة مندوبي المبيعات على إجمالي قيمة الفواتير فقط دون ربط العمولة بهامش الربح والتحصيل.', mistakeEn: 'Paying commissions on top-line sales alone without margin/collection gates.', fixAr: 'ربط الحوافز بصافي المساهمة الفعلية المحصلة.', fixEn: 'Tie incentives to realized net contribution margin.' },
    ],
    auditChecklist: [
      { ar: 'التأكد من تطابق مجموع تقارير ربحية المنتجات مع إجمالي قائمة الدخل المعتمدة.', en: 'Reconcile total product profitability sheet to audited income statement.' },
    ],
    quiz: [
      {
        questionAr: 'لماذا قد يكون العميل ذو المبيعات الأكبر أقل ربحية من عميل أصغر؟',
        questionEn: 'Why can a top-revenue customer be less profitable than a smaller customer?',
        optionsAr: [
          'بسبب ارتفاع الخصومات والمرتجعات وتكاليف التوصيل والدعم الخاصة به',
          'لأن المبيعات النقدية تحقق خسارة دائماً',
          'لأن صافي الربح لا يتأثر بالخصومات',
          'بسبب حجم شعار الشركة',
        ],
        optionsEn: [
          'Due to excessive discounts, returns, urgent shipping, and high cost-to-serve',
          'Cash sales always lose money',
          'Discounts never impact profit',
          'Irrelevant factors',
        ],
        correctIndex: 0,
        explanationAr: 'تكاليف خدمة العميل والخصومات قد تلتهم معظم مجمل الربح.',
        explanationEn: 'Heavy discounts and high servicing costs erode gross margin.',
      },
    ],
    references: [
      { labelAr: 'حاسبة نقطة التعادل في إيليجا', labelEn: 'ELIJAH Break-Even Calculator' },
    ],
  },
];
