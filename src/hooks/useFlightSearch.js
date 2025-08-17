import { useQuery } from '@tanstack/react-query';
import { flightApi } from '../apicalls/flightApi';

export const useFlightSearch = {
 
  useSearchAirports: (query, enabled = false) => {
    return useQuery({
      queryKey: ['airports', query],
      queryFn: () => flightApi.searchAirports(query),
      enabled: Boolean(enabled && query && query.length > 2),
      staleTime: 5 * 60 * 1000, 
      cacheTime: 10 * 60 * 1000, 
      retry: 2,
      retryDelay: 1000,
    });
  },


  useNearbyAirports: (lat, lng, enabled = false) => {
    return useQuery({
      queryKey: ['nearbyAirports', lat, lng],
      queryFn: () => flightApi.getNearByAirports(lat, lng),
      enabled: Boolean(enabled && lat && lng),
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      retry: 2,
      retryDelay: 1000,
    });
  },

 
  useSearchFlights: (searchParams, enabled = false) => {
    return useQuery({
      queryKey: ['flights', searchParams],
      queryFn: async () => {
        console.log('Starting flight search with params:', searchParams);
        
        // Try multiple endpoints to get the best results
        const results = [];
        
        try {
          // First try the v1 endpoint with date
          console.log('Trying v1 endpoint...');
          const v1Result = await flightApi.searchFlights(searchParams);
          console.log('V1 result:', v1Result);
          if (v1Result && v1Result.data) {
            results.push(...v1Result.data);
          }
        } catch (error) {
          console.log('V1 endpoint failed:', error.message);
        }

        try {
         
          console.log('Trying v2 complete endpoint...');
          const v2Result = await flightApi.searchFlightsComplete(searchParams);
          console.log('V2 complete result:', v2Result);
          if (v2Result && v2Result.data) {
            results.push(...v2Result.data);
          }
        } catch (error) {
          console.log('V2 complete endpoint failed:', error.message);
        }

        try {
        
          console.log('Trying v2 basic endpoint...');
          const v2BasicResult = await flightApi.searchFlightsV2(searchParams);
          console.log('V2 basic result:', v2BasicResult);
          if (v2BasicResult && v2BasicResult.data) {
            results.push(...v2BasicResult.data);
          }
        } catch (error) {
          console.log('V2 basic endpoint failed:', error.message);
        }

        
        const uniqueResults = results.filter((flight, index, self) => 
          index === self.findIndex(f => f.id === flight.id)
        );

        console.log('Final results:', uniqueResults);

        return {
          data: uniqueResults,
          total: uniqueResults.length,
          success: uniqueResults.length > 0
        };
      },
      enabled: Boolean(enabled && searchParams && searchParams.originSkyId && searchParams.destinationSkyId),
      staleTime: 2 * 60 * 1000, // 2 minutes for flight data
      cacheTime: 5 * 60 * 1000,
      retry: 2,
      retryDelay: 1000,
    });
  },

  useFlightDetails: (params, enabled = false) => {
    return useQuery({
      queryKey: ['flightDetails', params],
      queryFn: () => flightApi.getFlightDetails(params),
      enabled: Boolean(enabled && params && params.originSkyId && params.destinationSkyId && params.date),
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      retry: 2,
      retryDelay: 1000,
    });
  },

  usePriceCalendar: (params, enabled = false) => {
    return useQuery({
      queryKey: ['priceCalendar', params],
      queryFn: () => flightApi.getPriceCalendar(params),
      enabled: Boolean(enabled && params && params.originSkyId && params.destinationSkyId && params.fromDate),
      staleTime: 10 * 60 * 1000,
      cacheTime: 20 * 60 * 1000,
      retry: 2,
      retryDelay: 1000,
    });
  },
}; 