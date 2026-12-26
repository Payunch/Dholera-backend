const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { cloudinary } = require('../services/cloudinary');

const ARTIFACT_DIR = 'C:\\Users\\solan\\.gemini\\antigravity\\brain\\61fd9dcb-8c9d-49e0-b4ec-990faee57392';

const images = [
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_solar_substation_aerial_1798254659398.jpg'),
    publicId: 'dholera-news-24dec2026-solar-substation-cover',
    key: 'dec24_cover',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_water_treatment_utility_corridor_1798254653322.jpg'),
    publicId: 'dholera-news-24dec2026-water-utility-fig2',
    key: 'dec24_wtp',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_sir_tp1_plotted_layout_1798254655453.jpg'),
    publicId: 'dholera-news-24dec2026-tp1-layout-fig3',
    key: 'dec24_tp1',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_expressway_golden_hour_1798254666156.jpg'),
    publicId: 'dholera-news-25dec2026-expressway-cover',
    key: 'dec25_cover',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_executive_residential_complex_1798254656300.jpg'),
    publicId: 'dholera-news-25dec2026-coliving-fig2',
    key: 'dec25_coliving',
  },
  {
    filePath: path.join(ARTIFACT_DIR, 'dholera_commercial_plaza_6lane_boulevard_1798254790853.jpg'),
    publicId: 'dholera-news-25dec2026-commercial-plaza-fig3',
    key: 'dec25_commercial',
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

  const outPath = path.join(__dirname, 'uploaded_dec24_dec25_image_urls.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log('Saved URLs to', outPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
