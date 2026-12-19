const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const images = [
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_solar_bess_golden_hour_1797682927664.jpg',
    publicId: 'dholera-news-14dec2026-solar-bess-cover',
    key: 'cover'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_clean_energy_factory_1797682926521.jpg',
    publicId: 'dholera-news-14dec2026-clean-factory-fig2',
    key: 'fig2'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_solar_engineers_road_inspection_1797682920439.jpg',
    publicId: 'dholera-news-14dec2026-solar-grid-inspection-fig3',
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
    console.log(`[Dec14 Cloudinary] ${img.key}: ${res.secure_url}`);
    results[img.key] = res.secure_url;
  }
  fs.writeFileSync(path.join(__dirname, 'uploaded_dec14_image_urls.json'), JSON.stringify(results, null, 2));
}

uploadAll().catch(err => { console.error(err); process.exit(1); });
