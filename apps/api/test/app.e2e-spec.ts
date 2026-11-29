import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('GET /salud responde 200 con estado ok', () => {
    return request(app.getHttpServer())
      .get('/salud')
      .expect(200)
      .expect((res) => {
        expect(res.body.estado).toBe('ok');
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
