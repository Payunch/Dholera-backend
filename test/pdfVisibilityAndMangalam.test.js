const fs = require('fs');
const path = require('path');
const { expect } = require('chai');
const { PDFDocument } = require('pdf-lib');
const {
  app,
  request,
  models,
  resetDb,
  waitForAsync,
  getAdminTokens,
  signupUser,
} = require('./helpers/testApp');
const {
  HIDDEN_PDF_IDS,
  PUBLIC_BROCHURE_ID,
  runMigration,
} = require('../scripts/migrate_pdf_visibility_and_mangalam');

async function createSamplePdfFile(relPath) {
  const abs = path.resolve(__dirname, '..', relPath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  const doc = await PDFDocument.create();
  doc.addPage([200, 200]);
  const bytes = await doc.save();
  fs.writeFileSync(abs, bytes);
  return abs;
}

describe('PDF Public Visibility & Mangalam Aero Vista Unverified Migration', function () {
  this.timeout(15000);
  const createdFiles = [];

  beforeEach(async () => {
    await resetDb();
  });

  afterEach(async () => {
    for (const f of createdFiles.splice(0)) {
      if (fs.existsSync(f)) fs.unlinkSync(f);
    }
    await waitForAsync(50);
  });

  it('excludes hidden PDF IDs from /api/pdf/list, blocks anonymous/user download, allows admin access, and keeps ID 76 public', async () => {
    const hiddenAbs = await createSamplePdfFile('uploads/test_hidden_doc.pdf');
    const brochureAbs = await createSamplePdfFile('uploads/test_brochure_76.pdf');
    createdFiles.push(hiddenAbs, brochureAbs);

    for (const id of HIDDEN_PDF_IDS) {
      await models.PdfDocument.create({
        id,
        title: `Official Doc ${id}`,
        category: 'Naksha PDF',
        file_path: 'uploads/test_hidden_doc.pdf',
        is_protected: false,
        is_public: true,
      });
    }

    await models.PdfDocument.create({
      id: PUBLIC_BROCHURE_ID,
      title: 'Mangalam Aero Vista Brochure',
      category: 'Naksha PDF',
      file_path: 'uploads/test_brochure_76.pdf',
      is_protected: false,
      is_public: true,
    });

    await runMigration();

    // 1. Public list excludes hidden IDs and includes ID 76
    const listRes = await request(app).get('/api/pdf/list');
    expect(listRes.status).to.equal(200);
    const listedIds = listRes.body.map((d) => d.id);
    for (const id of HIDDEN_PDF_IDS) {
      expect(listedIds).to.not.include(id);
    }
    expect(listedIds).to.include(PUBLIC_BROCHURE_ID);

    // 2. Hidden PDF cannot be downloaded anonymously or by a regular user
    const anonHiddenRes = await request(app).get('/api/pdf/view/65');
    expect(anonHiddenRes.status).to.equal(403);

    const { token: userToken } = await signupUser({
      name: 'Regular Viewer',
      phone: '9876543299',
      email: 'viewer.pdf@example.com',
      acceptedTerms: true,
      acceptedPrivacy: true,
    });
    const userHiddenRes = await request(app)
      .get('/api/pdf/view/65')
      .set('Authorization', `Bearer ${userToken}`);
    expect(userHiddenRes.status).to.equal(403);

    // 3. Admin can list and download hidden PDF
    const { accessToken } = await getAdminTokens();
    const adminListRes = await request(app)
      .get('/api/pdf/admin/list')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(adminListRes.status).to.equal(200);
    expect(adminListRes.body.some((d) => d.id === 65 && d.is_public === false)).to.equal(true);

    const adminViewRes = await request(app)
      .get('/api/pdf/view/65')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(adminViewRes.status).to.equal(200);
    expect(adminViewRes.headers['content-type']).to.include('application/pdf');

    // 4. ID 76 remains publicly downloadable
    const publicBrochureRes = await request(app).get(`/api/pdf/view/${PUBLIC_BROCHURE_ID}`);
    expect(publicBrochureRes.status).to.equal(200);
    expect(publicBrochureRes.headers['content-type']).to.include('application/pdf');
  });

  it('defaults newly uploaded PDFs to is_public=false until admin explicitly publishes them', async () => {
    const sampleAbs = await createSamplePdfFile('uploads/test_upload_default.pdf');
    createdFiles.push(sampleAbs);

    const { accessToken } = await getAdminTokens();
    const uploadRes = await request(app)
      .post('/api/pdf/upload')
      .set('Authorization', `Bearer ${accessToken}`)
      .field('title', 'New Legal Order')
      .field('category', 'Legal')
      .attach('pdf', sampleAbs);

    expect(uploadRes.status).to.equal(200);
    expect(uploadRes.body.pdf.is_public).to.equal(false);
    const uploadedId = uploadRes.body.pdf.id;

    const listBefore = await request(app).get('/api/pdf/list');
    expect(listBefore.body.some((d) => d.id === uploadedId)).to.equal(false);

    const publishRes = await request(app)
      .patch(`/api/pdf/${uploadedId}/visibility`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ is_public: true });
    expect(publishRes.status).to.equal(200);
    expect(publishRes.body.pdf.is_public).to.equal(true);

    const listAfter = await request(app).get('/api/pdf/list');
    expect(listAfter.body.some((d) => d.id === uploadedId)).to.equal(true);
  });

  it('inserts Mangalam Aero Vista idempotently as unverified with distinct Survey 32 & 38 NA permissions and null pricing', async () => {
    const first = await runMigration();
    expect(first.projectAction).to.equal('created_unverified');

    const second = await runMigration();
    expect(second.projectAction).to.equal('skipped_existing');

    const allProjects = await request(app).get('/api/content/projects');
    expect(allProjects.status).to.equal(200);
    const matches = allProjects.body.filter((p) => p.slug === 'mangalam-aero-vista');
    expect(matches).to.have.lengthOf(1);

    const mangalam = matches[0];
    expect(mangalam.developer).to.equal('GAIM Infra');
    expect(mangalam.location).to.equal('Navagam, Dholera');
    expect(mangalam.totalPlannedPlots).to.equal(140);
    expect(mangalam.verificationStatus).to.equal('unverified');
    expect(mangalam.lastVerifiedAt).to.equal(null);
    expect(mangalam.lastPriceUpdatedAt).to.equal(null);
    expect(mangalam.priceMin).to.equal(null);
    expect(mangalam.priceMax).to.equal(null);
    expect(mangalam.reraStatus).to.equal('Pending Verification');
    expect(mangalam.reraApproved).to.equal(false);

    const naPerms = JSON.parse(mangalam.naPermissions);
    expect(naPerms).to.have.lengthOf(2);
    expect(naPerms[0].surveyNumber).to.equal('32');
    expect(naPerms[0].useType).to.equal('Multipurpose Use NA');
    expect(naPerms[0].orderNo).to.equal('5964/07/13/043/2025');
    expect(naPerms[1].surveyNumber).to.equal('38');
    expect(naPerms[1].useType).to.equal('Residential Use NA');
    expect(naPerms[1].orderNo).to.equal('2437/07/13/043/2025');

    const verifiedOnly = await request(app).get('/api/content/projects?verifiedOnly=true');
    expect(verifiedOnly.status).to.equal(200);
    expect(verifiedOnly.body.some((p) => p.slug === 'mangalam-aero-vista')).to.equal(false);
  });
});
