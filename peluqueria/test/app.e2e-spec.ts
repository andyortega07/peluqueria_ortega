import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('valida los DTO de roles, usuarios y servicios', async () => {
    await request(app.getHttpServer()).get('/roles').expect(200);

    await request(app.getHttpServer())
      .post('/roles')
      .send({ name: '   ' })
      .expect(400);

    await request(app.getHttpServer())
      .post('/users')
      .send({
        firstName: '   ',
        lastName: 'Ortega',
        email: 'validacion@example.com',
        password: 'Clave1234',
      })
      .expect(400);

    await request(app.getHttpServer())
      .post('/services')
      .send({ name: '   ', durationMinutes: 30, price: '10.00' })
      .expect(400);
  });

  afterEach(async () => {
    await app.close();
  });
});
