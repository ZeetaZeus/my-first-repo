import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = {
  profile: {
    create: async (profileData) => {
      const response = await axios.post(`${API_BASE_URL}/profile/create`, profileData);
      return response.data;
    },
    get: async (userId) => {
      const response = await axios.get(`${API_BASE_URL}/profile/${userId}`);
      return response.data;
    },
    update: async (userId, updates) => {
      const response = await axios.put(`${API_BASE_URL}/profile/${userId}`, updates);
      return response.data;
    },
    analyze: async (userId) => {
      const response = await axios.post(`${API_BASE_URL}/profile/${userId}/analyze`);
      return response.data;
    },
    addLifeEvent: async (userId, event) => {
      const response = await axios.post(`${API_BASE_URL}/profile/${userId}/life-event`, event);
      return response.data;
    }
  },
  decision: {
    predict: async (userId, decisionData) => {
      const response = await axios.post(`${API_BASE_URL}/decision/${userId}/predict`, decisionData);
      return response.data;
    },
    record: async (userId, decision) => {
      const response = await axios.post(`${API_BASE_URL}/decision/${userId}/record`, decision);
      return response.data;
    },
    getHistory: async (userId) => {
      const response = await axios.get(`${API_BASE_URL}/decision/${userId}/history`);
      return response.data;
    }
  },
  whatIf: {
    explore: async (userId, scenarioData) => {
      const response = await axios.post(`${API_BASE_URL}/whatif/${userId}/explore`, scenarioData);
      return response.data;
    },
    getScenarios: async (userId) => {
      const response = await axios.get(`${API_BASE_URL}/whatif/${userId}/scenarios`);
      return response.data;
    }
  }
};

export default api;
