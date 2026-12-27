const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const ARTIFACT_DIR = 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392';

const images = [
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_smart_city_aerial_1798347501925.jpg'),
    publicId: 'dholera-news-27dec2026-abcd-boulevard-cover',
    key: 'cover',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'gujarat_multimodal_logistics_park_1798347503738.jpg'),
    publicId: 'dholera-news-27dec2026-rail-logistics-fig2',
    key: 'rail',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_tp1_advisor_family_walk_1798347503999.jpg'),
    publicId: 'dholera-news-27dec2026-family-visit-fig3',
    key: 'family',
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

  const outPath = path.join(__dirname, 'uploaded_dec27_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log('Saved URLs to', outPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
