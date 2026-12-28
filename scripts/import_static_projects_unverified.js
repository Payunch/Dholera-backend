const { sequelize, Project } = require('../models');

const STATIC_PROJECTS = [
  {
    slug: 'dholera-tp2-smart-residency',
    name: 'Dholera TP2 Smart Residency Plots',
    category: 'Residential',
    taglineKey: 'tp2_smart_residency_tagline',
    descKey: 'tp2_smart_residency_desc',
    plotSizes: '200 sq. yd - 650 sq. yd (1,800 sq. ft - 5,850 sq. ft)',
    offering: 'Freehold Residential Plotted Units with Immediate Registry',
    roadWidth: '18-meter Internal Sector Roads, Direct 55-meter Avenue Access',
    zoning: 'Residential Zone (R1/R2) - DSIRDA GDCR 2024 Approved',
    status: 'Available',
    reraApproved: true,
    mapUrl: 'https://maps.google.com/maps?q=Dholera+TP2+Gujarat&t=&z=14&ie=UTF8&iwloc=&output=embed',
    whatsappText: 'Hi Dholera Platform, I am interested in Dholera TP2 Smart Residency Plots. Please share pricing and title clearance details.',
    location: 'Town Planning Scheme 2 (TP2), Dholera SIR, Gujarat',
    image: '/images/dholera-smart-city-residential-tp-2026.jpg',
    tpZone: 'TP2',
    priceMin: 1850000,
    priceMax: null,
    naStatus: null,
    formFStatus: null,
    reraStatus: 'Pending Document Verification',
    projectUrl: '/projects/dholera-tp2-smart-residency',
    whatsappNumber: '919265496846',
  },
  {
    slug: 'activation-area-commercial-hub',
    name: 'Activation Area High-Tech Commercial Plots',
    category: 'Commercial',
    taglineKey: 'activation_commercial_tagline',
    descKey: 'activation_commercial_desc',
    plotSizes: '400 sq. yd - 1,500 sq. yd (3,600 sq. ft - 13,500 sq. ft)',
    offering: 'Non-Agricultural (NA) Commercial Plots with 100% Trunk Infrastructure',
    roadWidth: '55-meter & 70-meter Arterial Central Boulevard',
    zoning: 'High-Access Commercial & Knowledge Corridor',
    status: 'Available',
    reraApproved: true,
    mapUrl: 'https://maps.google.com/maps?q=Dholera+ABCD+Building&t=&z=14&ie=UTF8&iwloc=&output=embed',
    whatsappText: 'Hi Dholera Platform, I am interested in Activation Area High-Tech Commercial Plots. Please share available plot layout and pricing.',
    location: 'Activation Area (TP2A), Dholera SIR, Gujarat',
    image: '/images/dholera-semiconductor-hub-2026.jpg',
    tpZone: 'Activation Area (TP2A)',
    priceMin: 4200000,
    priceMax: null,
    naStatus: null,
    formFStatus: null,
    reraStatus: 'Pending Document Verification',
    projectUrl: '/projects/activation-area-commercial-hub',
    whatsappNumber: '919265496846',
  },
  {
    slug: 'tp1-expressway-logistics-park',
    name: 'TP1 Expressway Logistics & Industrial Park',
    category: 'Industrial',
    taglineKey: 'tp1_logistics_tagline',
    descKey: 'tp1_logistics_desc',
    plotSizes: '1,000 sq. yd - 5,000 sq. yd (9,000 sq. ft - 45,000 sq. ft)',
    offering: 'Heavy Industrial Non-Agricultural Sanctioned Land',
    roadWidth: '70-meter Expressway Feeder Corridor with High-Load Pavements',
    zoning: 'General & High-Tech Manufacturing (Industrial Zone)',
    status: 'Available',
    reraApproved: true,
    mapUrl: 'https://maps.google.com/maps?q=Dholera+Expressway+Interchange&t=&z=14&ie=UTF8&iwloc=&output=embed',
    whatsappText: 'Hi Dholera Platform, I am interested in TP1 Expressway Logistics & Industrial Park plots. Please share zoning compliance and industrial power details.',
    location: 'Town Planning Scheme 1 (TP1), Dholera SIR, Gujarat',
    image: '/images/dholera-expressway-connectivity-2026.jpg',
    tpZone: 'TP1',
    priceMin: 7500000,
    priceMax: null,
    naStatus: null,
    formFStatus: null,
    reraStatus: 'Pending Document Verification',
    projectUrl: '/projects/tp1-expressway-logistics-park',
    whatsappNumber: '919265496846',
  },
  {
    slug: 'final-dholera-report',
    name: 'Final Dholera SIR Ground Reality & Land Matrix',
    category: 'Commercial',
    taglineKey: 'final_report_tagline',
    descKey: 'final_report_desc',
    plotSizes: 'Full Regional Coverage (TP1 - TP6)',
    offering: 'Comprehensive Intelligence Dossier & Verified Survey Maps',
    roadWidth: 'All Major Arterial Corridors (55m - 250m)',
    zoning: 'Industrial, Residential & High-Access',
    status: 'Available',
    reraApproved: false,
    mapUrl: 'https://maps.google.com/maps?q=Dholera,%20Gujarat,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed',
    whatsappText: 'Hi Dholera Platform, I am interested in accessing the Final Dholera SIR Ground Reality Report.',
    location: 'Dholera SIR Regional Master Plan',
    image: '/images/arialviewdholeraexpress.webp',
    tpZone: 'TP1-TP6',
    priceMin: null,
    priceMax: null,
    naStatus: 'Not Applicable (Dossier)',
    formFStatus: 'Not Applicable (Dossier)',
    reraStatus: 'Not Applicable',
    projectUrl: '/projects/final-dholera-report',
    whatsappNumber: '919265496846',
  },
];

async function runImport() {
  await sequelize.authenticate();
  let created = 0;
  let skippedExisting = 0;

  for (const item of STATIC_PROJECTS) {
    const existing = await Project.findOne({ where: { slug: item.slug } });
    if (existing) {
      skippedExisting += 1;
      console.log(`[SKIP] ${item.slug} already exists (verificationStatus=${existing.verificationStatus})`);
      continue;
    }

    await Project.create({
      ...item,
      verificationStatus: 'unverified',
      lastVerifiedAt: null,
      lastPriceUpdatedAt: null,
    });
    created += 1;
    console.log(`[IMPORTED] ${item.slug} with verificationStatus=unverified`);
  }

  console.log(JSON.stringify({ totalStatic: STATIC_PROJECTS.length, created, skippedExisting }, null, 2));
}

if (require.main === module) {
  runImport()
    .then(() => sequelize.close())
    .catch(async (err) => {
      console.error(err);
      await sequelize.close();
      process.exit(1);
    });
}

module.exports = { STATIC_PROJECTS, runImport };
