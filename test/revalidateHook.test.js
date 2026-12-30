const { expect } = require('chai');
const {
  models,
  resetDb,
  waitForAsync,
} = require('./helpers/testApp');

const {
  triggerFrontendRevalidate,
  resolveRevalidateUrl,
} = require('../services/revalidateService');

function loadWithMockedRevalidate(moduleRelPath, spyFn) {
  const revalidatePath = require.resolve('../services/revalidateService');
  const targetPath = require.resolve(moduleRelPath);

  const origRevalidateModule = require.cache[revalidatePath];
  const origTargetModule = require.cache[targetPath];

  require.cache[revalidatePath] = {
    id: revalidatePath,
    filename: revalidatePath,
    loaded: true,
    exports: {
      triggerFrontendRevalidate: spyFn,
      resolveRevalidateUrl,
    },
  };
  delete require.cache[targetPath];

  const loaded = require(targetPath);

  const restore = () => {
    if (origRevalidateModule) {
      require.cache[revalidatePath] = origRevalidateModule;
    } else {
      delete require.cache[revalidatePath];
    }
    if (origTargetModule) {
      require.cache[targetPath] = origTargetModule;
    } else {
      delete require.cache[targetPath];
    }
  };

  return { loaded, restore };
}

function makeMockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

describe('On-Demand Frontend Revalidate Service & Publish Hooks', function () {
  this.timeout(15000);

  const savedEnv = {};

  beforeEach(() => {
    for (const key of ['NODE_ENV', 'REVALIDATE_SECRET', 'FRONTEND_URL', 'FRONTEND_REVALIDATE_URL']) {
      savedEnv[key] = process.env[key];
    }
  });

  afterEach(() => {
    for (const [key, val] of Object.entries(savedEnv)) {
      if (val === undefined) delete process.env[key];
      else process.env[key] = val;
    }
  });

  describe('resolveRevalidateUrl()', () => {
    const cases = [
      {
        name: 'defaults to https://www.dholeraplatform.com/api/revalidate when env vars unset',
        env: { FRONTEND_URL: undefined, FRONTEND_REVALIDATE_URL: undefined },
        expected: 'https://www.dholeraplatform.com/api/revalidate',
      },
      {
        name: 'normalizes apex https://dholeraplatform.com to www origin',
        env: { FRONTEND_URL: 'https://dholeraplatform.com', FRONTEND_REVALIDATE_URL: undefined },
        expected: 'https://www.dholeraplatform.com/api/revalidate',
      },
      {
        name: 'normalizes apex http://dholeraplatform.com/ with trailing slash to www origin',
        env: { FRONTEND_URL: 'http://dholeraplatform.com/', FRONTEND_REVALIDATE_URL: undefined },
        expected: 'https://www.dholeraplatform.com/api/revalidate',
      },
      {
        name: 'preserves www origin and avoids duplicate /api/revalidate suffix',
        env: { FRONTEND_URL: 'https://www.dholeraplatform.com/api/revalidate/', FRONTEND_REVALIDATE_URL: undefined },
        expected: 'https://www.dholeraplatform.com/api/revalidate',
      },
      {
        name: 'prefers explicit FRONTEND_REVALIDATE_URL over FRONTEND_URL',
        env: {
          FRONTEND_URL: 'https://dholeraplatform.com',
          FRONTEND_REVALIDATE_URL: 'https://preview.dholeraplatform.com/api/revalidate/',
        },
        expected: 'https://preview.dholeraplatform.com/api/revalidate',
      },
      {
        name: 'normalizes apex FRONTEND_URL with path (e.g. https://dholeraplatform.com/blogs) to www origin /api/revalidate',
        env: { FRONTEND_URL: 'https://dholeraplatform.com/blogs', FRONTEND_REVALIDATE_URL: undefined },
        expected: 'https://www.dholeraplatform.com/api/revalidate',
      },
      {
        name: 'upgrades http://www.dholeraplatform.com/ to https://www.dholeraplatform.com/api/revalidate to avoid 308 POST redirect',
        env: { FRONTEND_URL: 'http://www.dholeraplatform.com/', FRONTEND_REVALIDATE_URL: undefined },
        expected: 'https://www.dholeraplatform.com/api/revalidate',
      },
    ];

    for (const tc of cases) {
      it(tc.name, () => {
        for (const [k, v] of Object.entries(tc.env)) {
          if (v === undefined) delete process.env[k];
          else process.env[k] = v;
        }
        expect(resolveRevalidateUrl()).to.equal(tc.expected);
      });
    }
  });

  describe('triggerFrontendRevalidate()', () => {
    it('skips in NODE_ENV=test unless forceInTest is true', async () => {
      process.env.NODE_ENV = 'test';
      process.env.REVALIDATE_SECRET = 'top-secret-value';

      let called = false;
      const result = await triggerFrontendRevalidate(
        { slug: 'tp1-rates', id: 10 },
        {
          httpPost: async () => {
            called = true;
            return { status: 200 };
          },
        }
      );

      expect(called).to.equal(false);
      expect(result).to.deep.equal({ skipped: true, reason: 'test_env' });
    });

    it('skips gracefully when REVALIDATE_SECRET is unset or blank', async () => {
      process.env.NODE_ENV = 'test';
      delete process.env.REVALIDATE_SECRET;

      let called = false;
      const result = await triggerFrontendRevalidate(
        { slug: 'tp1-rates', id: 10 },
        {
          forceInTest: true,
          httpPost: async () => {
            called = true;
            return { status: 200 };
          },
        }
      );

      expect(called).to.equal(false);
      expect(result).to.deep.equal({ skipped: true, reason: 'missing_secret' });
    });

    it('sends POST with x-revalidate-secret header, payload, and 5s timeout', async () => {
      process.env.NODE_ENV = 'test';
      process.env.REVALIDATE_SECRET = 'super-secret-token';
      process.env.FRONTEND_URL = 'https://dholeraplatform.com';
      delete process.env.FRONTEND_REVALIDATE_URL;

      const captured = [];
      const result = await triggerFrontendRevalidate(
        { slug: 'dholera-tp1-guide', id: 311, paths: ['/blogs'], tags: ['updates'] },
        {
          forceInTest: true,
          httpPost: async (url, payload, config) => {
            captured.push({ url, payload, config });
            return { status: 200, data: { ok: true } };
          },
        }
      );

      expect(result).to.deep.equal({ ok: true, status: 200, data: { ok: true } });
      expect(captured).to.have.lengthOf(1);
      expect(captured[0].url).to.equal('https://www.dholeraplatform.com/api/revalidate');
      expect(captured[0].payload).to.deep.equal({
        slug: 'dholera-tp1-guide',
        id: 311,
        paths: ['/blogs'],
        tags: ['updates'],
      });
      expect(captured[0].config.headers['x-revalidate-secret']).to.equal('super-secret-token');
      expect(captured[0].config.headers['Content-Type']).to.equal('application/json');
      expect(captured[0].config.timeout).to.equal(5000);
    });

    it('catches network timeouts and HTTP 500 errors non-fatally without throwing', async () => {
      process.env.NODE_ENV = 'test';
      process.env.REVALIDATE_SECRET = 'super-secret-token';

      const timeoutRes = await triggerFrontendRevalidate(
        { slug: 'timeout-case', id: 1 },
        {
          forceInTest: true,
          httpPost: async () => {
            const err = new Error('timeout of 5000ms exceeded');
            err.code = 'ECONNABORTED';
            throw err;
          },
        }
      );
      expect(timeoutRes.ok).to.equal(false);
      expect(timeoutRes.error).to.include('timeout');

      const serverErrRes = await triggerFrontendRevalidate(
        { slug: '500-case', id: 2 },
        {
          forceInTest: true,
          httpPost: async () => {
            throw new Error('Request failed with status code 500');
          },
        }
      );
      expect(serverErrRes.ok).to.equal(false);
      expect(serverErrRes.error).to.include('500');
    });
  });

  describe('Controller & Scheduler Hook Integration', () => {
    beforeEach(async () => {
      await resetDb();
    });

    afterEach(async () => {
      await waitForAsync(40);
    });

    it('updatesController triggers revalidate on published create, publish, unpublish (wasPublished -> !isNowPublished), and published delete, but skips drafts', async () => {
      const calls = [];
      const spy = async (payload) => {
        calls.push(payload);
        return { ok: true };
      };
      const { loaded: controller, restore } = loadWithMockedRevalidate(
        '../controllers/updatesController',
        spy
      );

      try {
        // 1. Create draft -> should NOT trigger revalidate
        const draftReq = {
          body: {
            title: 'Draft TP4 Note',
            content: '<p>Draft content</p>',
            title_hi: 'ड्राफ्ट',
            title_gu: 'ડ્રાફ્ટ',
            published: false,
            slug: 'draft-tp4-note',
          },
        };
        const draftRes = makeMockRes();
        await controller.createUpdate(draftReq, draftRes);
        expect(draftRes.statusCode).to.equal(201);
        expect(calls).to.have.lengthOf(0);
        const draftId = draftRes.body.id;

        // 2. Delete draft -> should NOT trigger revalidate
        const delDraftRes = makeMockRes();
        await controller.deleteUpdate({ params: { id: draftId } }, delDraftRes);
        expect(delDraftRes.statusCode).to.equal(200);
        expect(calls).to.have.lengthOf(0);

        // 3. Create published post -> triggers revalidate
        const pubReq = {
          body: {
            title: 'Live TP2 Guide',
            content: '<p>Published content</p>',
            title_hi: 'लाइव',
            title_gu: 'લાઇવ',
            published: true,
            slug: 'live-tp2-guide',
          },
        };
        const pubRes = makeMockRes();
        await controller.createUpdate(pubReq, pubRes);
        expect(pubRes.statusCode).to.equal(201);
        expect(calls).to.have.lengthOf(1);
        expect(calls[0]).to.deep.equal({ slug: 'live-tp2-guide', id: pubRes.body.id });

        // 4. Unpublish previously published post (wasPublished -> !isNowPublished) -> triggers revalidate to evict cache
        const unpubReq = {
          params: { id: pubRes.body.id },
          body: {
            published: false,
            title_hi: 'लाइव',
            title_gu: 'લાઇવ',
          },
        };
        const unpubRes = makeMockRes();
        await controller.updateUpdate(unpubReq, unpubRes);
        expect(unpubRes.statusCode).to.equal(200);
        expect(calls).to.have.lengthOf(2);
        expect(calls[1]).to.deep.equal({ slug: 'live-tp2-guide', id: pubRes.body.id });

        // 5. Draft -> Draft update does NOT trigger revalidate
        const draftEditRes = makeMockRes();
        await controller.updateUpdate(
          {
            params: { id: pubRes.body.id },
            body: { title: 'Still Draft TP2 Guide', published: false, title_hi: 'लाइव', title_gu: 'લાઇવ' },
          },
          draftEditRes
        );
        expect(draftEditRes.statusCode).to.equal(200);
        expect(calls).to.have.lengthOf(2);

        // 6. Re-publish (Draft -> Published) -> triggers revalidate
        const repubRes = makeMockRes();
        await controller.updateUpdate(
          {
            params: { id: pubRes.body.id },
            body: { published: true, title_hi: 'लाइव', title_gu: 'લાઇવ' },
          },
          repubRes
        );
        expect(repubRes.statusCode).to.equal(200);
        expect(calls).to.have.lengthOf(3);

        // 7. Delete published post -> triggers revalidate
        const delPubRes = makeMockRes();
        await controller.deleteUpdate({ params: { id: pubRes.body.id } }, delPubRes);
        expect(delPubRes.statusCode).to.equal(200);
        expect(calls).to.have.lengthOf(4);
        expect(calls[3]).to.deep.equal({ slug: 'live-tp2-guide', id: pubRes.body.id });
      } finally {
        restore();
      }
    });

    it('updatesController.updateUpdate includes previous slug paths when renaming an already-published post slug', async () => {
      const calls = [];
      const spy = async (payload) => {
        calls.push(payload);
        return { ok: true };
      };
      const { loaded: controller, restore } = loadWithMockedRevalidate(
        '../controllers/updatesController',
        spy
      );

      try {
        const pubRes = makeMockRes();
        await controller.createUpdate(
          {
            body: {
              title: 'Original TP1 Guide',
              content: '<p>Published content</p>',
              title_hi: 'मूल',
              title_gu: 'મૂળ',
              published: true,
              slug: 'original-tp1-guide',
            },
          },
          pubRes
        );
        expect(pubRes.statusCode).to.equal(201);
        calls.length = 0;

        const renameRes = makeMockRes();
        await controller.updateUpdate(
          {
            params: { id: pubRes.body.id },
            body: {
              slug: 'renamed-tp1-guide',
              title_hi: 'मूल',
              title_gu: 'મૂળ',
            },
          },
          renameRes
        );
        expect(renameRes.statusCode).to.equal(200);
        expect(calls).to.have.lengthOf(1);
        expect(calls[0].slug).to.equal('renamed-tp1-guide');
        expect(calls[0].paths).to.include('/blogs/original-tp1-guide');
        expect(calls[0].paths).to.include('/hi/blogs/original-tp1-guide');
        expect(calls[0].paths).to.include('/gu/blogs/original-tp1-guide');
      } finally {
        restore();
      }
    });

    it('exclusiveScheduleService invokes triggerFrontendRevalidate when publishing next exclusive morning post', async () => {
      const calls = [];
      const spy = async (payload) => {
        calls.push(payload);
        return { ok: true };
      };
      const { loaded: exclusiveSvc, restore } = loadWithMockedRevalidate(
        '../services/exclusiveScheduleService',
        spy
      );

      try {
        const queued = await models.Update.create({
          title: 'Day 2 Exclusive Dholera Note',
          slug: 'day-2-exclusive-dholera-note',
          content: '<p>Exclusive content</p>',
          category: 'Investment',
          published: false,
          isApproved: true,
          isExclusive: true,
          tags: 'exclusive_day_2',
          lang: 'en',
        });

        const published = await exclusiveSvc.publishNextExclusiveMorning();
        expect(published).to.not.equal(null);
        expect(published.id).to.equal(queued.id);
        expect(published.published).to.equal(true);
        expect(calls.some((c) => c.id === queued.id && c.slug === 'day-2-exclusive-dholera-note')).to.equal(true);
      } finally {
        restore();
      }
    });
  });
});
