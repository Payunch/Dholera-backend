const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const images = [
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_tp1_residential_mixed_use_avenue_1797775416673.jpg',
    publicId: 'dholera-news-20dec2026-dcr-avenue-cover',
    key: 'cover'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\gujarat_villa_construction_1797775419466.jpg',
    publicId: 'dholera-news-20dec2026-villa-construction-fig2',
    key: 'fig2'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\architect_homeowner_consultation_jpg_1797775418820.jpg',
    publicId: 'dholera-news-20dec2026-blueprint-review-fig3',
    key: 'fig3'
  }
];

async function uploadAll() {
  const results = {};
  for (const img of images) {
    if (!fs.existsSync(img.filePath)) throw new Error(`File does not exist: ${img.filePath}`);
    const res = await cloudinary.uploader.upload(img.filePath, {
      folder: 'dholera/images',
      public_id: img.publicId,
      overwrite: true,
      resource_type: 'image'
    });
    console.log(`[Dec20 Cloudinary] ${img.key}: ${res.secure_url}`);
    results[img.key] = res.secure_url;
  }
  fs.writeFileSync(path.join(__dirname, 'uploaded_dec20_image_urls.json'), JSON.stringify(results, null, 2));
}

uploadAll().catch(err => { console.error(err); process.exit(1); });
