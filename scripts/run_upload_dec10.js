const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const images = [
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_villa_community_1796895875493.jpg',
    publicId: 'dholera-news-10dec2026-villa-community-cover',
    key: 'cover'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\gujarat_semiconductor_campus_1796895878212.jpg',
    publicId: 'dholera-news-10dec2026-knowledge-hub-fig2',
    key: 'fig2'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\gujarat_tp_boundary_drone_1796895874210.jpg',
    publicId: 'dholera-news-10dec2026-tp-vs-raw-land-fig3',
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

  const outPath = path.join(__dirname, 'uploaded_dec10_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log(`Saved URLs to ${outPath}`);
  console.log(JSON.stringify(results, null, 2));
}

uploadAll().catch(err => {
  console.error(err);
  process.exit(1);
});
