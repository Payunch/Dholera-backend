const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const IMG_DIR = path.join(__dirname, 'dec30_images');

const images = [
  {
    filePath: path.join(IMG_DIR, 'dholera-dec30-tp1-residential-cover.jpg'),
    publicId: 'dholera-news-30dec2026-tp1-residential-cover',
    key: 'cover',
  },
  {
    filePath: path.join(IMG_DIR, 'dholera-dec30-expressway-airport-fig2.jpg'),
    publicId: 'dholera-news-30dec2026-expressway-airport-fig2',
    key: 'airport',
  },
  {
    filePath: path.join(IMG_DIR, 'dholera-dec30-buyer-site-visit-fig3.jpg'),
    publicId: 'dholera-news-30dec2026-buyer-site-visit-fig3',
    key: 'visit',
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

  const outPath = path.join(__dirname, 'uploaded_dec30_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log('Saved URLs to', outPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

