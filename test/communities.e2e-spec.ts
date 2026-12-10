import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('CommunitiesController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /api/communities creates a community (201)', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Umoja Residents',
        description: 'Umoja estate community',
        type: 'public',
      })
      .expect(201);

    expect(res.body).toMatchObject({
      name: 'Umoja Residents',
      description: 'Umoja estate community',
      type: 'public',
    });
    expect(res.body.id).toBeDefined();
  });

  it('GET /api/communities returns communities and supports ?search=', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Umoja Residents',
        description: 'Umoja estate community',
        type: 'public',
      })
      .expect(201);

    const allRes = await request(app.getHttpServer())
      .get('/api/communities')
      .expect(200);
    expect(Array.isArray(allRes.body)).toBe(true);

    const searchRes = await request(app.getHttpServer())
      .get('/api/communities')
      .query({ search: 'umoja' })
      .expect(200);
    expect(searchRes.body.some((c: { name: string }) => c.name === 'Umoja Residents')).toBe(true);
  });

  it('GET /api/communities/:id returns 200 for existing ID and 404 for unknown ID', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Builders Hub',
        description: 'Engineering discussions',
        type: 'public',
      })
      .expect(201);

    const found = await request(app.getHttpServer())
      .get(`/api/communities/${created.body.id}`)
      .expect(200);
    expect(found.body.id).toBe(created.body.id);

    await request(app.getHttpServer())
      .get('/api/communities/does-not-exist')
      .expect(404);
  });
});
