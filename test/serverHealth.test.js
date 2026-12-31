const assert = require('assert');

describe('BI Server Health Proxy (/api/bi/server-health)', () => {
  let server;
  let baseUrl;
  let adminToken;
  const origFetch = global.fetch;

  before((done) => {
    process.env.NODE_ENV = 'test';
    process.env.DATABASE_URL = ':memory:';
    process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-jwt-secret';
    const app = require('../index');
    const { issueAdminTokens } = require('../services/adminSecurity');
    adminToken = issueAdminTokens({ id: 1, username: 'admin', role: 'admin' }).accessToken;
    server = app.listen(0, () => {
      baseUrl = `http://127.0.0.1:${server.address().port}`;
      done();
    });
  });

  after((done) => {
    global.fetch = origFetch;
    server.close(done);
  });

  it('rejects unauthenticated requests with 401/403', async () => {
    const resp = await origFetch(`${baseUrl}/api/bi/server-health`);
    assert.ok(resp.status === 401 || resp.status === 403);
  });

  it('proxies Jarvis watchdog status for authenticated admin', async () => {
    global.fetch = async (url, opts) => {
      if (String(url).includes('/api/watchdog/status')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({ status: 'ok', disk_percent: 48.5, ram_percent: 31.2 }),
        };
      }
      return origFetch(url, opts);
    };

    const resp = await origFetch(`${baseUrl}/api/bi/server-health`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.strictEqual(resp.status, 200);
    const body = await resp.json();
    assert.strictEqual(body.status, 'ok');
    assert.strictEqual(body.server.disk_percent, 48.5);
  });
});
