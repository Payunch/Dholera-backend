const { expect } = require('chai');
const {
  app,
  request,
  models,
  resetDb,
  signupUser,
} = require('./helpers/testApp');
const { publishNextExclusiveMorning } = require('../services/exclusiveScheduleService');

describe('Profile Avatar, Web Push Subscription & 8 AM Exclusive Notification', function () {
  this.timeout(15000);

  let userToken;

  beforeEach(async () => {
    await resetDb();
    const u = await signupUser({
      name: 'Investor Profile',
      phone: '9876500444',
      email: 'profile@example.com',
    });
    userToken = u.res.body.token;
  });

  it('rejects unauthenticated avatar upload and non-image files', async () => {
    const anonRes = await request(app).post('/api/user-auth/avatar');
    expect(anonRes.status).to.equal(401);

    const badMimeRes = await request(app)
      .post('/api/user-auth/avatar')
      .set('Authorization', `Bearer ${userToken}`)
      .attach('avatar', Buffer.from('not an image'), {
        filename: 'test.txt',
        contentType: 'text/plain',
      });
    expect(badMimeRes.status).to.equal(400);
  });

  it('uploads a valid PNG avatar, stores avatar_url, and returns it from /me', async () => {
    const tinyPng = Buffer.from(
      '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082',
      'hex'
    );

    const uploadRes = await request(app)
      .post('/api/user-auth/avatar')
      .set('Authorization', `Bearer ${userToken}`)
      .attach('avatar', tinyPng, {
        filename: 'avatar.png',
        contentType: 'image/png',
      });

    expect(uploadRes.status).to.equal(200);
    expect(uploadRes.body.success).to.equal(true);
    expect(uploadRes.body.avatar_url).to.be.a('string').and.not.empty;

    const meRes = await request(app)
      .get('/api/user-auth/me')
      .set('Authorization', `Bearer ${userToken}`);
    expect(meRes.status).to.equal(200);
    expect(meRes.body.user.avatar_url).to.equal(uploadRes.body.avatar_url);
  });

  it('updates name, email, and rejects invalid avatar_url on /profile', async () => {
    const badRes = await request(app)
      .put('/api/user-auth/profile')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        name: 'Updated Investor',
        email: 'updated@example.com',
        avatar_url: 'javascript:alert(1)',
      });
    expect(badRes.status).to.equal(400);

    const okRes = await request(app)
      .put('/api/user-auth/profile')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        name: 'Updated Investor',
        email: 'updated@example.com',
      });
    expect(okRes.status).to.equal(200);
    expect(okRes.body.user.name).to.equal('Updated Investor');
    expect(okRes.body.user.email).to.equal('updated@example.com');
  });

  it('validates and accepts Chrome web-push subscription tokens', async () => {
    const badRes = await request(app)
      .post('/api/preferences/web-push/subscribe')
      .send({ fcmToken: 'short' });
    expect(badRes.status).to.equal(400);

    const anonRes = await request(app)
      .post('/api/preferences/web-push/subscribe')
      .send({ fcmToken: 'chrome-web-push-token-1234567890abcdef' });
    expect(anonRes.status).to.equal(200);
    expect(anonRes.body.success).to.equal(true);
    expect(anonRes.body.linkedUser).to.equal(false);

    const authRes = await request(app)
      .post('/api/preferences/web-push/subscribe')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ fcmToken: 'chrome-web-push-token-auth-1234567890abcdef' });
    expect(authRes.status).to.equal(200);
    expect(authRes.body.success).to.equal(true);
    expect(authRes.body.linkedUser).to.equal(true);
  });

  it('publishes next 8 AM exclusive briefing with slug & url metadata', async () => {
    const published = await publishNextExclusiveMorning();
    expect(published).to.be.an('object');
    expect(published.published).to.equal(true);
    expect(published.isExclusive).to.equal(true);
    expect(published.slug).to.be.a('string').and.not.empty;
  });
});
