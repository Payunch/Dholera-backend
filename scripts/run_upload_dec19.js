const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const images = [
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_semiconductor_fab_park_1797683216312.jpg',
    publicId: 'dholera-news-19dec2026-semicon-fab-cover',
    key: 'cover'
  }
];

async function uploadAll() {
  const results = {
    cover: '',
    fig2: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796235940/dholera/images/dholera-news-3dec2026-airport-navagam-cover.jpg',
    fig3: 'https://res.cloudinary.com/dhf36t4vw/image/upload/v1796965215/dholera/images/dholera-news-11dec2026-registry-handover-fig3.jpg'
  };
  for (const img of images) {
    if (!fs.existsSync(img.filePath)) throw new Error(`File does not exist: ${img.filePath}`);
    const res = await cloudinary.uploader.upload(img.filePath, {
      folder: 'dholera/images',
      public_id: img.publicId,
      overwrite: true,
      resource_type: 'image'
    });
    console.log(`[Dec19 Cloudinary] ${img.key}: ${res.secure_url}`);
    results[img.key] = res.secure_url;
  }
  fs.writeFileSync(path.join(__dirname, 'uploaded_dec19_image_urls.json'), JSON.stringify(results, null, 2));
}

uploadAll().catch(err => { console.error(err); process.exit(1); });
