const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const images = [
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_smart_city_golden_hour_panorama_1797067825894.jpg',
    publicId: 'dholera-news-12dec2026-urban-core-cover',
    key: 'cover'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\gujarat_expressway_trumpet_interchange_v2_1797067860645.jpg',
    publicId: 'dholera-news-12dec2026-expressway-interchange-fig2',
    key: 'fig2'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_sir_tp1_site_visit_1797067873444.jpg',
    publicId: 'dholera-news-12dec2026-weekend-site-visit-fig3',
    key: 'fig3'
  }
];

async function uploadAll() {
  const results = {};

  for (const img of images) {
    if (!fs.existsSync(img.filePath)) {
      throw new Error(`File does not exist: ${img.filePath}`);
    }
    console.log(`[Cloudinary] Uploading ${img.publicId}...`);
    const res = await cloudinary.uploader.upload(img.filePath, {
      folder: 'dholera/images',
      public_id: img.publicId,
      overwrite: true,
      resource_type: 'image'
    });
    console.log(`[Cloudinary] Uploaded ${img.key}: ${res.secure_url}`);
    results[img.key] = res.secure_url;
  }

  const outPath = path.join(__dirname, 'uploaded_dec12_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log(`Saved URLs to ${outPath}`);
  console.log(JSON.stringify(results, null, 2));
}

uploadAll().catch(err => {
  console.error(err);
  process.exit(1);
});
