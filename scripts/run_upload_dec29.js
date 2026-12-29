const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const ARTIFACT_DIR = 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392';

const images = [
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_air_cargo_terminal_aerial_1798515196361.jpg'),
    publicId: 'dholera-news-29dec2026-air-cargo-cover',
    key: 'cover',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_business_hotel_1798515194274.jpg'),
    publicId: 'dholera-news-29dec2026-business-hotel-fig2',
    key: 'hotel',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'gujarat_property_advisor_couple_1798515130220.jpg'),
    publicId: 'dholera-news-29dec2026-title-handover-fig3',
    key: 'handover',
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

  const outPath = path.join(__dirname, 'uploaded_dec29_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log('Saved URLs to', outPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
