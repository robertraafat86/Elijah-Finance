export type KnowledgeCategoryId =
  | 'basics'
  | 'financial'
  | 'cost'
  | 'sector'
  | 'tax'
  | 'audit'
  | 'standards';

export type AccountingToolId =
  | 'vat'
  | 'payroll'
  | 'loan'
  | 'depreciation'
  | 'breakeven'
  | 'currency';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface JournalEntryLine {
  accountAr: string;
  accountEn: string;
  debit?: number;
  credit?: number;
}

export interface JournalEntryExample {
  titleAr: string;
  titleEn: string;
  noteAr?: string;
  noteEn?: string;
  lines: JournalEntryLine[];
}

export interface NumericExampleRow {
  labelAr: string;
  labelEn: string;
  valueAr: string;
  valueEn: string;
}

export interface NumericExample {
  titleAr: string;
  titleEn: string;
  scenarioAr: string;
  scenarioEn: string;
  rows: NumericExampleRow[];
  noteAr: string;
  noteEn: string;
}

export interface FinancialImpactRow {
  statementAr: string;
  statementEn: string;
  effectAr: string;
  effectEn: string;
}

export interface CommonMistakeRow {
  mistakeAr: string;
  mistakeEn: string;
  fixAr: string;
  fixEn: string;
}

