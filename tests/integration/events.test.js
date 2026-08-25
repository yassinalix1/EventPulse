process.env.JWT_SECRET = 'test_secret';
process.env.NODE_ENV = 'test';

const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;
let app;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongoServer.getUri();
  await mongoose.connect(process.env.MONGO_URI);

  // app.js is required after MONGO_URI is set, and require.main !== module
  // here, so it exports the Express app without calling start()/listen().
  app = require('../../app');
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('GET /api/events', () => {
  test('returns 200 and an array of events', async () => {
    const res = await request(app).get('/api/events');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});

describe('POST /api/events', () => {
  test('rejects an unauthenticated request with 401', async () => {
    const res = await request(app).post('/api/events').send({
      title: 'Test Event',
      description: 'A test event',
      category: new mongoose.Types.ObjectId().toString(),
      date: '2026-12-01',
      city: 'Cairo',
      venue: 'Test Venue',
      capacity: 10,
    });

    expect(res.status).toBe(401);
  });

  test('rejects invalid payload (with auth) with 422', async () => {
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      { userId: new mongoose.Types.ObjectId().toString(), role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    const res = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: '' }); // missing required fields

    expect(res.status).toBe(422);
  });
});
