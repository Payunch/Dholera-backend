const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const images = [
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_utility_corridor_boulevard_1797683039478.jpg',
    publicId: 'dholera-news-16dec2026-ict-utility-cover',
    key: 'cover'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\gujarat_scada_control_room_1797683036676.jpg',
    publicId: 'dholera-news-16dec2026-scada-water-fig2',
    key: 'fig2'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_tp1_residential_street_1797683034705.jpg',
    publicId: 'dholera-news-16dec2026-zero-wire-tp1-fig3',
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
    console.log(`[Dec16 Cloudinary] ${img.key}: ${res.secure_url}`);
    results[img.key] = res.secure_url;
  }
  fs.writeFileSync(path.join(__dirname, 'uploaded_dec16_image_urls.json'), JSON.stringify(results, null, 2));
}

uploadAll().catch(err => { console.error(err); process.exit(1); });
