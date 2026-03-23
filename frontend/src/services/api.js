import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/calculate';

export const api = {
  calculatePercentage: async (data) => {
    const response = await axios.post(`${API_BASE_URL}/percentage`, data);
    return response.data;
  },
  calculatePerLakh: async (data) => {
    const response = await axios.post(`${API_BASE_URL}/per-lakh`, data);
    return response.data;
  },
  calculateMonthlyPayment: async (data) => {
    const response = await axios.post(`${API_BASE_URL}/monthly-payment`, data);
    return response.data;
  },
  calculateReverseRate: async (data) => {
    const response = await axios.post(`${API_BASE_URL}/reverse-rate`, data);
    return response.data;
  },
  comparePlans: async (data) => {
    const response = await axios.post(`${API_BASE_URL}/compare`, data);
    return response.data;
  }
};
