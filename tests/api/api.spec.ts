import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API Tests', () => {
  test('GET /posts - should return list of posts', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('GET /posts/1 - should return a single post with correct fields', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('id', 1);
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('body');
    expect(body).toHaveProperty('userId');
  });

  test('POST /posts - should create a new post and return 201', async ({ request }) => {
    const newPost = {
      title: 'Test Post Title',
      body: 'Test post body content',
      userId: 1,
    };

    const response = await request.post(`${BASE_URL}/posts`, { data: newPost });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(newPost.title);
    expect(body.userId).toBe(newPost.userId);
  });

  test('GET /posts/999 - should return 404 for non-existent post', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/999`);
    expect(response.status()).toBe(404);
  });

  test('GET /posts?userId=1 - should only return posts from user 1', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts?userId=1`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    for (const post of body) {
      expect(post.userId).toBe(1);
    }
  });

  test('GET /users/1 - should return user with expected structure', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/users/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('name');
    expect(body).toHaveProperty('email');
    expect(body).toHaveProperty('address');
  });
});
