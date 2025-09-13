const request = require('supertest');
const app = require('./app');

beforeEach(async () => {
  await request(app).delete('/convidados/__reset/all');
});

test('GET /convidados retorna array e 200', async () => {
  const res = await request(app).get('/convidados');
  expect(res.status).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBeGreaterThan(0);
});

test('POST /convidados válido retorna 201', async () => {
  const res = await request(app).post('/convidados').send({ nome: 'João Silva', jogo: 'cs' });
  expect(res.status).toBe(201);
  expect(res.body).toHaveProperty('id');
  expect(res.body.nome).toBe('João Silva');
  expect(res.body.jogo).toBe('cs');
});

test('PUT /convidados/:id atualiza convidado existente', async () => {
  const create = await request(app).post('/convidados').send({ nome: 'Carlos', jogo: 'lol' });
  const id = create.body.id;

  const res = await request(app).put(`/convidados/${id}`).send({ nome: 'Carlos Atualizado', jogo: 'dota' });
  expect(res.status).toBe(200);
  expect(res.body.nome).toBe('Carlos Atualizado');
  expect(res.body.jogo).toBe('dota');
});

test('DELETE /convidados/:id remove convidado existente', async () => {
  const create = await request(app).post('/convidados').send({ nome: 'Apagar', jogo: 'cs' });
  const id = create.body.id;

  const del = await request(app).delete(`/convidados/${id}`);
  expect(del.status).toBe(200);

  const list = await request(app).get('/convidados');
  expect(list.body.some(c => c.id === id)).toBe(false);
});
