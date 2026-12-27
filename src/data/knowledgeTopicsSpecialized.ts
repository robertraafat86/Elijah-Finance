import { KnowledgeTopic } from './knowledgeBankTypes';

const TAX_REVIEW_NOTICE = {
  ar: 'تنبيه رسمي مهم: هذه المادة تعليمية لتوضيح المعالجة المحاسبية والإطار العام فقط. قد تتغير النسب الضريبية أو الحدود أو مواعيد الإقرارات بقرارات تشريعية وتنفيذية. يُرجى مراجعة مصلحة الضرائب المصرية أو المصادر الرسمية السارية قبل أي إقرار أو قرار ملزم.',
  en: 'Important official notice: This guide is educational and illustrates general accounting treatment only. Tax rates, thresholds, and filing deadlines change via legislative decrees. Verify current official Egyptian Tax Authority publications before filing or acting.',
};

const STANDARDS_NOTICE = {
  ar: 'تنبيه حقوق نشر ونطاق مهني: هذا ملخص تعليمي مبسط ولا يُعد بديلاً عن النص الرسمي للمعايير المحمية بحقوق النشر الصادرة عن مؤسسة IFRS أو المعايير المصرية المعتمدة.',
  en: 'Copyright & scope notice: This is an educational summary, not a substitute for the official copyrighted standards issued by the IFRS Foundation or official Egyptian Accounting Standards.',
};

