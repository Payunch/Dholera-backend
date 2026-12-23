const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const ARTIFACT_DIR = 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392';

const images = [
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_sir_activation_area_1798019203481.jpg'),
    publicId: 'dholera-news-23dec2026-activation-area-cover',
    key: 'cover',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_semiconductor_campus_1798019204245.jpg'),
    publicId: 'dholera-news-23dec2026-semicon-campus-fig2',
    key: 'semicon',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_tp1_site_visit_1798019207119.jpg'),
    publicId: 'dholera-news-23dec2026-tp1-site-visit-fig3',
    key: 'tp1visit',
  },
];

async function main() {
  const results = {};
  for (const img of images) {
    if (!fs.existsSync(img.filePath)) {
      throw new Error(`Missing image file: ${img.filePath}`);
    }
    const res = await cloudinary.uploader.upload(img.filePath, {
      folder: 'dholera/images',
      public_id: img.publicId,
      overwrite: true,
      resource_type: 'image',
    });
    results[img.key] = res.secure_url;
    console.log(`Uploaded ${img.key}: ${res.secure_url}`);
  }

  const outPath = path.join(__dirname, 'uploaded_dec23_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log('Saved URLs to', outPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
