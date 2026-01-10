const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, '../../data');
const PROFILES_FILE = path.join(DATA_DIR, 'profiles.json');

class StorageService {
  async init() {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      try {
        await fs.access(PROFILES_FILE);
      } catch {
        await fs.writeFile(PROFILES_FILE, JSON.stringify({ profiles: {} }, null, 2));
      }
    } catch (error) {
      console.error('Storage initialization error:', error);
    }
  }

  async getAllProfiles() {
    try {
      const data = await fs.readFile(PROFILES_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      return { profiles: {} };
    }
  }

  async getProfile(userId) {
    const data = await this.getAllProfiles();
    return data.profiles[userId] || null;
  }

  async createProfile(profileData) {
    const userId = uuidv4();
    const data = await this.getAllProfiles();

    data.profiles[userId] = {
      id: userId,
      ...profileData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      aiAnalysis: null,
      decisionHistory: [],
      whatIfScenarios: []
    };

    await fs.writeFile(PROFILES_FILE, JSON.stringify(data, null, 2));
    return data.profiles[userId];
  }

  async updateProfile(userId, updates) {
    const data = await this.getAllProfiles();

    if (!data.profiles[userId]) {
      throw new Error('Profile not found');
    }

    data.profiles[userId] = {
      ...data.profiles[userId],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    await fs.writeFile(PROFILES_FILE, JSON.stringify(data, null, 2));
    return data.profiles[userId];
  }

  async addDecisionToHistory(userId, decision) {
    const data = await this.getAllProfiles();

    if (!data.profiles[userId]) {
      throw new Error('Profile not found');
    }

    const decisionWithId = {
      id: uuidv4(),
      ...decision,
      createdAt: new Date().toISOString()
    };

    data.profiles[userId].decisionHistory.push(decisionWithId);
    data.profiles[userId].updatedAt = new Date().toISOString();

    await fs.writeFile(PROFILES_FILE, JSON.stringify(data, null, 2));
    return decisionWithId;
  }

  async addWhatIfScenario(userId, scenario) {
    const data = await this.getAllProfiles();

    if (!data.profiles[userId]) {
      throw new Error('Profile not found');
    }

    const scenarioWithId = {
      id: uuidv4(),
      ...scenario,
      createdAt: new Date().toISOString()
    };

    data.profiles[userId].whatIfScenarios.push(scenarioWithId);
    data.profiles[userId].updatedAt = new Date().toISOString();

    await fs.writeFile(PROFILES_FILE, JSON.stringify(data, null, 2));
    return scenarioWithId;
  }
}

module.exports = new StorageService();
