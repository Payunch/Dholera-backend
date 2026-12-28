const { Op } = require('sequelize');
const { sequelize, PdfDocument, Project } = require('../models');

const HIDDEN_PDF_IDS = [22, 23, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75];
const PUBLIC_BROCHURE_ID = 76;

const MANGALAM_AERO_VISTA = {
  slug: 'mangalam-aero-vista',
  name: 'Mangalam Aero Vista',
  developer: 'GAIM Infra',
  category: 'Residential',
  taglineKey: 'mangalam_aero_vista_tagline',
  descKey: 'mangalam_aero_vista_desc',
  location: 'Navagam, Dholera',
  tpZone: 'Navagam (Non-TP)',
  surveyNumbers: '32, 38',
  totalPlannedPlots: 140,
  plotSizes:
    'Boutique: 148.53–198.36 sq. yd. carpet (242–323 sq. yd. SBU); Mid / Corner: 202.59–261.66 sq. yd. carpet (330–426 sq. yd. SBU); Signature: 363.46–480.22 sq. yd. carpet (591–781 sq. yd. SBU); Large Estate / Commercial: 1,118.06–2,578.41 sq. yd. carpet (1,819–4,196 sq. yd. SBU)',
  plotSizeCategories: JSON.stringify([
    {
      category: 'Boutique',
      carpetSqYd: '148.53–198.36',
      sbuSqYd: '242–323',
      sourceDate: '2026-08-03',
    },
    {
      category: 'Mid / Corner',
      carpetSqYd: '202.59–261.66',
      sbuSqYd: '330–426',
      sourceDate: '2026-08-03',
    },
    {
      category: 'Signature',
      carpetSqYd: '363.46–480.22',
      sbuSqYd: '591–781',
      sourceDate: '2026-08-03',
    },
    {
      category: 'Large Estate / Commercial',
      carpetSqYd: '1,118.06–2,578.41',
      sbuSqYd: '1,819–4,196',
      sourceDate: '2026-08-03',
    },
  ]),
  offering: 'Plotted Development across Survey Nos. 32 & 38 (140 Planned Plots)',
  roadWidth: '9m, 12m, and 18m Internal Roads (per proposed layout)',
  zoning: 'Survey 32: Multipurpose Use NA | Survey 38: Residential Use NA',
  status: 'Pending Verification',
  reraApproved: false,
  reraStatus: 'Pending Verification',
  priceMin: null,
  priceMax: null,
  naStatus:
    'Survey 32: Multipurpose Use NA (Order 5964/07/13/043/2025, 06/10/2025) | Survey 38: Residential Use NA (Order 2437/07/13/043/2025, 01/05/2025)',
  naPermissions: JSON.stringify([
    {
      surveyNumber: '32',
      useType: 'Multipurpose Use NA',
      orderNo: '5964/07/13/043/2025',
      orderDate: '06/10/2025',
      areaSqM: 28924,
      edharaEntry: '2491',
      pdfId: 66,
      sourceFilename: 'NA 32 English MULTIPURPOSE USE.pdf',
    },
    {
      surveyNumber: '38',
      useType: 'Residential Use NA',
      orderNo: '2437/07/13/043/2025',
      orderDate: '01/05/2025',
      areaSqM: 21554,
      edharaEntry: '2359',
      pdfId: 65,
      sourceFilename: 'NA 38 English RESIDENTIAL  USE.pdf',
    },
  ]),
  formFStatus: 'Not Applicable (Non-TP Revenue NA Layout)',
  projectUrl: '/projects/mangalam-aero-vista',
  whatsappNumber: '919265496846',
  whatsappText:
    'Hi Dholera Platform, I would like verified documentation and current availability for Mangalam Aero Vista (Navagam).',
  verificationStatus: 'unverified',
  lastVerifiedAt: null,
  lastPriceUpdatedAt: null,
  verificationEvidence: JSON.stringify([
    { pdfId: 66, title: 'NA 32 English MULTIPURPOSE USE', sourceFilename: 'NA 32 English MULTIPURPOSE USE.pdf', purpose: 'Survey 32 Multipurpose NA Order' },
    { pdfId: 65, title: 'NA 38 English RESIDENTIAL USE', sourceFilename: 'NA 38 English RESIDENTIAL  USE.pdf', purpose: 'Survey 38 Residential NA Order' },
    { pdfId: null, title: 'NAVAGAM-38 Property Card Translation', sourceFilename: 'NAVAGAM-38_property card-English_Translation.pdf', purpose: 'Survey 38 Property Card (No. 13477, UPIN GJ548568224585)' },
    { pdfId: 71, title: 'AREA TABLE SR.NO.32 38 AT NAVAGAM AERO VISTA BY GAIM INFRA 03-08-2026', sourceFilename: 'AREA TABLE SR.NO.32_38_AT_NAVAGAM_AERO_VISTA_BY_GAIM_INFRA_03-08-2026.pdf', purpose: '140-Plot Area Table' },
    { pdfId: 64, title: 'Navagam 32 38 Mapni', sourceFilename: 'Navagam 32 38 Mapni.pdf', purpose: 'DILR / Mapni Survey Map' },
    { pdfId: 67, title: 'map pass letter', sourceFilename: 'map pass letter.pdf', purpose: 'Layout Map Pass Letter' },
    { pdfId: 68, title: 'MAP PASS LATTER ARCH', sourceFilename: 'MAP PASS LATTER ARCH.pdf', purpose: 'Architectural Map Pass Letter' },
    { pdfId: 69, title: 'Final Order', sourceFilename: 'Final_Order.pdf', purpose: 'Final NA Order (Gujarati)' },
    { pdfId: 70, title: 'Final Order-4', sourceFilename: 'Final_Order-4.pdf', purpose: 'Final Order Document' },
    { pdfId: 72, title: '7.12 of 38 survey no', sourceFilename: '7.12 of  38 survey no.pdf', purpose: 'Survey 38 7/12 Extract' },
    { pdfId: 73, title: '7.12 of 32 survey no', sourceFilename: '7.12 of  32 survey no.pdf', purpose: 'Survey 32 7/12 Extract' },
    { pdfId: 74, title: 'NA 38 Title Search report', sourceFilename: 'NA 38 Title Search report.pdf', purpose: 'Survey 38 Title Search Report' },
    { pdfId: 75, title: 'NA 32 Title Search report', sourceFilename: 'NA 32 Title Search report.pdf', purpose: 'Survey 32 Title Search Report' },
    { pdfId: 76, title: 'Mangalam Aero Vista Brochure', sourceFilename: 'Mangalam_Aero_Vista_Brochure.pdf', purpose: 'Project Brochure (Public)' },
  ]),
};

