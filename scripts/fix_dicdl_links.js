const { Update, sequelize } = require('../models');

async function fixDicdlLinks() {
  try {
    await sequelize.authenticate();
    console.log('[DB] Connected.');

    const updates = await Update.findAll();
    const regex = /https?:\/\/dicdl\.gujarat\.gov\.in\/?/gi;
    let updatedCount = 0;

    for (const post of updates) {
      const next = {};
      if (typeof post.content === 'string' && post.content.toLowerCase().includes('dicdl.gujarat.gov.in')) {
        next.content = post.content.replace(regex, 'https://dholera.gujarat.gov.in');
      }
      if (typeof post.content_gu === 'string' && post.content_gu.toLowerCase().includes('dicdl.gujarat.gov.in')) {
        next.content_gu = post.content_gu.replace(regex, 'https://dholera.gujarat.gov.in');
      }
      if (typeof post.content_hi === 'string' && post.content_hi.toLowerCase().includes('dicdl.gujarat.gov.in')) {
        next.content_hi = post.content_hi.replace(regex, 'https://dholera.gujarat.gov.in');
      }

      if (Object.keys(next).length > 0) {
        await post.update(next);
        updatedCount++;
        console.log(`[✓] Fixed DICDL link(s) on Update ID ${post.id} (${post.slug || post.title})`);
      }
    }

    console.log(`\n[COMPLETE] Updated ${updatedCount} blog row(s) to https://dholera.gujarat.gov.in`);
  } catch (err) {
    console.error('[ERROR]', err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

fixDicdlLinks();