export interface TopicQuizQuestion {
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export interface TopicReference {
  labelAr: string;
  labelEn: string;
  url?: string;
  noteAr?: string;
  noteEn?: string;
}

export interface RelatedToolLink {
  id: AccountingToolId;
  labelAr: string;
  labelEn: string;
}

export interface ExistingPageLink {
  path: string;
  labelAr: string;
  labelEn: string;
}

export interface KnowledgeCategory {
  id: KnowledgeCategoryId;
  titleAr: string;
  titleEn: string;
  shortAr: string;
  shortEn: string;
  descAr: string;
  descEn: string;
}

export interface KnowledgeTopic {
  id: string;
  categoryId: KnowledgeCategoryId;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  keywords: string[];
  level: 'beginner' | 'intermediate' | 'advanced';
  readTimeMinutes: number;
  popularityRank: number;
  isRecent?: boolean;
  updatedAt: string;
  existingPageLinks?: ExistingPageLink[];
  relatedTools?: RelatedToolLink[];
  relatedTopicIds: string[];
  officialReviewNotice?: BilingualText;
  definitionAr: string;
  definitionEn: string;
  objectiveAr: string;
  objectiveEn: string;
  whenToUseAr: string;
  whenToUseEn: string;
  requiredDocuments: BilingualText[];
  steps: BilingualText[];
  journalEntries: JournalEntryExample[];
  example?: NumericExample;
  financialStatementsImpact: FinancialImpactRow[];
  commonMistakes: CommonMistakeRow[];
  auditChecklist: BilingualText[];
  quiz: TopicQuizQuestion[];
  references: TopicReference[];
}

export interface ToolQuickLink {
  id: AccountingToolId;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  {
    id: 'basics',
    titleAr: 'أساسيات المحاسبة والدورة المحاسبية',
    titleEn: 'Accounting Fundamentals & Cycle',
    shortAr: 'الأساسيات',
    shortEn: 'Fundamentals',
    descAr: 'المعادلة المحاسبية، دليل الحسابات، القيود اليومية، الترحيل، التسويات، الإقفال والقوائم.',
    descEn: 'Accounting equation, chart of accounts, journal entries, posting, adjustments, and closing.',
  },
  {
    id: 'financial',
    titleAr: 'المحاسبة المالية',
    titleEn: 'Financial Accounting',
    shortAr: 'المالية',
    shortEn: 'Financial',
    descAr: 'النقدية، البنوك، العملاء، الموردون، المصروفات المستحقة والمقدمة، المخزون، الأصول، الالتزامات وحقوق الملكية.',
    descEn: 'Cash, banking, receivables, payables, accruals, inventory, fixed assets, liabilities, and equity.',
  },
  {
    id: 'cost',
    titleAr: 'محاسبة التكاليف',
    titleEn: 'Cost Accounting',
    shortAr: 'التكاليف',
    shortEn: 'Costing',
    descAr: 'عناصر التكاليف، مراكز التكلفة، الأوامر والمراحل الإنتاجية، نقطة التعادل وتحليل الانحرافات.',
    descEn: 'Cost elements, cost centers, job/process costing, break-even analysis, and variances.',
  },
  {
    id: 'sector',
    titleAr: 'المحاسبة حسب طبيعة النشاط',
    titleEn: 'Sector-Specific Accounting',
    shortAr: 'القطاعات',
    shortEn: 'Sectors',
    descAr: 'التجارية، الصناعية، المقاولات، المستشفيات، العيادات والمعامل، الصيدليات، المطاعم والخدمات.',
    descEn: 'Commercial, industrial, construction, hospitals, clinics, labs, pharmacies, restaurants, and services.',
  },
  {
    id: 'tax',
    titleAr: 'الضرائب والتشريعات المصرية',
    titleEn: 'Taxes & Egyptian Legislation',
    shortAr: 'الضرائب',
    shortEn: 'Taxes',
    descAr: 'القيمة المضافة، الدخل، المرتبات، الخصم والتحصيل، الفاتورة والإيصال الإلكتروني، والجمارك.',
    descEn: 'VAT, income tax, payroll tax, withholding, e-invoicing, e-receipt, and customs.',
  },
  {
    id: 'audit',
    titleAr: 'المراجعة والرقابة الداخلية',
    titleEn: 'Audit & Internal Control',
    shortAr: 'المراجعة',
    shortEn: 'Audit',
    descAr: 'المراجعة الداخلية والخارجية، فحص النقدية والعملاء والمخزون والأصول، وكشف الأخطاء وإدارة المخاطر.',
    descEn: 'Internal/external audit, cash/AR/inventory/asset verification, error detection, and risk control.',
  },
  {
    id: 'standards',
    titleAr: 'المعايير المحاسبية',
    titleEn: 'Accounting Standards',
    shortAr: 'المعايير',
    shortEn: 'Standards',
    descAr: 'المعايير المصرية EAS، والمعايير الدولية IFRS وIAS وأبرز الفروق والتطبيقات العملية.',
    descEn: 'Egyptian Accounting Standards (EAS), IFRS, IAS, key differences, and practical applications.',
  },
];

export const ACCOUNTING_TOOLS_DIRECTORY: ToolQuickLink[] = [
  {
    id: 'vat',
    titleAr: 'حاسبة ضريبة القيمة المضافة',
    titleEn: 'VAT Calculator',
    descAr: 'إضافة أو فصل ضريبة القيمة المضافة بسرعة للمبيعات والمشتريات.',
    descEn: 'Add or extract VAT cleanly for sales and purchases.',
  },
  {
    id: 'payroll',
    titleAr: 'حاسبة المرتبات والأجور',
    titleEn: 'Payroll Calculator',
    descAr: 'تقدير إجمالي وصافي الراتب والاستقطاعات التأمينية والضريبية.',
    descEn: 'Estimate gross salary, deductions, and net take-home pay.',
  },
  {
    id: 'loan',
    titleAr: 'حاسبة القروض والتمويل',
    titleEn: 'Loan Calculator',
    descAr: 'احتساب الأقساط الشهرية وجدول الاستهلاك وتكلفة التمويل.',
    descEn: 'Calculate monthly installments and financing cost.',
  },
  {
    id: 'depreciation',
    titleAr: 'حاسبة الإهلاك',
    titleEn: 'Depreciation Calculator',
    descAr: 'حساب الإهلاك السنوي بالقسط الثابت أو المتناقص.',
    descEn: 'Compute annual depreciation via straight-line or declining balance.',
  },
  {
    id: 'breakeven',
    titleAr: 'حاسبة نقطة التعادل',
    titleEn: 'Break-Even Calculator',
    descAr: 'تحديد حجم وقيمة المبيعات اللازمة لتغطية التكاليف.',
    descEn: 'Find units and revenue required to cover total costs.',
  },
  {
    id: 'currency',
    titleAr: 'محول العملات',
    titleEn: 'Currency Converter',
    descAr: 'تحويل المبالغ بين العملات الرئيسية لدعم عمليات الاستيراد والتقارير.',
    descEn: 'Convert amounts between major currencies for trade and reporting.',
  },
];