async function runMigration() {
  await sequelize.authenticate();

  // Ensure new columns exist on SQLite
  const projectCols = [
    ['developer', 'VARCHAR(160)'],
    ['surveyNumbers', 'VARCHAR(120)'],
    ['totalPlannedPlots', 'INTEGER'],
    ['plotSizeCategories', 'TEXT'],
    ['naPermissions', 'TEXT'],
    ['verificationEvidence', 'TEXT'],
  ];
  for (const [col, def] of projectCols) {
    await sequelize.query(`ALTER TABLE Projects ADD COLUMN ${col} ${def}`).catch(() => {});
  }
  await sequelize.query('ALTER TABLE PdfDocuments ADD COLUMN is_public BOOLEAN DEFAULT 1').catch(() => {});

  // 1. Update PDF visibility for specified IDs only
  const [hiddenUpdated] = await PdfDocument.update(
    { is_public: false },
    { where: { id: { [Op.in]: HIDDEN_PDF_IDS } } }
  );
  const [brochureUpdated] = await PdfDocument.update(
    { is_public: true },
    { where: { id: PUBLIC_BROCHURE_ID } }
  );

  // 2. Idempotently insert Mangalam Aero Vista as unverified
  let projectAction = 'skipped_existing';
  const existing = await Project.findOne({ where: { slug: MANGALAM_AERO_VISTA.slug } });
  if (!existing) {
    await Project.create(MANGALAM_AERO_VISTA);
    projectAction = 'created_unverified';
  }

  const summary = {
    hiddenPdfIdsTargeted: HIDDEN_PDF_IDS,
    hiddenUpdated,
    publicBrochureId: PUBLIC_BROCHURE_ID,
    brochureUpdated,
    mangalamSlug: MANGALAM_AERO_VISTA.slug,
    projectAction,
  };
  console.log(JSON.stringify(summary, null, 2));
  return summary;
}

if (require.main === module) {
  runMigration()
    .then(() => sequelize.close())
    .catch(async (err) => {
      console.error(err);
      await sequelize.close();
      process.exit(1);
    });
}

module.exports = {
  HIDDEN_PDF_IDS,
  PUBLIC_BROCHURE_ID,
  MANGALAM_AERO_VISTA,
  runMigration,
};
