const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const ARTIFACT_DIR = 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392';

const images = [
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_international_airport_aerial_1798254221299.jpg'),
    publicId: 'dholera-news-26dec2026-airport-interchange-cover',
    key: 'cover',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_hospital_civic_campus_jpg_1798254223421.jpg'),
    publicId: 'dholera-news-26dec2026-hospital-civic-fig2',
    key: 'hospital',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_site_office_consultation_1798254225491.jpg'),
    publicId: 'dholera-news-26dec2026-title-office-fig3',
    key: 'office',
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

  const outPath = path.join(__dirname, 'uploaded_dec26_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log('Saved URLs to', outPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
