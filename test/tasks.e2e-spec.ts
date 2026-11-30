import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { randomUUID } from 'crypto';
import { AppModule } from '../src/app.module';
import { describe, beforeAll, beforeEach, jest, it, expect, afterAll} from '@jest/globals';
import { PrismaService } from 'src/prisma/prisma.service';

describe('Tasks (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  const email = `e2e-${randomUUID()}@example.com`;
  const password = 'password123';
  let createTaskId: string;
  let accessToken: string; 

  // TODO setup (Bagian C): ketik beforeAll dan afterAll dari TP-4 di sini,
  // dengan isian (a) dan (b) sesuai jawaban TP Anda.
  beforeAll(async () => {
      const modulRef = await Test.createTestingModule({
        imports: [AppModule],
      }).compile();
      app = modulRef.createNestApplication();
      app.useGlobalPipes(
        new ValidationPipe({whitelist: true, transform: true}),
      );
      await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // TODO tes 401 (Bagian C): ganti baris it.todo di bawah ini dengan tes 401 dari Jurnal.
  it('GET /tasks tanpa token menghasilkan 401', async () => {
    await request(app.getHttpServer()).get('/tasks').expect(401);
  });
  // TODO alur lengkap (Bagian C): ganti baris it.todo di bawah ini dengan tes alur lengkap dari Jurnal.
  it('register lalu GET /tasks mengembalikan array', async () => {
    const token = await request(app.getHttpServer())
      .post('/auth/register')
      .send({email, password})
      .expect(409);

    accessToken = token.body.accessToken;
    expect(accessToken).toEqual(expect.any(String));

    const task = await request(app.getHttpServer())
      .get('/task')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(201);

    expect(Array.isArray(task.body)).toBe(true);
  });
});
