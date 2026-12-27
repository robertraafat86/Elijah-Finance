import accountingCycleDesk from '../assets/images/accounting_cycle_desk_1798370633256.jpg';
import bankReconciliationOffice from '../assets/images/bank_reconciliation_office_1798370634919.jpg';
import digitalAccountingSystems from '../assets/images/digital_accounting_systems_1798370637735.jpg';
import financialRegulationsLibrary from '../assets/images/financial_regulations_library_1798370635251.jpg';
import financialStatementsReview from '../assets/images/financial_statements_review_1798370633884.jpg';
import internalAuditBoardroom from '../assets/images/internal_audit_boardroom_1798370635095.jpg';
import hospitalMedicalCosts from '../assets/images/hospital_medical_costs_1798372145983.jpg';
import laboratoryClinicFinance from '../assets/images/laboratory_clinic_finance_1798372145811.jpg';
import constructionProjectAccounting from '../assets/images/construction_project_accounting_1798372146481.jpg';
import fixedAssetsWarehouse from '../assets/images/fixed_assets_warehouse_1798372146929.jpg';
import inventorySupplyChain from '../assets/images/inventory_supply_chain_1798372147170.jpg';
import taxFinancialAnalysis from '../assets/images/tax_financial_analysis_1798372147276.jpg';

export interface DriveFile {
  id: string;
  name: string;
  titleAr: string;
  titleEn: string;
  mimeType: string;
  tag: string;
  tags: string[];
  localUrl: string;
  driveUrl?: string;
}

// Curated gallery assets using bundled local high-res images + optional verified Drive references
const GALLERY_IMAGES: DriveFile[] = [
  {
    id: 'local-accounting-cycle',
    name: 'accounting-cycle-desk',
    titleAr: 'الدورة المحاسبية وتنظيم الدفاتر واليوميات',
    titleEn: 'Accounting Cycle & General Ledger Workflow',
    mimeType: 'image/jpeg',
    tag: 'accounting-cycle',
    tags: ['general', 'accounting-cycle', 'bad-debts'],
    localUrl: accountingCycleDesk,
  },
  {
    id: 'local-financial-statements',
    name: 'financial-statements-review',
    titleAr: 'إعداد ومراجعة القوائم والتقارير المالية',
    titleEn: 'Financial Statements & Executive Reporting',
    mimeType: 'image/jpeg',
    tag: 'financial-center',
    tags: ['general', 'financial-center', 'financial-analysis'],
    localUrl: financialStatementsReview,
  },
  {
    id: 'local-bank-reconciliation',
    name: 'bank-reconciliation-office',
    titleAr: 'مذكرة تسوية البنك ومطابقة كشوف الحسابات',
    titleEn: 'Bank Reconciliation & Statement Matching',
    mimeType: 'image/jpeg',
    tag: 'bank-reconciliation',
    tags: ['bank-reconciliation', 'bank-accounting'],
    localUrl: bankReconciliationOffice,
  },
  {
    id: 'local-internal-audit',
    name: 'internal-audit-boardroom',
    titleAr: 'المراجعة الداخلية وتقييم الضوابط الرقابية',
    titleEn: 'Internal Audit & Compliance Review',
    mimeType: 'image/jpeg',
    tag: 'internal-audit',
    tags: ['internal-audit', 'financial-center'],
    localUrl: internalAuditBoardroom,
  },
  {
    id: 'local-financial-regulations',
    name: 'financial-regulations-library',
    titleAr: 'اللائحة المالية وحوكمة الإجراءات والصلاحيات',
    titleEn: 'Financial Regulations & Governance Framework',
    mimeType: 'image/jpeg',
    tag: 'financial-regulations',
    tags: ['financial-regulations', 'bad-debts'],
    localUrl: financialRegulationsLibrary,
  },
  {
    id: 'local-digital-systems',
    name: 'digital-accounting-systems',
    titleAr: 'الحلول الرقمية ولوحات المؤشرات المالية',
    titleEn: 'Digital Accounting Systems & Web Solutions',
    mimeType: 'image/jpeg',
    tag: 'digital-solutions',
    tags: ['general', 'digital-solutions'],
    localUrl: digitalAccountingSystems,
  },
  {
    id: 'local-hospital-costs',
    name: 'hospital-accounting-costs',
    titleAr: 'الإدارة المالية والتكاليف الطبية للمستشفيات',
    titleEn: 'Hospital Financial Management & Medical Costs',
    mimeType: 'image/jpeg',
    tag: 'hospital-accounting',
    tags: ['hospital-accounting'],
    localUrl: hospitalMedicalCosts,
    driveUrl: 'https://drive.google.com/uc?export=view&id=1GNQ2fSrGYEDrLYUheMpPcJ14jjpjSqF1',
  },
  {
    id: 'local-laboratory-clinic',
    name: 'laboratory-clinic-finance',
    titleAr: 'محاسبة المعامل والعيادات والتعاقدات الطبية',
    titleEn: 'Diagnostic Lab & Clinic Financial Operations',
    mimeType: 'image/jpeg',
    tag: 'hospital-accounting',
    tags: ['hospital-accounting', 'cost-accounting'],
    localUrl: laboratoryClinicFinance,
  },
  {
    id: 'local-construction-projects',
    name: 'construction-project-accounting',
    titleAr: 'محاسبة المقاولات والمستخلصات وتكاليف المشروعات',
    titleEn: 'Construction Project & Progress Billing Accounting',
    mimeType: 'image/jpeg',
    tag: 'construction-accounting',
    tags: ['construction-accounting', 'cost-accounting'],
    localUrl: constructionProjectAccounting,
  },
  {
    id: 'local-fixed-assets-warehouse',
    name: 'fixed-assets-depreciation',
    titleAr: 'إدارة الأصول الثابتة والإهلاك والرقابة المخزنية',
    titleEn: 'Fixed Assets, Depreciation & Facility Control',
    mimeType: 'image/jpeg',
    tag: 'depreciation',
    tags: ['depreciation', 'fixed-assets', 'scrap', 'construction-accounting'],
    localUrl: fixedAssetsWarehouse,
  },
  {
    id: 'local-inventory-control',
    name: 'inventory-supply-chain',
    titleAr: 'الجرد والتقييم والرقابة على المخزون والمستودعات',
    titleEn: 'Inventory Valuation & Warehouse Control',
    mimeType: 'image/jpeg',
    tag: 'inventory',
    tags: ['inventory', 'scrap', 'depreciation'],
    localUrl: inventorySupplyChain,
  },
  {
    id: 'local-tax-financial-analysis',
    name: 'tax-financial-analysis',
    titleAr: 'التحليل المالي والمؤشرات والضرائب والتكاليف',
    titleEn: 'Financial Analysis, Ratios & Tax Planning',
    mimeType: 'image/jpeg',
    tag: 'financial-analysis',
    tags: ['financial-analysis', 'cost-accounting', 'tax-accounting', 'bad-debts'],
    localUrl: taxFinancialAnalysis,
    driveUrl: 'https://drive.google.com/uc?export=view&id=1M1WxYIFZjGFhu0ompvAKNe2os4L5NlCj',
  },
];

