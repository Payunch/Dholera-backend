const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const images = [
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_urban_corridor_1797497626837.jpg',
    publicId: 'dholera-news-dec14-18-2026-smart-corridor-cover',
    key: 'cover'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\indian_tax_advisor_investor_meeting_1797497627060.jpg',
    publicId: 'dholera-news-dec14-18-2026-tax-repatriation-fig2',
    key: 'fig2'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_contemporary_home_1797497624551.jpg',
    publicId: 'dholera-news-dec14-18-2026-tp1-residence-fig3',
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

  const outPath = path.join(__dirname, 'uploaded_dec18_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log(`Saved URLs to ${outPath}`);
  console.log(JSON.stringify(results, null, 2));
}

uploadAll().catch(err => {
  console.error(err);
  process.exit(1);
});
