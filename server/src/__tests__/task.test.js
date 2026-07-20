import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import { toDo } from '../model/toDoModel.js';

describe('POST /task', () => {
  it('creates a task with valid data', async () => {
    const response = await request(app)
      .post('/task')
      .send({ title: 'Buy milk', priority: 5 });

    expect(response.status).toBe(201);
    expect(response.body.data.result.title).toBe('Buy milk');
    expect(response.body.data.result.priority).toBe(5);
    expect(response.body.data.result.done).toBe(false);
  });

  it('rejects a request with missing fields', async () => {
    const response = await request(app)
      .post('/task')
      .send({});

    expect(response.status).toBe(400);
  });

  it('rejects a priority outside 1-10 range', async () => {
    const response = await request(app)
      .post('/task')
      .send({ title: 'Bad priority', priority: 15 });

    expect(response.status).toBe(400);
  });
});

describe('GET /task', () => {
  it('returns all tasks', async () => {
    await toDo.create({ title: 'Task A', priority: 3 });
    await toDo.create({ title: 'Task B', priority: 8 });

    const response = await request(app).get('/task');

    expect(response.status).toBe(200);
    expect(response.body.total).toBe(2);
  });

  it('filters by search', async () => {
    await toDo.create({ title: 'Buy milk', priority: 3 });
    await toDo.create({ title: 'Clean house', priority: 8 });

    const response = await request(app).get('/task?search=milk');

    expect(response.body.total).toBe(1);
    expect(response.body.data[0].title).toBe('Buy milk');
  });

  it('filters by status', async () => {
    await toDo.create({ title: 'Done task', priority: 3, done: true });
    await toDo.create({ title: 'Undone task', priority: 8, done: false });

    const response = await request(app).get('/task?status=done');

    expect(response.body.total).toBe(1);
    expect(response.body.data[0].done).toBe(true);
  });
});

describe('PATCH /task/:id', () => {
  it('updates an existing task', async () => {
    const task = await toDo.create({ title: 'To be done', priority: 4 });

    const response = await request(app)
      .patch(`/task/${task._id}`)
      .send({ done: true });

    expect(response.status).toBe(200);
    expect(response.body.data.done).toBe(true);
  });

  it('returns 404 for a non-existent id', async () => {
    const fakeId = '507f1f77bcf86cd799439011';

    const response = await request(app)
      .patch(`/task/${fakeId}`)
      .send({ done: true });

    expect(response.status).toBe(404);
  });
});

describe('DELETE /task/:id', () => {
  it('deletes an existing task', async () => {
    const task = await toDo.create({ title: 'To be deleted', priority: 4 });

    const response = await request(app).delete(`/task/${task._id}`);

    expect(response.status).toBe(200);

    const check = await toDo.findById(task._id);
    expect(check).toBeNull();
  });

  it('returns 404 for a non-existent id', async () => {
    const fakeId = '507f1f77bcf86cd799439011';

    const response = await request(app).delete(`/task/${fakeId}`);

    expect(response.status).toBe(404);
  });
});