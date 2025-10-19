// src/services/api.js
const API_BASE_URL = 'http://localhost:3001';

class CompanyService {
  async getCompanies() {
    try {
      const response = await fetch(`${API_BASE_URL}/companies`);
      if (!response.ok) {
        throw new Error('Failed to fetch companies');
      }
      return await response.json();
    } catch (error) {
      throw new Error(`Network error: Unable to connect to server ${error}`);
    }
  }

  async getCompany(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/companies/${id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch company');
      }
      return await response.json();
    } catch (error) {
      throw new Error(`Network error: Unable to connect to server ${error}`);
    }
  }

  async searchCompanies(query) {
    try {
      const response = await fetch(`${API_BASE_URL}/companies?q=${encodeURIComponent(query)}`);
      if (!response.ok) {
        throw new Error('Failed to search companies');
      }
      return await response.json();
    } catch (error) {
      throw new Error(`Network error: Unable to connect to server ${error}`);
    }
  }

  async getCompaniesByIndustry(industry) {
    try {
      const response = await fetch(`${API_BASE_URL}/companies?industry=${encodeURIComponent(industry)}`);
      if (!response.ok) {
        throw new Error('Failed to filter companies by industry');
      }
      return await response.json();
    } catch (error) {
      throw new Error(`Network error: Unable to connect to server ,${error}`);
    }
  }

  async getCompaniesByLocation(location) {
    try {
      const response = await fetch(`${API_BASE_URL}/companies?location=${encodeURIComponent(location)}`);
      if (!response.ok) {
        throw new Error('Failed to filter companies by location');
      }
      return await response.json();
    } catch (error) {
      throw new Error(`Network error: Unable to connect to server ${error}`);
    }
  }
}

export const companyService = new CompanyService();