export const SPECIALIZED_KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  // ===================== 4. SECTOR ACCOUNTING =====================
  {
    id: 'commercial-service-retail-accounting',
    categoryId: 'sector',
    titleAr: 'المحاسبة التجارية والخدمية والمخازن وتجارة الجملة والتجزئة',
    titleEn: 'Commercial, Service, Wholesale, Retail & Warehouse Accounting',
    summaryAr: 'الفروق التشغيلية بين الشركات التجارية والخدمية، وإدارة فروع التجزئة ونقاط البيع والجرد الدوري لمخازن الجملة.',
    summaryEn: 'Operational differences between trading and service firms, retail POS reconciliation, and wholesale warehouse control.',
    keywords: ['المحاسبة التجارية', 'الشركات الخدمية', 'الجملة والتجزئة', 'المخازن', 'نقاط البيع', 'retail', 'wholesale', 'service accounting', 'commercial', 'pos'],
    level: 'beginner',
    readTimeMinutes: 7,
    popularityRank: 10,
    updatedAt: '2026-12-27',
    existingPageLinks: [
      { path: '/inventory', labelAr: 'صفحة جرد وتقييم المخزون', labelEn: 'Inventory Valuation Page' },
    ],
    relatedTopicIds: ['suppliers-purchases-sales', 'inventory-valuation-methods', 'cash-treasury-management'],
    definitionAr: 'تركز المحاسبة التجارية (جملة وتجزئة) على دورة شراء وبيع البضاعة ومراقبة المخزون وتكلفة البضاعة المباعة. أما الشركات الخدمية فلا تملك مخزوناً سلعياً رئيسياً بل تركز على قياس إيرادات العقود والخدمات وتكلفة فريق العمل وساعات الإنجاز.',
    definitionEn: 'Commercial (wholesale/retail) accounting focuses on merchandise purchase-sales cycles, inventory control, and COGS. Service firms carry minimal inventory, focusing on contract revenues, staff costs, and billable delivery.',
    objectiveAr: 'ضبط إيرادات كل فرع أو خدمة ومراقبة معدلات دوران المخزون وتدفقات السيولة اليومية.',
    objectiveEn: 'Control branch/service revenues, monitor inventory turnover, and track daily cash flows.',
    whenToUseAr: 'في المتاجر، السوبرماركت، موزعي الجملة، المخازن اللوجستية، مكاتب الاستشارات والتسويق والبرمجة.',
    whenToUseEn: 'Used in retail stores, wholesalers, warehouses, consultancies, agencies, and service companies.',
    requiredDocuments: [
      { ar: 'تقارير إغلاق الورديات (Z-Reports) ومطابقات ماكينات الدفع الإلكتروني POS', en: 'Daily POS Z-Reports and card settlement slips' },
      { ar: 'أذون التحويل بين الفروع والمخازن وعقود تقديم الخدمات', en: 'Inter-branch transfer slips and service contracts' },
    ],
    steps: [
      { ar: 'فصل مبيعات النقدي والبطاقات البنكية والتحويلات ومبيعات شركات التوصيل يومياً.', en: 'Segregate cash, card, transfer, and delivery-app sales daily.' },
      { ar: 'مطابقة عمولات بوابات الدفع مع الإيداع الفعلي بالبنك.', en: 'Reconcile gateway commissions against actual bank settlements.' },
      { ar: 'للشركات الخدمية: تخصيص مركز تكلفة لكل عقد أو عميل لمعرفة هامش الربح الحقيقي.', en: 'For service firms: assign cost centers per contract or client to measure margin.' },
    ],
    journalEntries: [
      {
        titleAr: 'إقفال مبيعات نقاط بيع (POS) بعمولة تحصيل 200 ج.م على مبيعات 20,000 ج.م',
        titleEn: 'Daily POS sales settlement (20,000 EGP gross, 200 EGP fee)',
        lines: [
          { accountAr: 'النقدية بالبنك (الصافي المحصل)', accountEn: 'Cash at Bank (Net)', debit: 19800 },
          { accountAr: 'مصروف عمولات تحصيل بطاقات', accountEn: 'Card Processing Fees', debit: 200 },
          { accountAr: 'إيرادات المبيعات (قبل الضريبة)', accountEn: 'Sales Revenue (Pre-tax)', credit: 20000 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'في التجارية يظهر مجمل الربح بعد COGS، وفي الخدمية تظهر مباشرة إيرادات الخدمات وتكاليف أدائها.', effectEn: 'Trading reports gross profit after COGS; service reports revenue minus direct service cost.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تسجيل الصافي المودع بالبنك من ماكينة POS كإيراد وإهمال قيد العمولة.', mistakeEn: 'Recording net POS bank deposit as revenue and hiding card fees.', fixAr: 'إثبات إجمالي المبيعات كإيراد والعمولة كمصروف مستقل لضمان تطابق المبيعات.', fixEn: 'Record gross revenue and separate processing fees.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة تقارير Z-Report مع كشف البنك والجرد النقدي يومياً.', en: 'Match Z-Reports with bank credits and cash drawer counts daily.' },
    ],
    quiz: [
      {
        questionAr: 'عند بيع بضاعة بـ 20,000 ج.م عبر بطاقة بنكية وخصم عمولة 200 ج.م، ما قيمة الإيراد الذي يُسجل؟',
        questionEn: 'When selling 20,000 EGP by card with a 200 EGP fee, how much revenue is recorded?',
        optionsAr: ['20,000 ج.م (والعمولة كمصروف)', '19,800 ج.م فقط', '20,200 ج.م', '19,600 ج.م'],
        optionsEn: ['20,000 EGP (with 200 EGP as expense)', '19,800 EGP only', '20,200 EGP', '19,600 EGP'],
        correctIndex: 0,
        explanationAr: 'يُسجل إجمالي المبيعات كإيراد وتُثبت عمولة الدفع كمصروف مستقل.',
        explanationEn: 'Gross sales equal revenue; payment fees are recorded separately as expenses.',
      },
    ],
    references: [
      { labelAr: 'معيار IFRS 15 و IAS 2 — موقع IFRS', labelEn: 'IFRS 15 & IAS 2 — IFRS Foundation', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },
  {
    id: 'construction-accounting-guide',
    categoryId: 'sector',
    titleAr: 'محاسبة المقاولات والإنشاءات والمستخلصات ونسب الإنجاز',
    titleEn: 'Construction Accounting, Progress Billings & Percentage of Completion',
    summaryAr: 'إدارة مراكز تكلفة المشاريع، مستخلصات العملاء ومقاولي الباطن، الدفعات المقدمة، واستقطاع ضمان الأعمال.',
    summaryEn: 'Managing project cost centers, client/subcontractor progress billings, advance payments, and retentions.',
    keywords: ['محاسبة المقاولات', 'الإنشاءات', 'المستخلصات', 'مقاولي الباطن', 'ضمان الأعمال', 'نسبة الإنجاز', 'construction accounting', 'progress billing', 'retention'],
    level: 'advanced',
    readTimeMinutes: 9,
    popularityRank: 2,
    updatedAt: '2026-12-27',
    existingPageLinks: [
      { path: '/construction-accounting', labelAr: 'فتح صفحة محاسبة المقاولات الكاملة', labelEn: 'Open Full Construction Accounting Page' },
    ],
    relatedTopicIds: ['cost-elements-centers', 'job-order-and-process-costing', 'egyptian-vs-ifrs-standards'],
    definitionAr: 'تُعالج عقود المقاولات طويلة الأجل بتجميع تكاليف كل مشروع كمركز تكلفة مستقل (مواد، أجور، معدات، مقاولي باطن)، والاعتراف بالإيراد وفق التقدم نحو الوفاء بالالتزام (نسبة الإنجاز) طبقاً لمعيار IFRS 15 / EAS 48 مع معالجة المستخلصات والدفعات المقدمة واستقطاع ضمان الأعمال.',
    definitionEn: 'Long-term construction contracts track costs per project cost center (materials, labor, equipment, subcontractors) and recognize revenue over time based on progress toward completion under IFRS 15 / EAS 48, handling billings, advances, and retentions.',
    objectiveAr: 'قياس الربحية الحقيقية لكل مشروع أثناء التنفيذ وضبط مستحقات مقاولي الباطن وضمانات الاستلام.',
    objectiveEn: 'Measure true project margin during execution and control subcontractor obligations and retentions.',
    whenToUseAr: 'في شركات المقاولات العامة والإنشاءات والتشطيبات والبنية التحتية والتطوير العقاري.',
    whenToUseEn: 'Used in general contracting, civil engineering, finishing, and real estate development firms.',
    requiredDocuments: [
      { ar: 'العقد وجداول الكميات (BOQ) وخطابات الضمان البنكية', en: 'Contract, Bill of Quantities (BOQ), and bank guarantee letters' },
      { ar: 'مستخلصات الأعمال المعتمدة هندسياً للعملاء ولمقاولي الباطن', en: 'Engineer-certified progress billings (client & subcontractor)' },
    ],
    steps: [
      { ar: 'فتح حساب/مركز تكلفة مستقل لكل مشروع وتحميله بكافة التكاليف المباشرة.', en: 'Open a separate project cost center capturing all direct costs.' },
      { ar: 'إثبات الدفعة المقدمة كالتزام يُستنزل تدريجياً مع كل مستخلص.', en: 'Record client advance as a liability amortized across progress billings.' },
      { ar: 'إثبات استقطاع تأمين/ضمان الأعمال في حساب أصل مستقل لحين الاستلام الابتدائي أو النهائي.', en: 'Segregate retention receivable until practical/final handover.' },
    ],
    journalEntries: [
      {
        titleAr: 'إصدار مستخلص عميل معتمد بقيمة 500,000 ج.م (حجز ضمان 5% = 25,000 واستنزال دفعة مقدمة 10% = 50,000)',
        titleEn: 'Certified client progress billing (500,000 EGP gross; 5% retention, 10% advance recovery)',
        noteAr: 'مثال تعليمي قبل الضرائب والاستقطاعات الضريبية، بافتراض تطابق الأعمال المعتمدة مع نسبة الإنجاز المعترف بها.',
        noteEn: 'Educational pre-tax illustration assuming certified billing aligns with progress recognized under IFRS 15 / EAS 48.',
        lines: [
          { accountAr: 'العملاء — مستخلصات مستحقة (الصافي)', accountEn: 'Contract Receivables (Net)', debit: 425000 },
          { accountAr: 'تأمين ضمان أعمال لدى الغير (5%)', accountEn: 'Retention Receivable (5%)', debit: 25000 },
          { accountAr: 'دفعات مقدمة من العملاء (استنزال 10%)', accountEn: 'Contract Advances (10% Recovery)', debit: 50000 },
          { accountAr: 'إيرادات مستخلصات / أعمال منفذة', accountEn: 'Contract Revenue / Progress Billings', credit: 500000 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'تظهر تأمينات ضمان الأعمال وأصول العقود بالأصول والدفعات المقدمة بالالتزامات.', effectEn: 'Retentions/contract assets appear in assets; advances in liabilities.' },
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'يعترف بالإيراد والتكلفة على مدار فترة التنفيذ طبقاً لنسبة الإنجاز.', effectEn: 'Revenue and costs are recognized over time per progress.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تسجيل الدفعة المقدمة من العميل كإيراد فوري عند استلامها.', mistakeEn: 'Recognizing a customer advance payment immediately as revenue.', fixAr: 'إثباتها كالتزام تعاقدي يُستنزل عند اعتماد الأعمال المنفذة.', fixEn: 'Defer as a contract liability until work is certified.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة تطابق التكاليف الفعلية مع الموازنة التقديرية للمشروع (Cost to Complete).', en: 'Compare actual costs against budgeted cost-to-complete.' },
    ],
    quiz: [
      {
        questionAr: 'ما التصنيف المحاسبي السليم لمبلغ «تأمين ضمان الأعمال المحتجز لدى العميل»؟',
        questionEn: 'How is retention money held by a construction client classified?',
        optionsAr: [
          'أصل (تأمين ضمان أعمال لدى الغير)',
          'مصروف تشغيلي',
          'إيراد مؤجل',
          'قرض بنكي',
        ],
        optionsEn: [
          'Asset (Retention Receivable)',
          'Operating expense',
          'Deferred revenue',
          'Bank loan',
        ],
        correctIndex: 0,
        explanationAr: 'الضمان المحتجز حق مالي للمقاول يُحصل بعد انتهاء فترة الضمان أو التسليم.',
        explanationEn: 'Retention receivable represents a contractual right to cash upon handover/warranty release.',
      },
    ],
    references: [
      { labelAr: 'معيار IFRS 15 — الإيراد من العقود مع العملاء', labelEn: 'IFRS 15 — Revenue from Contracts', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },
  {
    id: 'healthcare-clinics-pharmacy-accounting',
    categoryId: 'sector',
    titleAr: 'المحاسبة الطبية والمستشفيات والعيادات والمعامل والصيدليات',
    titleEn: 'Hospital, Clinic, Diagnostic Lab & Pharmacy Accounting',
    summaryAr: 'إدارة إيرادات الأقسام الطبية ونسب الأطباء ومطالبات شركات التأمين، ورقابة المخزون الدوائي وتواريخ الصلاحية.',
    summaryEn: 'Medical department revenues, physician fee-shares, insurance claims, and pharmacy expiry-tracked inventory.',
    keywords: ['محاسبة المستشفيات', 'العيادات', 'المعامل', 'الصيدليات', 'التأمين الطبي', 'أتعاب الأطباء', 'hospital accounting', 'clinic', 'lab', 'pharmacy'],
    level: 'intermediate',
    readTimeMinutes: 8,
    popularityRank: 3,
    updatedAt: '2026-12-27',
    existingPageLinks: [
      { path: '/hospital-accounting', labelAr: 'فتح نظام وتقارير محاسبة المستشفيات', labelEn: 'Open Hospital Accounting Workspace' },
    ],
    relatedTopicIds: ['inventory-valuation-methods', 'cost-elements-centers', 'receivables-bad-debts'],
    definitionAr: 'تتميز المنشآت الصحية بتعدد مصادر الإيراد (نقدي، شركات تأمين، تعاقدات شركات)، ووجود مستحقات متغيرة للأطباء الاستشاريين، بالإضافة إلى حساسية مخزون الأدوية والمستلزمات الطبية لتواريخ الصلاحية وشروط الحفظ.',
    definitionEn: 'Healthcare entities combine multi-payer revenues (self-pay, insurance, corporate), variable physician fee-splits, and expiry-sensitive medication and surgical supply inventories.',
    objectiveAr: 'ضبط الفوترة الطبية، متابعة مرفوضات ومطالبات التأمين، وحساب تكلفة المريض والقسم والحد من هالك الصلاحية.',
    objectiveEn: 'Ensure billing integrity, track insurance claims/rejections, compute departmental costs, and curb expiry loss.',
    whenToUseAr: 'في المستشفيات الخاصة، المراكز الطبية، العيادات التخصصية، معامل التحاليل والأشعة، والصيدليات.',
    whenToUseEn: 'Used in hospitals, medical centers, clinics, diagnostic labs, and pharmacies.',
    requiredDocuments: [
      { ar: 'فواتير المرضى ونماذج موافقات شركات التأمين الطبي', en: 'Patient bills and insurance pre-authorization approvals' },
      { ar: 'كشوف نسب وأتعاب الأطباء وسجل تواريخ صلاحية الأدوية والمستلزمات', en: 'Doctor fee-share schedules and FEFO medication expiry logs' },
    ],
    steps: [
      { ar: 'فصل إيرادات الأقسام (كشف، عمليات، تحاليل، أشعة، صيدلية) في مراكز تكلفة مستقلة.', en: 'Segment revenues by department (OPD, OR, lab, radiology, pharmacy).' },
      { ar: 'إثبات مطالبات شركات التأمين في حساب ذمم مستقلة مع مخصص للمرفوضات المحتملة.', en: 'Track insurance receivables separately with an allowance for potential rejections.' },
      { ar: 'تطبيق قاعدة ما تنتهي صلاحيته أولاً يُصرف أولاً (FEFO) داخل الصيدلية والمخزن الطبي.', en: 'Enforce First-Expired, First-Out (FEFO) dispensing in pharmacies.' },
    ],
    journalEntries: [
      {
        titleAr: 'إثبات فاتورة خدمة طبية بالتأمين الطبي (10,000 ج.م) ومستحق الطبيب (3,000 ج.م)',
        titleEn: 'Insurance-covered medical service & doctor fee accrual',
        lines: [
          { accountAr: 'ذمم شركات التأمين الطبي', accountEn: 'Insurance Claims Receivable', debit: 10000 },
          { accountAr: 'إيرادات الخدمات الطبية', accountEn: 'Medical Services Revenue', credit: 10000 },
        ],
      },
      {
        titleAr: 'إثبات مستحق أتعاب الطبيب عن الحالة',
        titleEn: 'Accruing physician share payable',
        lines: [
          { accountAr: 'تكلفة أتعاب الأطباء', accountEn: 'Physician Fees Expense', debit: 3000 },
          { accountAr: 'أطباء استشاريون (أرصدة دائنة)', accountEn: 'Physicians Payable', credit: 3000 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'تظهر هوامش ربحية كل قسم بعد فصل أتعاب الأطباء والمستلزمات.', effectEn: 'Shows departmental contribution after doctor shares and consumables.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'تشمل مطالبات التأمين ومخزون الأدوية وتخصيصات الهالك والمرفوضات.', effectEn: 'Includes insurance AR, drug inventory, and rejection/expiry allowances.' },
    ],
    commonMistakes: [
      { mistakeAr: 'دمج مبيعات الصيدلية مع إيرادات الكشف دون فصل أو تجاهل الأدوية قريبة انتهاء الصلاحية.', mistakeEn: 'Mixing pharmacy revenue with clinical fees or ignoring near-expiry drugs.', fixAr: 'فصل الحسابات ومراقبة صلاحية التشغيلات شهرياً.', fixEn: 'Maintain separate revenue accounts and monthly expiry audits.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة أذون صرف المستلزمات والعمليات مع فواتير المرضى الفعلية.', en: 'Tie OR/lab consumable issues to billed patient encounters.' },
    ],
    quiz: [
      {
        questionAr: 'ما القاعدة المخزنية الأنسب لصرف الأدوية والمحاليل الطبية؟',
        questionEn: 'Which inventory rotation rule is essential for pharmacies and medical supplies?',
        optionsAr: [
          'FEFO — ما تنتهي صلاحيته أولاً يُصرف أولاً',
          'LIFO — الوارد أخيراً صادر أولاً',
          'الصرف العشوائي',
          'عدم تتبع التشغيلات',
        ],
        optionsEn: [
          'FEFO — First-Expired, First-Out',
          'LIFO — Last-In, First-Out',
          'Random issuance',
          'No batch tracking',
        ],
        correctIndex: 0,
        explanationAr: 'قاعدة FEFO تحمي سلامة المرضى وتقلل خسائر إعدام الأدوية منتهية الصلاحية.',
        explanationEn: 'FEFO protects patient safety and minimizes expiry write-offs.',
      },
    ],
    references: [
      { labelAr: 'صفحة محاسبة المستشفيات والتكاليف الطبية في إيليجا', labelEn: 'ELIJAH Hospital Accounting Guide' },
    ],
  },
  {
    id: 'restaurants-industrial-accounting',
    categoryId: 'sector',
    titleAr: 'محاسبة المطاعم والمحاسبة الصناعية وتكلفة الوصفات (BOM)',
    titleEn: 'Restaurant & Industrial Accounting (Recipes & BOM)',
    summaryAr: 'إدارة قوائم المكونات (Recipe / BOM)، قياس الهالك الطبيعي وغير الطبيعي، وتحليل تكلفة الطعام ومقارنة الاستهلاك الفعلي بالمعياري.',
    summaryEn: 'Managing recipes/BOM, normal vs. abnormal waste, food cost percentage, and actual-vs-theoretical usage.',
    keywords: ['محاسبة المطاعم', 'المحاسبة الصناعية', 'الوصفات', 'فود كوست', 'BOM', 'الهالك', 'restaurant accounting', 'industrial', 'food cost', 'recipe'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 12,
    isRecent: true,
    updatedAt: '2026-12-27',
    existingPageLinks: [
      { path: '/cost-accounting', labelAr: 'صفحة محاسبة التكاليف الصناعية', labelEn: 'Industrial Cost Accounting Page' },
    ],
    relatedTopicIds: ['cost-elements-centers', 'inventory-valuation-methods'],
    definitionAr: 'تشترك المطاعم والمصانع في تحويل مواد خام إلى منتج نهائي وفق وصفة معيارية (Recipe / Bill of Materials). ويكمن نجاح الرقابة المحاسبية في مقارنة الاستهلاك الفعلي من الجرد بالاستهلاك المعياري المحسوب من المبيعات لكشف الهدر أو التسرب.',
    definitionEn: 'Both restaurants and factories convert raw materials into finished items via standard recipes/BOMs. Core control compares actual inventory usage against theoretical recipe usage derived from sales to catch waste or pilferage.',
    objectiveAr: 'حماية هامش الربح من خلال ضبط نسبة تكلفة الخامات/الطعام والسيطرة على الفاقد والتالف.',
    objectiveEn: 'Protect margins by controlling food/material cost ratios and monitoring variances.',
    whenToUseAr: 'في المطاعم، الكافيهات، المخابز، المطابخ المركزية، والمصانع بمختلف أحجامها.',
    whenToUseEn: 'Used in restaurants, cafes, bakeries, central kitchens, and manufacturing plants.',
    requiredDocuments: [
      { ar: 'كروت الوصفات المعيارية (Recipe Cards / BOM)', en: 'Standard recipe cards / Bills of Materials (BOM)' },
      { ar: 'تقارير المبيعات حسب الصنف ومحاضر الهالك اليومية والجرد', en: 'Item-level sales mix, daily waste logs, and physical counts' },
    ],
    steps: [
      { ar: 'توثيق كمية وتكلفة كل مكون داخل وصفة الطبق أو المنتج النهائي.', en: 'Document exact ingredient quantities and unit costs per dish or SKU.' },
      { ar: 'احتساب الاستهلاك المعياري = كمية المبيعات × كمية الوصفة.', en: 'Calculate theoretical consumption = units sold × BOM quantity.' },
      { ar: 'مقارنة الفعلي بالمعياري وتحليل أسباب الفجوة (هالك إعداد، تسعير، سرقة، أخطاء إدخال).', en: 'Compare actual vs. theoretical usage and investigate variances.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد صرف خامات للتشغيل / المطبخ المركزي',
        titleEn: 'Issuing raw materials to kitchen / production',
        lines: [
          { accountAr: 'تكلفة الإنتاج / الخامات المستخدمة', accountEn: 'Production / Food Cost Used', debit: 34000 },
          { accountAr: 'مخزون المواد الخام والمؤن', accountEn: 'Raw Materials Inventory', credit: 34000 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'ارتفاع الفاقد يرفع تكلفة المبيعات ويضغط مباشرة على مجمل الربح.', effectEn: 'Excess waste directly elevates COGS and squeezes gross margin.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تسجيل المشتريات مباشرة كمصروف دون جرد الخامات المتبقية آخر الشهر.', mistakeEn: 'Expensing all food/raw purchases without counting ending stock.', fixAr: 'إجراء جرد دوري للوصول للاستهلاك الفعلي = رصيد أول + مشتريات − رصيد آخر.', fixEn: 'Count ending inventory so COGS = Opening + Purchases − Ending.' },
    ],
    auditChecklist: [
      { ar: 'توثيق وجبات العاملين والضيافة المجانية لفصلها عن العجز.', en: 'Log staff meals and comps separately from unexplained shortages.' },
    ],
    quiz: [
      {
        questionAr: 'ما المعادلة الصحيحة لحساب الاستهلاك الفعلي للمواد الخام خلال الشهر؟',
        questionEn: 'What is the correct formula for actual raw material usage?',
        optionsAr: [
          'مخزون أول المدة + صافي المشتريات − مخزون آخر المدة',
          'صافي المشتريات فقط',
          'المبيعات − مخزون أول المدة',
          'مخزون آخر المدة − المشتريات',
        ],
        optionsEn: [
          'Opening Inventory + Net Purchases − Ending Inventory',
          'Net Purchases only',
          'Sales − Opening Inventory',
          'Ending Inventory − Purchases',
        ],
        correctIndex: 0,
        explanationAr: 'طرح المتبقي في آخر المدة من إجمالي المتاح يعطي الاستهلاك الفعلي للفترة.',
        explanationEn: 'Subtracting ending stock from goods available equals actual period usage.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — قياس المخزون والفاقد غير الطبيعي', labelEn: 'IAS 2 — Abnormal Waste Exclusion', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // ===================== 5. TAXES & EGYPTIAN LEGISLATION =====================
  {
    id: 'egypt-vat-and-einvoicing',
    categoryId: 'tax',
    titleAr: 'ضريبة القيمة المضافة ومنظومة الفاتورة والإيصال الإلكتروني',
    titleEn: 'VAT Accounting, E-Invoicing & E-Receipt Compliance (Egypt)',
    summaryAr: 'الإطار المحاسبي الصحيح لإثبات ضريبة القيمة المضافة على المدخلات والمخرجات ومطابقة الفاتورة والإيصال الإلكتروني مع الدفاتر.',
    summaryEn: 'Accounting treatment for input and output VAT and reconciling Egyptian e-invoicing and e-receipt portals with books.',
    keywords: ['ضريبة القيمة المضافة', 'الفاتورة الإلكترونية', 'الإيصال الإلكتروني', 'إقرار ضريبي', 'مصلحة الضرائب المصرية', 'vat', 'e-invoice', 'e-receipt', 'eta'],
    level: 'intermediate',
    readTimeMinutes: 8,
    popularityRank: 1,
    updatedAt: '2026-12-27',
    officialReviewNotice: TAX_REVIEW_NOTICE,
    existingPageLinks: [
      { path: '/tax-accounting', labelAr: 'فتح صفحة المحاسبة الضريبية', labelEn: 'Open Tax Accounting Page' },
    ],
    relatedTools: [
      { id: 'vat', labelAr: 'افتح حاسبة ضريبة القيمة المضافة', labelEn: 'Open VAT Calculator' },
    ],
    relatedTopicIds: ['egypt-income-payroll-withholding', 'suppliers-purchases-sales'],
    definitionAr: 'ضريبة القيمة المضافة ضريبة غير مباشرة تُفرض على بيع السلع وأداء الخدمات وفق التشريع الساري. بالنسبة للمنشأة المسجلة، لا تُعد الضريبة إيراداً أو مصروفاً بل حساباً وسيطاً بين ضريبة المخرجات (على المبيعات) وضريبة المدخلات القابلة للخصم (على المشتريات)، وتُوثق المعاملات عبر منظومتي الفاتورة الإلكترونية (B2B) والإيصال الإلكتروني (B2C).',
    definitionEn: 'VAT is an indirect tax on goods and services under applicable law. For registered entities, VAT is not revenue or expense—it is tracked via Output VAT (sales) and recoverable Input VAT (purchases), documented on the ETA e-invoicing (B2B) and e-receipt (B2C) portals.',
    objectiveAr: 'إظهار الإيراد والتكلفة بالصافي الصحيح ومنع الغرامات أو فروق الفحص بين الدفاتر والمنظومة الإلكترونية.',
    objectiveEn: 'Present revenue/costs net of VAT and prevent audit discrepancies between books and tax portals.',
    whenToUseAr: 'تُطبق عند كل عملية بيع أو شراء خاضعة للضريبة للمنشآت المسجلة، وعند إعداد الإقرار الدوري.',
    whenToUseEn: 'Used on every taxable sale or purchase by registered entities and during periodic filing.',
    requiredDocuments: [
      { ar: 'الفواتير الضريبية الإلكترونية المعتمدة (UUID) وإيصالات المنظومة', en: 'Validated e-invoices (with UUID) and e-receipts' },
      { ar: 'إشعارات الخصم والإضافة (Credit/Debit Notes) الإلكترونية عند المرتجعات', en: 'Electronic credit/debit notes for returns' },
      { ar: 'كشف مطابقة الإقرار الضريبي مع ميزان المراجعة', en: 'VAT return reconciliation to trial balance' },
    ],
    steps: [
      { ar: 'فتح حسابين منفصلين: ضريبة القيمة المضافة على المخرجات (التزام) وعلى المدخلات (أصل/قابل للخصم).', en: 'Maintain separate Output VAT (liability) and recoverable Input VAT (asset) accounts.' },
      { ar: 'التحقق من النسبة الضريبية السارية أو حالة الإعفاء لكل سلعة أو خدمة من المصدر الرسمي قبل الفوترة.', en: 'Verify the currently applicable statutory rate or exemption from official ETA sources before invoicing.' },
      { ar: 'مطابقة إجمالي الفواتير المرسلة والمستلمة على البوابة الإلكترونية مع الدفاتر قبل تقديم الإقرار.', en: 'Reconcile portal-accepted e-invoices/e-receipts against GL totals before filing.' },
    ],
    journalEntries: [
      {
        titleAr: 'مثال تعليمي افتراضي فقط (لا يمثّل إقراراً لنسبة قانونية ملزمة): بيع بـ 10,000 + ضريبة افتراضية',
        titleEn: 'Illustrative educational example only (not a statutory rate declaration): 10,000 EGP + illustrative tax',
        noteAr: 'للتوضيح المحاسبي فقط؛ يُرجى استخدام النسبة القانونية السارية في مصر لكل بند.',
        noteEn: 'Accounting illustration only; verify applicable statutory rate officially.',
        lines: [
          { accountAr: 'العملاء (إجمالي الفاتورة)', accountEn: 'Accounts Receivable (Gross)', debit: 11400 },
          { accountAr: 'إيرادات المبيعات (الصافي)', accountEn: 'Sales Revenue (Net)', credit: 10000 },
          { accountAr: 'ضريبة قيمة مضافة — مخرجات', accountEn: 'Output VAT Payable', credit: 1400 },
        ],
      },
      {
        titleAr: 'مقاصة وتسوية الضريبة (بافتراض مدخلات قابلة للخصم 600 ج.م)',
        titleEn: 'Netting Output VAT against recoverable Input VAT (assuming 600 EGP input credit)',
        lines: [
          { accountAr: 'ضريبة قيمة مضافة — مخرجات', accountEn: 'Output VAT Payable', debit: 1400 },
          { accountAr: 'ضريبة قيمة مضافة — مدخلات', accountEn: 'Input VAT Receivable', credit: 600 },
          { accountAr: 'مصلحة الضرائب / ضريبة واجبة السداد', accountEn: 'Tax Authority — Net VAT Payable', credit: 800 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'صافي الضريبة يظهر كالتزام ضريبي متداول أو رصيد دائن ضريبي قابل للخصم.', effectEn: 'Net VAT appears as a current tax liability or recoverable asset.' },
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'لا تدخل الضريبة القابلة للخصم ضمن الإيرادات أو المصروفات.', effectEn: 'Recoverable VAT does not affect revenue or expenses.' },
    ],
    commonMistakes: [
      { mistakeAr: 'اعتبار ضريبة المبيعات المحصلة ضمن إيرادات الشركة أو عدم مطابقة الفواتير الإلكترونية قبل الإقرار.', mistakeEn: 'Booking VAT collected as sales revenue or skipping portal reconciliation.', fixAr: 'فصل الضريبة دائماً ومراجعة حالة الفاتورة (Valid) على البوابة الإلكترونية.', fixEn: 'Isolate VAT in balance sheet accounts and verify Valid status on ETA portal.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة صافي المبيعات والمشتريات بالدفاتر مع بوابة الضرائب الإلكترونية.', en: 'Reconcile book sales/purchases to the official e-invoicing portal.' },
      { ar: 'مراجعة استبعاد الضريبة غير القابلة للخصم من حساب المدخلات ومعالجتها ضمن التكلفة.', en: 'Verify non-recoverable VAT is capitalized/expensed rather than claimed.' },
    ],
    quiz: [
      {
        questionAr: 'بالنسبة لمنشأة مسجلة، أين تُعرض ضريبة القيمة المضافة المحصلة على المبيعات القابلة للتوريد؟',
        questionEn: 'For a registered entity, where is Output VAT collected on sales reported?',
        optionsAr: [
          'ضمن الالتزامات المتداولة بقائمة المركز المالي',
          'ضمن إيرادات المبيعات بقائمة الدخل',
          'ضمن الأصول الثابتة',
          'ضمن حقوق الملكية',
        ],
        optionsEn: [
          'Current liabilities on the balance sheet',
          'Sales revenue on the income statement',
          'Fixed assets',
          'Shareholders’ equity',
        ],
        correctIndex: 0,
        explanationAr: 'المنشأة تحصل الضريبة نيابة عن مصلحة الضرائب وتُعد التزاماً لحين المقاصة والتوريد.',
        explanationEn: 'The entity collects VAT on behalf of the tax authority as a liability until settled.',
      },
    ],
    references: [
      { labelAr: 'بوابة مصلحة الضرائب المصرية (المصدر الرسمي)', labelEn: 'Egyptian Tax Authority Official Portal', url: 'https://www.eta.gov.eg/' },
    ],
  },
  {
    id: 'egypt-income-payroll-withholding',
    categoryId: 'tax',
    titleAr: 'ضريبة الدخل وضرائب المرتبات والخصم والتحصيل تحت حساب الضريبة',
    titleEn: 'Income Tax, Payroll Tax & Withholding Tax Framework (Egypt)',
    summaryAr: 'الإطار المحاسبي لضريبة أرباح الشركات، استقطاعات المرتبات، ضريبة الخصم والتحصيل، والإقرارات والتسويات الضريبية.',
    summaryEn: 'Accounting framework for corporate income tax, payroll withholdings, withholding tax at source, and tax reconciliations.',
    keywords: ['ضريبة الدخل', 'ضرائب المرتبات', 'كسب العمل', 'الخصم والتحصيل', 'التسويات الضريبية', 'إقرار ضريبي', 'income tax', 'payroll tax', 'withholding tax'],
    level: 'advanced',
    readTimeMinutes: 8,
    popularityRank: 4,
    updatedAt: '2026-12-27',
    officialReviewNotice: TAX_REVIEW_NOTICE,
    existingPageLinks: [
      { path: '/tax-accounting', labelAr: 'فتح صفحة المحاسبة الضريبية', labelEn: 'Open Tax Accounting Page' },
    ],
    relatedTools: [
      { id: 'payroll', labelAr: 'افتح حاسبة المرتبات والأجور', labelEn: 'Open Payroll Calculator' },
    ],
    relatedTopicIds: ['egypt-vat-and-einvoicing', 'customs-import-accounting'],
    definitionAr: 'يتناول هذا الدليل المعالجة المحاسبية للضرائب المباشرة: ضريبة الدخل على صافي الربح الضريبي (بعد تسوية الفروق بين الربح المحاسبي والضريبي)، وضرائب المرتبات المقتطعة من الموظفين لصالح المصلحة، ونظام الخصم والتحصيل تحت حساب الضريبة عند التعامل مع الموردين والعملاء.',
    definitionEn: 'This guide covers direct taxes: corporate income tax based on taxable profit (reconciled from accounting profit), payroll tax withheld from employees, and withholding taxes deducted/suffered at source.',
    objectiveAr: 'الفصل بين الالتزامات الضريبية ومصروفات النشاط وإعداد مذكرة التسوية بين الربح المحاسبي والوعاء الضريبي.',
    objectiveEn: 'Separate tax liabilities from operating expenses and reconcile accounting profit to taxable income.',
    whenToUseAr: 'شهرياً عند إعداد كشوف المرتبات، وعند سداد فواتير الموردين الخاضعة للخصم، وعند إقفال العام وإعداد الإقرار السنوي.',
    whenToUseEn: 'Used monthly for payroll, upon settling vendor invoices subject to withholding, and at year-end tax filing.',
    requiredDocuments: [
      { ar: 'مسير الرواتب والتأمينات الاجتماعية وإشعارات السداد', en: 'Payroll register, social insurance sheets, and payment receipts' },
      { ar: 'إشعارات الخصم تحت حساب الضريبة من العملاء والموردين', en: 'Withholding tax deduction certificates (received and issued)' },
      { ar: 'مذكرة الفروق بين الربح المحاسبي والضريبي (مثل الإهلاك الضريبي والمخصصات)', en: 'Book-to-tax reconciliation schedule' },
    ],
    steps: [
      { ar: 'عند قيد المرتبات: إثبات إجمالي الراتب كمصروف وفصل حصة الموظف في الضريبة والتأمينات كالتزامات مستحقة للتوريد.', en: 'Record gross payroll expense and segregate employee tax/insurance deductions as liabilities.' },
      { ar: 'عند سداد مورد خاضع للخصم: إثبات المبلغ المقتطع في حساب ضريبة خصم تحت حساب الضريبة (دائن) لتوريده في المواعيد الرسمية.', en: 'Credit Withholding Tax Payable upon deduction and remit per official schedules.' },
      { ar: 'التأكد من الشرائح والنسب والمواعيد الرسمية السارية عبر بوابة مصلحة الضرائب المصرية قبل التقديم.', en: 'Verify current statutory brackets, rates, and deadlines via the official ETA portal before filing.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد استحقاق رواتب (أرقام توضيحية افتراضية فقط)',
        titleEn: 'Payroll accrual (illustrative numbers only)',
        noteAr: 'مبالغ افتراضية لإظهار هيكل القيد فقط ولا تمثل نسباً قانونية محددة.',
        noteEn: 'Illustrative amounts only — do not represent statutory tax rates.',
        lines: [
          { accountAr: 'مصروف الرواتب والأجور الإجمالية', accountEn: 'Gross Salaries Expense', debit: 50000 },
          { accountAr: 'التزام ضريبة مرتبات مستقطعة', accountEn: 'Payroll Tax Withheld Payable', credit: 4000 },
          { accountAr: 'التزام تأمينات اجتماعية (حصة عاملين)', accountEn: 'Social Insurance Payable (Employee)', credit: 5000 },
          { accountAr: 'رواتب مستحقة / النقدية (الصافي)', accountEn: 'Net Salaries Payable / Cash', credit: 41000 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'تظهر ضريبة الدخل في سطر مستقل بعد الربح قبل الضريبة.', effectEn: 'Income tax appears separately below profit before tax.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'تظهر الاستقطاعات المستحقة للتوريد ضمن الالتزامات المتداولة والخصم المقتطع لصالح الشركة ضمن الأرصدة المدينة.', effectEn: 'Payable withholdings show in current liabilities; suffered WHT in tax assets.' },
    ],
    commonMistakes: [
      { mistakeAr: 'الاعتماد على نسب أو مواعيد إقرارات قديمة دون مراجعة آخر التعديلات التشريعية.', mistakeEn: 'Relying on outdated rates or filing deadlines without checking current law.', fixAr: 'التحقق الدوري من الموقع الرسمي لمصلحة الضرائب المصرية ومستشار ضريبي معتمد.', fixEn: 'Check official ETA updates and consult a licensed tax advisor.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة إجمالي مسيرات الرواتب السنوية مع حساب الرواتب بالأستاذ العام.', en: 'Reconcile annual payroll registers to the GL salaries account.' },
      { ar: 'حفظ جميع إشعارات الخصم والتحصيل لدعم المقاصة عند إعداد الإقرار السنوي.', en: 'Retain all WHT certificates to support annual tax credit claims.' },
    ],
    quiz: [
      {
        questionAr: 'عند اقتطاع ضريبة المرتبات من الموظف، كيف تُعامل محاسبياً لدى الشركة؟',
        questionEn: 'How is employee payroll tax withheld by the employer treated?',
        optionsAr: [
          'التزام متداول واجب التوريد لمصلحة الضرائب',
          'إيراد إضافي للشركة',
          'أصل ثابت',
          'مصروف إضافي فوق الراتب الإجمالي',
        ],
        optionsEn: [
          'Current liability payable to the tax authority',
          'Extra company revenue',
          'Fixed asset',
          'Extra expense above gross salary',
        ],
        correctIndex: 0,
        explanationAr: 'الضريبة مقتطعة من الراتب الإجمالي للموظف وتُعد أمانة/التزاماً على الشركة توريده.',
        explanationEn: 'Payroll tax is deducted from gross pay and held as a liability until remitted.',
      },
    ],
    references: [
      { labelAr: 'بوابة مصلحة الضرائب المصرية (المصدر الرسمي)', labelEn: 'Egyptian Tax Authority Official Portal', url: 'https://www.eta.gov.eg/' },
      { labelAr: 'معيار IAS 12 — ضرائب الدخل', labelEn: 'IAS 12 — Income Taxes', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },
  {
    id: 'customs-import-accounting',
    categoryId: 'tax',
    titleAr: 'الجمارك والرسوم المرتبطة بالاستيراد وحساب تكلفة الوصول',
    titleEn: 'Customs Duties, Import Costs & Landed Cost Accounting',
    summaryAr: 'فتح الاعتمادات المستندية، رسملة الرسوم الجمركية غير المستردة والشحن، وفصل الضرائب القابلة للاسترداد/الخصم.',
    summaryEn: 'Handling letters of credit, capitalizing non-recoverable import duties and freight, and segregating recoverable taxes.',
    keywords: ['الجمارك', 'الاستيراد', 'اعتماد مستندي', 'تكلفة الوصول', 'رسوم جمركية', 'customs', 'import', 'landed cost', 'letter of credit'],
    level: 'advanced',
    readTimeMinutes: 7,
    popularityRank: 9,
    updatedAt: '2026-12-27',
    officialReviewNotice: TAX_REVIEW_NOTICE,
    existingPageLinks: [
      { path: '/customs-duties', labelAr: 'فتح صفحة الجمارك والرسوم الاستيرادية', labelEn: 'Open Customs & Duties Page' },
    ],
    relatedTools: [
      { id: 'currency', labelAr: 'افتح محول العملات الآن', labelEn: 'Open Currency Converter' },
      { id: 'vat', labelAr: 'حاسبة ضريبة القيمة المضافة', labelEn: 'VAT Calculator' },
    ],
    relatedTopicIds: ['inventory-valuation-methods', 'egypt-vat-and-einvoicing'],
    definitionAr: 'تُجمع كافة تكاليف جلب البضاعة المستوردة حتى تصل إلى مخازن الشركة بحالة جاهزة للبيع أو الاستخدام (سعر الشراء، الشحن، التأمين، التخليص، الرسوم الجمركية غير المستردة) في حساب وسيط يُسمى «اعتمادات مستندية / بضاعة بالطريق»، بينما تُفصل الضرائب القابلة للخصم أو الاسترداد.',
    definitionEn: 'All costs required to bring imported goods to the warehouse in saleable condition (invoice price, freight, insurance, clearance, non-recoverable duties) accumulate in a Goods-in-Transit / LC account, while recoverable taxes are recorded separately.',
    objectiveAr: 'تحديد تكلفة الوصول الدقيقة (Landed Cost) لكل صنف مستورد وتجنب تسعير البضائع بأقل من تكلفتها الحقيقية.',
    objectiveEn: 'Compute accurate landed cost per imported SKU to prevent under-pricing.',
    whenToUseAr: 'عند كل رسالة استيراد أو شراء مواد خام وآلات من الخارج.',
    whenToUseEn: 'Used for every import shipment of goods, raw materials, or equipment.',
    requiredDocuments: [
      { ar: 'الفاتورة التجارية، بوليصة الشحن، شهادة المنشأ، وبوليصة التأمين', en: 'Commercial invoice, bill of lading, certificate of origin, insurance' },
      { ar: 'بيان الإفراج الجمركي وفواتير الشحن والتخليص المحلي', en: 'Customs declaration release and local clearance/transport invoices' },
    ],
    steps: [
      { ar: 'تحويل قيمة الفاتورة الأجنبية وفق سعر الصرف المناسب وإثبات كل المصروفات في حساب الرسالة/الاعتماد المستندي.', en: 'Translate foreign invoice amounts appropriately and pool all direct import costs in the shipment account.' },
      { ar: 'استبعاد الضرائب القابلة للخصم (مثل القيمة المضافة للمسجل أو الخصم تحت حساب الضريبة) من تكلفة المخزون.', en: 'Exclude recoverable VAT/withholding credits from landed inventory cost.' },
      { ar: 'إقفال حساب الرسالة في مخزون البضاعة (أو الأصل الثابت) عند الاستلام بالمخزن وتوزيع التكلفة على الأصناف.', en: 'Close the shipment account into Inventory (or PP&E) upon receipt and allocate across SKUs.' },
    ],
    journalEntries: [
      {
        titleAr: 'إقفال رسالة استيراد مستلمة بالمخزن (تكلفة الوصول 300,000 ج.م)',
        titleEn: 'Closing received import shipment into inventory',
        lines: [
          { accountAr: 'مخزون البضاعة المستوردة', accountEn: 'Imported Goods Inventory', debit: 300000 },
          { accountAr: 'حساب بضاعة بالطريق / اعتماد مستندي #12', accountEn: 'Goods in Transit / LC #12', credit: 300000 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'تظهر الرسائل غير المستلمة ضمن المخزون/بضاعة بالطريق، والمستلمة ضمن المخزون بتكلفة الوصول.', effectEn: 'Open shipments show as goods-in-transit; received goods show at landed cost.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تحميل ضريبة القيمة المضافة المستردة داخل تكلفة وحدة المخزون مما يضخم التكلفة خطأً.', mistakeEn: 'Adding recoverable import VAT into inventory cost.', fixAr: 'إثباتها بحساب ضريبة مدخلات منفصل للخصم عند تقديم الإقرار.', fixEn: 'Record recoverable VAT separately in Input VAT.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة إقفال حسابات الاعتمادات المستندية بعد استلام كل شحنة.', en: 'Verify shipment/LC accounts are cleared upon warehouse receipt.' },
    ],
    quiz: [
      {
        questionAr: 'أي بند لا يُضاف إلى تكلفة المخزون المستورد لمنشأة مسجلة في ضريبة القيمة المضافة؟',
        questionEn: 'Which item should NOT be added to imported inventory cost for a VAT-registered firm?',
        optionsAr: [
          'ضريبة القيمة المضافة القابلة للخصم/الاسترداد',
          'الرسوم الجمركية غير المستردة',
          'الشحن البحري والتأمين على البضاعة',
          'مصاريف التخليص والنقل حتى المخزن',
        ],
        optionsEn: [
          'Recoverable import VAT',
          'Non-recoverable customs duties',
          'Ocean freight and cargo insurance',
          'Customs clearance and inland delivery to warehouse',
        ],
        correctIndex: 0,
        explanationAr: 'الضرائب القابلة للاسترداد أو الخصم لا تدخل في تكلفة المخزون وفق معيار IAS 2.',
        explanationEn: 'Recoverable taxes are excluded from inventory cost under IAS 2.',
      },
    ],
    references: [
      { labelAr: 'مصلحة الجمارك المصرية / نافذة (للتعريفة والإجراءات السارية)', labelEn: 'Egyptian Customs / Nafeza Official Portal', url: 'https://www.nafeza.gov.eg/' },
      { labelAr: 'معيار IAS 2 و IAS 21 — موقع IFRS', labelEn: 'IAS 2 & IAS 21 — IFRS Foundation', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // ===================== 6. AUDIT & INTERNAL CONTROL =====================
  {
    id: 'internal-external-audit-risk',
    categoryId: 'audit',
    titleAr: 'المراجعة الداخلية والخارجية والرقابة وإدارة المخاطر',
    titleEn: 'Internal vs. External Audit, Controls & Risk Management',
    summaryAr: 'الفروق الجوهرية بين المراجعة الداخلية والخارجية، عناصر نظام الرقابة الداخلية، ومصفوفة المخاطر الأساسية.',
    summaryEn: 'Key differences between internal and external audit, internal control components, and core risk management.',
    keywords: ['المراجعة الداخلية', 'المراجعة الخارجية', 'الرقابة الداخلية', 'إدارة المخاطر', 'الحوكمة', 'فصل المهام', 'internal audit', 'external audit', 'internal control', 'risk management'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 8,
    updatedAt: '2026-12-27',
    existingPageLinks: [
      { path: '/internal-audit', labelAr: 'فتح صفحة المراجعة والرقابة الداخلية', labelEn: 'Open Internal Audit Page' },
      { path: '/financial-regulations', labelAr: 'اللائحة المالية وحوكمة الإجراءات', labelEn: 'Financial Regulations Page' },
    ],
    relatedTopicIds: ['audit-cash-ar-inventory-assets', 'cash-treasury-management'],
    definitionAr: 'المراجعة الداخلية نشاط مستقل داخل المنشأة يهدف إلى تقييم كفاءة الضوابط الرقابية والالتزام بالسياسات وإدارة المخاطر. أما المراجعة الخارجية فيقوم بها مراقب حسابات مستقل لإبداء رأي فني محايد عن عدالة القوائم المالية.',
    definitionEn: 'Internal audit is an independent internal function evaluating control effectiveness, policy compliance, and risk management. External audit is performed by an independent auditor to express an opinion on fair presentation of financial statements.',
    objectiveAr: 'منع الأخطاء والاحتيال قبل وقوعها، وحماية أصول الشركة، وتعزيز ثقة المستثمرين والبنوك.',
    objectiveEn: 'Prevent errors and fraud proactively, safeguard assets, and reinforce stakeholder trust.',
    whenToUseAr: 'بشكل مستمر طوال العام (داخلية)، وفي نهاية العام المالي أو عند طلب التمويل والشركاء (خارجية).',
    whenToUseEn: 'Ongoing throughout the year (internal) and at year-end or for financing/investors (external).',
    requiredDocuments: [
      { ar: 'دليل السياسات واللائحة المالية ومصفوفة الصلاحيات', en: 'Policy manual, financial regulations, and authority matrix' },
      { ar: 'خطة المراجعة وتقارير الملاحظات والتوصيات ومتابعة التنفيذ', en: 'Audit plan, finding reports, and remediation tracker' },
    ],
    steps: [
      { ar: 'تطبيق قاعدة فصل المهام بين: الاعتماد، الحيازة، والتسجيل المحاسبي.', en: 'Enforce segregation of duties across authorization, custody, and recording.' },
      { ar: 'تحديد المخاطر الأعلى أثراً (النقدية، المشتريات، المخزون، الصلاحيات) وتصميم اختبارات دورية لها.', en: 'Map highest-impact risks (cash, procurement, inventory, access) and schedule tests.' },
      { ar: 'توثيق الملاحظات مع خطة تصحيحية وموعد ومسؤول محدد للتنفيذ.', en: 'Document findings with owner, remediation plan, and target completion date.' },
    ],
    journalEntries: [
      {
        titleAr: 'ملاحظة رقابية: تصحيح خطأ قيد (سداد مصروف كهرباء قُيّد خطأً في مصروف الإيجار)',
        titleEn: 'Correcting misclassification discovered during audit',
        lines: [
          { accountAr: 'مصروف كهرباء ومرافق', accountEn: 'Electricity & Utilities Expense', debit: 4200 },
          { accountAr: 'مصروف الإيجار', accountEn: 'Rent Expense', credit: 4200 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'موثوقية جميع القوائم', statementEn: 'Reliability of All Statements', effectAr: 'تقلل المراجعة احتمال وجود تحريفات جوهرية أو إفصاحات ناقصة.', effectEn: 'Lowers risk of material misstatement and incomplete disclosures.' },
    ],
    commonMistakes: [
      { mistakeAr: 'ترك نفس الموظف ينشئ أمر الشراء ويستلم البضاعة ويوقّع شيك السداد.', mistakeEn: 'Allowing one employee to order, receive, and pay suppliers.', fixAr: 'تطبيق فصل المهام وسقوف اعتماد واضحة.', fixEn: 'Enforce strict segregation of duties and approval limits.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة صلاحيات المستخدمين على البرامج المحاسبية وإغلاق حسابات الموظفين السابقين.', en: 'Audit ERP user permissions and revoke terminated employee access.' },
    ],
    quiz: [
      {
        questionAr: 'ما الركائز الثلاث الأساسية لفصل المهام الرقابي الفعال؟',
        questionEn: 'What are the three core functions that must be segregated?',
        optionsAr: [
          'الاعتماد، الحيازة المادية، والتسجيل المحاسبي',
          'المبيعات، التسويق، والتصميم',
          'الطباعة، الأرشفة، والتنظيف',
          'الاستقبال، الأمن، والنقل',
        ],
        optionsEn: [
          'Authorization, Custody, and Recording',
          'Sales, Marketing, and Design',
          'Printing, Archiving, and Cleaning',
          'Reception, Security, and Transport',
        ],
        correctIndex: 0,
        explanationAr: 'فصل الاعتماد عن الحيازة عن التسجيل يمنع انفراد شخص واحد بارتكاب خطأ أو احتيال وإخفائه.',
        explanationEn: 'Separating authorization, custody, and recording prevents concealing errors or fraud.',
      },
    ],
    references: [
      { labelAr: 'صفحة المراجعة الداخلية في إيليجا', labelEn: 'ELIJAH Internal Audit Guide' },
    ],
  },
  {
    id: 'audit-cash-ar-inventory-assets',
    categoryId: 'audit',
    titleAr: 'مراجعة النقدية والعملاء والموردين والمخزون والأصول وكشف الأخطاء',
    titleEn: 'Auditing Cash, AR, AP, Inventory, Fixed Assets & Error Detection',
    summaryAr: 'إجراءات الفحص العملي والمطابقات للبنود الجوهرية في الميزانية، وأنواع الأخطاء المحاسبية وكيفية اكتشافها وتصحيحها.',
    summaryEn: 'Practical audit procedures and reconciliations for key balance sheet items, plus detecting and correcting errors.',
    keywords: ['مراجعة النقدية', 'مراجعة العملاء', 'مراجعة الموردين', 'مراجعة المخزون', 'مراجعة الأصول', 'اكتشاف الأخطاء', 'التسويات والمطابقات', 'audit procedures', 'reconciliation', 'error detection'],
    level: 'advanced',
    readTimeMinutes: 8,
    popularityRank: 13,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['internal-external-audit-risk', 'bank-reconciliation-guide', 'inventory-valuation-methods'],
    definitionAr: 'تركز إجراءات المراجعة الموضوعية على التحقق من وجود الأصول ودقتها واكتمال الالتزامات وتقييمها وتوقيتها الصحيح (Cut-off)، باستخدام أدلة مثل الجرد الفعلي، ومصادقات الأطراف الخارجية، وفحص المستندات الأصلية، والمطابقات الحسابية.',
    definitionEn: 'Substantive audit procedures verify existence, accuracy, completeness, valuation, and cut-off of assets and liabilities through physical counts, external confirmations, vouching source documents, and reconciliations.',
    objectiveAr: 'كشف الأخطاء (السهو، التكرار، الحساب، التوجيه، والتعويض) وتصحيحها بأثرها السليم قبل اعتماد القوائم.',
    objectiveEn: 'Detect and correct omission, duplication, arithmetic, misclassification, and compensating errors.',
    whenToUseAr: 'عند الإقفال الشهري/الربع سنوي/السنوي أو عند وجود فروقات غير مبررة في التقارير.',
    whenToUseEn: 'Used at period-ends or whenever unexplained variances arise.',
    requiredDocuments: [
      { ar: 'مصادقات البنوك والعملاء والموردين ومحاضر جرد الخزينة والمخزون والأصول', en: 'Bank/AR/AP confirmations and physical count sheets' },
      { ar: 'كشف فحص قيود التسوية والقيود اليدوية الكبيرة وغير الاعتيادية', en: 'Schedule of large or unusual manual journal entries' },
    ],
    steps: [
      { ar: 'النقدية والبنوك: جرد مفاجئ ومراجعة مذكرة تسوية البنك وأدلة التحويلات اللاحقة.', en: 'Cash/Banks: surprise counts, bank reconciliation re-performance, subsequent clearing review.' },
      { ar: 'العملاء والموردون: إرسال مصادقات مستقلة واختبار أعمار الديون وفواتير ما قبل وبعد نهاية السنة.', en: 'AR/AP: external confirmations, aging review, and cut-off testing.' },
      { ar: 'المخزون والأصول: حضور الجرد الفعلي والتحقق من سلامة طرق التقييم والإهلاك والملكية.', en: 'Inventory/Assets: count attendance, valuation/depreciation recalculation, ownership check.' },
    ],
    journalEntries: [
      {
        titleAr: 'تصحيح خطأ تكرار تسجيل فاتورة مورد بمبلغ 12,000 ج.م (قيد عكسي)',
        titleEn: 'Reversing a duplicated vendor invoice (12,000 EGP)',
        lines: [
          { accountAr: 'الموردون (حساب المورد)', accountEn: 'Accounts Payable', debit: 12000 },
          { accountAr: 'المشتريات / المخزون أو المصروف', accountEn: 'Inventory / Expense', credit: 12000 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي والدخل', statementEn: 'Balance Sheet & Income Statement', effectAr: 'تُصحح الأرصدة الفعلية وتمنع تضخم الأصول أو إخفاء الالتزامات.', effectEn: 'Restores accurate carrying amounts and prevents hidden liabilities.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تعديل الأرصدة مباشرة أو مسح قيود معتمدة بدلاً من عمل قيد تصحيح/عكس موثق.', mistakeEn: 'Deleting posted entries instead of recording documented reversing entries.', fixAr: 'الاحتفاظ بمسار مراجعة كامل عبر قيد عكسي/تصحيحي معتمد.', fixEn: 'Preserve full audit trail using approved reversing/correcting entries.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة أرصدة العملاء والموردين مع كشوف الحساب الرسمية للطرف الآخر.', en: 'Agree AR/AP ledger balances to signed counterparty statements.' },
    ],
    quiz: [
      {
        questionAr: 'ما الطريقة المهنية الصحيحة لمعالجة قيد محاسبي مُرحَّل ومعتمد به خطأ؟',
        questionEn: 'What is the proper way to fix a posted and approved erroneous journal entry?',
        optionsAr: [
          'إجراء قيد تصحيحي أو عكسي موثق بالمستند والسبب',
          'حذف القيد الأصلي تماماً دون أثر',
          'ترك الخطأ حتى العام القادم',
          'تغيير رصيد أول المدة يدوياً',
        ],
        optionsEn: [
          'Post a documented correcting or reversing journal entry',
          'Delete the original entry without trace',
          'Ignore it until next year',
          'Edit opening balances manually',
        ],
        correctIndex: 0,
        explanationAr: 'الحفاظ على مسار المراجعة (Audit Trail) يقتضي تصحيح الأخطاء بقيود موثقة وليس بالحذف.',
        explanationEn: 'Audit trail integrity requires correcting entries rather than deletions.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 8 — السياسات والأخطاء والتقديرات (مؤسسة IFRS)', labelEn: 'IAS 8 — Policies, Changes in Estimates & Errors', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // ===================== 7. ACCOUNTING STANDARDS =====================
  {
    id: 'egyptian-vs-ifrs-standards',
    categoryId: 'standards',
    titleAr: 'المعايير المحاسبية المصرية EAS والدولية IFRS و IAS وأبرز الفروق العملية',
    titleEn: 'Egyptian Standards (EAS), IFRS & IAS — Key Practical Differences',
    summaryAr: 'خريطة عملية لأهم معايير IAS وIFRS ونظائرها المصرية، والفرق الجوهري في العرض والتقييم وتطبيقاتها.',
    summaryEn: 'Practical roadmap to core IAS/IFRS standards, Egyptian equivalents, and notable presentation and measurement nuances.',
    keywords: ['المعايير المحاسبية المصرية', 'المعايير الدولية', 'IFRS', 'IAS', 'EAS', 'الفروق بين المعايير', 'standards', 'egyptian standards', 'international standards'],
    level: 'advanced',
    readTimeMinutes: 9,
    popularityRank: 3,
    updatedAt: '2026-12-27',
    officialReviewNotice: STANDARDS_NOTICE,
    existingPageLinks: [
      { path: '/egyptian-standards', labelAr: 'فتح دليل معايير المحاسبة المصرية', labelEn: 'Open Egyptian Standards Guide' },
      { path: '/accounting-standards', labelAr: 'فتح دليل المعايير الدولية IFRS', labelEn: 'Open IFRS Standards Guide' },
    ],
    relatedTopicIds: ['fixed-assets-depreciation', 'inventory-valuation-methods', 'receivables-bad-debts', 'construction-accounting-guide'],
    definitionAr: 'المعايير الدولية للتقارير المالية (IFRS ومعايير IAS) هي الإطار العالمي الذي تصدره مؤسسة IFRS لتوحيد لغة التقارير المالية. وقد استمدت معايير المحاسبة المصرية (EAS) جوهرها من المعايير الدولية مع مراعاة بعض المتطلبات القانونية المحلية في مصر (مثل تنظيم بعض الإفصاحات أو توزيعات الأرباح أو التعديلات الاستثنائية المرتبطة بأسعار الصرف عند صدور قرارات رسمية).',
    definitionEn: 'IFRS (and IAS) issued by the IFRS Foundation provide the global language of financial reporting. Egyptian Accounting Standards (EAS) are largely converged with IFRS with targeted local legal adaptations.',
    objectiveAr: 'ربط كل معالجة يومية (مخزون، إهلاك، إيراد، إيجار، أدوات مالية) بالمعيار المرجعي الصحيح وتجنب التطبيقات الخاطئة.',
    objectiveEn: 'Link everyday treatments (inventory, PP&E, revenue, leases, credit loss) to their governing standard.',
    whenToUseAr: 'عند إعداد القوائم المالية للشركات، أو عند التحول بين التقارير المحلية والدولية، أو إعداد مذكرات السياسات المحاسبية.',
    whenToUseEn: 'Used when preparing financial statements, converting local-to-IFRS packages, or drafting accounting policies.',
    requiredDocuments: [
      { ar: 'دليل السياسات المحاسبية المعتمدة للمنشأة', en: 'Approved entity accounting policy manual' },
      { ar: 'قائمة المعايير الرسمية السارية من مؤسسة IFRS والجهات التنظيمية المصرية', en: 'Official list of active standards from IFRS Foundation and Egyptian regulators' },
    ],
    steps: [
      { ar: 'ربط كل بند رئيسي بالمعيار المرجعي: المخزون (IAS 2)، الأصول الثابتة (IAS 16)، الإيرادات (IFRS 15)، الإيجارات (IFRS 16)، الأدوات المالية (IFRS 9).', en: 'Map key accounts to governing standards: IAS 2, IAS 16, IFRS 15, IFRS 16, IFRS 9.' },
      { ar: 'التحقق من أحدث التعديلات المصرية السارية (مثل قرارات رئاسة مجلس الوزراء بتعديلات معايير المحاسبة المصرية).', en: 'Verify latest official EAS amendments before finalizing annual statements.' },
      { ar: 'الرجوع دائماً إلى النص الرسمي للمعيار عند وجود معاملة معقدة أو خلاف مهني.', en: 'Consult the official standard text for complex transactions.' },
    ],
    journalEntries: [
      {
        titleAr: 'مثال تطبيقي مبسط — إثبات أصل حق استخدام والتزام إيجار (IFRS 16 / EAS 49)',
        titleEn: 'Simplified lease recognition illustration (IFRS 16 / EAS 49)',
        noteAr: 'للتوضيح التعليمي بالقيمة الحالية لدفعات إيجار مفترضة 200,000 ج.م.',
        noteEn: 'Educational illustration using an assumed present value of 200,000 EGP.',
        lines: [
          { accountAr: 'أصل حق استخدام (Right-of-Use Asset)', accountEn: 'Right-of-Use Asset', debit: 200000 },
          { accountAr: 'التزام عقود الإيجار (Lease Liability)', accountEn: 'Lease Liability', credit: 200000 },
        ],
      },
    ],
    financialStatementsImpact: [
      { statementAr: 'جميع القوائم المالية والإيضاحات', statementEn: 'All Statements & Notes', effectAr: 'تحدد المعايير قواعد الاعتراف والقياس والعرض والإفصاح الكامل.', effectEn: 'Standards govern recognition, measurement, presentation, and disclosure.' },
    ],
    commonMistakes: [
      { mistakeAr: 'الاعتماد على ملخصات غير محدثة دون الرجوع إلى النسخة الرسمية للمعيار أو التعديلات المصرية الجديدة.', mistakeEn: 'Relying solely on summaries without checking official standards or recent amendments.', fixAr: 'مراجعة قائمة المعايير الرسمية على موقع مؤسسة IFRS والقرارات التنظيمية المصرية.', fixEn: 'Cross-check with official IFRS Foundation listings and local decrees.' },
    ],
    auditChecklist: [
      { ar: 'التأكد من توثيق السياسة المحاسبية المختارة في الإيضاحات المتممة للقوائم المالية.', en: 'Ensure chosen accounting policies are disclosed in financial statement notes.' },
    ],
    quiz: [
      {
        questionAr: 'أي معيار دولي يعالج الاعتراف بالإيراد من العقود مع العملاء؟',
        questionEn: 'Which IFRS standard governs Revenue from Contracts with Customers?',
        optionsAr: ['IFRS 15', 'IAS 2', 'IAS 16', 'IFRS 16'],
        optionsEn: ['IFRS 15', 'IAS 2', 'IAS 16', 'IFRS 16'],
        correctIndex: 0,
        explanationAr: 'معيار IFRS 15 هو المعيار الدولي الخاص بالإيراد من العقود مع العملاء.',
        explanationEn: 'IFRS 15 establishes the 5-step model for revenue recognition.',
      },
    ],
    references: [
      {
        labelAr: 'قائمة المعايير الرسمية — مؤسسة IFRS',
        labelEn: 'List of Issued Standards — IFRS Foundation',
        url: 'https://www.ifrs.org/issued-standards/list-of-standards/',
        noteAr: 'المصدر الرسمي المعتمد للاطلاع على أسماء وتحديثات المعايير الدولية.',
        noteEn: 'Official authoritative reference for IFRS and IAS standards.',
      },
    ],
  },
];
