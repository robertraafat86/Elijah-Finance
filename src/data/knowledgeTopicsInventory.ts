import { KnowledgeTopic } from './knowledgeBankTypes';

/**
 * Phase 2 — 10 Deep Inventory Accounting Topics (linked to inventory-valuation-methods overview).
 * All numeric examples are educational illustrations in EGP with explicit assumptions.
 */
export const INVENTORY_DEEP_TOPICS: KnowledgeTopic[] = [
  // 1. نظام الجرد الدوري والمستمر
  {
    id: 'periodic-vs-perpetual-inventory',
    categoryId: 'financial',
    titleAr: 'نظام الجرد الدوري والجرد المستمر: الفروق الجوهرية والقيود اليومية',
    titleEn: 'Periodic vs. Perpetual Inventory Systems & Journal Entries',
    summaryAr: 'مقارنة عملية كاملة بين طريقة تسجيل المشتريات والمبيعات وتكلفة البضاعة المباعة في نظامي الجرد الدوري والمستمر.',
    summaryEn: 'Complete practical comparison of purchase, sales, and COGS entries under periodic vs. perpetual inventory.',
    keywords: ['الجرد الدوري', 'الجرد المستمر', 'نظام المخزون', 'المشتريات', 'تكلفة المبيعات', 'periodic inventory', 'perpetual inventory'],
    level: 'beginner',
    readTimeMinutes: 7,
    popularityRank: 29,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['inventory-valuation-methods', 'cost-of-goods-sold-calculation', 'period-end-inventory-adjustment'],
    existingPageLinks: [
      { path: '/inventory', labelAr: 'صفحة جرد وتقييم المخزون', labelEn: 'Inventory Valuation Page' },
    ],
    definitionAr: 'في نظام الجرد المستمر يُحدَّث حساب «المخزون» وتكلفة البضاعة المباعة فوراً مع كل عملية شراء أو بيع. أما في نظام الجرد الدوري فتُسجّل المشتريات في حساب مؤقت «المشتريات» ولا يُعرف رصيد المخزون أو تكلفة المبيعات إلا بعد إجراء جرد فعلي في نهاية الفترة.',
    definitionEn: 'Perpetual inventory updates Inventory and COGS continuously with every purchase/sale. Periodic inventory records purchases temporarily and computes Inventory and COGS only after a physical count at period-end.',
    objectiveAr: 'اختيار النظام الأنسب لحجم النشاط وضمان دقة الرقابة اللحظية على الكميات والتكاليف.',
    objectiveEn: 'Select the right inventory tracking system matching business scale and control needs.',
    whenToUseAr: 'المستمر للشركات المتوسطة والكبيرة وبرامج ERP ونقاط البيع؛ الدوري للمنشآت الصغيرة جداً ذات الأصناف المحدودة.',
    whenToUseEn: 'Perpetual for ERP/POS operations; periodic for very small low-volume businesses.',
    requiredDocuments: [
      { ar: 'فواتير الشراء والبيع وأذون الإضافة والصرف المخزني', en: 'Invoices, GRNs, and goods issue notes' },
      { ar: 'بطاقات الصنف الإلكترونية ومحضر الجرد الفعلي', en: 'Stock cards and signed physical count sheets' },
    ],
    steps: [
      { ar: 'في المستمر: تسجيل قيدين عند البيع (قيد إيراد البيع + قيد تكلفة البضاعة المباعة).', en: 'Perpetual: record two entries on every sale (Revenue + COGS).' },
      { ar: 'في الدوري: تسجيل قيد واحد عند البيع (الإيراد فقط) وحساب التكلفة بالجرد آخر الفترة.', en: 'Periodic: record Revenue only on sale; determine COGS at period-end count.' },
      { ar: 'النظامان يحتاجان لجرد فعلي سنوي على الأقل لمطابقة الدفاتر مع الواقع.', en: 'Both systems still require annual physical counts to detect shrinkage.' },
    ],
    journalEntries: [
      {
        titleAr: 'الجرد المستمر — بيع بضاعة بـ 40,000 ج.م (تكلفتها 26,000 ج.م) — قيد الإيراد',
        titleEn: 'Perpetual — Sale revenue (40,000 EGP, pre-tax)',
        noteAr: 'المدين: زيادة العملاء. الدائن: إثبات الإيراد.',
        noteEn: 'Debit increases AR; Credit recognizes sales revenue.',
        lines: [
          { accountAr: 'العملاء', accountEn: 'Accounts Receivable', debit: 40000 },
          { accountAr: 'إيرادات المبيعات', accountEn: 'Sales Revenue', credit: 40000 },
        ],
      },
      {
        titleAr: 'الجرد المستمر — قيد إثبات تكلفة البضاعة المباعة لنفس العملية',
        titleEn: 'Perpetual — Recognizing COGS for same sale (26,000 EGP)',
        noteAr: 'المدين: تحميل تكلفة المباع بقائمة الدخل. الدائن: تخفيض رصيد المخزون فوراً.',
        noteEn: 'Debit records COGS; Credit reduces Inventory immediately.',
        lines: [
          { accountAr: 'تكلفة البضاعة المباعة', accountEn: 'Cost of Goods Sold', debit: 26000 },
          { accountAr: 'مخزون البضاعة', accountEn: 'Merchandise Inventory', credit: 26000 },
        ],
      },
    ],
    example: {
      titleAr: 'مقارنة سريعة بين الدوري والمستمر (مثال تعليمي)',
      titleEn: 'Periodic vs. Perpetual Snapshot (Educational)',
      scenarioAr: 'بافتراض شراء بضاعة بـ 50,000 ج.م وبيع جزء تكلفته 26,000 ج.م بسعر 40,000 ج.م:',
      scenarioEn: 'Buy 50,000 EGP inventory, sell goods costing 26,000 EGP for 40,000 EGP:',
      rows: [
        { labelAr: 'رصيد المخزون الظاهر لحظياً في المستمر', labelEn: 'Live inventory (Perpetual)', valueAr: '24,000 ج.م', valueEn: '24,000 EGP' },
        { labelAr: 'رصيد المخزون الظاهر قبل الجرد في الدوري', labelEn: 'Pre-count inventory (Periodic)', valueAr: 'رصيد أول المدة فقط', valueEn: 'Opening balance only' },
        { labelAr: 'مجمل الربح في النظامين بعد الجرد', labelEn: 'Gross profit post-count (both)', valueAr: '14,000 ج.م', valueEn: '14,000 EGP' },
      ],
      noteAr: 'النتيجة المالية النهائية متطابقة، والفرق في توقيت المعلومة وقوة الرقابة على العجز.',
      noteEn: 'Final profit matches; perpetual offers superior real-time shrinkage control.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل والمركز المالي', statementEn: 'IS & Balance Sheet', effectAr: 'في المستمر تتوفر تكلفة المبيعات والمخزون لحظياً؛ في الدوري عند الجرد فقط.', effectEn: 'Perpetual provides continuous reporting; periodic updates at close.' },
    ],
    commonMistakes: [
      { mistakeAr: 'استخدام حساب «المشتريات» في نظام جرد مستمر بدلاً من حساب «المخزون» مما يربك التكلفة.', mistakeEn: 'Posting to Purchases under a perpetual ERP instead of Inventory.', fixAr: 'الالتزام بتوجيه واحد ثابت طوال الفترة داخل الدليل المحاسبي.', fixEn: 'Enforce consistent perpetual posting mappings in the ERP.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة رصيد بطاقات المخزن الكمية مع رصيد حساب المخزون بالأستاذ العام.', en: 'Tie warehouse quantity ledger to GL Inventory account.' },
    ],
    quiz: [
      {
        questionAr: 'كم قيداً محاسبياً يُسجل عادة عند بيع بضاعة في نظام الجرد المستمر؟',
        questionEn: 'How many entries are typically recorded per sale in perpetual inventory?',
        optionsAr: ['قيدان: قيد إيراد البيع + قيد تكلفة البضاعة المباعة', 'قيد واحد فقط', 'ثلاثة قيود', 'لا يُسجل قيد'],
        optionsEn: ['Two entries: Sales Revenue + COGS/Inventory', 'One entry only', 'Three entries', 'None'],
        correctIndex: 0,
        explanationAr: 'البيع في المستمر يُثبت الإيراد والمديونية ثم يُخفض المخزون ويثبت تكلفة المباع.',
        explanationEn: 'Perpetual records both revenue and immediate inventory reduction to COGS.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — المخزون', labelEn: 'IAS 2 — Inventories', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 2. طريقة المتوسط المرجح
  {
    id: 'weighted-average-inventory-costing',
    categoryId: 'financial',
    titleAr: 'طريقة المتوسط المرجح لتسعير المخزون (المرجح الدوري والمتحرك)',
    titleEn: 'Weighted Average Inventory Costing (Periodic & Moving Average)',
    summaryAr: 'شرح حساب متوسط التكلفة المرجح بعد كل عملية شراء في النظام المستمر (المتحرك) وفي نهاية الفترة في النظام الدوري.',
    summaryEn: 'Step-by-step moving weighted average after each receipt vs. period-end weighted average costing.',
    keywords: ['المتوسط المرجح', 'المتوسط المتحرك', 'تسعير المخزون', 'تكلفة الوحدة', 'weighted average', 'moving average', 'ias 2'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 30,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['fifo-inventory-costing-method', 'inventory-valuation-methods', 'cost-of-goods-sold-calculation'],
    existingPageLinks: [
      { path: '/inventory', labelAr: 'أمثلة تقييم المخزون', labelEn: 'Inventory Valuation Page' },
    ],
    definitionAr: 'تقوم طريقة المتوسط المرجح على قسمة إجمالي تكلفة البضاعة المتاحة على إجمالي عدد الوحدات المتاحة لاستخراج متوسط تكلفة موحد للوحدة. وتُطبق في الجرد المستمر كـ «متوسط متحرك» يُعاد حسابه بعد كل دفعة شراء جديدة.',
    definitionEn: 'Weighted average divides total cost of goods available by total units available. Under perpetual systems, moving average recalculates unit cost after every purchase receipt.',
    objectiveAr: 'تخفيف أثر تقلبات أسعار الشراء وتبسيط تسعير الأصناف المتجانسة كبيرة العدد.',
    objectiveEn: 'Smooth purchase price volatility across homogeneous high-volume SKUs.',
    whenToUseAr: 'مناسبة لتجارة الوقود، الخامات السائبة، الأدوات الكهربائية، والسلع المتجانسة سريعة الدوران.',
    whenToUseEn: 'Ideal for bulk commodities, homogeneous supplies, and fast-moving goods.',
    requiredDocuments: [
      { ar: 'بطاقة حركة الصنف بالكميات والأسعار وفواتير التوريد', en: 'Stock movement card and purchase invoices' },
    ],
    steps: [
      { ar: 'جمع قيمة الرصيد الحالي + قيمة الوارد الجديد.', en: 'Sum existing stock value + incoming receipt cost.' },
      { ar: 'قسمة الإجمالي على (الكمية الحالية + الكمية الواردة) للحصول على المتوسط المتحرك الجديد.', en: 'Divide by total combined units to compute new moving average unit cost.' },
      { ar: 'تسعير المنصرف/المباع بهذا المتوسط الجديد حتى تصل دفعة شراء تالية.', en: 'Cost subsequent issues at the updated average until next receipt.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد صرف 60 وحدة مباعة وفق المتوسط المتحرك (60 × 112.50 = 6,750 ج.م)',
        titleEn: 'Issuing 60 sold units at moving average cost (6,750 EGP)',
        noteAr: 'المدين: تكلفة البضاعة المباعة. الدائن: تخفيض المخزون بقيمة المتوسط المتحرك.',
        noteEn: 'Debit COGS; Credit Inventory at moving average unit cost.',
        lines: [
          { accountAr: 'تكلفة البضاعة المباعة', accountEn: 'Cost of Goods Sold', debit: 6750 },
          { accountAr: 'مخزون البضاعة', accountEn: 'Merchandise Inventory', credit: 6750 },
        ],
      },
    ],
    example: {
      titleAr: 'حساب المتوسط المتحرك خطوة بخطوة (مثال تعليمي)',
      titleEn: 'Moving Weighted Average Calculation (Educational)',
      scenarioAr: 'رصيد أول 50 وحدة × 100 ج.م (= 5,000)، ثم شراء 50 وحدة × 125 ج.م (= 6,250)، ثم بيع 60 وحدة:',
      scenarioEn: 'Open 50 units @ 100 (5,000), buy 50 units @ 125 (6,250), sell 60 units:',
      rows: [
        { labelAr: 'إجمالي المتاح (100 وحدة)', labelEn: 'Goods available (100 units)', valueAr: '11,250 ج.م', valueEn: '11,250 EGP' },
        { labelAr: 'المتوسط المتحرك للوحدة (11,250 ÷ 100)', labelEn: 'Moving average unit cost', valueAr: '112.50 ج.م', valueEn: '112.50 EGP' },
        { labelAr: 'تكلفة المباع (60 × 112.50)', labelEn: 'COGS (60 units)', valueAr: '6,750 ج.م', valueEn: '6,750 EGP' },
        { labelAr: 'رصيد آخر المدة (40 × 112.50)', labelEn: 'Ending inventory (40 units)', valueAr: '4,500 ج.م', valueEn: '4,500 EGP' },
      ],
      noteAr: 'تحقق: 6,750 + 4,500 = 11,250 ج.م (تطابق كامل).',
      noteEn: 'Check: 6,750 + 4,500 = 11,250 EGP exact match.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل والمركز المالي', statementEn: 'IS & Balance Sheet', effectAr: 'تعطي نتائج وسطية متوازنة بين FIFO وتكاليف الشراء الأخيرة عند التضخم.', effectEn: 'Produces moderate COGS and inventory values during inflation.' },
    ],
    commonMistakes: [
      { mistakeAr: 'أخذ متوسط بسيط لأسعار الشراء دون ترجيحها بالكميات.', mistakeEn: 'Computing simple average of prices instead of quantity-weighted average.', fixAr: 'قسمة إجمالي القيم دائماً على إجمالي الكميات.', fixEn: 'Always divide total monetary cost by total unit quantity.' },
    ],
    auditChecklist: [
      { ar: 'إعادة احتساب متوسط التكلفة لعينة من الأصناف عالية القيمة والتأكد من إعدادات الـ ERP.', en: 'Recalculate weighted average for high-value SKUs against ERP.' },
    ],
    quiz: [
      {
        questionAr: 'في المتوسط المتحرك، متى يتغير متوسط تكلفة الوحدة؟',
        questionEn: 'When does moving weighted average unit cost change?',
        optionsAr: ['عند ورود دفعة شراء جديدة بسعر مختلف', 'عند بيع كل وحدة', 'عند جرد الخزينة', 'لا يتغير أبداً'],
        optionsEn: ['When a new purchase arrives at a different cost', 'On every unit sale', 'On cash counts', 'Never'],
        correctIndex: 0,
        explanationAr: 'البيع لا يغير متوسط الوحدة المتبقية، بينما الشراء بسعر مختلف يُعيد ترجيح المتوسط.',
        explanationEn: 'Sales reduce quantity at current average; new differently-priced receipts recalculate it.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — صيغ التكلفة المسموحة', labelEn: 'IAS 2 — Cost Formulas', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 3. طريقة الوارد أولاً صادر أولاً FIFO
  {
    id: 'fifo-inventory-costing-method',
    categoryId: 'financial',
    titleAr: 'طريقة الوارد أولاً صادر أولاً (FIFO) وتأثيرها عند ارتفاع الأسعار',
    titleEn: 'FIFO Inventory Costing Method & Inflation Effects',
    summaryAr: 'تطبيق عملي لطبقات الشراء في FIFO، وحساب تكلفة المبيعات ومخزون آخر المدة، وتأثيرها على مجمل الربح.',
    summaryEn: 'Working with purchase cost layers under FIFO, calculating COGS and ending stock, and assessing profit impact.',
    keywords: ['FIFO', 'الوارد أولا صادر أولا', 'طبقات المخزون', 'تضخم الأسعار', 'fifo costing', 'first in first out'],
    level: 'intermediate',
    readTimeMinutes: 7,
    popularityRank: 31,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['weighted-average-inventory-costing', 'inventory-valuation-methods', 'cost-of-goods-sold-calculation'],
    existingPageLinks: [
      { path: '/inventory', labelAr: 'صفحة المخزون', labelEn: 'Inventory Page' },
    ],
    definitionAr: 'تفترض طريقة الوارد أولاً صادر أولاً (FIFO) أن أقدم الوحدات المشتراة هي التي تُباع أو تُصرف أولاً، وبذلك يظل مخزون آخر المدة مقيّماً بأحدث أسعار الشراء. وهي من الطرق المعتمدة رسمياً في معيار IAS 2 / EAS 2.',
    definitionEn: 'FIFO assumes the oldest inventory layers are sold first, leaving ending inventory valued at the most recent purchase costs. It is fully accepted under IAS 2 / EAS 2.',
    objectiveAr: 'محاكاة التدفق الطبيعي للبضائع القابلة للتلف وعرض مخزون الميزانية بقيمة أقرب لأسعار السوق الحديثة.',
    objectiveEn: 'Mirror physical flow of goods and present balance sheet inventory near current replacement costs.',
    whenToUseAr: 'مناسبة للأغذية، الأدوية، المنتجات ذات تواريخ الصلاحية، والإلكترونيات سريعة التحديث.',
    whenToUseEn: 'Ideal for perishables, dated items, and consumer goods.',
    requiredDocuments: [
      { ar: 'سجل طبقات الشراء بالتاريخ والكمية والسعر وتقارير الصرف', en: 'Chronological purchase layer log and sales issue slips' },
    ],
    steps: [
      { ar: 'ترتيب كل دفعة مشتراة كطبقة مستقلة بالتاريخ والسعر والكمية.', en: 'Log each purchase batch as a dated layer.' },
      { ar: 'عند البيع: استنزال الكمية من أقدم طبقة متاحة أولاً ثم الانتقال للتي تليها.', en: 'On sale, deplete oldest layer first, then move forward chronologically.' },
      { ar: 'حساب مخزون آخر المدة من الطبقات الأحدث المتبقية.', en: 'Value ending inventory from newest remaining layers.' },
    ],
    journalEntries: [
      {
        titleAr: 'إثبات تكلفة بيع 60 وحدة بطريقة FIFO (50×100 + 10×125 = 6,250 ج.م)',
        titleEn: 'FIFO COGS entry for 60 units sold (6,250 EGP)',
        noteAr: 'المدين: تكلفة البضاعة المباعة من الطبقات الأقدم. الدائن: تخفيض المخزون.',
        noteEn: 'Debit COGS from oldest layers; Credit Inventory.',
        lines: [
          { accountAr: 'تكلفة البضاعة المباعة', accountEn: 'Cost of Goods Sold', debit: 6250 },
          { accountAr: 'مخزون البضاعة', accountEn: 'Merchandise Inventory', credit: 6250 },
        ],
      },
    ],
    example: {
      titleAr: 'مقارنة FIFO بنفس بيانات مثال المتوسط المرجح (مثال تعليمي)',
      titleEn: 'FIFO Layer Calculation (Educational)',
      scenarioAr: 'نفس البيانات: 50 وحدة × 100 (= 5,000)، ثم 50 وحدة × 125 (= 6,250)، ثم بيع 60 وحدة:',
      scenarioEn: 'Same data: 50 @ 100 (5,000), then 50 @ 125 (6,250); sell 60 units:',
      rows: [
        { labelAr: 'الطبقة الأولى المباعة (50 × 100)', labelEn: 'Layer 1 sold (50 @ 100)', valueAr: '5,000 ج.م', valueEn: '5,000 EGP' },
        { labelAr: 'من الطبقة الثانية المباعة (10 × 125)', labelEn: 'From Layer 2 sold (10 @ 125)', valueAr: '1,250 ج.م', valueEn: '1,250 EGP' },
        { labelAr: 'إجمالي COGS وفق FIFO', labelEn: 'Total FIFO COGS', valueAr: '6,250 ج.م', valueEn: '6,250 EGP' },
        { labelAr: 'مخزون آخر المدة (40 × 125)', labelEn: 'Ending inventory (40 @ 125)', valueAr: '5,000 ج.م', valueEn: '5,000 EGP' },
      ],
      noteAr: 'عند ارتفاع الأسعار تعطي FIFO تكلفة مبيعات أقل (6,250 مقابل 6,750 بالمتوسط) ومخزوناً أعلى (5,000 مقابل 4,500).',
      noteEn: 'During rising prices, FIFO reports lower COGS and higher ending inventory than Weighted Average.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'في فترات التضخم يرتفع مجمل الربح لأن التكلفة تُحمّل من الأسعار الأقدم.', effectEn: 'Higher gross profit during inflation.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'يعكس المخزون أسعار الشراء الأحدث الأقرب للواقع.', effectEn: 'Ending inventory reflects recent market costs.' },
    ],
    commonMistakes: [
      { mistakeAr: 'التبديل بين FIFO والمتوسط المرجح كل عام بهدف تجميل الأرباح.', mistakeEn: 'Switching between FIFO and Weighted Average arbitrarily to manage profit.', fixAr: 'الالتزام بمبدأ الثبات في السياسة المحاسبية وعدم التغيير إلا لمبرر جوهري مع الإفصاح (IAS 8).', fixEn: 'Apply cost formulas consistently; disclose justified changes under IAS 8.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة أعمار طبقات المخزون والتحقق من عدم بقاء طبقات قديمة متقادمة.', en: 'Review aging of cost layers for slow-moving or obsolete stock.' },
    ],
    quiz: [
      {
        questionAr: 'في فترة ارتفاع مستمر لأسعار الشراء، أي نتيجة تتحقق باستخدام طريقة FIFO مقارنة بالمتوسط المرجح؟',
        questionEn: 'During rising purchase prices, what does FIFO yield compared to Weighted Average?',
        optionsAr: [
          'مخزون آخر مدة أعلى وتكلفة مبيعات أقل (وربح أعلى)',
          'مخزون آخر مدة أقل وتكلفة مبيعات أعلى',
          'نتائج متطابقة تماماً دائماً',
          'إلغاء الحاجة للجرد الفعلي',
        ],
        optionsEn: [
          'Higher ending inventory, lower COGS, and higher gross profit',
          'Lower ending inventory and higher COGS',
          'Identical results always',
          'Eliminates physical counts',
        ],
        correctIndex: 0,
        explanationAr: 'لأن الأسعار الأقل الأقدم تذهب لتكلفة المبيعات، وتبقى الأسعار الأحدث الأعلى بالمخزون.',
        explanationEn: 'Older cheaper costs hit COGS while newer pricier layers remain on the balance sheet.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — صيغة FIFO', labelEn: 'IAS 2 — FIFO Formula', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 4. تكلفة البضاعة المباعة
  {
    id: 'cost-of-goods-sold-calculation',
    categoryId: 'financial',
    titleAr: 'معادلة تكلفة البضاعة المباعة (COGS) وحساب مجمل الربح',
    titleEn: 'Cost of Goods Sold (COGS) Formula & Gross Profit Analysis',
    summaryAr: 'كيفية بناء معادلة COGS بدقة بإدخال مصاريف الشراء والمردودات والخصومات، وربطها بمجمل الربح ونسبته.',
    summaryEn: 'Computing net purchases, goods available for sale, COGS, and gross profit margin accurately.',
    keywords: ['تكلفة البضاعة المباعة', 'COGS', 'مجمل الربح', 'صافي المشتريات', 'cost of goods sold', 'gross profit'],
    level: 'beginner',
    readTimeMinutes: 6,
    popularityRank: 32,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['periodic-vs-perpetual-inventory', 'purchase-sales-returns-allowances', 'period-end-inventory-adjustment'],
    definitionAr: 'تكلفة البضاعة المباعة (COGS) هي التكلفة المباشرة للبضاعة التي بيعت فعلياً خلال الفترة المحاسبية. وتحسب في النظام التجاري: مخزون أول المدة + صافي المشتريات (المشتريات + مصروفات الشراء − المردودات والخصومات) − مخزون آخر المدة.',
    definitionEn: 'COGS is the direct cost of merchandise sold during the period: Opening Inventory + Net Purchases (Purchases + Freight-In − Returns − Discounts) − Ending Inventory.',
    objectiveAr: 'قياس كفاءة التسعير والشراء واستخراج مجمل الربح وهامش مجمل الربح بدقة.',
    objectiveEn: 'Measure pricing and purchasing efficiency and compute gross profit margin.',
    whenToUseAr: 'عند إعداد قائمة الدخل الشهرية أو السنوية وفي تحليل ربحية النشاط التجاري.',
    whenToUseEn: 'Used in every trading income statement and margin analysis.',
    requiredDocuments: [
      { ar: 'ميزان المراجعة (أرصدة أول المدة والمشتريات والمردودات والشحن) ومحضر جرد آخر المدة', en: 'Trial balance and signed ending inventory valuation sheet' },
    ],
    steps: [
      { ar: 'احتساب صافي المشتريات بعد إضافة مصروفات النقل للداخل وطرح المردودات والخصم المكتسب.', en: 'Compute Net Purchases including freight-in minus returns and discounts.' },
      { ar: 'إضافة مخزون أول المدة لاستخراج «تكلفة البضاعة المتاحة للبيع».', en: 'Add Opening Inventory to derive Cost of Goods Available for Sale.' },
      { ar: 'طرح مخزون آخر المدة للوصول إلى تكلفة البضاعة المباعة ثم طرحها من صافي المبيعات.', en: 'Subtract Ending Inventory to obtain COGS; deduct from Net Sales for Gross Profit.' },
    ],
    journalEntries: [
      {
        titleAr: 'إقفال تكلفة البضاعة المباعة في ملخص الدخل نهاية الفترة',
        titleEn: 'Closing COGS to Income Summary at period-end',
        noteAr: 'المدين: ملخص الدخل (تحميل التكلفة). الدائن: تصفير حساب تكلفة المبيعات.',
        noteEn: 'Debit Income Summary; Credit COGS to close temporary account.',
        lines: [
          { accountAr: 'حساب ملخص الدخل', accountEn: 'Income Summary', debit: 320000 },
          { accountAr: 'تكلفة البضاعة المباعة', accountEn: 'Cost of Goods Sold', credit: 320000 },
        ],
      },
    ],
    example: {
      titleAr: 'مثال متكامل لحساب COGS ومجمل الربح (مثال تعليمي)',
      titleEn: 'Full COGS & Gross Profit Calculation (Educational)',
      scenarioAr: 'صافي المبيعات 480,000 | أول المدة 90,000 | مشتريات 310,000 | شحن للداخل 15,000 | مردودات مشتريات 10,000 | خصم مكتسب 5,000 | آخر المدة 80,000:',
      scenarioEn: 'Net Sales 480k | Open Inv 90k | Purchases 310k | Freight-in 15k | Returns 10k | Discounts 5k | End Inv 80k:',
      rows: [
        { labelAr: 'صافي المشتريات (310 + 15 − 10 − 5)', labelEn: 'Net Purchases', valueAr: '310,000 ج.م', valueEn: '310,000 EGP' },
        { labelAr: 'البضاعة المتاحة للبيع (90,000 + 310,000)', labelEn: 'Goods Available for Sale', valueAr: '400,000 ج.م', valueEn: '400,000 EGP' },
        { labelAr: 'تكلفة البضاعة المباعة (400,000 − 80,000)', labelEn: 'COGS (400k − 80k)', valueAr: '320,000 ج.م', valueEn: '320,000 EGP' },
        { labelAr: 'مجمل الربح (480,000 − 320,000)', labelEn: 'Gross Profit', valueAr: '160,000 ج.م', valueEn: '160,000 EGP' },
        { labelAr: 'هامش مجمل الربح (160 ÷ 480)', labelEn: 'Gross Margin %', valueAr: '33.33%', valueEn: '33.33%' },
      ],
      noteAr: 'أي خطأ في تقييم مخزون آخر المدة يؤثر بنفس القيمة وعكس الاتجاه على COGS وصافي الربح.',
      noteEn: 'Any ending inventory error affects COGS inversely and profit directly dollar-for-dollar.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'يمثل COGS عادة أكبر بند تكلفة في الشركات التجارية ويحدد مجمل الربح مباشرة.', effectEn: 'Primary cost line driving gross profit.' },
    ],
    commonMistakes: [
      { mistakeAr: 'إضافة مصروف شحن المبيعات (للخارج) داخل تكلفة البضاعة المباعة بدلاً من مصروفات البيع والتوزيع.', mistakeEn: 'Putting outbound delivery freight into COGS instead of selling expenses.', fixAr: 'نقل المشتريات (Freight-in) يدخل في التكلفة، ونقل المبيعات (Freight-out) مصروف بيعي.', fixEn: 'Capitalize freight-in; expense freight-out as selling cost.' },
    ],
    auditChecklist: [
      { ar: 'مقارنة هامش مجمل الربح بالفترة السابقة وتفسير أي انخفاض مفاجئ.', en: 'Compare gross margin YoY and investigate unexplained drops.' },
    ],
    quiz: [
      {
        questionAr: 'إذا تم تضخيم مخزون آخر المدة بالخطأ بمقدار 20,000 ج.م، ما أثر ذلك على مجمل الربح؟',
        questionEn: 'If ending inventory is overstated by 20,000 EGP, what is the effect on gross profit?',
        optionsAr: ['يتضخم مجمل الربح بمقدار 20,000 ج.م', 'ينخفض مجمل الربح بمقدار 20,000 ج.م', 'لا يتأثر مجمل الربح', 'ينخفض صافي المبيعات'],
        optionsEn: ['Gross profit is overstated by 20,000 EGP', 'Gross profit is understated by 20,000 EGP', 'No effect', 'Net sales decrease'],
        correctIndex: 0,
        explanationAr: 'زيادة مخزون آخر المدة تقلل COGS بنفس المبلغ فيزداد مجمل الربح بالخطأ.',
        explanationEn: 'Higher ending inventory lowers COGS, artificially inflating gross profit.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — قياس تكلفة المبيعات', labelEn: 'IAS 2 — Expense Recognition', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 5. مردودات المشتريات والمبيعات
  {
    id: 'purchase-sales-returns-allowances',
    categoryId: 'financial',
    titleAr: 'مردودات ومسموحات المشتريات والمبيعات وإشعارات الخصم والإضافة',
    titleEn: 'Purchase & Sales Returns, Allowances & Credit/Debit Notes',
    summaryAr: 'المعالجة المحاسبية الكاملة لرد البضاعة أو منح سماح سعري في نظامي الجرد الدوري والمستمر وتأثيرها على الضريبة والعملاء.',
    summaryEn: 'Recording returned goods and price allowances with credit/debit notes under periodic and perpetual systems.',
    keywords: ['مردودات المشتريات', 'مردودات المبيعات', 'مسموحات', 'إشعار دائن', 'إشعار مدين', 'sales returns', 'purchase returns', 'credit note'],
    level: 'beginner',
    readTimeMinutes: 6,
    popularityRank: 33,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['suppliers-purchases-sales', 'cost-of-goods-sold-calculation', 'egypt-vat-and-einvoicing'],
    definitionAr: 'مردودات المبيعات والمشتريات هي بضاعة أُعيدت فعلياً بسبب عيب أو عدم مطابقة المواصفات. أما المسموحات فهي تخفيض في السعر يوافق عليه البائع مع احتفاظ المشتري بالبضاعة. وتُوثَّق دائماً بإشعارات دائن/مدين (Credit/Debit Notes).',
    definitionEn: 'Returns involve physical return of defective/non-conforming goods. Allowances are price reductions where the buyer keeps the goods. Both require formal credit/debit notes.',
    objectiveAr: 'القياس الدقيق لصافي المبيعات والمشتريات ومراقبة معدلات الجودة والمرتجعات.',
    objectiveEn: 'Measure net sales/purchases accurately and monitor return rates for quality control.',
    whenToUseAr: 'عند كل عملية إرجاع بضاعة أو تسوية سعرية مع عميل أو مورد.',
    whenToUseEn: 'Whenever goods are returned or price allowances granted.',
    requiredDocuments: [
      { ar: 'إذن استلام مرتجع / إذن صرف مرتجع وإشعار دائن أو مدين إلكتروني', en: 'Return receipt/issue slip and formal credit/debit note' },
    ],
    steps: [
      { ar: 'فصل حساب مردودات المبيعات (حساب مقابل للإيراد) لتتبع نسبته لإجمالي المبيعات.', en: 'Use a contra-revenue Sales Returns account to monitor return rates.' },
      { ar: 'في الجرد المستمر: عكس قيد تكلفة البضاعة المباعة فقط للبضاعة السليمة القابلة لإعادة البيع.', en: 'Perpetual: restore Inventory/reverse COGS only for saleable returned items.' },
      { ar: 'تعديل ضريبة القيمة المضافة المرتبطة عبر إشعار إلكتروني معتمد عند كون المنشأة مسجلة.', en: 'Adjust VAT via valid e-credit/debit notes when applicable.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد مردودات مبيعات من عميل (سعر بيع 10,000 ج.م، قبل الضريبة)',
        titleEn: 'Sales return entry (10,000 EGP, pre-tax)',
        noteAr: 'المدين: مردودات المبيعات (يخفض صافي الإيراد). الدائن: تخفيض مديونية العميل.',
        noteEn: 'Debit contra-revenue Sales Returns; Credit Accounts Receivable.',
        lines: [
          { accountAr: 'مردودات ومسموحات المبيعات', accountEn: 'Sales Returns & Allowances', debit: 10000 },
          { accountAr: 'العملاء', accountEn: 'Accounts Receivable', credit: 10000 },
        ],
      },
      {
        titleAr: 'إعادة البضاعة السليمة للمخزن في الجرد المستمر (بتكلفتها 6,500 ج.م)',
        titleEn: 'Restoring saleable goods to Inventory (6,500 EGP cost)',
        noteAr: 'المدين: استعادة قيمة المخزون. الدائن: تخفيض تكلفة البضاعة المباعة.',
        noteEn: 'Debit restores Inventory asset; Credit reduces COGS.',
        lines: [
          { accountAr: 'مخزون البضاعة', accountEn: 'Merchandise Inventory', debit: 6500 },
          { accountAr: 'تكلفة البضاعة المباعة', accountEn: 'Cost of Goods Sold', credit: 6500 },
        ],
      },
    ],
    example: {
      titleAr: 'أثر المرتجع على مجمل الربح (مثال تعليمي)',
      titleEn: 'Gross Profit Impact of Return (Educational)',
      scenarioAr: 'مرتجع بيع بـ 10,000 ج.م وتكلفته 6,500 ج.م (بضاعة سليمة):',
      scenarioEn: 'Sale return 10,000 EGP, cost 6,500 EGP (saleable condition):',
      rows: [
        { labelAr: 'انخفاض صافي المبيعات', labelEn: 'Net Sales reduction', valueAr: '10,000 ج.م', valueEn: '10,000 EGP' },
        { labelAr: 'انخفاض تكلفة المبيعات', labelEn: 'COGS reduction', valueAr: '6,500 ج.م', valueEn: '6,500 EGP' },
        { labelAr: 'صافي أثر المرتجع على مجمل الربح', labelEn: 'Net gross profit reduction', valueAr: '3,500 ج.م', valueEn: '3,500 EGP' },
      ],
      noteAr: 'إذا كانت البضاعة المرتجعة تالفة لا تُباع، لا يُعكس قيد المخزون بنفس التكلفة بل تُقاس بقيمتها البيعية المخفضة.',
      noteEn: 'If returned goods are damaged/unsaleable, adjust inventory to NRV or write off.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'تُخفض مردودات المبيعات من إجمالي المبيعات للوصول لصافي المبيعات.', effectEn: 'Deducted from gross sales to compute net sales.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'تُخفض العملاء وتزيد المخزون للبضاعة المستردة السليمة.', effectEn: 'Lowers AR and restores saleable inventory.' },
    ],
    commonMistakes: [
      { mistakeAr: 'خصم المرتجع مباشرة من حساب المبيعات دون استخدام حساب مردودات، مما يُخفي نسبة المرتجعات.', mistakeEn: 'Debiting Sales directly instead of Sales Returns, hiding return trends.', fixAr: 'إبقاء حساب مستقل لمردودات المبيعات ومراجعته شهرياً.', fixEn: 'Maintain a dedicated Sales Returns account.' },
    ],
    auditChecklist: [
      { ar: 'فحص المرتجعات الضخمة خلال يناير للتأكد من عدم تسجيل مبيعات وهمية في ديسمبر.', en: 'Check large January returns for potential December channel stuffing.' },
    ],
    quiz: [
      {
        questionAr: 'ما الفرق الأساسي بين «مردودات المبيعات» و«مسموحات المبيعات»؟',
        questionEn: 'What distinguishes Sales Returns from Sales Allowances?',
        optionsAr: [
          'في المردودات تعود البضاعة للمخزن، وفي المسموحات يحتفظ العميل بها مع تخفيض السعر',
          'لا يوجد فرق بينهما',
          'المسموحات تعود للمخزن',
          'المردودات لا تؤثر على العميل',
        ],
        optionsEn: [
          'Returns involve physical return of goods; allowances keep goods with a price reduction',
          'No difference',
          'Allowances return goods to warehouse',
          'Returns do not affect AR',
        ],
        correctIndex: 0,
        explanationAr: 'في حالة السماح السعري لا تُسجل حركة مخزنية لعدم رجوع البضاعة.',
        explanationEn: 'Allowances adjust price only without restoring warehouse stock.',
      },
    ],
    references: [
      { labelAr: 'معيار IFRS 15 — حقوق الإرجاع', labelEn: 'IFRS 15 — Rights of Return', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 6. الخصومات التجارية والنقدية
  {
    id: 'trade-vs-cash-discounts-accounting',
    categoryId: 'financial',
    titleAr: 'الخصومات التجارية والنقدية (المسموح به والمكتسب) وخصم الكمية',
    titleEn: 'Trade Discounts, Cash Discounts & Volume Rebates',
    summaryAr: 'التفريق الدقيق بين الخصم التجاري (لا يُقيد منفصلاً) والخصم النقدي لتعجيل الدفع والخصومات السنوية على حجم المسحوبات.',
    summaryEn: 'Distinguishing unrecorded trade discounts, early-settlement cash discounts, and volume rebates.',
    keywords: ['الخصم التجاري', 'الخصم النقدي', 'خصم مكتسب', 'خصم مسموح به', 'خصم كمية', 'trade discount', 'cash discount', 'volume rebate'],
    level: 'beginner',
    readTimeMinutes: 6,
    popularityRank: 34,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['suppliers-purchases-sales', 'purchase-sales-returns-allowances', 'inventory-valuation-methods'],
    definitionAr: 'الخصم التجاري تخفيض يُمنح فوراً في الفاتورة (للتجار أو للترويج) ولا يُفتح له حساب مستقل بالدفاتر بل يُسجل صافي الفاتورة. أما الخصم النقدي (تعجيل الدفع) فيُمنح مشروطاً بالسداد المبكر، ويُسجل كـ «خصم مسموح به» لدى البائع و«خصم مكتسب/تخفيض تكلفة مخزون» لدى المشتري.',
    definitionEn: 'Trade discounts lower invoice price directly with no separate account. Cash discounts reward early payment and are recorded upon settlement. Volume rebates depend on cumulative purchases.',
    objectiveAr: 'عدم تضخيم المبيعات أو المخزون بخصومات ممنوحة أو مكتسبة، وتطبيق IAS 2 و IFRS 15 بدقة.',
    objectiveEn: 'Prevent overstating revenues or inventory cost by properly accounting for discounts and rebates.',
    whenToUseAr: 'في كل فاتورة شراء/بيع تتضمن نسبة خصم أو شرط سداد مثل (2/10, n/30).',
    whenToUseEn: 'Used on invoices carrying trade reductions or early-payment terms.',
    requiredDocuments: [
      { ar: 'الفاتورة موضحاً بها السعر الأصلي ونسبة الخصم التجاري وشروط السداد', en: 'Invoice displaying list price, trade discount, and payment terms' },
      { ar: 'اتفاقيات الحوافز السنوية وإشعارات تسوية خصم الكمية', en: 'Volume rebate agreements and credit note settlements' },
    ],
    steps: [
      { ar: 'طرح الخصم التجاري أولاً وتسجيل صافي الفاتورة في المبيعات أو المخزون.', en: 'Deduct trade discount upfront and book net invoice value.' },
      { ar: 'تطبيق الخصم النقدي عند السداد الفعلي خلال المهلة المحددة فقط.', en: 'Record cash discounts strictly when payment meets early-settlement terms.' },
      { ar: 'للخصم السنوي المتوقع على الكميات: تقديره وإثباته تدريجياً وفق العقد.', en: 'Accrue earned/expected volume rebates under IAS 2 / IFRS 15.' },
    ],
    journalEntries: [
      {
        titleAr: 'تحصيل عميل فاتورة 50,000 ج.م ومنحه خصم تعجيل دفع 3% (1,500 ج.م)',
        titleEn: 'Customer settling 50,000 EGP with 3% cash discount (1,500 EGP)',
        noteAr: 'المدين: الصافي المحصل بالبنك + خصم مسموح به. الدائن: إقفال كامل ذمة العميل.',
        noteEn: 'Debit Bank net cash and Sales Discount Allowed; Credit full AR.',
        lines: [
          { accountAr: 'النقدية بالبنك (الصافي)', accountEn: 'Cash at Bank (Net)', debit: 48500 },
          { accountAr: 'خصم مسموح به (تخفيض إيراد)', accountEn: 'Sales Discount Allowed', debit: 1500 },
          { accountAr: 'العملاء', accountEn: 'Accounts Receivable', credit: 50000 },
        ],
      },
    ],
    example: {
      titleAr: 'دمج خصم تجاري + خصم نقدي (مثال تعليمي)',
      titleEn: 'Combining Trade & Cash Discounts (Educational)',
      scenarioAr: 'بضاعة بسعر قائمة 100,000 ج.م، خصم تجاري 10%، وخصم نقدي 2% عند السداد خلال 10 أيام (قبل الضريبة):',
      scenarioEn: 'List price 100,000 EGP, 10% trade discount, 2% cash discount if paid within 10 days (pre-tax):',
      rows: [
        { labelAr: 'قيمة الفاتورة المسجلة بالدفاتر (100,000 − 10%)', labelEn: 'Recorded invoice (net of trade disc.)', valueAr: '90,000 ج.م', valueEn: '90,000 EGP' },
        { labelAr: 'الخصم النقدي عند السداد المبكر (90,000 × 2%)', labelEn: 'Cash discount (2% of 90,000)', valueAr: '1,800 ج.م', valueEn: '1,800 EGP' },
        { labelAr: 'صافي المبلغ النقدي المدفوع', labelEn: 'Net cash paid', valueAr: '88,200 ج.م', valueEn: '88,200 EGP' },
      ],
      noteAr: 'الخصم النقدي يُحسب على صافي الفاتورة (90,000) وليس على سعر القائمة قبل الخصم التجاري.',
      noteEn: 'Cash discount applies to net invoice (90,000), never pre-discount list price.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'الخصم المسموح به يخفض صافي الإيراد، والخصم المكتسب يخفض تكلفة الشراء/المبيعات.', effectEn: 'Allowed lowers net revenue; earned reduces COGS/inventory.' },
    ],
    commonMistakes: [
      { mistakeAr: 'تسجيل الخصم التجاري كإيراد أو مصروف مستقل أو حساب الخصم النقدي على سعر القائمة.', mistakeEn: 'Recording trade discounts separately or computing cash discount on list price.', fixAr: 'إثبات صافي الفاتورة بعد التجاري وحساب النقدي على الصافي فقط.', fixEn: 'Book net of trade discount; calculate cash discount on net.' },
    ],
    auditChecklist: [
      { ar: 'فحص تواريخ التحصيل للتأكد من عدم منح خصم تعجيل دفع لعملاء سددوا بعد انتهاء المهلة.', en: 'Verify cash discounts were only granted within contract discount windows.' },
    ],
    quiz: [
      {
        questionAr: 'شراء بضاعة بسعر قائمة 200,000 ج.م بخصم تجاري 15% (قبل الضريبة)، ما المبلغ المسجل كقيمة شراء؟',
        questionEn: 'Goods listed at 200,000 EGP with a 15% trade discount (pre-tax) are recorded at:',
        optionsAr: ['170,000 ج.م دون فتح حساب خصم', '200,000 ج.م وحساب خصم 30,000', '230,000 ج.م', '185,000 ج.م'],
        optionsEn: ['170,000 EGP with no separate discount account', '200,000 EGP plus 30,000 discount', '230,000 EGP', '185,000 EGP'],
        correctIndex: 0,
        explanationAr: 'الخصم التجاري يُطرح مباشرة ولا يُفتح له حساب مستقل بالدفاتر.',
        explanationEn: 'Trade discounts are deducted directly before recording.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — خصومات الشراء والحسومات', labelEn: 'IAS 2 — Trade Discounts & Rebates', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 7. العجز والزيادة في المخزون
  {
    id: 'inventory-shortage-overage-adjustments',
    categoryId: 'financial',
    titleAr: 'معالجة العجز والزيادة في المخزون (الطبيعي وغير الطبيعي)',
    titleEn: 'Inventory Shortage & Overage Adjustments (Normal vs. Abnormal)',
    summaryAr: 'التفرقة بين الفاقد الطبيعي المسموح به والعجز غير الطبيعي أو المسؤولية الشخصية، وقيود تسوية الزيادة الفعلية بعد الجرد.',
    summaryEn: 'Distinguishing normal shrinkage from abnormal losses or custodian liability, and adjusting physical count overages.',
    keywords: ['عجز المخزون', 'زيادة المخزون', 'فروق الجرد', 'فاقد طبيعي', 'فاقد غير طبيعي', 'inventory shrinkage', 'stock shortage', 'stock overage'],
    level: 'intermediate',
    readTimeMinutes: 6,
    popularityRank: 35,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['inventory-valuation-methods', 'period-end-inventory-adjustment', 'audit-cash-ar-inventory-assets'],
    existingPageLinks: [
      { path: '/scrap', labelAr: 'صفحة معالجة التالف والخردة', labelEn: 'Scrap & Waste Page' },
    ],
    definitionAr: 'عجز المخزون هو أن يقل الرصيد الفعلي في الجرد عن الرصيد الدفتري، بينما الزيادة هي أن يفوق الفعلي الرصيد الدفتري. ويُصنف العجز إلى طبيعي (بخر/كسر ضمن النسب الفنية المعتمدة) وغير طبيعي (إهمال/سرقة/خطأ).',
    definitionEn: 'Inventory shortage occurs when physical count is below book balance; overage is when physical exceeds book. Shortages divide into normal (tolerance) and abnormal (loss/theft/error).',
    objectiveAr: 'تعديل الدفاتر للواقع الفعلي مع تحديد أسباب الفروق ومسؤوليات الحراسة بدقة.',
    objectiveEn: 'Align books with physical reality while identifying root causes and accountability.',
    whenToUseAr: 'بعد كل جرد دوري أو مفاجئ للمخازن والصيدليات والمطاعم والفروع.',
    whenToUseEn: 'Following every periodic, cycle, or surprise stocktake.',
    requiredDocuments: [
      { ar: 'محضر الجرد الفعلي الموقّع من اللجنة وأمين المخزن ومذكرة أسباب الفروق', en: 'Signed physical count sheet and variance investigation memo' },
    ],
    steps: [
      { ar: 'التأكد أولاً من عدم وجود أذون صرف أو إضافة غير مرحّلة تسببت في فرق ظاهري.', en: 'Check unposted GRNs/issues first to rule out paperwork timing errors.' },
      { ar: 'إثبات العجز الطبيعي ضمن تكلفة المبيعات، وغير الطبيعي في حساب خسائر منفصل (أو ذمم الموظف إذا ثبتت المسؤولية).', en: 'Charge normal loss to COGS; isolate abnormal loss separately.' },
      { ar: 'في حال الزيادة غير المفسرة: التحقق أولاً من عدم وجود خطأ عدّ أو فاتورة مورد غير مقيدة قبل الاعتراف بتسوية.', en: 'For overages, verify no omitted purchase/count error before crediting adjustment.' },
    ],
    journalEntries: [
      {
        titleAr: 'إثبات عجز مخزني غير طبيعي (بضاعة مفقودة بقيمة 8,000 ج.م)',
        titleEn: 'Recording abnormal inventory shortage (8,000 EGP)',
        noteAr: 'المدين: خسائر عجز وتلف مخزون (تُعرض مستقلة بقائمة الدخل). الدائن: تخفيض المخزون للرصيد الفعلي.',
        noteEn: 'Debit Abnormal Loss; Credit Inventory to match physical count.',
        lines: [
          { accountAr: 'خسائر عجز مخزون غير طبيعي', accountEn: 'Abnormal Inventory Loss', debit: 8000 },
          { accountAr: 'مخزون البضاعة', accountEn: 'Merchandise Inventory', credit: 8000 },
        ],
      },
      {
        titleAr: 'قيد تسوية زيادة مخزون فعلية مؤكدة بعد التحقق (2,500 ج.م)',
        titleEn: 'Recording confirmed inventory overage adjustment (2,500 EGP)',
        noteAr: 'المدين: رفع رصيد المخزون للفعلي. الدائن: تسوية فروق جرد (تخفيض تكلفة المبيعات أو إيراد تسويات).',
        noteEn: 'Debit increases Inventory to physical; Credit Inventory Adjustment / COGS.',
        lines: [
          { accountAr: 'مخزون البضاعة', accountEn: 'Merchandise Inventory', debit: 2500 },
          { accountAr: 'تسويات فروق جرد المخزون (زيادة)', accountEn: 'Inventory Overage Adjustment', credit: 2500 },
        ],
      },
    ],
    example: {
      titleAr: 'تحليل فرق جرد مخزن مواد خام (مثال تعليمي)',
      titleEn: 'Raw Material Variance Breakdown (Educational)',
      scenarioAr: 'رصيد دفتري 200,000 ج.م، رصيد فعلي 190,000 ج.م، نسبة الفاقد الطبيعي المعتمدة 1% (2,000 ج.م):',
      scenarioEn: 'Book 200,000 EGP vs. physical 190,000 EGP; approved normal shrinkage allowance 1% (2,000 EGP):',
      rows: [
        { labelAr: 'إجمالي العجز المكتشف', labelEn: 'Total physical shortage', valueAr: '10,000 ج.م', valueEn: '10,000 EGP' },
        { labelAr: 'عجز طبيعي (ضمن تكلفة المبيعات/الإنتاج)', labelEn: 'Normal shrinkage (COGS)', valueAr: '2,000 ج.م', valueEn: '2,000 EGP' },
        { labelAr: 'عجز غير طبيعي (مصروف خسارة / تحقيق)', labelEn: 'Abnormal loss (separate)', valueAr: '8,000 ج.م', valueEn: '8,000 EGP' },
      ],
      noteAr: 'النسبة 1% افتراضية لأغراض الشرح؛ كل نشاط يحدد معدلاته الفنية المعتمدة.',
      noteEn: 'The 1% allowance is illustrative; businesses define technical benchmarks.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'وفق IAS 2 لا يُحمّل الفاقد غير الطبيعي على تكلفة المخزون بل يُثبت كمصروف فترة مباشر.', effectEn: 'Per IAS 2, abnormal waste is expensed immediately in period.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'يعكس المخزون الكمية الفعلية الموجودة بالمخزن فقط.', effectEn: 'Inventory aligns strictly with physical count.' },
    ],
    commonMistakes: [
      { mistakeAr: 'مقاصة عجز صنف باهظ الثمن مع زيادة صنف مختلف لتصفير المحضر.', mistakeEn: 'Netting shortage of one SKU against overage of another SKU.', fixAr: 'تحليل ومعالجة الفروق على مستوى كل صنف مستقل.', fixEn: 'Investigate and post adjustments per individual SKU.' },
    ],
    auditChecklist: [
      { ar: 'فصل أمين المخزن عن لجنة الجرد واعتماد التسويات من الإدارة العليا.', en: 'Keep warehouse custodians independent from count sign-off and adjustments.' },
    ],
    quiz: [
      {
        questionAr: 'وفق معيار IAS 2، أين يُعالج الفاقد غير الطبيعي للمخزون أو المواد؟',
        questionEn: 'Under IAS 2, how is abnormal material/inventory waste treated?',
        optionsAr: ['كمصروف خسارة مباشر في الفترة التي وقع فيها', 'يُضاف لتكلفة مخزون آخر المدة', 'يُرسمل كأصل ثابت', 'يُؤجل للعام القادم'],
        optionsEn: ['Expensed immediately in the period incurred', 'Added to ending inventory cost', 'Capitalized as PP&E', 'Deferred to next year'],
        correctIndex: 0,
        explanationAr: 'يمنع IAS 2 رسملة الفاقد غير الطبيعي داخل تكلفة المخزون.',
        explanationEn: 'IAS 2 strictly excludes abnormal waste from inventory cost.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — الفاقد غير الطبيعي', labelEn: 'IAS 2 — Abnormal Amounts of Wasted Materials', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 8. البضاعة بالطريق والبضاعة لدى الغير
  {
    id: 'goods-in-transit-consignment-inventory',
    categoryId: 'financial',
    titleAr: 'البضاعة بالطريق وبضاعة الأمانة لدى الغير (شروط FOB)',
    titleEn: 'Goods in Transit & Consignment Inventory (FOB Cut-Off)',
    summaryAr: 'كيفية تحديد ملكية البضاعة المشحونة حول نهاية السنة وفق شروط التسليم FOB، ومعالجة بضاعة الأمانة المرسلة والمستلمة.',
    summaryEn: 'Determining legal title at year-end under FOB Shipping vs. Destination, and accounting for consignment stock.',
    keywords: ['البضاعة بالطريق', 'بضاعة الأمانة', 'بضاعة لدى الغير', 'FOB', 'Cut-off', 'goods in transit', 'consignment inventory'],
    level: 'advanced',
    readTimeMinutes: 7,
    popularityRank: 36,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['customs-import-accounting', 'period-end-inventory-adjustment', 'inventory-valuation-methods'],
    definitionAr: 'البضاعة بالطريق هي شحنات مشحونة في نهاية الفترة ولم تصل المخزن بعد، ويُحدد إدراجها بمخزون المشتري أو البائع بناءً على لحظة انتقال المخاطر والسيطرة (FOB Shipping Point للمشتري vs. FOB Destination للبائع). أما بضاعة الأمانة فتبقي ملكاً للمرسل (الموكل) حتى تُباع فعلياً لدى الوكيل.',
    definitionEn: 'Goods in transit are shipments crossing period-end; ownership follows FOB Shipping Point (buyer) vs. FOB Destination (seller). Consignment goods remain the consignor’s inventory until sold.',
    objectiveAr: 'منع إدراج مخزون مملوك للغير أو استبعاد بضاعة مملوكة للشركة بالخطأ في تاريخ الميزانية.',
    objectiveEn: 'Achieve accurate year-end inventory cut-off and legal ownership accuracy.',
    whenToUseAr: 'عند كل جرد سنوي للشركات المستوردة والموزعة والتي تتعامل بنظام الأمانة والتصريف.',
    whenToUseEn: 'At year-end for importers, distributors, and consignment arrangements.',
    requiredDocuments: [
      { ar: 'بوالص الشحن وفواتير الموردين الموضحة لشروط التسليم (Incoterms)', en: 'Bills of lading and invoices showing Incoterms (FOB/CIF)' },
      { ar: 'عقود الأمانة ومصادقات الوكلاء بالكميات المتبقية لديهم', en: 'Consignment agreements and agent stock confirmations' },
    ],
    steps: [
      { ar: 'فحص كل شحنة بالطريق وتحديد هل انتقلت ملكيتها للشركة قبل 31 ديسمبر أم لا.', en: 'Check shipping terms/dates on every transit shipment around year-end.' },
      { ar: 'إدراج بضاعة الأمانة المرسلة للوكلاء ضمن مخزون الشركة بحساب فرعي مستقل.', en: 'Include outbound consignment stock in inventory under a separate sub-account.' },
      { ar: 'استبعاد بضاعة الأمانة المستلمة من الغير من جرد الشركة نهائياً (تُراقب كمياً فقط).', en: 'Exclude third-party consignment stock held in our warehouse from GL inventory.' },
    ],
    journalEntries: [
      {
        titleAr: 'إثبات بضاعة مشتراة بالطريق بشروط FOB Shipping Point (قبل 31 ديسمبر)',
        titleEn: 'Recording FOB Shipping Point goods in transit at year-end',
        noteAr: 'المدين: إثبات ملكية البضاعة بالطريق ضمن المخزون. الدائن: إثبات الالتزام تجاه المورد.',
        noteEn: 'Debit Goods in Transit (inventory); Credit Accounts Payable.',
        lines: [
          { accountAr: 'مخزون — بضاعة بالطريق', accountEn: 'Inventory — Goods in Transit', debit: 180000 },
          { accountAr: 'الموردون', accountEn: 'Accounts Payable', credit: 180000 },
        ],
      },
    ],
    example: {
      titleAr: 'تحديد المخزون الصحيح للشركة (مثال تعليمي)',
      titleEn: 'Year-End Ownership Cut-Off Calculation (Educational)',
      scenarioAr: 'جرد فعلي بالمخزن 500,000 | بضاعة أمانة مملوكة للغير بالمخزن 60,000 | بضاعة أمانة مرسلة لوكيل 40,000 | شحنة FOB Shipping بالطريق 180,000:',
      scenarioEn: 'Warehouse count 500k | Held third-party consignment 60k | Outbound consignment at agent 40k | FOB Shipping in transit 180k:',
      rows: [
        { labelAr: 'يُطرح: بضاعة مملوكة للغير بالمخزن', labelEn: 'Less: third-party consignment held', valueAr: '(60,000) ج.م', valueEn: '(60,000) EGP' },
        { labelAr: 'يُضاف: بضاعة أمانة لدى الوكيل', labelEn: 'Plus: outbound consignment', valueAr: '40,000 ج.م', valueEn: '40,000 EGP' },
        { labelAr: 'يُضاف: بضاعة بالطريق (FOB Shipping)', labelEn: 'Plus: goods in transit', valueAr: '180,000 ج.م', valueEn: '180,000 EGP' },
        { labelAr: 'رصيد المخزون الصحيح بالمركز المالي', labelEn: 'Correct Balance Sheet Inventory', valueAr: '660,000 ج.م', valueEn: '660,000 EGP' },
      ],
      noteAr: 'لاحظ: 500,000 − 60,000 + 40,000 + 180,000 = 660,000 ج.م.',
      noteEn: 'Check: 500k − 60k + 40k + 180k = 660,000 EGP.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'إدراج كل مخزون تملكه الشركة قانونياً فقط دون نقص أو تضخيم.', effectEn: 'Reflects strictly owned inventory at reporting date.' },
    ],
    commonMistakes: [
      { mistakeAr: 'عدّ بضاعة الأمانة المملوكة لمورد داخل مخزون الشركة أو نسيان بضاعة الشركة لدى الموزعين.', mistakeEn: 'Counting held third-party goods or forgetting stock at external agents.', fixAr: 'وضع بطاقات عزل مادية بالمخزن والحصول على مصادقات الوكلاء سنوياً.', fixEn: 'Segregate consignment zones physically and obtain agent confirmations.' },
    ],
    auditChecklist: [
      { ar: 'فحص فواتير الشراء وبوالص الشحن لآخر 10 أيام قبل وأول 10 أيام بعد نهاية العام.', en: 'Perform shipping cut-off testing across ±10 days around year-end.' },
    ],
    quiz: [
      {
        questionAr: 'شحنة اشتريت بشروط FOB Shipping Point وشُحنت في 29 ديسمبر ووصلت في 4 يناير، أين تُدرج في 31 ديسمبر؟',
        questionEn: 'Goods purchased FOB Shipping Point ship Dec 29 and arrive Jan 4. Whose Dec 31 inventory includes them?',
        optionsAr: ['ضمن مخزون المشتري (بضاعة بالطريق)', 'ضمن مخزون البائع فقط', 'تُستبعد من الشركتين', 'كمصروف إداري'],
        optionsEn: ['Buyer’s inventory (Goods in Transit)', 'Seller’s inventory only', 'Excluded from both', 'Admin expense'],
        correctIndex: 0,
        explanationAr: 'بموجب FOB Shipping Point تنتقل الملكية والمخاطر للمشتري بمجرد التسليم لميناء الشحن.',
        explanationEn: 'Title transfers to buyer at shipping point on Dec 29.',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 و IFRS 15 — انتقال السيطرة', labelEn: 'IAS 2 & IFRS 15 — Control Transfer', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },

  // 9. تسوية المخزون في نهاية الفترة
  {
    id: 'period-end-inventory-adjustment',
    categoryId: 'financial',
    titleAr: 'قيود تسوية المخزون في نهاية الفترة (إقفال أول المدة وإثبات آخر المدة)',
    titleEn: 'Period-End Inventory Adjustment & Closing Entries',
    summaryAr: 'خطوات إقفال مخزون أول المدة والمشتريات وإثبات مخزون آخر المدة الفعلي في نظام الجرد الدوري ومطابقة الجرد في المستمر.',
    summaryEn: 'Step-by-step closing of opening stock/purchases and establishing ending inventory in periodic closes.',
    keywords: ['تسوية المخزون', 'مخزون أول المدة', 'مخزون آخر المدة', 'إقفال المخزون', 'inventory adjustment', 'ending inventory closing'],
    level: 'intermediate',
    readTimeMinutes: 6,
    popularityRank: 37,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['periodic-vs-perpetual-inventory', 'cost-of-goods-sold-calculation', 'inventory-shortage-overage-adjustments'],
    definitionAr: 'تسوية المخزون في نهاية الفترة هي مجموعة القيود الختامية التي تنقل رصيد مخزون أول المدة وحساب المشتريات لتكلفة البضاعة المباعة/ملخص الدخل، وتثبت رصيد مخزون آخر المدة المقوّم فعلياً ليظهر في قائمة المركز المالي.',
    definitionEn: 'Period-end inventory adjustment clears opening inventory and net purchases into COGS/Income Summary and establishes the physically counted ending inventory balance on the balance sheet.',
    objectiveAr: 'إظهار المخزون الصحيح في الميزانية وتكلفة المبيعات الصحيحة في قائمة الدخل عند الإقفال.',
    objectiveEn: 'Present verified ending inventory and accurate COGS at close.',
    whenToUseAr: 'في نهاية كل فترة مالية بعد انتهاء الجرد الفعلي واعتماد التسعير.',
    whenToUseEn: 'At every reporting close once physical count and costing are approved.',
    requiredDocuments: [
      { ar: 'قائمة الجرد الفعلي المسعرة والموقعة من لجنة الجرد والمدير المالي', en: 'Signed priced inventory count schedule approved by CFO' },
    ],
    steps: [
      { ar: 'في الدوري: إقفال مخزون أول المدة والمشتريات في حساب تكلفة المبيعات أو ملخص الدخل.', en: 'Periodic: close opening inventory and purchases into COGS/Income Summary.' },
      { ar: 'إثبات مخزون آخر المدة كأصل مدين مقابل تخفيض تكلفة المبيعات أو دائن ملخص الدخل.', en: 'Debit ending inventory asset and credit COGS/Income Summary.' },
      { ar: 'التأكد أن رصيد حساب المخزون بميزان المراجعة بعد التسويات يساوي تماماً كشف الجرد المعتمد.', en: 'Verify GL Inventory strictly matches the signed physical valuation.' },
    ],
    journalEntries: [
      {
        titleAr: 'إقفال مخزون أول المدة (90,000) في ملخص الدخل — نظام دوري',
        titleEn: 'Closing opening inventory (90,000 EGP) — Periodic',
        noteAr: 'المدين: تحميل تكلفة أول المدة على الفترة. الدائن: تصفير رصيد أول المدة.',
        noteEn: 'Debit Income Summary; Credit old Opening Inventory.',
        lines: [
          { accountAr: 'حساب ملخص الدخل / المتاجرة', accountEn: 'Income Summary', debit: 90000 },
          { accountAr: 'مخزون البضاعة (أول المدة)', accountEn: 'Merchandise Inventory (Opening)', credit: 90000 },
        ],
      },
      {
        titleAr: 'إثبات مخزون آخر المدة المعتمد (115,000) — نظام دوري',
        titleEn: 'Establishing ending inventory (115,000 EGP) — Periodic',
        noteAr: 'المدين: إثبات الأصل الفعلي الجديد بالميزانية. الدائن: تخفيض التكلفة بقائمة الدخل.',
        noteEn: 'Debit new Ending Inventory asset; Credit Income Summary.',
        lines: [
          { accountAr: 'مخزون البضاعة (آخر المدة)', accountEn: 'Merchandise Inventory (Ending)', debit: 115000 },
          { accountAr: 'حساب ملخص الدخل / المتاجرة', accountEn: 'Income Summary', credit: 115000 },
        ],
      },
    ],
    example: {
      titleAr: 'مطابقة رصيد المخزون بعد قيدي التسوية (مثال تعليمي)',
      titleEn: 'Post-Adjustment Inventory Proof (Educational)',
      scenarioAr: 'كان الرصيد أول المدة 90,000 ج.م، وبعد الجرد الفعلي المعتمد أصبح 115,000 ج.م:',
      scenarioEn: 'Opening was 90,000 EGP; signed year-end physical valuation is 115,000 EGP:',
      rows: [
        { labelAr: 'صافي التغير في المخزون', labelEn: 'Net inventory change', valueAr: '+25,000 ج.م', valueEn: '+25,000 EGP' },
        { labelAr: 'الرصيد الجديد بالمركز المالي', labelEn: 'Ending BS Inventory', valueAr: '115,000 ج.م', valueEn: '115,000 EGP' },
      ],
      noteAr: 'هذا الرصيد (115,000) يصبح تلقائياً مخزون أول المدة للعام المالي التالي.',
      noteEn: 'The 115,000 EGP automatically rolls forward as next year’s opening inventory.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل والمركز المالي', statementEn: 'IS & Balance Sheet', effectAr: 'ارتفاع مخزون آخر المدة عن أول المدة يخفض تكلفة البضاعة المباعة.', effectEn: 'Inventory build reduces period COGS relative to purchases.' },
    ],
    commonMistakes: [
      { mistakeAr: 'نسيان إقفال مخزون أول المدة فيبقى مجموع أول + آخر المدة داخل المركز المالي.', mistakeEn: 'Forgetting to clear opening stock, doubling balance sheet inventory.', fixAr: 'مطابقة رصيد المخزون بعد الإقفال مع ورقة الجرد المعتمدة بنداً ببند.', fixEn: 'Confirm post-adjustment GL balance equals physical valuation.' },
    ],
    auditChecklist: [
      { ar: 'مطابقة تقييم آخر المدة مع الفواتير الأحدث (FIFO) أو المتوسط المرجح.', en: 'Trace priced count sheets to recent invoices or average cost report.' },
    ],
    quiz: [
      {
        questionAr: 'عند إثبات مخزون آخر المدة في نظام الجرد الدوري، ما الطرف المدين؟',
        questionEn: 'Which account is debited when establishing ending inventory under periodic close?',
        optionsAr: ['مخزون البضاعة (آخر المدة)', 'المبيعات', 'الموردون', 'رأس المال'],
        optionsEn: ['Merchandise Inventory (Ending)', 'Sales', 'Accounts Payable', 'Share Capital'],
        correctIndex: 0,
        explanationAr: 'يُثبت المخزون الفعلي كأصل متداول في الجانب المدين.',
        explanationEn: 'Ending inventory is recorded as a current asset with a debit.',
      },
    ],
    references: [
      { labelAr: 'دليل إيليجا لتقييم وجرد المخزون', labelEn: 'ELIJAH Inventory Guide' },
    ],
  },

  // 10. تقييم المخزون وصافي القيمة القابلة للتحقق وفق IAS 2
  {
    id: 'inventory-nrv-ias2-valuation',
    categoryId: 'financial',
    titleAr: 'تقييم المخزون وصافي القيمة القابلة للتحقق (NRV) وفق IAS 2',
    titleEn: 'Inventory Lower of Cost or NRV Valuation (IAS 2 / EAS 2)',
    summaryAr: 'كيفية اختبار هبوط قيمة البضاعة الراكدة أو التالفة، حساب صافي القيمة القابلة للتحقق، وتكوين مخصص الهبوط أو رده عند تحسن السوق.',
    summaryEn: 'Testing slow-moving/damaged inventory for NRV write-downs, measuring net realizable value, and reversing prior write-downs.',
    keywords: ['صافي القيمة القابلة للتحقق', 'NRV', 'هبوط المخزون', 'رواكد المخزون', 'IAS 2', 'EAS 2', 'lower of cost or nrv', 'inventory write-down'],
    level: 'advanced',
    readTimeMinutes: 8,
    popularityRank: 38,
    isRecent: true,
    updatedAt: '2026-12-27',
    relatedTopicIds: ['inventory-valuation-methods', 'egyptian-vs-ifrs-standards', 'audit-cash-ar-inventory-assets'],
    existingPageLinks: [
      { path: '/egyptian-standards', labelAr: 'المعايير المصرية', labelEn: 'Egyptian Standards' },
      { path: '/accounting-standards', labelAr: 'المعايير الدولية', labelEn: 'IFRS Standards' },
    ],
    definitionAr: 'ينص معيار IAS 2 / EAS 2 على قياس المخزون بالتكلفة أو صافي القيمة القابلة للتحقق (NRV) أيهما أقل. ويُحسب صافي القيمة القابلة للتحقق = سعر البيع المقدر في السياق العادي للنشاط − التكاليف المقدرة للإتمام − التكاليف المقدرة لإتمام البيع.',
    definitionEn: 'IAS 2 / EAS 2 requires measuring inventory at the lower of cost and Net Realizable Value (NRV). NRV = Estimated Selling Price − Estimated Costs to Complete − Estimated Costs to Sell.',
    objectiveAr: 'عدم تضخيم المخزون بقيمة أعلى مما يمكن تحصيله فعلياً عند بيعه، لا سيما للرواكد أو التوالف أو عند هبوط أسعار السوق.',
    objectiveEn: 'Ensure inventory carrying value never exceeds recoverable cash from sale.',
    whenToUseAr: 'في نهاية كل فترة مالية، وخاصة عند تقادم المنتجات أو تضررها أو انخفاض أسعار بيعها.',
    whenToUseEn: 'At every reporting period-end, especially for obsolete, damaged, or price-dropped stock.',
    requiredDocuments: [
      { ar: 'تقرير أعمار المخزون والرواكد وأسعار البيع الفعلية اللاحقة لنهاية العام', en: 'Inventory aging report and post-year-end actual selling prices' },
      { ar: 'تقديرات مصروفات الإصلاح/التعبئة وعمولات البيع المعتمدة', en: 'Approved completion/selling cost estimates' },
    ],
    steps: [
      { ar: 'اختبار كل صنف على حدة (أو مجموعة متشابهة) وعدم دمج ربح صنف لتغطية خسارة صنف آخر.', en: 'Test item-by-item (do not offset gains on one item against losses on another).' },
      { ar: 'حساب NRV لكل صنف ومقارنته بالتكلفة الدفترية.', en: 'Calculate NRV per SKU and compare against carrying cost.' },
      { ar: 'إذا كانت NRV < التكلفة: إثبات فرق الهبوط كمصروف/مخصص، ومع تحسن السوق لاحقاً يُرد بحدود الهبوط السابق فقط.', en: 'Write down to NRV if lower; reverse only up to original write-down if conditions improve.' },
    ],
    journalEntries: [
      {
        titleAr: 'قيد إثبات هبوط قيمة مخزون راكد إلى صافي القيمة القابلة للتحقق (14,000 ج.م)',
        titleEn: 'Recording inventory NRV write-down (14,000 EGP)',
        noteAr: 'المدين: خسارة هبوط قيمة مخزون (ضمن تكلفة المبيعات). الدائن: مخصص هبوط أسعار مخزون.',
        noteEn: 'Debit NRV write-down expense; Credit Allowance for Inventory Write-Down.',
        lines: [
          { accountAr: 'مصروف هبوط قيمة مخزون (تكلفة مبيعات)', accountEn: 'Inventory Write-Down Expense (COGS)', debit: 14000 },
          { accountAr: 'مخصص هبوط أسعار مخزون / رواكد', accountEn: 'Allowance for Inventory Write-Down', credit: 14000 },
        ],
      },
    ],
    example: {
      titleAr: 'حساب NRV وهبوط القيمة لصنف أجهزة (مثال تعليمي)',
      titleEn: 'NRV Item-Level Test (Educational)',
      scenarioAr: 'صنف تكلفته الدفترية 100,000 ج.م، سعر بيعه المقدر حالياً 92,000 ج.م، ويحتاج مصروفات تجهيز وبيع 6,000 ج.م:',
      scenarioEn: 'Carrying cost 100,000 EGP, estimated selling price 92,000 EGP, completion/selling costs 6,000 EGP:',
      rows: [
        { labelAr: 'صافي القيمة القابلة للتحقق (92,000 − 6,000)', labelEn: 'Net Realizable Value (NRV)', valueAr: '86,000 ج.م', valueEn: '86,000 EGP' },
        { labelAr: 'المقارنة (أيهما أقل: 100,000 أم 86,000)', labelEn: 'Lower of Cost or NRV', valueAr: '86,000 ج.م', valueEn: '86,000 EGP' },
        { labelAr: 'قيمة الهبوط المطلوب إثباتها (100,000 − 86,000)', labelEn: 'Required write-down', valueAr: '14,000 ج.م', valueEn: '14,000 EGP' },
      ],
      noteAr: 'لا يجوز أبداً رفع قيمة المخزون فوق تكلفته الأصلية (100,000 ج.م) إذا ارتفع سعر البيع فوق التكلفة.',
      noteEn: 'Inventory may never be written up above original historical cost.',
    },
    financialStatementsImpact: [
      { statementAr: 'قائمة الدخل', statementEn: 'Income Statement', effectAr: 'يُخفض الهبوط مجمل الربح في نفس الفترة التي انخفضت فيها القيمة.', effectEn: 'Write-down reduces profit immediately when value declines.' },
      { statementAr: 'قائمة المركز المالي', statementEn: 'Balance Sheet', effectAr: 'يعرض المخزون بالصافي (86,000 ج.م) بعد طرح مخصص الهبوط.', effectEn: 'Reports net realizable inventory (86,000 EGP).' },
    ],
    commonMistakes: [
      { mistakeAr: 'مقارنة التكلفة بسعر البيع الإجمالي مباشرة دون خصم تكاليف التجهيز وعمولات البيع.', mistakeEn: 'Comparing cost to gross selling price instead of net realizable value.', fixAr: 'طرح جميع تكاليف الإتمام والبيع المقدرة قبل المقارنة بالتكلفة.', fixEn: 'Always deduct estimated completion and selling costs.' },
    ],
    auditChecklist: [
      { ar: 'مراجعة فواتير البيع بعد نهاية السنة للتأكد من أن أسعار البيع تغطي التكلفة.', en: 'Check post-year-end selling prices against carrying unit costs.' },
    ],
    quiz: [
      {
        questionAr: 'صنف تكلفته 50,000 ج.م، وسعر بيعه 58,000 ج.م، وتكاليف بيعه 4,000 ج.م. بأي قيمة يُعرض في الميزانية؟',
        questionEn: 'Cost 50,000, selling price 58,000, selling costs 4,000. What is Balance Sheet carrying value?',
        optionsAr: ['50,000 ج.م (لأن التكلفة أقل من NRV = 54,000)', '54,000 ج.م', '58,000 ج.م', '46,000 ج.م'],
        optionsEn: ['50,000 EGP (cost < NRV of 54,000)', '54,000 EGP', '58,000 EGP', '46,000 EGP'],
        correctIndex: 0,
        explanationAr: 'NRV = 54,000 والتكلفة 50,000، فيُعرض بالأقل وهو التكلفة (50,000 ج.م).',
        explanationEn: 'NRV is 54,000 > cost 50,000, so lower of the two is cost (50,000).',
      },
    ],
    references: [
      { labelAr: 'معيار IAS 2 — صافي القيمة القابلة للتحقق', labelEn: 'IAS 2 — Net Realizable Value', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    ],
  },
];
