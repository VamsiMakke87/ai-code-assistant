const redis = require('redis');

class SessionService {
  constructor() {
    this.client = null;
    this.isConnected = false;
    this.initRedis();
  }

  async initRedis() {
    try {
      if (process.env.REDIS_URL) {
        this.client = redis.createClient({
          url: process.env.REDIS_URL
        });

        this.client.on('error', (err) => {
          console.error('Redis Client Error:', err);
          this.isConnected = false;
        });

        this.client.on('connect', () => {
          console.log('Redis connected successfully');
          this.isConnected = true;
        });

        await this.client.connect();
      } else {
        console.warn('Redis URL not provided. Running without session persistence.');
      }
    } catch (error) {
      console.error('Failed to initialize Redis:', error);
      this.isConnected = false;
    }
  }

  async getContext(sessionId) {
    if (!this.isConnected || !sessionId) {
      return [];
    }

    try {
      const data = await this.client.get(`session:${sessionId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error retrieving session context:', error);
      return [];
    }
  }

  async saveContext(sessionId, newContext) {
    if (!this.isConnected || !sessionId) {
      return;
    }

    try {
      const existingContext = await this.getContext(sessionId);
      const updatedContext = [...existingContext, newContext].slice(-10);

      await this.client.setEx(
        `session:${sessionId}`,
        3600,
        JSON.stringify(updatedContext)
      );
    } catch (error) {
      console.error('Error saving session context:', error);
    }
  }

  async clearContext(sessionId) {
    if (!this.isConnected || !sessionId) {
      return;
    }

    try {
      await this.client.del(`session:${sessionId}`);
    } catch (error) {
      console.error('Error clearing session context:', error);
    }
  }
}

module.exports = SessionService;
