const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const images = [
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_executive_coliving_complex_1797683032003.jpg',
    publicId: 'dholera-news-17dec2026-coliving-cover',
    key: 'cover'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\gujarat_2bhk_executive_living_room_1797683068328.jpg',
    publicId: 'dholera-news-17dec2026-2bhk-interior-fig2',
    key: 'fig2'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\gujarat_smart_city_engineers_avenue_1797683066699.jpg',
    publicId: 'dholera-news-17dec2026-workforce-tenants-fig3',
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
    console.log(`[Dec17 Cloudinary] ${img.key}: ${res.secure_url}`);
    results[img.key] = res.secure_url;
  }
  fs.writeFileSync(path.join(__dirname, 'uploaded_dec17_image_urls.json'), JSON.stringify(results, null, 2));
}

uploadAll().catch(err => { console.error(err); process.exit(1); });
