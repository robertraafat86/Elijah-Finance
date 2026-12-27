import { KnowledgeTopic } from './knowledgeBankTypes';

/**
 * Phase 2 — 15 Deep Financial Accounting Topics (zero duplication with Phase 1).
 * All numeric examples are educational illustrations in EGP with explicit assumptions.
 */
export const FINANCIAL_DEEP_TOPICS: KnowledgeTopic[] = [
  // 1. المصروفات المستحقة
  {
    id: 'accrued-expenses-deep-dive',
    categoryId: 'financial',
    titleAr: 'المصروفات المستحقة: الإثبات والتسوية والعكس في بداية الفترة',
    titleEn: 'Accrued Expenses: Recognition, Settlement & Period-Start Reversal',
    summaryAr: 'معالجة المصروفات التي تخص الفترة المالية الحالية ولم تُسدد أو لم تصل فواتيرها بعد، وكيفية إقفالها عند السداد الفعلي دون ازدواجية.',
    summaryEn: 'Recognizing expenses incurred in the current period before invoicing or payment, and clearing them cleanly upon settlement.',
    keywords: ['المصروفات المستحقة', 'مصروف مستحق', 'فواتير لم تصل', 'استحقاق', 'تسويات جردية', 'accrued expenses', 'accruals', 'unbilled liabilities', 'reversing entry'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 14,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['accrued-prepaid-expenses', 'adjusting-and-closing-entries', 'adjusted-trial-balance-preparation'],
    existingPageLinks: [
      { path: '/financial-statements', labelAr: 'دليل القوائم المالية', labelEn: 'Financial Statements Guide' },
    ],
    definitionAr: 'المصروف المستحق هو مصروف تم استهلاك منفعته فعلاً خلال الفترة المالية الحالية (مثل كهرباء أو رواتب أو استشارات أو فوائد قروض)، لكنه لم يُسدد نقداً ولم تُصدر فاتورته النهائية قبل تاريخ إعداد القوائم المالية.',
    definitionEn: 'An accrued expense is a cost whose benefit was consumed during the current period (e.g., utilities, salaries, advisory fees, interest) that has not yet been billed or paid by period-end.',
    objectiveAr: 'تحميل الفترة الحالية بكامل تكلفتها الفعلية وإظهار كامل الالتزامات المتداولة الحقيقية طبقاً لأساس الاستحقاق ومبدأ المقابلة.',
    objectiveEn: 'Match full period costs to the period benefited and present complete current liabilities under accrual accounting.',
    whenToUseAr: 'عند الإقفال الشهري والربع سنوي والسنوي لكل خدمة متكررة أو تعاقدية لم تصل فاتورتها أو لم تُسدد بعد.',
    whenToUseEn: 'At every monthly, quarterly, or annual close for unbilled or unpaid incurred obligations.',
    requiredDocuments: [
      { ar: 'عقود الخدمات (صيانة، استشارات، حراسة، إيجار) أو قراءات العدادات', en: 'Service contracts or utility meter readings' },
      { ar: 'كشوف الرواتب والحوافز المعتمدة عن أيام نهاية الفترة', en: 'Approved payroll/bonus accruals for period-end days' },
      { ar: 'مذكرة تقدير معتمدة من المدير المالي عند غياب الفاتورة النهائية', en: 'CFO-approved accrual memo when final invoices are pending' },
    ],
    steps: [
      { ar: 'مراجعة فواتير الشهر التالي ومراجعة العقود النشطة لاكتشاف الخدمات المؤداة قبل الإقفال.', en: 'Scan subsequent-period invoices and active contracts for unrecorded services.' },
      { ar: 'احتساب المبلغ المستحق بدقة (فعلي من العداد/العقد أو تقدير مهني موثق).', en: 'Measure the exact or reasonably estimated obligation with documentation.' },
      { ar: 'إثبات قيد الاستحقاق: مدين المصروف، دائن مصروفات مستحقة (التزام متداول).', en: 'Post accrual: debit Expense, credit Accrued Expenses (current liability).' },
      { ar: 'عند وصول الفاتورة أو السداد في الفترة التالية، يُقفل حساب المصروف المستحق لتجنب تحميل المصروف مرتين.', en: 'Clear Accrued Expenses upon invoicing/payment next period to prevent double-counting.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد إثبات كهرباء ومياه مستحقة في 31 ديسمبر',
        titleEn: 'Year-end accrual for unpaid utilities (Dec 31)',
        noteAr: 'المدين: مصروف المرافق يزيد لأن الخدمة استُهلكت. الدائن: التزام متداول يثبت المبلغ المستحق سداده.',
        noteEn: 'Debit increases period expense; Credit creates a current liability for unpaid service.',
        lines: [
          { accountAr: 'مصروف كهرباء ومياه ومرافق', accountEn: 'Utilities Expense', debit: 18500 },
          { accountAr: 'مصروفات مستحقة — مرافق', accountEn: 'Accrued Expenses — Utilities', credit: 18500 },
        ],
      },
      {
        titleAr: 'قيد سداد الفاتورة الفعلية في يناير (بافتراض تطابق القيمة 18,500 ج.م)',
        titleEn: 'Settling actual utility bill in January (exact match)',
        noteAr: 'المدين: إقفال الالتزام المستحق (لا يُحمل المصروف مرة ثانية). الدائن: نقص النقدية بالبنك.',
        noteEn: 'Debit settles the accrued liability (no second expense hit); Credit reduces bank cash.',
        lines: [
          { accountAr: 'مصروفات مستحقة — مرافق', accountEn: 'Accrued Expenses — Utilities', debit: 18500 },
          { accountAr: 'النقدية بالبنك', accountEn: 'Cash at Bank', credit: 18500 },
        ],
      },
    ],
    example: {
      titleAr: 'مثال رقمي متكامل: مصروف فائدة قرض واستشارة نهاية العام (مثال تعليمي)',
      titleEn: 'Integrated Example: Year-End Accrued Interest & Audit Fee (Educational)',
      scenarioAr: 'بافتراض وجود قرض بقيمة 600,000 ج.م بفائدة تقديرية تعليمية 12% سنوياً تُسدد نصف سنوياً ولم يُدفع آخر شهرين (نوفمبر وديسمبر)، وأتعاب مراجعة متفق عليها 24,000 ج.م لم تُفوتر بعد:',
      scenarioEn: 'Assuming a 600,000 EGP loan at an illustrative 12% p.a. rate with 2 unpaid months (Nov–Dec), plus 24,000 EGP unbilled audit fee:',
      rows: [
        { labelAr: 'الفائدة المستحقة لشهرين (600,000 × 12% × 2/12)', labelEn: '2-month accrued interest', valueAr: '12,000 ج.م', valueEn: '12,000 EGP' },
        { labelAr: 'أتعاب المراجعة المستحقة', labelEn: 'Accrued audit fee', valueAr: '24,000 ج.م', valueEn: '24,000 EGP' },
        { labelAr: 'إجمالي المصروفات المستحقة بالمركز المالي', labelEn: 'Total accrued liabilities (BS)', valueAr: '36,000 ج.م', valueEn: '36,000 EGP' },
        { labelAr: 'إجمالي الأثر على مصروفات قائمة الدخل', labelEn: 'Total income statement expense impact', valueAr: '36,000 ج.م', valueEn: '36,000 EGP' },
      ],
      noteAr: 'إغفال هذا القيد يُضخم صافي ربح العام بمقدار 36,000 ج.م ويُخفي التزامات حقيقية.',
      noteEn: 'Omitting this accrual overstates net profit and understates liabilities by 36,000 EGP.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'زيادة المصروفات التشغيلية/التمويلية وخفض صافي الربح بما يخص الفترة فعلياً.', effectEn: 'Increases period expenses and reduces net profit accurately.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'زيادة الالتزامات المتداولة ضمن «مصروفات مستحقة وأرصدة دائنة أخرى».', effectEn: 'Increases current liabilities under Accrued Expenses.' },
    ],
    commonMistakes: [
      { mistakeAr: 'قيد الفاتورة في يناير كمصروف جديد دون إقفال الاستحقاق المرحّل من ديسمبر.', mistakeEn: 'Expensing the January invoice again without reversing/clearing the December accrual.', fixAr: 'ربط سداد الفاتورة بحساب المصروف المستحق أو استخدام قيود عكسية آلية في 1 يناير.', fixEn: 'Clear the accrued account on settlement or post auto-reversing entries on Jan 1.' },
    ],
    auditChecklist: [
      { ar: 'فحص مدفوعات أول 60 يوماً بعد نهاية السنة لكشف الالتزامات غير المسجلة.', en: 'Review disbursements during the first 60 days post year-end for unrecorded liabilities.' },
      { ar: 'مقارنة أرصدة المصروفات المستحقة بالعام السابق والتأكد من إقفالها بالكامل.', en: 'Confirm prior-year accruals cleared accurately in the current year.' },
    ],
    quiz: [
      {
        questionAr: 'إذا سُجل إثبات مصروف مستحق بمبلغ 18,500 ج.م في ديسمبر، ما أثر تجاهل إقفاله عند دفع الفاتورة في يناير؟',
        questionEn: 'If a 18,500 EGP accrual in Dec is NOT cleared when paid in Jan (and expensed again), what happens?',
        optionsAr: [
          'تضخم مصروفات يناير وبقاء التزام وهمي في الميزانية',
          'انخفاض الأصول الثابتة',
          'زيادة رأس المال',
          'عدم تأثر القوائم المالية إطلاقاً',
        ],
        optionsEn: [
          'Jan expenses are overstated and a phantom liability remains',
          'Fixed assets decrease',
          'Share capital increases',
          'No impact on financial statements',
        ],
        correctIndex: 0,
        explanationAr: 'تكرار تحميل المصروف يضخم مصروفات يناير ويُبقي رصيداً دائناً غير حقيقي في المصروفات المستحقة.',
        explanationEn: 'Double-recording inflates January expense and leaves an overstated liability.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 1 — أساس الاستحقاق في المحاسبة', labelEn: 'IAS 1 — Accrual Basis', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 2. المصروفات المقدمة
  {
    id: 'prepaid-expenses-amortization',
    categoryId: 'financial',
    titleAr: 'المصروفات المقدمة وجداول الإطفاء الشهري والسنوي',
    titleEn: 'Prepaid Expenses & Monthly Amortization Schedules',
    summaryAr: 'كيفية رسملة المدفوعات المقدمة (إيجار، تأمين، اشتراكات، صيانة) كأصل متداول وتوزيعها بدقة على فترات الاستفادة.',
    summaryEn: 'Capitalizing upfront payments (rent, insurance, subscriptions, maintenance) as current assets and amortizing them systematically.',
    keywords: ['المصروفات المقدمة', 'مصروف مدفوع مقدما', 'إطفاء المقدمات', 'إيجار مقدم', 'تأمين مقدم', 'prepaid expenses', 'amortization', 'deferrals'],
    level: 'beginner',
    readTimeMinutes: 6,
    popularityRank: 15,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['accrued-prepaid-expenses', 'accrued-expenses-deep-dive', 'adjusted-trial-balance-preparation'],
    definitionAr: 'المصروف المدفوع مقدماً هو مبلغ نقدي دُفع فعلاً مقابل خدمات أو منافع لم تُستنفد بعد وستمتد لأكثر من فترة محاسبية شهرية أو سنوية (مثل وثيقة تأمين سنوية أو إيجار مقدم أو اشتراك برنامج سحابي). ويُصنَّف كأصل متداول حتى يتحول تدريجياً إلى مصروف.',
    definitionEn: 'A prepaid expense is cash paid in advance for services or benefits spanning future periods (insurance, rent, SaaS subscriptions). It is carried as a current asset and systematically expensed as consumed.',
    objectiveAr: 'منع تشويه أرباح شهر الدفع وتوزيع التكلفة بعدالة زمنية على كل فترة تستفيد من الخدمة.',
    objectiveEn: 'Prevent distorting the payment month’s profit by allocating costs evenly across benefited periods.',
    whenToUseAr: 'عند سداد عقود تغطي عدة أشهر أو سنوات مثل الإيجارات والتأمين والبرمجيات وعقود الصيانة السنوية.',
    whenToUseEn: 'Whenever paying multi-month or annual contracts upfront.',
    requiredDocuments: [
      { ar: 'العقد أو البوليصة موضحاً بها تاريخ بدء وانتهاء التغطية', en: 'Contract or policy clearly stating coverage start and end dates' },
      { ar: 'جدول إطفاء المقدمات الشهري (Prepayment Schedule)', en: 'Monthly prepayment amortization schedule' },
    ],
    steps: [
      { ar: 'تسجيل كامل المبلغ المسدد في حساب أصل «مصروف مدفوع مقدماً» عند الدفع.', en: 'Record upfront payment to a Prepaid Expense asset account.' },
      { ar: 'حساب القسط الشهري: إجمالي المبلغ ÷ عدد أشهر التغطية الفعلية.', en: 'Compute monthly charge: Total Amount ÷ Months of Coverage.' },
      { ar: 'ترحيل قيد الإطفاء في نهاية كل شهر وتحميل المصروف الفعلي مع تخفيض الأصل المقدم.', en: 'Post monthly amortization debiting Expense and crediting Prepaid.' },
    ],
    journalEntries: [
      {
        titleAr: 'سداد وثيقة تأمين سنوية بمبلغ 72,000 ج.م من 1 أبريل حتى 31 مارس',
        titleEn: 'Paying annual insurance policy (72,000 EGP, Apr 1 – Mar 31)',
        noteAr: 'المدين: أصل متداول (حق الحصول على تغطية تأمينية). الدائن: انخفاض النقدية بالبنك.',
        noteEn: 'Debit creates Prepaid Insurance asset; Credit reduces cash.',
        lines: [
          { accountAr: 'تأمين مدفوع مقدماً (أصل متداول)', accountEn: 'Prepaid Insurance (Current Asset)', debit: 72000 },
          { accountAr: 'النقدية بالبنك', accountEn: 'Cash at Bank', credit: 72000 },
        ],
      },
      {
        titleAr: 'إطفاء 9 أشهر تخص السنة الحالية (9 × 6,000 = 54,000 ج.م)',
        titleEn: 'Amortizing 9 months belonging to current year (54,000 EGP)',
        noteAr: 'المدين: إثبات مصروف التأمين للفترة المستنفدة. الدائن: تخفيض الأصل المقدم بما استُخدم.',
        noteEn: 'Debit recognizes consumed insurance expense; Credit reduces remaining prepaid asset.',
        lines: [
          { accountAr: 'مصروف التأمين', accountEn: 'Insurance Expense', debit: 54000 },
          { accountAr: 'تأمين مدفوع مقدماً', accountEn: 'Prepaid Insurance', credit: 54000 },
        ],
      },
    ],
    example: {
      titleAr: 'جدول رصيد التأمين المقدم آخر السنة (مثال تعليمي)',
      titleEn: 'Year-End Prepaid Insurance Balance (Educational Example)',
      scenarioAr: 'بافتراض تغطية 12 شهراً بقيمة 72,000 ج.م (6,000 ج.م/شهر) بدءاً من 1 أبريل وحتى نهاية ديسمبر (9 أشهر مستنفدة):',
      scenarioEn: '12-month policy of 72,000 EGP (6,000 EGP/month) starting Apr 1 through Dec 31 (9 months consumed):',
      rows: [
        { labelAr: 'إجمالي المبلغ المسدد مقدماً', labelEn: 'Total paid upfront', valueAr: '72,000 ج.م', valueEn: '72,000 EGP' },
        { labelAr: 'المصروف المحمّل على قائمة الدخل (9 أشهر)', labelEn: 'Income statement expense (9 mo)', valueAr: '54,000 ج.م', valueEn: '54,000 EGP' },
        { labelAr: 'الرصيد المتبقي كأصل متداول (3 أشهر للعام التالي)', labelEn: 'Ending prepaid asset (3 mo)', valueAr: '18,000 ج.م', valueEn: '18,000 EGP' },
      ],
      noteAr: 'الرصيد 18,000 ج.م يُطفأ خلال يناير وفبراير ومارس من العام التالي بمعدل 6,000 ج.م شهرياً.',
      noteEn: 'The remaining 18,000 EGP amortizes evenly across Jan–Mar next year.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'تتحمل بنصيب الفترة المستنفد فقط (54,000 ج.م) وليس كامل الدفعة.', effectEn: 'Absorbs only the consumed portion (54,000 EGP).' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'يظهر الجزء غير المستنفد (18,000 ج.م) ضمن الأصول المتداولة.', effectEn: 'Shows unconsumed portion (18,000 EGP) in current assets.' },
    ],
    commonMistakes: [
      { mistakeAr: 'ترك رصيد المصروف المقدم كما هو دون إطفاء شهري حتى نهاية العام أو نسيان إلغاء عقد تم فسخه.', mistakeEn: 'Leaving prepaid balances untouched without monthly amortization or ignoring cancelled contracts.', fixAr: 'مطابقة جدول الإطفاء مع الأستاذ العام شهرياً ومراجعة استمرارية كل عقد.', fixEn: 'Tie the amortization schedule to GL monthly and review active policies.' },
    ],
    auditChecklist: [
      { ar: 'إعادة احتساب نصيب الأشهر المستنفدة والمتبقية لكل عقد جوهري.', en: 'Recalculate consumed vs. remaining months for material contracts.' },
    ],
    quiz: [
      {
        questionAr: 'دُفع اشتراك برنامج محاسبي سنوي بقيمة 24,000 ج.م في 1 أكتوبر. ما رصيد المصروف المقدم في 31 ديسمبر؟',
        questionEn: 'An annual software plan of 24,000 EGP is paid on Oct 1. What is Prepaid Expense on Dec 31?',
        optionsAr: ['18,000 ج.م', '6,000 ج.م', '24,000 ج.م', '12,000 ج.م'],
        optionsEn: ['18,000 EGP', '6,000 EGP', '24,000 EGP', '12,000 EGP'],
        correctIndex: 0,
        explanationAr: 'استُنفدت 3 أشهر (أكتوبر–ديسمبر) بقيمة 6,000 ج.م، ويتبقى 9 أشهر كأصل مقدم = 18,000 ج.م.',
        explanationEn: '3 months (6,000 EGP) are expensed; 9 months (18,000 EGP) remain prepaid.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 1 — تصنيف الأصول المتداولة', labelEn: 'IAS 1 — Current Assets Classification', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 3. الإيرادات المستحقة
  {
    id: 'accrued-revenues-accounting',
    categoryId: 'financial',
    titleAr: 'الإيرادات المستحقة (إيرادات مكتسبة لم تُفوتر أو تُحصل بعد)',
    titleEn: 'Accrued Revenues (Unbilled Earned Revenue)',
    summaryAr: 'إثبات الإيرادات التي تحققت فعلاً بأداء الخدمة أو تسليم السلعة خلال الفترة قبل إصدار الفاتورة أو تحصيل النقدية.',
    summaryEn: 'Recognizing revenue earned through service delivery or performance prior to invoicing or cash receipt.',
    keywords: ['الإيرادات المستحقة', 'إيراد مستحق', 'فوائد مستحقة', 'إيرادات غير مفوترة', 'accrued revenue', 'unbilled receivable', 'contract asset'],
    level: 'intermediate',
    readTimeMinutes: 6,
    popularityRank: 16,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['deferred-unearned-revenues', 'adjusting-and-closing-entries', 'receivables-bad-debts'],
    definitionAr: 'الإيراد المستحق هو إيراد اكتسبته المنشأة فعلياً بإنجاز التزامها التعاقدي خلال الفترة الحالية (مثل فائدة وديعة بنكية مستحقة أو خدمة استشارية أُنجزت ولم تُصدر فاتورتها بعد)، لكنه لم يُحصل نقداً ولم يُفوتر حتى تاريخ إعداد القوائم.',
    definitionEn: 'Accrued revenue is revenue earned during the current period (e.g., accrued deposit interest or completed consulting work) that has not yet been billed or collected by period-end.',
    objectiveAr: 'عدم إغفال إيرادات تخص الفترة الحالية وضمان تطابق قائمة الدخل مع الإنجاز الفعلي.',
    objectiveEn: 'Ensure earned revenues are recognized in the proper period alongside their related costs.',
    whenToUseAr: 'في نهاية الفترة للودائع البنكية، وعقود الإيجار المؤجرة للغير، والمشاريع/الخدمات المنجزة قبل إصدار الفاتورة.',
    whenToUseEn: 'At period-end for bank deposits, rental income, and delivered unbilled services.',
    requiredDocuments: [
      { ar: 'شهادات/عقود الودائع البنكية أو عقود الإيجار والخدمات', en: 'Deposit certificates, lease contracts, or signed service agreements' },
      { ar: 'محاضر إنجاز الخدمة المعتمدة من العميل (Acceptance Note)', en: 'Signed client service acceptance certificates' },
    ],
    steps: [
      { ar: 'التأكد من تحقق شروط الاعتراف بالإيراد (إتمام الخدمة/انتقال السيطرة) وفق IFRS 15.', en: 'Verify performance obligation satisfaction under IFRS 15.' },
      { ar: 'إثبات الإيراد المستحق كأصل متداول مقابل حساب الإيراد.', en: 'Debit Accrued Revenue / Unbilled Receivable and credit Revenue.' },
      { ar: 'عند إصدار الفاتورة أو التحصيل في الفترة التالية، يُقفل حساب الإيراد المستحق.', en: 'Clear the accrued asset upon formal invoicing or collection.' },
    ],
    journalEntries: [
      {
        titleAr: 'إثبات فائدة وديعة بنكية مستحقة عن الربع الأخير (غير مضافة بالكشف بعد)',
        titleEn: 'Accruing bank deposit interest earned for Q4',
        noteAr: 'المدين: حق مالي مستحق التحصيل (أصل متداول). الدائن: إثبات إيراد الفوائد الذي يخص الفترة.',
        noteEn: 'Debit records the asset right to receive cash; Credit recognizes Q4 interest income.',
        lines: [
          { accountAr: 'إيرادات فوائد بنكية مستحقة (أصل متداول)', accountEn: 'Accrued Interest Receivable', debit: 15000 },
          { accountAr: 'إيرادات فوائد بنكية', accountEn: 'Bank Interest Income', credit: 15000 },
        ],
      },
      {
        titleAr: 'تحصيل الفائدة في يناير من البنك',
        titleEn: 'Collecting accrued interest in January',
        noteAr: 'المدين: زيادة البنك. الدائن: إقفال الأصل المستحق دون إعادة تسجيل الإيراد.',
        noteEn: 'Debit increases bank balance; Credit clears receivable without double-counting income.',
        lines: [
          { accountAr: 'النقدية بالبنك', accountEn: 'Cash at Bank', debit: 15000 },
          { accountAr: 'إيرادات فوائد بنكية مستحقة', accountEn: 'Accrued Interest Receivable', credit: 15000 },
        ],
      },
    ],
    example: {
      titleAr: 'حساب فائدة وديعة بنكية مستحقة (مثال تعليمي)',
      titleEn: 'Accrued Deposit Interest Calculation (Educational)',
      scenarioAr: 'وديعة بنكية بقيمة 1,000,000 ج.م بمعدل عائد تعليمي افتراضي 18% سنوياً تستحق الصرف يوم 15 يناير، والمطلوب إثبات نصيب ديسمبر (30 يوماً بافتراض السنة 360 يوماً):',
      scenarioEn: '1,000,000 EGP deposit at an illustrative 18% p.a. rate payable Jan 15; accrue Dec (30/360 days):',
      rows: [
        { labelAr: 'العائد السنوي الافتراضي', labelEn: 'Annual illustrative interest', valueAr: '180,000 ج.م', valueEn: '180,000 EGP' },
        { labelAr: 'نصيب شهر ديسمبر (180,000 × 30/360)', labelEn: 'December accrued interest', valueAr: '15,000 ج.م', valueEn: '15,000 EGP' },
      ],
      noteAr: 'المثال افتراضي لتوضيح معالجة الاستحقاق؛ استخدم سعر العائد الفعلي وعدد الأيام بعقد البنك.',
      noteEn: 'Illustrative rate/day-count; apply actual bank contract terms in practice.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'زيادة إيرادات الفترة الحالية وصافي الربح.', effectEn: 'Increases current-period revenue and net profit.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'زيادة الأصول المتداولة (أرصدة مدينة أخرى / أصول عقود).', effectEn: 'Increases current assets (unbilled receivables / contract assets).' },
    ],
    commonMistakes: [
      { mistakeAr: 'الاعتراف بإيراد مستحق لمجرد توقيع عقد قبل إنجاز أي جزء من الخدمة.', mistakeEn: 'Recognizing accrued revenue upon signing before delivering any performance.', fixAr: 'ربط الإثبات بمؤشر إنجاز موثق وليس بتوقيع العقد.', fixEn: 'Recognize only as performance obligations are satisfied.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة الإيرادات المستحقة غير المفوترة مع الفواتير الصادرة فعلياً بعد نهاية العام.', en: 'Trace year-end unbilled revenue to subsequent customer invoices.' },
    ],
    quiz: [
      {
        questionAr: 'ما طبيعة حساب «الإيرادات المستحقة» في قائمة المركز المالي؟',
        questionEn: 'How are Accrued Revenues classified on the Balance Sheet?',
        optionsAr: ['أصل متداول', 'التزام متداول', 'حقوق ملكية', 'مصروف تشغيلي'],
        optionsEn: ['Current asset', 'Current liability', 'Equity', 'Operating expense'],
        correctIndex: 0,
        explanationAr: 'لأنها تمثل حقاً مالياً مكتسباً للمنشأة لدى الغير لم يُحصل بعد.',
        explanationEn: 'They represent an earned right to collect future cash or invoice.',
      },
    ],
    references: [
      { labelAr: 'معيار IFRS 15 — الإيراد من العقود مع العملاء', labelEn: 'IFRS 15 — Revenue from Contracts', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 4. الإيرادات المقدمة
  {
    id: 'deferred-unearned-revenues',
    categoryId: 'financial',
    titleAr: 'الإيرادات المقدمة والدفعات المستلمة من العملاء قبل الأداء',
    titleEn: 'Deferred / Unearned Revenues & Customer Contract Liabilities',
    summaryAr: 'التعامل المحاسبي مع الاشتراكات السنوية وعربون العقود والدفعات المقدمة، وجدولة الاعتراف بها كإيراد عند التنفيذ.',
    summaryEn: 'Accounting for annual subscriptions, retainers, and advance deposits as contract liabilities recognized over time.',
    keywords: ['الإيرادات المقدمة', 'إيراد غير مكتسب', 'التزامات عقود', 'عربون عملاء', 'اشتراكات مقدمة', 'deferred revenue', 'unearned revenue', 'contract liability'],
    level: 'intermediate',
    readTimeMinutes: 6,
    popularityRank: 17,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['accrued-revenues-accounting', 'accrued-prepaid-expenses', 'construction-accounting-guide'],
    definitionAr: 'الإيراد المقدم (غير المكتسب) هو مبلغ نقدي تحصّله المنشأة من العميل مقدماً قبل تقديم الخدمة أو تسليم البضاعة. ولا يُعد إيراداً لحظة القبض بل التزاماً متداولاً (التزام عقد) يتحول تدريجياً إلى إيراد فعلي عند تنفيذ الالتزام.',
    definitionEn: 'Deferred (unearned) revenue is cash collected from a customer before goods or services are delivered. It is recorded as a current contract liability and recognized as revenue only upon performance.',
    objectiveAr: 'تجنب تضخيم أرباح العام الحالي بمبالغ لم تُنفذ خدماتها بعد والالتزام بمعيار IFRS 15.',
    objectiveEn: 'Prevent premature revenue recognition and comply with IFRS 15.',
    whenToUseAr: 'في شركات البرمجيات (SaaS)، الدورات التدريبية، الاشتراكات السنوية، عقود الصيانة، والمقاولات.',
    whenToUseEn: 'Used in SaaS, training academies, maintenance contracts, memberships, and contracting.',
    requiredDocuments: [
      { ar: 'عقد الاشتراك أو التوريد وإيصال/إشعار التحويل البنكي', en: 'Subscription/supply contract and bank receipt slip' },
      { ar: 'جدول توزيع الإيراد المقدم على أشهر التنفيذ', en: 'Deferred revenue recognition schedule' },
    ],
    steps: [
      { ar: 'عند القبض: مدين البنك، دائن «إيرادات مقدمة / التزام عقد».', en: 'On receipt: debit Bank, credit Deferred Revenue (liability).' },
      { ar: 'نهاية كل شهر/مرحلة: تحويل الجزء المنفذ فقط إلى حساب الإيراد.', en: 'Each period: transfer only the earned portion from liability to Revenue.' },
      { ar: 'مطابقة رصيد الإيرادات المقدمة مع العقود السارية غير المكتملة.', en: 'Reconcile ending liability balance to remaining unfulfilled contracts.' },
    ],
    journalEntries: [
      {
        titleAr: 'استلام اشتراك صيانة سنوي مقدماً بقيمة 60,000 ج.م في 1 يوليو',
        titleEn: 'Receiving 12-month maintenance contract upfront (60,000 EGP, Jul 1)',
        noteAr: 'المدين: زيادة البنك. الدائن: التزام على الشركة بأداء خدمة الصيانة لمدة 12 شهراً.',
        noteEn: 'Debit increases cash; Credit establishes a contract liability for future service.',
        lines: [
          { accountAr: 'النقدية بالبنك', accountEn: 'Cash at Bank', debit: 60000 },
          { accountAr: 'إيرادات صيانة مقدمة (التزام متداول)', accountEn: 'Deferred Maintenance Revenue', credit: 60000 },
        ],
      },
      {
        titleAr: 'الاعتراف بإيراد 6 أشهر (يوليو – ديسمبر = 30,000 ج.م)',
        titleEn: 'Recognizing 6 months earned revenue (Jul–Dec = 30,000 EGP)',
        noteAr: 'المدين: تخفيض الالتزام بما نُفّذ. الدائن: إثبات إيراد السنة الحالية.',
        noteEn: 'Debit reduces unearned liability; Credit recognizes earned revenue.',
        lines: [
          { accountAr: 'إيرادات صيانة مقدمة', accountEn: 'Deferred Maintenance Revenue', debit: 30000 },
          { accountAr: 'إيرادات خدمات صيانة', accountEn: 'Maintenance Service Revenue', credit: 30000 },
        ],
      },
    ],
    example: {
      titleAr: 'رصيد الإيراد المقدم في 31 ديسمبر (مثال تعليمي)',
      titleEn: 'Year-End Deferred Revenue Balance (Educational)',
      scenarioAr: 'عقد صيانة سنوي مدفوع مقدماً في 1 يوليو بمبلغ 60,000 ج.م (5,000 ج.م شهرياً، قبل الضريبة):',
      scenarioEn: '12-month prepaid contract from Jul 1 of 60,000 EGP (5,000 EGP/mo, pre-tax):',
      rows: [
        { labelAr: 'المقبوض مقدماً', labelEn: 'Cash collected upfront', valueAr: '60,000 ج.م', valueEn: '60,000 EGP' },
        { labelAr: 'الإيراد المكتسب في قائمة الدخل (6 أشهر)', labelEn: 'Revenue recognized (6 mo)', valueAr: '30,000 ج.م', valueEn: '30,000 EGP' },
        { labelAr: 'الرصيد المتبقي كالتزام متداول', labelEn: 'Remaining contract liability (BS)', valueAr: '30,000 ج.م', valueEn: '30,000 EGP' },
      ],
      noteAr: 'يُعترف بالرصيد المتبقي (30,000 ج.م) خلال النصف الأول من العام التالي.',
      noteEn: 'Remaining 30,000 EGP is recognized across H1 of the following year.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'لا يتأثر بالإيراد إلا بمقدار الجزء المنفذ فعلياً خلال الفترة.', effectEn: 'Recognizes strictly the delivered portion.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'زيادة النقدية (أصل) مقابل التزام متداول (إيراد مقدم) لحين التنفيذ.', effectEn: 'Increases cash and current contract liability.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تسجيل كامل الدفعة السنوية كإيراد في شهر التحصيل لمجرد دخول النقدية للبنك.', mistakeEn: 'Booking full upfront cash as immediate revenue.', fixAr: 'الفصل التام بين توقيت التحصيل النقدي وتوقيت اكتساب الإيراد.', fixEn: 'Separate cash collection timing from revenue satisfaction.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة كشف العقود المفتوحة مع رصيد الإيرادات المقدمة بدفتر الأستاذ.', en: 'Tie open customer contracts to the deferred revenue GL balance.' },
    ],
    quiz: [
      {
        questionAr: 'استلمت أكاديمية تدريبية 40,000 ج.م مقابل دورات ستبدأ الشهر القادم. كيف يُعالج المبلغ عند القبض؟',
        questionEn: 'A training center collects 40,000 EGP for courses starting next month. How is it recorded?',
        optionsAr: [
          'مدين: النقدية | دائن: إيرادات مقدمة (التزام متداول)',
          'مدين: النقدية | دائن: إيرادات الدورات فوراً',
          'مدين: المصروفات | دائن: النقدية',
          'مدين: العملاء | دائن: رأس المال',
        ],
        optionsEn: [
          'Debit Cash | Credit Deferred Revenue (liability)',
          'Debit Cash | Credit Course Revenue immediately',
          'Debit Expenses | Credit Cash',
          'Debit AR | Credit Capital',
        ],
        correctIndex: 0,
        explanationAr: 'الخدمة لم تُقدم بعد، لذا ينشأ التزام عقدي لحين تنفيذ الدورات.',
        explanationEn: 'No service has been delivered yet, so a contract liability arises.',
      },
    ],
    references: [
      { labelAr: 'معيار IFRS 15 — التزامات العقود', labelEn: 'IFRS 15 — Contract Liabilities', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 5. أوراق القبض
  {
    id: 'notes-receivable-discounting',
    categoryId: 'financial',
    titleAr: 'أوراق القبض: الاستلام والتحصيل والقطع لدى البنك والرفض',
    titleEn: 'Notes Receivable: Receipt, Collection, Bank Discounting & Dishonor',
    summaryAr: 'إدارة الشيكات الآجلة والكمبيالات والسندات الإذنية الواردة من العملاء، ومعالجة خصمها لدى البنك أو ارتدادها.',
    summaryEn: 'Tracking post-dated checks and promissory notes from customers, including bank collection, discounting, and dishonor.',
    keywords: ['أوراق القبض', 'الكمبيالات', 'الشيكات الآجلة', 'السند الإذني', 'قطع الأوراق', 'شيكات تحت التحصيل', 'notes receivable', 'promissory notes', 'discounting'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 18,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['notes-payable-management', 'receivables-bad-debts', 'bank-reconciliation-guide'],
    existingPageLinks: [
      { path: '/accounting/customers', labelAr: 'الانتقال لوحدة العملاء', labelEn: 'Go to Customers Module' },
    ],
    definitionAr: 'أوراق القبض هي تعهدات مكتوبة غير مشروطة (كمبيالات، سندات إذنية، أو شيكات آجلة التواريخ) تستلمها المنشأة من عملائها سداداً لمديونياتهم في تواريخ استحقاق محددة، وتمثل أصلاً متداولاً (أو غير متداول إذا تجاوز استحقاقها سنة).',
    definitionEn: 'Notes receivable are written unconditional promises (promissory notes, bills of exchange, post-dated checks) received from customers maturing on fixed dates.',
    objectiveAr: 'توثيق حقوق المنشأة القانونية ومراقبة تواريخ الاستحقاق ومنع ارتداد الأوراق أو نسيان تحصيلها.',
    objectiveEn: 'Protect legal claims, track maturity dates, and manage collection/dishonor timely.',
    whenToUseAr: 'عند تسوية مديونية عميل بشيكات آجلة أو كمبيالات، أو إرسالها للتحصيل/الخصم في البنك.',
    whenToUseEn: 'Used whenever settling AR via post-dated checks or promissory notes.',
    requiredDocuments: [
      { ar: 'صورة الورقة التجارية وحافظة استلام أوراق القبض المرقّمة', en: 'Copy of note/check and sequentially numbered receipt voucher' },
      { ar: 'حافظة إرسال برسم التحصيل أو إشعار البنك بالتحصيل أو الرفض', en: 'Bank collection deposit slip or debit/credit advice' },
    ],
    steps: [
      { ar: 'إثبات استلام الورقة بجعل «أوراق القبض» مدينة و«العملاء» دائنين.', en: 'Debit Notes Receivable and credit Accounts Receivable on receipt.' },
      { ar: 'عند إرسالها للبنك تُنقل لحساب وسيط «أوراق قبض برسم التحصيل» لإحكام الرقابة.', en: 'Reclassify to Notes for Collection when lodged at bank.' },
      { ar: 'عند التحصيل يُجعل البنك مديناً، وعند الارتداد/الرفض تُعاد المديونية على حساب العميل فوراً.', en: 'Debit Bank on clearing, or reinstate customer AR immediately upon dishonor.' },
    ],
    journalEntries: [
      {
        titleAr: 'استلام كمبيالة / شيك آجل من عميل سداداً لمديونيته',
        titleEn: 'Receiving a customer note/post-dated check',
        noteAr: 'المدين: استبدال دين عادي بأصل موثق (أوراق قبض). الدائن: إقفال مديونية العميل المفتوحة.',
        noteEn: 'Debit creates Notes Receivable; Credit settles open Accounts Receivable.',
        lines: [
          { accountAr: 'أوراق القبض (شيكات/كمبيالات)', accountEn: 'Notes Receivable', debit: 100000 },
          { accountAr: 'العملاء', accountEn: 'Accounts Receivable', credit: 100000 },
        ],
      },
      {
        titleAr: 'قطع (خصم) الورقة لدى البنك بمصاريف وفائدة خصم 3,000 ج.م',
        titleEn: 'Discounting note at bank (3,000 EGP discount fee)',
        noteAr: 'المدين: صافي المحصل بالبنك + مصروف الخصم. الدائن: إقفال أوراق القبض (مع متابعة الالتزام العرضي لحين التحصيل).',
        noteEn: 'Debit net cash and discount fee; Credit Notes Receivable (monitor contingent liability if with recourse).',
        lines: [
          { accountAr: 'النقدية بالبنك (الصافي)', accountEn: 'Cash at Bank (Net)', debit: 97000 },
          { accountAr: 'مصروف فوائد وعمولات خصم أوراق', accountEn: 'Note Discounting Expense', debit: 3000 },
          { accountAr: 'أوراق القبض (أو خصم أوراق قبض)', accountEn: 'Notes Receivable', credit: 100000 },
        ],
      },
    ],
    example: {
      titleAr: 'ملخص حالة رفض ورقة قبض بقيمة 100,000 ج.م (مثال تعليمي)',
      titleEn: 'Dishonored Note Impact Summary (Educational)',
      scenarioAr: 'في حال رفض البنك تحصيل الورقة (رصيد غير كافٍ) وتحميل رسوم بروتستو/ارتداد 500 ج.م على الشركة لتحميلها للعميل:',
      scenarioEn: 'If the bank dishonors the 100,000 EGP note and charges 500 EGP return fee recoverable from customer:',
      rows: [
        { labelAr: 'إعادة إثبات مديونية العميل (مدين)', labelEn: 'Reinstated Customer AR (Dr)', valueAr: '100,500 ج.م', valueEn: '100,500 EGP' },
        { labelAr: 'إقفال ورقة القبض المرفوضة (دائن)', labelEn: 'Dishonored Note cleared (Cr)', valueAr: '100,000 ج.م', valueEn: '100,000 EGP' },
        { labelAr: 'النقدية بالبنك — رسوم الارتداد (دائن)', labelEn: 'Bank fee deducted (Cr)', valueAr: '500 ج.م', valueEn: '500 EGP' },
      ],
      noteAr: 'يُحتفظ بالورقة الأصلية كسند قانوني للمطالبة ويُراجع مخصص الديون المشكوك فيها عند تعثر العميل.',
      noteEn: 'Retain the dishonored instrument for legal recovery and reassess ECL allowance.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'تظهر ضمن الأصول المتداولة مستقلة عن العملاء العاديين.', effectEn: 'Presented separately under current assets.' },
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'تؤثر عمولات وفوائد الخصم على المصروفات التمويلية.', effectEn: 'Discounting fees affect finance expenses.' },
    ],
    commonMistakes: [
      { mistakeAr: 'إبقاء شيك مرتد داخل حساب أوراق القبض أو اعتبار الشيك الآجل نقدية متاحة بالبنك فوراً.', mistakeEn: 'Treating post-dated checks as available bank cash immediately.', fixAr: 'إبقاء الورقة في أوراق القبض حتى إشعار التحصيل الفعلي وإعادة المرفوض للعميل.', fixEn: 'Keep in Notes Receivable until cleared; reinstate dishonored items to AR.' },
    ],
    auditChecklist: [
      { ar: 'جرد حافظة أوراق القبض بالخزينة ومطابقتها مع كشف البنك للأوراق برسم التحصيل.', en: 'Physically count notes on hand and agree lodged notes to bank confirmations.' },
    ],
    quiz: [
      {
        questionAr: 'عند ارتداد شيك عميل (بدون رصيد) بعد إيداعه للتحصيل، ما القيد السليم؟',
        questionEn: 'When a customer note/check is dishonored (NSF), what is the correct entry?',
        optionsAr: [
          'مدين: العملاء | دائن: أوراق القبض (أو البنك)',
          'مدين: أوراق القبض | دائن: المبيعات',
          'مدين: رأس المال | دائن: العملاء',
          'لا يتم عمل أي قيد',
        ],
        optionsEn: [
          'Debit Accounts Receivable | Credit Notes Receivable (or Bank)',
          'Debit Notes Receivable | Credit Sales',
          'Debit Capital | Credit AR',
          'No entry needed',
        ],
        correctIndex: 0,
        explanationAr: 'الارتداد يعيد المديونية المفتوحة على حساب العميل لمواصلة التحصيل والمتابعة القانونية.',
        explanationEn: 'Dishonoring restores the receivable balance on the customer account.',
      },
    ],
    references: [
      { labelAr: 'معيار IFRS 9 — إلغاء الاعتراف بالأصول المالية', labelEn: 'IFRS 9 — Derecognition of Financial Assets', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 6. أوراق الدفع
  {
    id: 'notes-payable-management',
    categoryId: 'financial',
    titleAr: 'أوراق الدفع: الشيكات والكمبيالات الصادرة وجدولة الاستحقاق',
    titleEn: 'Notes Payable: Post-Dated Checks, Maturity Tracking & Settlement',
    summaryAr: 'إثبات الشيكات الآجلة والكمبيالات المحررة للموردين، ومراقبة التزامات السيولة القادمة قبل مواعيد الاستحقاق.',
    summaryEn: 'Recording issued post-dated checks and promissory notes, tracking upcoming cash maturities, and preventing overdrafts.',
    keywords: ['أوراق الدفع', 'شيكات آجلة صادرة', 'كمبيالات دائنة', 'مواعيد الاستحقاق', 'notes payable', 'post-dated checks issued'],
    level: 'intermediate',
    readTimeMinutes: 6,
    popularityRank: 19,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['notes-receivable-discounting', 'suppliers-purchases-sales', 'advanced-bank-reconciliation-treasury'],
    existingPageLinks: [
      { path: '/accounting/suppliers', labelAr: 'الانتقال لوحدة الموردين', labelEn: 'Go to Suppliers Module' },
    ],
    definitionAr: 'أوراق الدفع هي التزامات مكتوبة تصدرها المنشأة لصالح موردين أو دائنين (كمبيالات، سندات إذنية، أو شيكات مؤجلة الصرف)، تتعهد فيها بسداد مبلغ محدد في تاريخ استحقاق معين.',
    definitionEn: 'Notes payable are written obligations issued by the company (promissory notes or post-dated checks) promising to pay a specified sum on a future maturity date.',
    objectiveAr: 'الفصل بين الذمم المفتوحة والالتزامات الموثقة بأوراق تجارية والتخطيط الدقيق للسيولة البنكية لتجنب ارتداد الشيكات.',
    objectiveEn: 'Segregate formal negotiable liabilities from open payables and plan cash funding ahead of maturities.',
    whenToUseAr: 'عند تسوية فاتورة مورد بشيكات مؤجلة أو عند توقيع كمبيالات سداد أو دفعات أقساط.',
    whenToUseEn: 'Whenever settling vendor balances or purchases with post-dated checks or notes.',
    requiredDocuments: [
      { ar: 'صورة الشيك أو الكمبيالة الموقّعة وإيصال استلام المورد', en: 'Signed check/note copy and vendor receipt acknowledgment' },
      { ar: 'جدول استحقاقات أوراق الدفع المرتبط بتقرير التدفقات النقدية', en: 'Notes payable maturity calendar linked to cash forecast' },
    ],
    steps: [
      { ar: 'عند تحرير الورقة: مدين المورد، دائن «أوراق الدفع» (وليس البنك مباشرة طالما الشيك آجل).', en: 'Upon issuing a post-dated instrument: debit AP, credit Notes Payable (not Bank yet).' },
      { ar: 'متابعة جدول الاستحقاق أسبوعياً لضمان تغطية الرصيد البنكي قبل تاريخ الصرف.', en: 'Review maturity calendar weekly to ensure sufficient bank funds.' },
      { ar: 'عند الصرف الفعلي بالبنك: مدين أوراق الدفع، دائن النقدية بالبنك.', en: 'Upon clearing: debit Notes Payable, credit Cash at Bank.' },
    ],
    journalEntries: [
      {
        titleAr: 'إصدار شيك آجل بمبلغ 150,000 ج.م للمورد يستحق بعد 60 يوماً',
        titleEn: 'Issuing a 60-day post-dated check to supplier (150,000 EGP)',
        noteAr: 'المدين: إقفال مديونية المورد المفتوحة. الدائن: نشوء التزام موثق بأوراق الدفع.',
        noteEn: 'Debit closes open AP; Credit records formal Notes Payable liability.',
        lines: [
          { accountAr: 'الموردون (حساب المورد)', accountEn: 'Accounts Payable', debit: 150000 },
          { accountAr: 'أوراق الدفع (شيكات آجلة صادرة)', accountEn: 'Notes Payable', credit: 150000 },
        ],
      },
      {
        titleAr: 'سداد الشيك فعلياً من البنك عند تاريخ الاستحقاق',
        titleEn: 'Clearing the issued note/check from bank at maturity',
        noteAr: 'المدين: إقفال الالتزام. الدائن: خصم فعلي من حساب البنك.',
        noteEn: 'Debit extinguishes Notes Payable; Credit reduces bank balance.',
        lines: [
          { accountAr: 'أوراق الدفع', accountEn: 'Notes Payable', debit: 150000 },
          { accountAr: 'النقدية بالبنك', accountEn: 'Cash at Bank', credit: 150000 },
        ],
      },
    ],
    example: {
      titleAr: 'جدول أثر أوراق الدفع على السيولة (مثال تعليمي)',
      titleEn: 'Liquidity Maturity Schedule (Educational)',
      scenarioAr: 'تم إصدار شيكين لموردين بقيمة 150,000 ج.م (بعد 30 يوماً) و90,000 ج.م (بعد 90 يوماً)، ورصيد البنك اليوم 180,000 ج.م:',
      scenarioEn: 'Two notes issued: 150,000 EGP (30 days) and 90,000 EGP (90 days); current bank balance is 180,000 EGP:',
      rows: [
        { labelAr: 'إجمالي أوراق الدفع بالمركز المالي', labelEn: 'Total Notes Payable (BS)', valueAr: '240,000 ج.م', valueEn: '240,000 EGP' },
        { labelAr: 'الفائض المتوقع بعد شيك الـ 30 يوماً', labelEn: 'Cash remaining after Day-30 note', valueAr: '30,000 ج.م', valueEn: '30,000 EGP' },
        { labelAr: 'السيولة المطلوب تدبيرها قبل اليوم 90', labelEn: 'Additional funding needed by Day 90', valueAr: '60,000 ج.م', valueEn: '60,000 EGP' },
      ],
      noteAr: 'مراقبة هذا الجدول تمنع أخطار الشيكات المرتدة وتدعم قرارات التمويل القصير.',
      noteEn: 'Active maturity monitoring prevents bounced checks and informs short-term financing.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'تظهر ضمن الالتزامات المتداولة (أو غير المتداولة إن تجاوز استحقاقها 12 شهراً).', effectEn: 'Classified in current or non-current liabilities by maturity.' },
      { statementAr: 'قائمة التدفقات النقدية', statementEn: 'Cash Flow Statement', effectAr: 'لا يظهر أثر نقدي إلا عند الصرف الفعلي من البنك.', effectEn: 'Cash outflow occurs only when settled by the bank.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تخفيض حساب البنك فوراً عند تحرير شيك آجل يستحق بعد شهور مما يظهر رصيداً بنكياً سالباً وهمياً.', mistakeEn: 'Crediting Bank immediately when issuing post-dated checks.', fixAr: 'إثباته في «أوراق الدفع» وعدم تخفيض البنك إلا عند تاريخ الاستحقاق/الصرف.', fixEn: 'Record in Notes Payable and reduce Bank only upon maturity/clearing.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة أرقام الشيكات الصادرة المتسلسلة مع دفتر الشيكات وسجل أوراق الدفع.', en: 'Reconcile issued check stubs to the Notes Payable register.' },
    ],
    quiz: [
      {
        questionAr: 'ما الفائدة المحاسبية من استخدام حساب «أوراق الدفع» بدلاً من خصم البنك مباشرة عند إصدار شيك آجل؟',
        questionEn: 'Why credit Notes Payable instead of Bank when issuing a post-dated check?',
        optionsAr: [
          'إظهار رصيد البنك الحقيقي الحالي وفصل الالتزامات المستقبلية الموثقة',
          'إخفاء المديونية عن قائمة المركز المالي',
          'تخفيض مصروفات الفترة',
          'زيادة حقوق الملكية',
        ],
        optionsEn: [
          'Reflects true current bank balance and tracks future negotiable obligations',
          'Hides debt from the balance sheet',
          'Reduces period expenses',
          'Increases equity',
        ],
        correctIndex: 0,
        explanationAr: 'النقدية بالبنك لم تُصرف بعد؛ ففصل أوراق الدفع يحافظ على دقة السيولة الفعلية والرقابة على الاستحقاقات.',
        explanationEn: 'Cash has not left the bank yet, keeping current liquidity and liability disclosures accurate.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 1 — عرض الالتزامات المتداولة', labelEn: 'IAS 1 — Current Liabilities', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 7. العهد النقدية والمستديمة
  {
    id: 'petty-cash-imprest-deep-dive',
    categoryId: 'financial',
    titleAr: 'العهد النقدية والمستديمة والمؤقتة: الصرف والاستعاضة والتسوية',
    titleEn: 'Imprest Petty Cash & Temporary Cash Advances Settlement',
    summaryAr: 'الفرق التطبيقي بين العهدة المستديمة والمؤقتة، قواعد التسوية والاستعاضة، ومعالجة عجز أو زيادة العهدة عند الجرد.',
    summaryEn: 'Distinguishing imprest vs. temporary advances, replenishment workflows, custodian handovers, and shortage/overage handling.',
    keywords: ['العهد النقدية', 'العهدة المستديمة', 'العهدة المؤقتة', 'استعاضة العهدة', 'عجز العهدة', 'تسوية العهد', 'imprest petty cash', 'temporary advance', 'custodian'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 20,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['cash-treasury-management', 'employee-advances-vendor-prepayments', 'audit-cash-ar-inventory-assets'],
    existingPageLinks: [
      { path: '/accounting/treasury', labelAr: 'وحدة الخزينة والنقدية', labelEn: 'Treasury Module' },
    ],
    definitionAr: 'العهدة المستديمة مبلغ ثابت يُسلم لموظف محدد للمصروفات النثرية المتكررة ويُستعاض كلما قارب النفاد ليظل الرصيد الدفتري ثابتاً. أما العهدة المؤقتة فتُصرف لمهمة محددة (شراء عاجل، مأمورية سفر) ويجب تصفيتها بالكامل بمستندات وإرجاع الفائض فور انتهاء المهمة.',
    definitionEn: 'An imprest petty cash fund is a fixed balance replenished to its ceiling against receipts. A temporary cash advance funds a specific mission or purchase and must be fully settled upon completion.',
    objectiveAr: 'تيسير المصروفات الصغيرة والسريعة مع إحكام الرقابة الفردية على كل مبلغ خارج الخزينة الرئيسية.',
    objectiveEn: 'Enable agile minor disbursements while maintaining strict custodian accountability.',
    whenToUseAr: 'للمصروفات الإدارية اليومية (ضيافة، انتقالات، بريد، أدوات مكتبية) وللمأموريات والمشتريات العاجلة.',
    whenToUseEn: 'For routine petty expenses and ad-hoc mission/purchase advances.',
    requiredDocuments: [
      { ar: 'نموذج صرف عهدة موقّع من المستلم والمدير المالي وإقرار المسؤولية', en: 'Signed custody issuance form and ceiling approval' },
      { ar: 'كشف تصفية العهدة مرفقاً به الفواتير والإيصالات الضريبية الأصلية', en: 'Settlement summary attached with original invoices/receipts' },
    ],
    steps: [
      { ar: 'في العهدة المستديمة: التحقق دائماً أن (النقدية المتبقية + إجمالي الفواتير المعلقة) = سقف العهدة.', en: 'Imprest check: Cash on Hand + Unreplenished Receipts = Fixed Fund Ceiling.' },
      { ar: 'في العهدة المؤقتة: إقفال حساب العهدة بالكامل في المصروفات الفعلية + رد الفائض للخزينة.', en: 'Temporary advance: clear full balance against receipts and return excess cash.' },
      { ar: 'تسجيل أي عجز غير مبرر في حساب ذمم الموظف (بعد التحقيق والاعتماد) أو زيادة في إيرادات/تسويات أخرى.', en: 'Record unexplained shortages per policy/investigation outcome.' },
    ],
    journalEntries: [
      {
        titleAr: 'صرف عهدة مؤقتة لمندوب مشتريات بقيمة 15,000 ج.م',
        titleEn: 'Issuing a temporary purchase advance (15,000 EGP)',
        noteAr: 'المدين: أصل متداول باسم الموظف المسؤول. الدائن: خروج نقدية من الخزينة.',
        noteEn: 'Debit creates employee advance receivable; Credit decreases main cash.',
        lines: [
          { accountAr: 'عهدة مؤقتة — مندوب المشتريات', accountEn: 'Temporary Advance — Purchasing Staff', debit: 15000 },
          { accountAr: 'الخزينة الرئيسية', accountEn: 'Main Cash', credit: 15000 },
        ],
      },
      {
        titleAr: 'تصفية العهدة المؤقتة (مشتريات 12,800 ج.م + رد متبقي 2,200 ج.م نقداً)',
        titleEn: 'Settling temporary advance (12,800 EGP spent + 2,200 EGP returned)',
        noteAr: 'المدين: إثبات المشتريات الفعلية + استرداد النقدية المتبقية. الدائن: إقفال كامل العهدة.',
        noteEn: 'Debit records purchases and returned cash; Credit clears advance completely.',
        lines: [
          { accountAr: 'مستلزمات تشغيل / مصروفات مشتريات', accountEn: 'Operating Supplies / Purchases', debit: 12800 },
          { accountAr: 'الخزينة الرئيسية', accountEn: 'Main Cash', debit: 2200 },
          { accountAr: 'عهدة مؤقتة — مندوب المشتريات', accountEn: 'Temporary Advance — Purchasing Staff', credit: 15000 },
        ],
      },
    ],
    example: {
      titleAr: 'فحص تطابق عهدة مستديمة سقفها 20,000 ج.م (مثال تعليمي)',
      titleEn: 'Imprest Petty Cash Count Verification (Educational)',
      scenarioAr: 'عند جرد العهدة وُجد نقدية باليد 6,300 ج.م وفواتير معتمدة 13,500 ج.م:',
      scenarioEn: 'Physical count shows 6,300 EGP cash on hand and 13,500 EGP approved receipts:',
      rows: [
        { labelAr: 'مجموع الموجود (6,300 + 13,500)', labelEn: 'Accounted total', valueAr: '19,800 ج.م', valueEn: '19,800 EGP' },
        { labelAr: 'السقف الدفتري للعهدة', labelEn: 'Fixed fund ceiling', valueAr: '20,000 ج.م', valueEn: '20,000 EGP' },
        { labelAr: 'العجز المكتشف بالمحضر', labelEn: 'Identified shortage', valueAr: '200 ج.م', valueEn: '200 EGP' },
      ],
      noteAr: 'يُثبت العجز (200 ج.م) في محضر الجرد لحين استرداده أو تحميله وفق اللائحة المالية المعتمدة.',
      noteEn: 'Document the 200 EGP shortage in the count report pending approved resolution.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'تظهر العهدة المستديمة ضمن النقدية أو الأرصدة المدينة حسب سياستها، وتُصفى المؤقتة قبل إغلاق السنة.', effectEn: 'Imprest appears in cash/receivables; temporary advances clear before close.' },
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'لا تُحمَّل المصروفات إلا عند الاستعاضة أو التصفية الفعلية بالفواتير.', effectEn: 'Expenses hit profit only upon documented replenishment/settlement.' },
    ],
    commonMistakes: [
      { mistakeAr: 'ترك عهد مؤقتة مفتوحة لعدة أشهر دون تصفية أو قبول فواتير شخصية غير مرتبطة بالنشاط.', mistakeEn: 'Leaving temporary advances open for months without settlement.', fixAr: 'تحديد مهلة تصفية (مثلاً 7 أيام بعد المهمة) وعدم صرف عهدة جديدة قبل إقفال السابقة.', fixEn: 'Enforce strict settlement deadlines before issuing new advances.' },
    ],
    auditChecklist: [
      { ar: 'تنفيذ جرد مفاجئ دوري ومطابقة الفواتير المعلقة بتاريخها الفعلي.', en: 'Perform unannounced petty cash counts and verify receipt dates.' },
    ],
    quiz: [
      {
        questionAr: 'في عهدة مستديمة سقفها 20,000 ج.م، عند صرف 13,500 ج.م بفواتير معتمدة (دون عجز)، كم يجب أن تكون النقدية المتبقية؟',
        questionEn: 'For a 20,000 EGP imprest fund with 13,500 EGP valid receipts (no shortage), what cash should remain?',
        optionsAr: ['6,500 ج.م', '13,500 ج.م', '20,000 ج.م', '33,500 ج.م'],
        optionsEn: ['6,500 EGP', '13,500 EGP', '20,000 EGP', '33,500 EGP'],
        correctIndex: 0,
        explanationAr: '20,000 − 13,500 = 6,500 ج.م، حيث يساوي المجموع دائماً السقف المعتمد.',
        explanationEn: '20,000 − 13,500 = 6,500 EGP; cash plus receipts must equal the fixed ceiling.',
      },
    ],
    references: [
      { labelAr: 'اللائحة المالية وحوكمة العهد في إيليجا', labelEn: 'ELIJAH Financial Regulations Guide' },
    ],
  },

  // 8. السلف والدفعات المقدمة
  {
    id: 'employee-advances-vendor-prepayments',
    categoryId: 'financial',
    titleAr: 'السلف والدفعات المقدمة للموردين والعاملين',
    titleEn: 'Employee Advances & Prepayments to Suppliers',
    summaryAr: 'التفريق بين سلف العاملين (قصيرة وطويلة الأجل) والدفعات المقدمة للموردين، وآلية استردادها من الرواتب أو الفواتير.',
    summaryEn: 'Accounting for staff loans/advances and supplier down payments, including payroll deductions and invoice offsets.',
    keywords: ['السلف', 'سلف العاملين', 'دفعات مقدمة للموردين', 'استقطاع سلفة', 'employee advances', 'staff loans', 'vendor prepayments'],
    level: 'beginner',
    readTimeMinutes: 6,
    popularityRank: 21,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['petty-cash-imprest-deep-dive', 'suppliers-purchases-sales', 'egypt-income-payroll-withholding'],
    existingPageLinks: [
      { path: '/accounting/suppliers', labelAr: 'وحدة الموردين', labelEn: 'Suppliers Module' },
    ],
    relatedTools: [
      { id: 'payroll', labelAr: 'حاسبة المرتبات والأجور', labelEn: 'Payroll Calculator' },
    ],
    definitionAr: 'سلف العاملين مبالغ تُمنح للموظفين مؤقتاً وتُخصم من رواتبهم دفعة واحدة أو على أقساط شهرية. أما الدفعات المقدمة للموردين فهي مبالغ مسددة مقدماً لشراء بضاعة أو أصل أو خدمة لم تُستلم بعد وتُصنف كأصل متداول (أو غير متداول للدفعات الخاصة بأصول ثابتة).',
    definitionEn: 'Employee advances are short/long-term staff borrowings repaid through payroll. Vendor prepayments are down payments for undelivered goods, services, or capital assets.',
    objectiveAr: 'عدم خلط المبالغ المسددة مقدماً بمصروفات أو مشتريات فعلية قبل الاستلام، وضمان انتظام الاسترداد.',
    objectiveEn: 'Prevent expensing advance payments prematurely and ensure structured recovery.',
    whenToUseAr: 'عند منح سلفة موظف، أو تحويل عربون/دفعة مقدمة لمورد أو مقاول باطن قبل الفاتورة النهائية.',
    whenToUseEn: 'Used whenever issuing staff advances or paying vendor deposits.',
    requiredDocuments: [
      { ar: 'طلب سلفة موقّع ومعتمد يتضمن جدول الأقساط وموافقة الخصم من الراتب', en: 'Approved staff advance request with payroll deduction schedule' },
      { ar: 'أمر شراء وعرض سعر/عقد يحدد نسبة الدفعة المقدمة وشروط التوريد', en: 'Purchase order or contract stipulating deposit terms' },
    ],
    steps: [
      { ar: 'تسجيل المبلغ عند الصرف في حساب «سلف عاملين» أو «دفعات مقدمة للموردين» (أصل).', en: 'Debit Staff Advances or Vendor Prepayments upon disbursement.' },
      { ar: 'عند صدور فاتورة المورد: خصم الدفعة المقدمة من إجمالي المستحق للمورد.', en: 'Upon vendor invoicing: offset the prepayment against Accounts Payable.' },
      { ar: 'عند إعداد الرواتب: خصم القسط الشهري من صافي راتب الموظف وتخفيض رصيد السلفة.', en: 'On payroll run: deduct scheduled installment and reduce staff advance balance.' },
    ],
    journalEntries: [
      {
        titleAr: 'سداد دفعة مقدمة 30% لمورد خامات بقيمة 45,000 ج.م (من عقد 150,000 ج.م)',
        titleEn: 'Paying 30% advance to raw material supplier (45,000 EGP)',
        noteAr: 'المدين: حق الشركة لدى المورد (أصل). الدائن: خروج النقدية من البنك.',
        noteEn: 'Debit records prepayment asset; Credit reduces cash.',
        lines: [
          { accountAr: 'دفعات مقدمة للموردين', accountEn: 'Advances to Suppliers', debit: 45000 },
          { accountAr: 'النقدية بالبنك', accountEn: 'Cash at Bank', credit: 45000 },
        ],
      },
      {
        titleAr: 'تسوية الدفعة عند استلام كامل البضاعة وفاتورة المورد (150,000 ج.م قبل الضريبة)',
        titleEn: 'Offsetting advance upon receipt of full goods (150,000 EGP pre-tax)',
        noteAr: 'المدين: إثبات كامل المخزون المستلم. الدائن: إقفال الدفعة المقدمة وإثبات المتبقي فقط للمورد.',
        noteEn: 'Debit records full inventory received; Credit clears advance and records net remaining payable.',
        lines: [
          { accountAr: 'مخزون المواد الخام', accountEn: 'Raw Materials Inventory', debit: 150000 },
          { accountAr: 'دفعات مقدمة للموردين', accountEn: 'Advances to Suppliers', credit: 45000 },
          { accountAr: 'الموردون (المتبقي)', accountEn: 'Accounts Payable (Remaining)', credit: 105000 },
        ],
      },
    ],
    example: {
      titleAr: 'متابعة استرداد سلفة موظف (مثال تعليمي)',
      titleEn: 'Staff Advance Recovery Schedule (Educational)',
      scenarioAr: 'سلفة بقيمة 12,000 ج.م تُسدد على 4 أقساط شهرية متساوية بدءاً من يناير:',
      scenarioEn: '12,000 EGP staff advance recovered over 4 equal monthly installments from January:',
      rows: [
        { labelAr: 'قيمة القسط الشهري المخصوم من الراتب', labelEn: 'Monthly payroll deduction', valueAr: '3,000 ج.م', valueEn: '3,000 EGP' },
        { labelAr: 'الرصيد المتبقي بعد راتب فبراير (شهرين)', labelEn: 'Balance after February (2 mo)', valueAr: '6,000 ج.م', valueEn: '6,000 EGP' },
        { labelAr: 'الرصيد بعد راتب أبريل', labelEn: 'Balance after April', valueAr: '0 ج.م', valueEn: '0 EGP' },
      ],
      noteAr: 'عند انتهاء خدمة الموظف قبل السداد يُخصم الرصيد المتبقي من مخالصة مستحقاته.',
      noteEn: 'Any remaining balance upon resignation is offset against final settlement.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'تظهر ضمن الأرصدة المدينة الأخرى (أو أصول غير متداولة لدفعات شراء آلات).', effectEn: 'Shown in other receivables/prepayments (non-current if tied to PP&E).' },
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'لا تؤثر السلفة أو الدفعة المقدمة على الربح حتى استلام السلعة أو الخدمة.', effectEn: 'Zero profit impact until goods/services are received.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تسجيل دفعة مورد مقدمة في حساب المورد الدائن (مما يظهر أرصدة موردين شاذة/مدينة) أو نسيان استنزالها من الفاتورة.', mistakeEn: 'Mixing advances inside AP without tracking or forgetting to offset on invoice.', fixAr: 'إمساك حساب منفصل للدفعات المقدمة ومطابقته عند كل فاتورة.', fixEn: 'Track prepayments separately and offset systematically upon billing.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة الدفعات المقدمة القديمة المتوقفة منذ فترة طويلة لاحتمال التعثر.', en: 'Investigate aged unrecovered advances for impairment or vendor default.' },
    ],
    quiz: [
      {
        questionAr: 'دفعة مقدمة سُددت لمورد لشراء خط إنتاج (أصل ثابت) لم يصل بعد، أين تُصنف في المركز المالي؟',
        questionEn: 'A down payment paid to a vendor for an undelivered production machine is classified under:',
        optionsAr: [
          'الأصول غير المتداولة (دفعات مقدمة لأصول ثابتة)',
          'المصروفات الإدارية',
          'إيرادات المبيعات',
          'الالتزامات المتداولة',
        ],
        optionsEn: [
          'Non-current assets (Advances for PP&E)',
          'Administrative expenses',
          'Sales revenue',
          'Current liabilities',
        ],
        correctIndex: 0,
        explanationAr: 'تصنف الدفعة حسب طبيعة الأصل المنتظر استلامه (مشروعات تحت التنفيذ / دفعات مقدمة لأصول ثابتة).',
        explanationEn: 'Prepayments for capital assets are classified as non-current assets.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 1 — عرض الأرصدة المدينة والأصول غير المتداولة', labelEn: 'IAS 1 — Asset Classification', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 9. التسويات بين الحسابات
  {
    id: 'intercompany-and-account-offsets',
    categoryId: 'financial',
    titleAr: 'التسويات والمقاصة بين الحسابات (عميل ومورد معاً / فروع وشركات شقيقة)',
    titleEn: 'Inter-Account Offsets, Dual Counterparties & Intercompany Reconciliations',
    summaryAr: 'كيفية تنفيذ المقاصة القانونية بين طرف يظهر عميلاً ومورداً في آنٍ واحد، وتسوية جاري الفروع والشركات الشقيقة.',
    summaryEn: 'Performing authorized netting between dual customer/supplier accounts and reconciling branch or intercompany current accounts.',
    keywords: ['التسويات بين الحسابات', 'المقاصة المحاسبية', 'عميل ومورد', 'جاري الفروع', 'الشركات الشقيقة', 'account offset', 'netting', 'intercompany reconciliation'],
    level: 'advanced',
    readTimeMinutes: 7,
    popularityRank: 22,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['ar-ap-reconciliation-process', 'suspense-accounts-error-correction', 'adjusted-trial-balance-preparation'],
    definitionAr: 'التسوية أو المقاصة بين الحسابات هي إجراء محاسبي موثق لإقفال رصيد مدين مقابل رصيد دائن (مثل طرف تتعامل معه المنشأة كعميل ومورد معاً، أو تحويلات بين الفروع والشركات الشقيقة) وفق اتفاق رسمي وموافقة إدارية.',
    definitionEn: 'An inter-account offset/reconciliation clears matching debit and credit balances between related accounts (dual customer-vendor relationships, branches, or intercompany entities) under formal authorization.',
    objectiveAr: 'تصفير الأرصدة المتقابلة بدقة ومنع التضخيم المصطنع للأصول والالتزامات عند استيفاء شروط المقاصة.',
    objectiveEn: 'Eliminate mirrored open balances cleanly and prevent inflated receivables/payables when netting rights exist.',
    whenToUseAr: 'عند وجود عقد مقاصة مع عميل/مورد مزدوج، أو عند الإقفال الشهري بين الفروع والمركز الرئيسي.',
    whenToUseEn: 'Used with formal netting agreements or monthly branch/intercompany closes.',
    requiredDocuments: [
      { ar: 'اتفاقية أو إشعار مقاصة موقّع من الطرفين (Netting Confirmation)', en: 'Bilateral signed netting agreement or confirmation letter' },
      { ar: 'كشف مطابقة جاري الفروع أو الشركات الشقيقة', en: 'Intercompany / branch reconciliation matrix' },
    ],
    steps: [
      { ar: 'التحقق من وجود حق قانوني وموافقة خطية قبل إجراء أي مقاصة بين الأرصدة (IAS 32).', en: 'Verify legally enforceable netting right before offsetting (IAS 32).' },
      { ar: 'إثبات قيد المقاصة بالأقل من الرصيدين المتقابلين.', en: 'Post offset journal for the lesser of the two mirrored balances.' },
      { ar: 'التأكد من تطابق رصيد «جاري الفرع/الشركة الشقيقة» بالصفر على المستوى المجمع.', en: 'Verify intercompany current accounts eliminate to zero on consolidation.' },
    ],
    journalEntries: [
      {
        titleAr: 'مقاصة موثقة مع شركة تتعامل كعميل (مدين 85,000) ومورد (دائن 60,000)',
        titleEn: 'Authorized offset for dual customer (85k) & supplier (60k)',
        noteAr: 'المدين: تخفيض التزام المورد بـ 60,000. الدائن: تخفيض مديونية العميل بنفس القيمة ليظل الصافي 25,000 فقط.',
        noteEn: 'Debit reduces AP; Credit reduces AR by 60,000, leaving 25,000 net receivable.',
        lines: [
          { accountAr: 'الموردون (الشركة أ)', accountEn: 'Accounts Payable (Entity A)', debit: 60000 },
          { accountAr: 'العملاء (الشركة أ)', accountEn: 'Accounts Receivable (Entity A)', credit: 60000 },
        ],
      },
    ],
    example: {
      titleAr: 'نتيجة المقاصة بين حسابي العميل والمورد (مثال تعليمي)',
      titleEn: 'Post-Offset Balance Summary (Educational)',
      scenarioAr: 'قبل المقاصة: رصيد العميل 85,000 ج.م (مدين)، رصيد المورد 60,000 ج.م (دائن). بعد موافقة المقاصة:',
      scenarioEn: 'Before offset: AR 85,000 EGP (Dr), AP 60,000 EGP (Cr). After signed netting:',
      rows: [
        { labelAr: 'قيمة المقاصة المنفذة', labelEn: 'Authorized offset amount', valueAr: '60,000 ج.م', valueEn: '60,000 EGP' },
        { labelAr: 'رصيد المورد بعد المقاصة', labelEn: 'Ending AP balance', valueAr: '0 ج.م', valueEn: '0 EGP' },
        { labelAr: 'رصيد العميل المستحق التحصيل بعد المقاصة', labelEn: 'Net AR remaining', valueAr: '25,000 ج.م', valueEn: '25,000 EGP' },
      ],
      noteAr: 'دون اتفاقية مقاصة قانونية يُمنع دمج الأصول والالتزامات عشوائياً في القوائم المالية.',
      noteEn: 'Without a legal right of set-off, gross presentation is mandatory under IFRS.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'يعرض صافي الحق الفعلي فقط دون تضخيم الذمم المدينة والدائنة معاً.', effectEn: 'Reflects net enforceable position accurately.' },
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'لا تؤثر المقاصة بذاتها على الإيرادات أو المصروفات.', effectEn: 'No income statement impact.' },
    ],
    commonMistakes: [
      { mistakeAr: 'إجراء مقاصة بين عميل ومورد دون خطاب موافقة متبادل أو دمج حسابي شركتين منفصلتين قانونياً.', mistakeEn: 'Offsetting balances without bilateral consent or across distinct legal entities.', fixAr: 'إرفاق خطاب مقاصة معتمد لكل قيد تسوية ومراجعة الحسابات المتقابلة شهرياً.', fixEn: 'Attach signed consent to every netting journal entry.' },
    ],
    auditChecklist: [
      { ar: 'فحص حسابات جاري الفروع والشركات الشقيقة للتأكد من تطابق الطرفين قبل الدمج.', en: 'Confirm bilateral intercompany balances match to zero before consolidation.' },
    ],
    quiz: [
      {
        questionAr: 'ما الشرط الأساسي لإجراء مقاصة بين رصيد عميل مدين ورصيد مورد دائن لنفس الطرف؟',
        questionEn: 'What is required to offset a customer debit balance against a supplier credit balance?',
        optionsAr: [
          'وجود حق قانوني وموافقة خطية متبادلة على المقاصة',
          'أن يكونا في نفس الشهر فقط',
          'قرار شفهي من أمين المخزن',
          'تساوي الرقمين تماماً فقط',
        ],
        optionsEn: [
          'Legal right and bilateral written agreement to offset',
          'Falling within the same month only',
          'Verbal request from warehouse staff',
          'Exact equal amounts only',
        ],
        correctIndex: 0,
        explanationAr: 'القواعد المهنية (IAS 32) تشترط وجود حق قانوني قابل للتنفيذ ونية للتسوية بالصافي.',
        explanationEn: 'IAS 32 requires a legally enforceable right and intention to settle net.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 32 — مقاصة الأصول والالتزامات المالية', labelEn: 'IAS 32 — Offsetting Financial Assets & Liabilities', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 10. المطابقات المحاسبية للعملاء والموردين
  {
    id: 'ar-ap-reconciliation-process',
    categoryId: 'financial',
    titleAr: 'المطابقات المحاسبية للعملاء والموردين وكشوف الحساب',
    titleEn: 'AR & AP Balance Reconciliations & Counterparty Statements',
    summaryAr: 'خطوات مطابقة كشف حساب العميل أو المورد مع الأستاذ المساعد، ومعالجة فروق التوقيت والخصومات غير المقيدة.',
    summaryEn: 'Matching external customer/vendor statements against sub-ledgers and resolving timing or posting variances.',
    keywords: ['مطابقة العملاء', 'مطابقة الموردين', 'كشف حساب', 'مصادقة رصيد', 'فروق المطابقة', 'ar reconciliation', 'ap reconciliation', 'vendor statement'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 23,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['receivables-bad-debts', 'suppliers-purchases-sales', 'audit-cash-ar-inventory-assets'],
    existingPageLinks: [
      { path: '/accounting/customers', labelAr: 'وحدة العملاء', labelEn: 'Customers Module' },
      { path: '/accounting/suppliers', labelAr: 'وحدة الموردين', labelEn: 'Suppliers Module' },
    ],
    definitionAr: 'المطابقة المحاسبية للعملاء أو الموردين هي مقارنة دورية منظمة بين رصيد الطرف في دفاتر الشركة (الأستاذ المساعد) وكشف الحساب الصادر عن الطرف الآخر، لتحديد وتفسير ومعالجة أي فروقات ناتجة عن فواتير أو مدفوعات أو مرتجعات أو خصومات غير مسجلة.',
    definitionEn: 'AR/AP reconciliation periodically compares our sub-ledger balances with counterparty statements to isolate and resolve unrecorded invoices, payments, returns, or discounts.',
    objectiveAr: 'منع النزاعات المالية، واكتشاف الفواتير المكررة أو المفقودة، وضمان موثوقية الذمم في الميزانية.',
    objectiveEn: 'Prevent billing disputes, catch duplicate/missing invoices, and validate balance sheet receivables/payables.',
    whenToUseAr: 'شهرياً لكبار العملاء والموردين، وفي نهاية كل سنة مالية لجميع الأرصدة الجوهرية.',
    whenToUseEn: 'Monthly for key accounts and annually for all material balances.',
    requiredDocuments: [
      { ar: 'كشف حساب تفصيلي من الطرف الآخر ومصادقة رصيد موقعة', en: 'Detailed counterparty statement and signed confirmation' },
      { ar: 'كشف حركة الأستاذ المساعد ونموذج تحليل الفروق (Reconciliation Sheet)', en: 'Sub-ledger movement report and variance analysis sheet' },
    ],
    steps: [
      { ar: 'مقارنة الرصيد الافتتاحي أولاً للتأكد من أن الفارق يخص حركة الفترة الحالية.', en: 'Check opening balances first to isolate current-period variances.' },
      { ar: 'مطابقة كل فاتورة وسند قبض/صرف وإشعار دائن أو مدين بنداً ببند.', en: 'Match invoices, payments, and credit/debit notes line by line.' },
      { ar: 'تصنيف الفروق: فروق توقيت (شيك/شحنة بالطريق) أو أخطاء دفاتر تتطلب قيد تسوية فوري.', en: 'Classify differences into timing items vs. errors requiring journal entries.' },
    ],
    journalEntries: [
      {
        titleAr: 'إثبات إشعار خصم/مرتجع من مورد لم يُسجل بالدفاتر (اكتُشف بالمطابقة)',
        titleEn: 'Recording unbooked supplier credit note found in reconciliation',
        noteAr: 'المدين: تخفيض مديونية المورد. الدائن: تخفيض تكلفة المخزون أو المشتريات.',
        noteEn: 'Debit reduces AP; Credit reduces inventory/purchases.',
        lines: [
          { accountAr: 'الموردون', accountEn: 'Accounts Payable', debit: 9500 },
          { accountAr: 'مخزون البضاعة / مردودات المشتريات', accountEn: 'Inventory / Purchase Returns', credit: 9500 },
        ],
      },
    ],
    example: {
      titleAr: 'نموذج مطابقة كشف حساب مورد (مثال تعليمي)',
      titleEn: 'Vendor Statement Reconciliation Example (Educational)',
      scenarioAr: 'رصيد المورد في دفاترنا 120,000 ج.م، بينما كشف حساب المورد يظهر 130,500 ج.م (تحويل بالطريق 20,000 وإشعار مرتجع غير مقيد لدينا 9,500):',
      scenarioEn: 'Our AP book balance 120,000 EGP vs. vendor statement 130,500 EGP (20,000 wire in transit, 9,500 unbooked credit note):',
      rows: [
        { labelAr: 'رصيد كشف المورد − تحويل بالطريق (130,500 − 20,000)', labelEn: 'Vendor statement − wire in transit', valueAr: '110,500 ج.م', valueEn: '110,500 EGP' },
        { labelAr: 'رصيد دفاترنا − إشعار مرتجع (120,000 − 9,500)', labelEn: 'Our books − unbooked credit note', valueAr: '110,500 ج.م', valueEn: '110,500 EGP' },
      ],
      noteAr: 'يتطابق الرصيد المعدّل عند 110,500 ج.م، ويُقيد إشعار المرتجع (9,500) فقط بدفاترنا.',
      noteEn: 'Both adjusted balances agree at 110,500 EGP; only the 9,500 credit note needs booking.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'عرض الأرصدة الصحيحة للمدينين والدائنين دون أخطاء أو تكرار.', effectEn: 'Reports accurate, verified AR and AP balances.' },
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'إظهار المرتجعات والخصومات غير المقيدة في فترتها الصحيحة.', effectEn: 'Captures missing returns/discounts in the right period.' },
    ],
    commonMistakes: [
      { mistakeAr: 'سداد المورد بناءً على كشفه مباشرة دون مطابقته مع أذون الاستلام والفواتير.', mistakeEn: 'Paying vendor statements blindly without reconciling to GRNs and invoices.', fixAr: 'اعتماد مذكرة مطابقة موقعة قبل أي دفعة نهائية أو مصادقة سنوية.', fixEn: 'Require signed reconciliation memo before final payments.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة إجمالي الأستاذ المساعد مع حساب الرقابة بالأستاذ العام شهرياً.', en: 'Tie AR/AP sub-ledger total to GL control account monthly.' },
    ],
    quiz: [
      {
        questionAr: 'في المطابقة أعلاه، أي فرق تطلَّب إجراء قيد يومية بدفاتر الشركة؟',
        questionEn: 'In the reconciliation above, which difference required a journal entry in our books?',
        optionsAr: [
          'إشعار المرتجع غير المقيد لدينا (9,500 ج.م)',
          'التحويل البنكي الصادر بالفعل والموجود بالطريق لدى المورد (20,000 ج.م)',
          'كلاهما معاً',
          'لا شيء منهما',
        ],
        optionsEn: [
          'Unbooked supplier credit note (9,500 EGP)',
          'Wire transfer already posted in transit to vendor (20,000 EGP)',
          'Both items',
          'Neither item',
        ],
        correctIndex: 0,
        explanationAr: 'التحويل مسجل بدفاترنا بالفعل، بينما إشعار المرتجع لم يُسجل بعد فيحتاج قيد تسوية.',
        explanationEn: 'The wire is already recorded in our books; only the unbooked credit note requires an entry.',
      },
    ],
    references: [
      { labelAr: 'دليل إيليجا للمراجعة والرقابة', labelEn: 'ELIJAH Audit & Internal Control Guide' },
    ],
  },

  // 11. الحسابات المعلقة والأخطاء المحاسبية
  {
    id: 'suspense-accounts-error-correction',
    categoryId: 'financial',
    titleAr: 'الحسابات المعلقة وتصنيف وتصحيح الأخطاء المحاسبية',
    titleEn: 'Suspense Accounts & Accounting Error Correction',
    summaryAr: 'متى يُستخدم الحساب المعلق مؤقتاً، أنواع الأخطاء المحاسبية الخمسة، وقواعد تصحيحها بمسار مراجعة سليم دون حذف القيود.',
    summaryEn: 'Controlled temporary use of suspense accounts, error taxonomy, and correcting entries preserving full audit trail.',
    keywords: ['الحسابات المعلقة', 'حساب معلق', 'تصحيح الأخطاء', 'أخطاء محاسبية', 'مسار المراجعة', 'suspense account', 'error correction', 'ias 8'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 24,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['audit-cash-ar-inventory-assets', 'bank-reconciliation-guide', 'adjusted-trial-balance-preparation'],
    definitionAr: 'الحساب المعلق حساب وسيط مؤقت يُفتح لتسجيل عملية غير واضحة الهوية مؤقتاً (مثل تحويل بنكي مجهول المرسل) لحين التحقق من طبيعتها وتوجيهها للحساب الصحيح. ويجب تصفير الحسابات المعلقة تماماً قبل إصدار القوائم المالية.',
    definitionEn: 'A suspense account is a temporary holding account for unidentified transactions (e.g., unknown bank deposit) pending investigation. It must be cleared to zero before financial statements are issued.',
    objectiveAr: 'عدم تعطيل قيد الحركة اليومية مع منع تراكم بنود مجهولة أو تشويه الأرصدة عند الإقفال.',
    objectiveEn: 'Keep daily recording moving without leaving unexplained balances at period-end.',
    whenToUseAr: 'عند ظهور إيداع بنكي مجهول الهوية أو عند اكتشاف فرق بميزان المراجعة أو أخطاء توجيه/حساب.',
    whenToUseEn: 'Used for unidentified bank credits or investigating posting/classification errors.',
    requiredDocuments: [
      { ar: 'كشف البنك أو المستند محل الفحص وتقرير التحقيق المالي', en: 'Bank advice/source document and investigation memo' },
      { ar: 'سند قيد تصحيح/عكس معتمد من المدير المالي مع ذكر المرجع الأصلي', en: 'CFO-approved correcting/reversing voucher citing original entry' },
    ],
    steps: [
      { ar: 'توجيه المبلغ المجهول مؤقتاً إلى حساب معلق مع تسجيل رقم المرجع وتاريخ الحركة.', en: 'Park unidentified item temporarily in Suspense with full reference.' },
      { ar: 'التحقق خلال مهلة محددة (مثلاً 7–14 يوماً) مع البنك أو المبيعات لتحديد العميل أو السبب.', en: 'Investigate promptly with bank or operations to identify counterparty.' },
      { ar: 'إصدار قيد تصفية وتصحيح ينقل المبلغ من الحساب المعلق إلى حسابه الحقيقي.', en: 'Clear Suspense into the proper account via approved correcting journal.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد ورود تحويل بنكي مجهول الهوية (مؤقت)',
        titleEn: 'Temporary booking of unidentified bank deposit',
        noteAr: 'المدين: إثبات زيادة البنك الفعلية. الدائن: حساب معلق مؤقت لحين تحديد المرسل.',
        noteEn: 'Debit increases Bank; Credit parks funds temporarily in Suspense.',
        lines: [
          { accountAr: 'النقدية بالبنك', accountEn: 'Cash at Bank', debit: 28000 },
          { accountAr: 'حساب معلق — إيداعات قيد التحقيق', accountEn: 'Suspense Account — Unidentified Receipts', credit: 28000 },
        ],
      },
      {
        titleAr: 'قيد تصفية المعلق بعد ثبوت أنه سداد من العميل (شركة النور)',
        titleEn: 'Clearing suspense upon confirming customer payment',
        noteAr: 'المدين: تصفير الحساب المعلق. الدائن: سداد مديونية العميل.',
        noteEn: 'Debit clears Suspense to zero; Credit reduces Customer AR.',
        lines: [
          { accountAr: 'حساب معلق — إيداعات قيد التحقيق', accountEn: 'Suspense Account — Unidentified Receipts', debit: 28000 },
          { accountAr: 'العملاء (شركة النور)', accountEn: 'Accounts Receivable (Al-Noor Co.)', credit: 28000 },
        ],
      },
    ],
    example: {
      titleAr: 'تصنيف سريع للأخطاء المحاسبية الخمسة (مثال إرشادي)',
      titleEn: 'Quick Guide to the 5 Error Types (Reference)',
      scenarioAr: 'كيف تُصنَّف الأخطاء عند اكتشافها أثناء المراجعة:',
      scenarioEn: 'Common error categories identified during review:',
      rows: [
        { labelAr: 'خطأ السهو (Omission)', labelEn: 'Omission', valueAr: 'عملية لم تُسجل إطلاقاً', valueEn: 'Transaction skipped' },
        { labelAr: 'خطأ التكرار (Duplication)', labelEn: 'Duplication', valueAr: 'تسجيل نفس الفاتورة مرتين', valueEn: 'Recorded twice' },
        { labelAr: 'خطأ التوجيه (Commission/Principle)', labelEn: 'Misclassification', valueAr: 'وضع مصروف بأصل أو حساب خاطئ', valueEn: 'Wrong account class' },
        { labelAr: 'خطأ حسابي (Arithmetic)', labelEn: 'Arithmetic', valueAr: 'خطأ جمع أو رقم مقلوب', valueEn: 'Math/transposition' },
        { labelAr: 'خطأ معوّض (Compensating)', labelEn: 'Compensating', valueAr: 'خطآن يلغيان أثر بعضهما', valueEn: 'Offsetting errors' },
      ],
      noteAr: 'القاعدة المهنية: لا يُحذف القيد المعتمد أبداً، بل يُصحح بقيد عكسي أو تصحيحي موثق.',
      noteEn: 'Golden rule: never delete posted entries; correct via documented journals.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'يجب أن يساوي رصيد الحسابات المعلقة صفراً عند الإصدار لتجنب تحريف القوائم.', effectEn: 'Suspense must be zero at reporting date.' },
    ],
    commonMistakes: [
      { mistakeAr: 'ترك أرصدة معلقة لعدة سنوات أو إقفالها في الإيرادات المتنوعة دون بحث.', mistakeEn: 'Leaving suspense balances open across years or clearing them blindly to income.', fixAr: 'مراجعة أعمار كل بند معلق شهرياً وإغلاقه بمستند حقيقي.', fixEn: 'Age suspense items monthly and require documentary evidence to clear.' },
    ],
    auditChecklist: [
      { ar: 'التحقق من أن صافي الحسابات المعلقة في ميزان المراجعة النهائي = صفر.', en: 'Confirm all suspense accounts equal zero in the final trial balance.' },
    ],
    quiz: [
      {
        questionAr: 'ماذا يجب أن يكون رصيد الحسابات المعلقة عند إعداد القوائم المالية الختامية؟',
        questionEn: 'What should the balance of Suspense Accounts be when issuing financial statements?',
        optionsAr: ['صفراً بعد البحث والتوجيه السليم', 'يُنقل للأصول الثابتة', 'يُترك كما هو دائماً', 'يُدمج في رأس المال'],
        optionsEn: ['Zero after investigation and reclassification', 'Moved to fixed assets', 'Left open permanently', 'Merged into equity'],
        correctIndex: 0,
        explanationAr: 'عرض حساب معلق في القوائم يخل بمصداقيتها؛ لذا يُصفى تماماً قبل الإصدار.',
        explanationEn: 'Suspense balances must be fully cleared before issuing financial statements.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 8 — الأخطاء المحاسبية', labelEn: 'IAS 8 — Prior Period Errors', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 12. مخصصات الالتزامات والخسائر
  {
    id: 'provisions-contingencies-ias37',
    categoryId: 'financial',
    titleAr: 'مخصصات الالتزامات والخسائر والمطلوبات المحتملة وفق IAS 37',
    titleEn: 'Provisions, Legal Contingencies & Warranties (IAS 37)',
    summaryAr: 'متى يجب تكوين مخصص بقائمة المركز المالي، ومتى نكتفي بالإفصاح كالتزام محتمل، وكيفية استخدام أو رد المخصص.',
    summaryEn: 'Recognition criteria for provisions vs. disclosure of contingent liabilities, plus utilization and reversal entries.',
    keywords: ['المخصصات', 'مخصص التزامات', 'مخصص قضايا', 'مخصص ضمان', 'التزام محتمل', 'provisions', 'contingent liabilities', 'ias 37', 'eas 28'],
    level: 'advanced',
    readTimeMinutes: 7,
    popularityRank: 25,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['receivables-bad-debts', 'adjusting-and-closing-entries', 'egyptian-vs-ifrs-standards'],
    definitionAr: 'المخصص هو التزام حالي غير مؤكد التوقيت أو القيمة، ويُعترف به وفق IAS 37 / EAS 28 عند تحقق 3 شروط مجتمعة: (1) التزام حالي نتيجة حدث ماضٍ، (2) احتمال مرجح لخروج منافع اقتصادية (>50%)، (3) إمكانية تقدير المبلغ بدرجة موثوقة.',
    definitionEn: 'A provision is a liability of uncertain timing or amount, recognized under IAS 37 / EAS 28 only when: (1) present obligation from a past event, (2) probable outflow (>50%), and (3) reliable estimate.',
    objectiveAr: 'عدم إخفاء المخاطر والالتزامات المتوقعة وتفادي تكوين «مخصصات احتياطية سرية» بلا أساس موضوعي.',
    objectiveEn: 'Recognize probable risks fairly while preventing arbitrary cookie-jar reserves.',
    whenToUseAr: 'لضمانات المنتجات، القضايا القانونية المرجح خسارتها، غرامات التعاقدات، أو التزامات إعادة الهيكلة.',
    whenToUseEn: 'For product warranties, probable legal claims, onerous contracts, or restructuring.',
    requiredDocuments: [
      { ar: 'رأي المستشار القانوني المستقل في القضايا المعلقة', en: 'External legal counsel assessment letter' },
      { ar: 'إحصائيات المطالبات التاريخية لضمان المنتجات ومذكرة التقدير', en: 'Historical warranty claim data and estimation memo' },
    ],
    steps: [
      { ar: 'تقييم احتمالية الخسارة: محتملة مرجحة (>50%) = مخصص | ممكنة = إفصاح فقط | مستبعدة = لا شيء.', en: 'Assess likelihood: Probable = recognize; Possible = disclose; Remote = ignore.' },
      { ar: 'تكوين المخصص بأفضل تقدير حالي لقيمة السداد.', en: 'Measure provision at best estimate required to settle.' },
      { ar: 'مراجعة المخصص نهاية كل فترة وتعديله بالزيادة أو الاستخدام الفعلي أو رد الفائض.', en: 'Re-evaluate each period: utilize on settlement or reverse excess.' },
    ],
    journalEntries: [
      {
        titleAr: 'تكوين مخصص ضمان مبيعات أجهزة منزلية (تقدير 40,000 ج.م)',
        titleEn: 'Recognizing product warranty provision (40,000 EGP)',
        noteAr: 'المدين: مصروف ضمان يحمل على سنة البيع. الدائن: التزام مخصص بقائمة المركز المالي.',
        noteEn: 'Debit matches warranty cost to sales year; Credit creates liability provision.',
        lines: [
          { accountAr: 'مصروف ضمانات ومطالبات', accountEn: 'Warranty Expense', debit: 40000 },
          { accountAr: 'مخصص ضمان المنتجات (التزام)', accountEn: 'Warranty Provision (Liability)', credit: 40000 },
        ],
      },
      {
        titleAr: 'استخدام جزء من المخصص عند إصلاح أجهزة العملاء فعلياً (26,000 ج.م)',
        titleEn: 'Utilizing warranty provision on actual repairs (26,000 EGP)',
        noteAr: 'المدين: خصم من المخصص المكون مسبقاً (لا يُحمل المصروف مرتين). الدائن: النقدية/قطع الغيار.',
        noteEn: 'Debit utilizes existing provision; Credit reflects parts/cash paid.',
        lines: [
          { accountAr: 'مخصص ضمان المنتجات', accountEn: 'Warranty Provision', debit: 26000 },
          { accountAr: 'قطع غيار / النقدية بالبنك', accountEn: 'Spare Parts / Cash at Bank', credit: 26000 },
        ],
      },
    ],
    example: {
      titleAr: 'مراجعة وردّ فائض المخصص آخر الفترة (مثال تعليمي)',
      titleEn: 'Warranty Provision Rollforward (Educational)',
      scenarioAr: 'مخصص أول المدة 40,000 ج.م، استُخدم فعلياً 26,000 ج.م، والتقدير المحدّث للالتزام المتبقي 10,000 ج.م فقط:',
      scenarioEn: 'Opening 40,000 EGP, utilized 26,000 EGP, updated year-end required balance 10,000 EGP:',
      rows: [
        { labelAr: 'الرصيد قبل المراجعة (40,000 − 26,000)', labelEn: 'Balance before re-estimate', valueAr: '14,000 ج.م', valueEn: '14,000 EGP' },
        { labelAr: 'المطلوب وفق التقدير المحدّث', labelEn: 'Required ending balance', valueAr: '10,000 ج.م', valueEn: '10,000 EGP' },
        { labelAr: 'مخصص منتفي الغرض يُرد لقائمة الدخل', labelEn: 'Excess reversed to income', valueAr: '4,000 ج.م', valueEn: '4,000 EGP' },
      ],
      noteAr: 'قيد رد الفائض: مدين المخصص 4,000 / دائن مخصصات منتفي الغرض منها (ضمن الإيرادات الأخرى أو تخفيض المصروف).',
      noteEn: 'Reversal entry: Debit Provision 4,000 / Credit Provision Reversal.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'التكوين يخفض الربح، وردّ الفائض يرفع الربح، والاستخدام لا يؤثر على الدخل.', effectEn: 'Creation reduces profit; reversal raises profit; utilization is BS-only.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'يعرض المخصص منفصلاً في الالتزامات المتداولة أو غير المتداولة.', effectEn: 'Disclosed separately under current or non-current liabilities.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تكوين مخصصات عامة للمستقبل دون وجود التزام حالي ناتج عن حدث ماضٍ.', mistakeEn: 'Booking general reserves without a present obligation from a past event.', fixAr: 'الالتزام الصارم بشروط IAS 37 الثلاثة وتوثيق التقدير.', fixEn: 'Apply all three IAS 37 criteria strictly.' },
    ],
    auditChecklist: [
      { ar: 'الحصول على خطابات محامي الشركة وتقييم مدى كفاية الإفصاحات.', en: 'Obtain external legal letters and review contingency disclosures.' },
    ],
    quiz: [
      {
        questionAr: 'عند وجود قضية محتملة (إمكانية الخسارة 25% فقط وليست مرجحة)، ما المعالجة الصحيحة؟',
        questionEn: 'For a lawsuit assessed as only 25% likely (possible, not probable), what is the correct treatment?',
        optionsAr: [
          'الإفصاح في الإيضاحات المتممة كالتزام محتمل دون تكوين مخصص',
          'تكوين مخصص كامل بقائمة المركز المالي',
          'تخفيض رأس المال مباشرة',
          'تسجيلها كإيراد',
        ],
        optionsEn: [
          'Disclose in notes as a contingent liability without recognizing a provision',
          'Record a full provision on balance sheet',
          'Reduce share capital',
          'Recognize as income',
        ],
        correctIndex: 0,
        explanationAr: 'ما دام الاحتمال أقل من الترجيح (>50%) يُكتفى بالإفصاح ولا يُكوَّن مخصص.',
        explanationEn: 'Since outflow is not probable (>50%), disclose only without booking a liability.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 37 — المخصصات والالتزامات المحتملة', labelEn: 'IAS 37 — Provisions & Contingencies', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 13. إعداد ميزان المراجعة بعد التسويات
  {
    id: 'adjusted-trial-balance-preparation',
    categoryId: 'financial',
    titleAr: 'إعداد ميزان المراجعة بعد التسويات قبل إصدار القوائم المالية',
    titleEn: 'Preparing the Adjusted Trial Balance',
    summaryAr: 'كيفية الانتقال من ميزان المراجعة قبل التسويات إلى الميزان المعدّل بعد إدراج الاستحقاقات والمقدمات والإهلاك والمخصصات.',
    summaryEn: 'Moving from unadjusted to adjusted trial balance by layering accruals, prepayments, depreciation, and allowances.',
    keywords: ['ميزان المراجعة بعد التسويات', 'الميزان المعدل', 'التسويات الجردية', 'adjusted trial balance', 'pre-closing'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 26,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['accounting-cycle-steps', 'adjusting-and-closing-entries', 'financial-statements-worksheet'],
    existingPageLinks: [
      { path: '/accounting-cycle', labelAr: 'الدورة المحاسبية', labelEn: 'Accounting Cycle' },
      { path: '/financial-statements', labelAr: 'القوائم المالية', labelEn: 'Financial Statements' },
    ],
    definitionAr: 'ميزان المراجعة بعد التسويات هو كشف شامل يضم كافة أرصدة الحسابات (الدائمة والمؤقتة) بعد ترحيل جميع قيود التسويات الجردية في نهاية الفترة، ويُعد المصدر المباشر والوحيد لإعداد القوائم المالية النهائية.',
    definitionEn: 'The adjusted trial balance lists every general ledger account balance after all period-end adjusting entries are posted, serving as the direct source for financial statements.',
    objectiveAr: 'التحقق من الاتزان الحسابي بعد إدراج التسويات وضمان جاهزية كافة الأرصدة وفق أساس الاستحقاق.',
    objectiveEn: 'Verify debit-credit equilibrium post-adjustments and confirm accrual-ready balances.',
    whenToUseAr: 'في نهاية كل شهر/ربع سنة/سنة بعد الانتهاء من الجرد والمطابقات وقبل إعداد القوائم المالية.',
    whenToUseEn: 'At every reporting close prior to financial statement compilation.',
    requiredDocuments: [
      { ar: 'ميزان المراجعة قبل التسويات ومذكرة جميع قيود التسوية المعتمدة', en: 'Unadjusted trial balance and approved adjusting entries packet' },
    ],
    steps: [
      { ar: 'بدء الميزان قبل التسويات والتأكد من توازنه وتصفير الحسابات المعلقة.', en: 'Start from a balanced unadjusted TB with zero suspense balances.' },
      { ar: 'ترحيل قيود الإهلاك، المقدمات، المستحقات، المخزون، والمخصصات.', en: 'Post depreciation, prepayments, accruals, inventory, and allowance entries.' },
      { ar: 'جمع العمودين المدين والدائن للتأكد من التطابق التام ثم تبويب البنود للقوائم.', en: 'Confirm total adjusted debits equal credits before mapping to statements.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد تسوية مجمّع كمثال (إهلاك 10,000 + كهرباء مستحقة 4,000)',
        titleEn: 'Sample adjusting entries (depreciation 10,000 + accrued utility 4,000)',
        noteAr: 'كل قيد تسوية يضيف طرفاً مديناً (مصروف) وطرفاً دائناً (مجمع أو مستحق) فيحفظ اتزان الميزان.',
        noteEn: 'Each adjustment balances Dr and Cr, keeping the adjusted TB in equilibrium.',
        lines: [
          { accountAr: 'مصروف الإهلاك', accountEn: 'Depreciation Expense', debit: 10000 },
          { accountAr: 'مصروف كهرباء ومرافق', accountEn: 'Utilities Expense', debit: 4000 },
          { accountAr: 'مجمع الإهلاك', accountEn: 'Accumulated Depreciation', credit: 10000 },
          { accountAr: 'مصروفات مستحقة — مرافق', accountEn: 'Accrued Utilities', credit: 4000 },
        ],
      },
    ],
    example: {
      titleAr: 'مقارنة الميزان قبل وبعد التسويات (مثال تعليمي)',
      titleEn: 'Unadjusted vs. Adjusted TB Totals (Educational)',
      scenarioAr: 'ميزان قبل التسويات بإجمالي 500,000 ج.م، وبعد إضافة التسوية أعلاه (14,000 ج.م):',
      scenarioEn: 'Unadjusted TB totals 500,000 EGP; after posting the 14,000 EGP adjusting entry above:',
      rows: [
        { labelAr: 'إجمالي الميزان قبل التسويات (مدين = دائن)', labelEn: 'Unadjusted TB (Dr = Cr)', valueAr: '500,000 ج.م', valueEn: '500,000 EGP' },
        { labelAr: 'أثر قيود التسوية الجديدة (مدين = دائن)', labelEn: 'Adjustments posted (Dr = Cr)', valueAr: '14,000 ج.م', valueEn: '14,000 EGP' },
        { labelAr: 'إجمالي الميزان المعدّل (مدين = دائن)', labelEn: 'Adjusted TB (Dr = Cr)', valueAr: '514,000 ج.م', valueEn: '514,000 EGP' },
      ],
      noteAr: 'إضافة التسويات زادت المجاميع بـ 14,000 ج.م دون الإخلال بتساوي الكفتين.',
      noteEn: 'Both sides grow symmetrically by 14,000 EGP.',
    },
    financialStatementsImpact: [
      { statementAr: 'جميع القوائم المالية', statementEn: 'All Financial Statements', effectAr: 'يشكل العمود الفقري المباشر لقائمة الدخل والمركز المالي وحقوق الملكية.', effectEn: 'Directly feeds every line of the financial statements.' },
    ],
    commonMistakes: [
      { mistakeAr: 'إعداد القوائم المالية من الميزان قبل التسويات ثم عمل التسويات لاحقاً.', mistakeEn: 'Drafting financial statements from the unadjusted trial balance.', fixAr: 'قفل إدخال التسويات أولاً واستخراج نسخة نهائية مؤرخة من الميزان المعدل.', fixEn: 'Freeze adjustments before pulling the final adjusted trial balance.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة طبيعة كل رصيد (الأصول مدينة، الالتزامات والإيرادات دائنة) وكشف الأرصدة الشاذة.', en: 'Scan for abnormal balances (e.g., credit cash, debit payable).' },
    ],
    quiz: [
      {
        questionAr: 'ما هو الترتيب الصحيح للخطوات في نهاية السنة المالية؟',
        questionEn: 'What is the proper year-end sequence?',
        optionsAr: [
          'ميزان قبل التسويات ← قيود التسويات ← ميزان بعد التسويات ← القوائم المالية ← قيود الإقفال',
          'القوائم المالية ← قيود التسويات ← ميزان المراجعة',
          'قيود الإقفال ← ميزان قبل التسويات ← التسويات',
          'ميزان المراجعة ← قيود الإقفال ← القوائم المالية',
        ],
        optionsEn: [
          'Unadjusted TB → Adjustments → Adjusted TB → Financial Statements → Closing Entries',
          'Financial Statements → Adjustments → TB',
          'Closing → Unadjusted TB → Adjustments',
          'TB → Closing → Financial Statements',
        ],
        correctIndex: 0,
        explanationAr: 'لا تُعد القوائم إلا بعد التسويات، ولا تُنفذ قيود الإقفال إلا بعد استخراج القوائم.',
        explanationEn: 'Statements rely on adjusted balances, and closing occurs after statements.',
      },
    ],
    references: [
      { labelAr: 'الدورة المحاسبية في إيليجا', labelEn: 'ELIJAH Accounting Cycle Guide' },
    ],
  },

  // 14. التسويات البنكية المتقدمة
  {
    id: 'advanced-bank-reconciliation-treasury',
    categoryId: 'financial',
    titleAr: 'التسويات البنكية المتقدمة: الاعتمادات والتحصيلات الإلكترونية وفروق العملة',
    titleEn: 'Advanced Bank Reconciliations: POS, E-Gateways, Overdrafts & FX',
    summaryAr: 'التعامل مع التسويات المصرفية المعقدة: حسابات العملات الأجنبية، تسويات بوابات الدفع الإلكتروني، التحويلات المباشرة، والسحب على المكشوف.',
    summaryEn: 'Handling multi-currency bank accounts, payment gateway settlements, direct debits, overdrafts, and stale checks.',
    keywords: ['التسويات البنكية المتقدمة', 'بوابات الدفع', 'فروق العملة', 'سحب على المكشوف', 'تسوية بنك أجنبي', 'advanced bank reconciliation', 'fx revaluation', 'overdraft'],
    level: 'advanced',
    readTimeMinutes: 8,
    popularityRank: 27,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['bank-reconciliation-guide', 'notes-payable-management', 'customs-import-accounting'],
    existingPageLinks: [
      { path: '/bank-reconciliation', labelAr: 'مذكرة تسوية البنك التفاعلية', labelEn: 'Bank Reconciliation Page' },
    ],
    relatedTools: [
      { id: 'currency', labelAr: 'محول العملات', labelEn: 'Currency Converter' },
    ],
    definitionAr: 'تتجاوز التسويات البنكية المتقدمة المطابقة التقليدية لتشمل: إعادة تقييم أرصدة الحسابات البنكية بالعملات الأجنبية وفق سعر الصرف في تاريخ الميزانية (IAS 21)، ومطابقة تسويات بوابات الدفع الإلكتروني (المعلقة بين يوم البيع ويوم الإيداع)، وإثبات تسهيلات السحب على المكشوف في الالتزامات.',
    definitionEn: 'Advanced bank reconciliation covers FX revaluation of foreign-currency accounts (IAS 21), T+2 payment gateway settlements, direct debits, bank sweeps, and overdraft classification.',
    objectiveAr: 'ضمان دقة تقارير السيولة متعددة العملات ومنع اختفاء العمولات أو فروق الصرف أو التحصيلات المعلقة.',
    objectiveEn: 'Ensure accuracy across multi-currency treasury, gateway fees, and overdraft disclosures.',
    whenToUseAr: 'للشركات ذات المعاملات بالدولار/اليورو، أو التجارة الإلكترونية، أو التسهيلات الائتمانية البنكية.',
    whenToUseEn: 'For companies holding FX accounts, e-commerce gateways, or credit lines.',
    requiredDocuments: [
      { ar: 'كشوف حسابات البنوك بجميع العملات وأسعار الصرف المعلنة بتاريخ الإقفال', en: 'Multi-currency bank statements and closing exchange rates' },
      { ar: 'تقارير تسوية بوابات الدفع الإلكتروني (Merchant Settlements)', en: 'Payment gateway merchant settlement batches' },
    ],
    steps: [
      { ar: 'تسوية كل حساب بنكي بعملته الأصلية أولاً ثم إعادة تقييم الرصيد المعادل بالجنيه المصري.', en: 'Reconcile each bank account in original currency first, then revalue into EGP.' },
      { ar: 'مطابقة مبيعات بوابة الدفع مع الإيداعات البنكية وفصل العمولات والمبالغ المعلقة.', en: 'Match gateway batch sales to bank deposits, isolating fees and rolling reserves.' },
      { ar: 'إظهار رصيد السحب على المكشوف في الالتزامات المتداولة وعدم مقاصته بأرصدة بنوك أخرى دون حق قانوني.', en: 'Report bank overdrafts in current liabilities without unapproved netting.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد إعادة تقييم رصيد بنك بالدولار عند ارتفاع سعر الصرف (فروق تقييم موجبة 15,000 ج.م)',
        titleEn: 'FX revaluation gain on USD bank account (15,000 EGP)',
        noteAr: 'المدين: رفع معادل البنك بالجنيه. الدائن: أرباح فروق عملة غير محققة بقائمة الدخل.',
        noteEn: 'Debit updates EGP carrying value of USD bank; Credit records FX gain.',
        lines: [
          { accountAr: 'النقدية بالبنك — حساب دولار (فروق تقييم)', accountEn: 'Cash at Bank — USD (FX Revaluation)', debit: 15000 },
          { accountAr: 'أرباح فروق تقييم عملات أجنبية', accountEn: 'FX Revaluation Gain', credit: 15000 },
        ],
      },
    ],
    example: {
      titleAr: 'إعادة تقييم حساب بنك بالدولار (مثال تعليمي)',
      titleEn: 'USD Bank Account Revaluation (Educational)',
      scenarioAr: 'رصيد البنك 10,000 دولار مسجل دفترياً بسعر افتراضي 48.50 ج.م، وأصبح سعر الإقفال الافتراضي 50.00 ج.م:',
      scenarioEn: '10,000 USD booked at an illustrative 48.50 EGP/USD vs. closing rate 50.00 EGP/USD:',
      rows: [
        { labelAr: 'المعادل الدفتري قبل التقييم', labelEn: 'Book value pre-revaluation', valueAr: '485,000 ج.م', valueEn: '485,000 EGP' },
        { labelAr: 'المعادل بسعر الإقفال (10,000 × 50)', labelEn: 'Closing rate value', valueAr: '500,000 ج.م', valueEn: '500,000 EGP' },
        { labelAr: 'فرق التقييم الموجب (ربح فروق عملة)', labelEn: 'FX revaluation gain', valueAr: '15,000 ج.م', valueEn: '15,000 EGP' },
      ],
      noteAr: 'الأسعار افتراضية لأغراض الشرح التعليمي فقط.',
      noteEn: 'Exchange rates are illustrative only; apply official closing rates.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'تظهر أرباح أو خسائر فروق تقييم العملة ضمن البنود التمويلية أو الأخرى.', effectEn: 'FX gains/losses impact net profit.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'يعكس رصيد البنك القيمة المعادلة الحقيقية بتاريخ التقرير.', effectEn: 'Bank balance reflects closing exchange rate.' },
    ],
    commonMistakes: [
      { mistakeAr: 'ترك أرصدة العملة الأجنبية بأسعار الشراء القديمة دون إعادة تقييم عند إعداد القوائم.', mistakeEn: 'Leaving FX bank balances at historical rates at year-end.', fixAr: 'إعادة تقييم كل حساب نقدي أجنبي شهرياً أو سنوياً وفق IAS 21.', fixEn: 'Revalue all monetary FX items at closing rate per IAS 21.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة أسعار الصرف المستخدمة ومطابقة إيداعات بوابات الدفع اللاحقة.', en: 'Validate closing FX rates and subsequent clearing of gateway settlements.' },
    ],
    quiz: [
      {
        questionAr: 'وفق معيار IAS 21، بأي سعر صرف يُعاد تقييم رصيد حساب بنك بالدولار في تاريخ الميزانية؟',
        questionEn: 'Under IAS 21, at what exchange rate is a USD bank balance revalued at year-end?',
        optionsAr: ['سعر الصرف السائد في تاريخ الإقفال (Closing Rate)', 'سعر أول يوم في السنة', 'أدنى سعر خلال السنة', 'لا يُعاد تقييمه'],
        optionsEn: ['Closing spot rate on reporting date', 'First day of the year rate', 'Lowest annual rate', 'Not revalued'],
        correctIndex: 0,
        explanationAr: 'الأرصدة النقدية بالعملات الأجنبية بنود نقدية تُعاد ترجمتها بسعر الإقفال.',
        explanationEn: 'Monetary items in foreign currency are retranslated at the closing rate.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 21 — آثار التغيرات في أسعار الصرف', labelEn: 'IAS 21 — Foreign Exchange Effects', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 15. إعداد ورقة عمل القوائم المالية
  {
    id: 'financial-statements-worksheet',
    categoryId: 'financial',
    titleAr: 'إعداد ورقة عمل القوائم المالية (Worksheet) متعددة الأعمدة',
    titleEn: 'Preparing the Multi-Column Financial Statements Worksheet',
    summaryAr: 'كيفية تصميم واستخدام ورقة العمل المحاسبية لربط ميزان المراجعة بالتسويات واستخراج صافي الربح وقائمة المركز المالي قبل الإقفال النهائي.',
    summaryEn: 'Structuring an accounting worksheet linking unadjusted TB, adjustments, adjusted TB, Income Statement, and Balance Sheet.',
    keywords: ['ورقة عمل', 'القوائم المالية', 'worksheet', '10-column worksheet', 'إقفال مالي', 'ميزان مراجعة معدل'],
    level: 'advanced',
    readTimeMinutes: 8,
    popularityRank: 28,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['adjusted-trial-balance-preparation', 'adjusting-and-closing-entries', 'liabilities-equity-statements'],
    existingPageLinks: [
      { path: '/financial-statements', labelAr: 'صفحة القوائم المالية', labelEn: 'Financial Statements Page' },
    ],
    definitionAr: 'ورقة العمل (Worksheet) هي أداة تحليلية منظمة (عادة من 10 أعمدة: قبل التسويات، التسويات، بعد التسويات، قائمة الدخل، قائمة المركز المالي — كل قسم بعمودي مدين ودائن) تتيح للمحاسب اختبار تأثير التسويات واستخراج صافي الربح/الخسارة قبل الترحيل النهائي للإقفال.',
    definitionEn: 'A 10-column worksheet organizes unadjusted TB, adjustments, adjusted TB, Income Statement, and Balance Sheet side by side (Dr/Cr pairs), allowing accountants to verify profit and balance before final closing.',
    objectiveAr: 'تقليل الأخطاء اليدوية وتوفير خريطة مراجعة شاملة تربط كل رقم في القوائم المالية بأصله في ميزان المراجعة.',
    objectiveEn: 'Eliminate manual compilation errors and create a transparent audit map from GL to statements.',
    whenToUseAr: 'أثناء الإقفالات الشهرية والسنوية قبل إصدار القوائم الرسمية وتجهيز ملف المراجع الخارجي.',
    whenToUseEn: 'During monthly/annual closes and external audit pack preparation.',
    requiredDocuments: [
      { ar: 'ميزان المراجعة قبل التسويات ومذكرة قيود التسويات المقترحة', en: 'Unadjusted TB and proposed adjustments schedule' },
    ],
    steps: [
      { ar: 'إدراج الميزان قبل التسويات في العمودين الأول والثاني والتحقق من توازنه.', en: 'Populate unadjusted TB columns and verify balance.' },
      { ar: 'توزيع كل قيد تسوية أفقياً على الحسابات المتأثرة وإنتاج عمودي الميزان المعدّل.', en: 'Spread adjustments horizontally and calculate adjusted TB columns.' },
      { ar: 'ترحيل الإيرادات والمصروفات لعمودي قائمة الدخل، وبقية البنود لعمودي المركز المالي، وإثبات صافي الربح كمتمم متساوٍ.', en: 'Extend revenues/expenses to Income Statement and permanent items to Balance Sheet; profit plugs both pairs identically.' },
    ],
    journalEntries: [
      {
        titleAr: 'مثال قيد إقفال صافي الربح الظاهر بورقة العمل (80,000 ج.م)',
        titleEn: 'Closing net profit determined on worksheet (80,000 EGP)',
        noteAr: 'المدين: إقفال ملخص الدخل. الدائن: ترحيل صافي الربح إلى الأرباح المحتجزة.',
        noteEn: 'Debit closes Income Summary; Credit transfers net income to Retained Earnings.',
        lines: [
          { accountAr: 'ملخص الدخل', accountEn: 'Income Summary', debit: 80000 },
          { accountAr: 'الأرباح المحتجزة', accountEn: 'Retained Earnings', credit: 80000 },
        ],
      },
    ],
    example: {
      titleAr: 'توازن الأعمدة النهائية في ورقة العمل (مثال تعليمي)',
      titleEn: 'Worksheet Final Column Equilibrium (Educational)',
      scenarioAr: 'إيرادات 300,000، مصروفات 220,000، أصول 600,000، التزامات ورأس مال قبل الربح 520,000:',
      scenarioEn: 'Revenues 300k, Expenses 220k, Assets 600k, Liabilities + Equity pre-profit 520k:',
      rows: [
        { labelAr: 'قائمة الدخل: دائن 300,000 − مدين 220,000 (صافي الربح)', labelEn: 'IS Net Profit (Cr − Dr)', valueAr: '80,000 ج.م', valueEn: '80,000 EGP' },
        { labelAr: 'المركز المالي: أصول 600,000 − (التزامات وحقوق 520,000)', labelEn: 'BS Plug (Assets − L&E)', valueAr: '80,000 ج.م', valueEn: '80,000 EGP' },
        { labelAr: 'توازن إجمالي المركز المالي النهائي', labelEn: 'Balanced BS Totals', valueAr: '600,000 ج.م', valueEn: '600,000 EGP' },
      ],
      noteAr: 'تطابق المتمم (صافي الربح = 80,000 ج.م) في القسمين يؤكد سلامة التبويب داخل ورقة العمل.',
      noteEn: 'Identical balancing figures in IS and BS confirm clean classification.',
    },
    financialStatementsImpact: [
      { statementAr: 'ورقة عمل داخلية', statementEn: 'Internal Working Paper', effectAr: 'لا تُنشر للمستثمرين بل تُستخدم كأداة إعداد ومراجعة لإصدار القوائم الرسمية.', effectEn: 'Working paper supporting formal financial statements.' },
    ],
    commonMistakes: [
      { mistakeAr: 'ترحيل مجمع الإهلاك أو مخصص الديون المشكوك فيها لقائمة الدخل بالخطأ.', mistakeEn: 'Extending Accumulated Depreciation or Allowance to Income Statement.', fixAr: 'هذه حسابات مقابلة للأصل دائمة تُرحل لقائمة المركز المالي فقط.', fixEn: 'Contra-assets are permanent and belong on the Balance Sheet.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة كل بند في القوائم النهائية مع رقم صفه في ورقة العمل.', en: 'Cross-reference every published statement line to the worksheet.' },
    ],
    quiz: [
      {
        questionAr: 'في حالة تحقيق صافي ربح داخل ورقة العمل، في أي عمود يُضاف كمتمم موازن؟',
        questionEn: 'When a company earns net profit on a worksheet, where is the balancing figure placed?',
        optionsAr: [
          'مدين قائمة الدخل + دائن قائمة المركز المالي',
          'دائن قائمة الدخل + مدين قائمة المركز المالي',
          'مدين في القائمتين',
          'دائن في القائمتين',
        ],
        optionsEn: [
          'Income Statement Debit + Balance Sheet Credit',
          'Income Statement Credit + Balance Sheet Debit',
          'Debit in both statements',
          'Credit in both statements',
        ],
        correctIndex: 0,
        explanationAr: 'لأن الإيرادات (دائن) تفوق المصروفات (مدين)، فيضاف الربح مديناً بقائمة الدخل ودائناً بالمركز المالي (زيادة حقوق الملكية).',
        explanationEn: 'Profit plugs the smaller IS debit side and increases BS equity on the credit side.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 1 — عرض القوائم المالية', labelEn: 'IAS 1 — Presentation of Financial Statements', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },
];
