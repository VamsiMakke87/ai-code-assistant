import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  static async generateCode(prompt, language, sessionId) {
    try {
      const response = await axios.post(`${API_BASE_URL}/code/generate`, {
        prompt,
        language,
        sessionId
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to generate code');
    }
  }

  static async debugCode(code, error, language) {
    try {
      const response = await axios.post(`${API_BASE_URL}/code/debug`, {
        code,
        error,
        language
      });
      return response.data;
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Failed to debug code');
    }
  }

  static async explainCode(code, language) {
    try {
      const response = await axios.post(`${API_BASE_URL}/code/explain`, {
        code,
        language
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to explain code');
    }
  }
}

export default ApiService;
