const request = require('supertest');
const app = require('../app');

describe('App', () => {
  describe('GET /', () => {
    it('should return 200 and render dashboard', async () => {
      const response = await request(app).get('/');
      
      expect(response.status).toBe(200);
    });
  });

  describe('GET /search', () => {
    it('should return 200 and render search results', async () => {
      const response = await request(app).get('/search?q=test');
      
      expect(response.status).toBe(200);
    });
  });

  describe('404 handler', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app).get('/non-existent-route');
      
      expect(response.status).toBe(404);
    });
  });
});
