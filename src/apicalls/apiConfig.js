import axios from 'axios';

const API_BASE_URL = 'https://sky-scrapper.p.rapidapi.com/api/v1';

// Using the provided RapidAPI key
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'X-RapidAPI-Key': '519347e92cmsha849fdeec1ebfa4p1ccc11jsn99bafe0b062a',
    'X-RapidAPI-Host': 'sky-scrapper.p.rapidapi.com',
    'Content-Type': 'application/json',
  },
});

export default apiClient; 