import apiClient from './apiConfig';
import axios from 'axios';

export const flightApi = {
  // Search airports by query
  searchAirports: async (query, locale = 'en-US') => {
    try {
      const response = await apiClient.get('/flights/searchAirport', {
        params: { query, locale }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching airports:', error);
      throw error;
    }
  },

  // Get nearby airports by coordinates
  getNearByAirports: async (lat, lng, locale = 'en-US') => {
    try {
      const response = await apiClient.get('/flights/getNearByAirports', {
        params: { lat, lng, locale }
      });
      return response.data;
    } catch (error) {
      console.error('Error getting nearby airports:', error);
      throw error;
    }
  },

  // Search flights using v1 endpoint (with date)
  searchFlights: async (params) => {
    try {
      const searchParams = {
        originSkyId: params.originSkyId,
        destinationSkyId: params.destinationSkyId,
        originEntityId: params.originEntityId,
        destinationEntityId: params.destinationEntityId,
        date: params.date,
        cabinClass: params.cabinClass || 'economy',
        adults: params.adults || 1,
        children: params.children || 0,
        infants: params.infants || 0,
        sortBy: 'best',
        currency: 'USD',
        market: 'en-US',
        countryCode: 'US',
        locale: 'en-US'
      };

      // Add return date for round trips
      if (params.returnDate) {
        searchParams.returnDate = params.returnDate;
      }

      const response = await apiClient.get('/flights/searchFlights', {
        params: searchParams
      });
      return response.data;
    } catch (error) {
      console.error('Error searching flights:', error);
      throw error;
    }
  },

  // Search flights using v2 endpoint (without date - for flexible search)
  searchFlightsV2: async (params) => {
    try {
      const searchParams = {
        originSkyId: params.originSkyId,
        destinationSkyId: params.destinationSkyId,
        originEntityId: params.originEntityId,
        destinationEntityId: params.destinationEntityId,
        cabinClass: params.cabinClass || 'economy',
        adults: params.adults || 1,
        children: params.children || 0,
        infants: params.infants || 0,
        sortBy: 'best',
        currency: 'USD',
        market: 'en-US',
        countryCode: 'US'
      };

      // Use axios directly for v2 endpoint with different base URL
      const response = await axios.get('https://sky-scrapper.p.rapidapi.com/api/v2/flights/searchFlights', {
        params: searchParams,
        headers: {
          'X-RapidAPI-Key': '519347e92cmsha849fdeec1ebfa4p1ccc11jsn99bafe0b062a',
          'X-RapidAPI-Host': 'sky-scrapper.p.rapidapi.com',
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching flights v2:', error);
      throw error;
    }
  },

  // Search flights complete (v2 endpoint)
  searchFlightsComplete: async (params) => {
    try {
      const searchParams = {
        originSkyId: params.originSkyId,
        destinationSkyId: params.destinationSkyId,
        originEntityId: params.originEntityId,
        destinationEntityId: params.destinationEntityId,
        cabinClass: params.cabinClass || 'economy',
        adults: params.adults || 1,
        children: params.children || 0,
        infants: params.infants || 0,
        sortBy: 'best',
        currency: 'USD',
        market: 'en-US',
        countryCode: 'US'
      };

      // Use axios directly for v2 endpoint with different base URL
      const response = await axios.get('https://sky-scrapper.p.rapidapi.com/api/v2/flights/searchFlightsComplete', {
        params: searchParams,
        headers: {
          'X-RapidAPI-Key': '519347e92cmsha849fdeec1ebfa4p1ccc11jsn99bafe0b062a',
          'X-RapidAPI-Host': 'sky-scrapper.p.rapidapi.com',
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching flights complete:', error);
      throw error;
    }
  },

  // Get flight details
  getFlightDetails: async (params) => {
    try {
      const searchParams = {
        legs: JSON.stringify([{
          origin: params.originSkyId,
          destination: params.destinationSkyId,
          date: params.date
        }]),
        adults: params.adults || 1,
        children: params.children || 0,
        infants: params.infants || 0,
        currency: 'USD',
        locale: 'en-US',
        market: 'en-US',
        cabinClass: params.cabinClass || 'economy',
        countryCode: 'US'
      };

      const response = await apiClient.get('/flights/getFlightDetails', {
        params: searchParams
      });
      return response.data;
    } catch (error) {
      console.error('Error getting flight details:', error);
      throw error;
    }
  },

  // Get price calendar
  getPriceCalendar: async (params) => {
    try {
      const searchParams = {
        originSkyId: params.originSkyId,
        destinationSkyId: params.destinationSkyId,
        fromDate: params.fromDate,
        currency: 'USD'
      };

      const response = await apiClient.get('/flights/getPriceCalendar', {
        params: searchParams
      });
      return response.data;
    } catch (error) {
      console.error('Error getting price calendar:', error);
      throw error;
    }
  }
}; 