export function matchGalleryImages(tag?: string | string[]): DriveFile[] {
  if (!tag) return GALLERY_IMAGES;
  const requested = (Array.isArray(tag) ? tag : [tag]).map((t) => t.toLowerCase().trim());

  const matches = GALLERY_IMAGES.filter((file) =>
    requested.some((req) => {
      if (file.tags.some((ft) => ft.toLowerCase() === req)) return true;
      // Handle dynamic analysis detail tags like 'financial-analysis-liquidity'
      if (req.startsWith('financial-analysis') && file.tags.includes('financial-analysis')) return true;
      return req.includes(file.tag.toLowerCase()) || file.tag.toLowerCase().includes(req);
    })
  );

  // Deduplicate by localUrl so the same visual never repeats inside one gallery
  const seen = new Set<string>();
  return matches.filter((item) => {
    if (seen.has(item.localUrl)) return false;
    seen.add(item.localUrl);
    return true;
  });
}

export async function fetchDriveImages(tag?: string | string[]): Promise<DriveFile[]> {
  return matchGalleryImages(tag);
}

export function getDirectDriveUrl(fileId: string): string {
  const localMatch = GALLERY_IMAGES.find((img) => img.id === fileId);
  if (localMatch) return localMatch.localUrl;
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
}

export const SECTOR_IMAGES = {
  accountingCycleDesk,
  bankReconciliationOffice,
  digitalAccountingSystems,
  financialRegulationsLibrary,
  financialStatementsReview,
  internalAuditBoardroom,
  hospitalMedicalCosts,
  laboratoryClinicFinance,
  constructionProjectAccounting,
  fixedAssetsWarehouse,
  inventorySupplyChain,
  taxFinancialAnalysis,
};
