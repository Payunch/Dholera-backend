const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const images = [
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_boutique_hotel_eco_resort_1796583469325.jpg',
    publicId: 'dholera-news-7dec2026-hospitality-cover',
    key: 'cover'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\dholera_sir_coastal_buffer_aerial_jpg_1796583471176.jpg',
    publicId: 'dholera-news-7dec2026-crz-buffer-fig2',
    key: 'fig2'
  },
  {
    filePath: 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392\\nri_couple_legal_advisor_gujarat_office_1796583472427.jpg',
    publicId: 'dholera-news-7dec2026-nri-rera-fig3',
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

  const outPath = path.join(__dirname, 'uploaded_dec7_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log(`Saved URLs to ${outPath}`);
  console.log(JSON.stringify(results, null, 2));
}

uploadAll().catch(err => {
  console.error(err);
  process.exit(1);
});
