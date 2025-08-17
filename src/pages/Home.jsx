import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Alert,
  Snackbar,
} from '@mui/material';
import FlightSearchForm from '../components/FlightSearchForm';
import FlightResults from '../components/FlightResults';
import { useFlightSearch } from '../hooks/useFlightSearch';

const Home = () => {
  const [searchParams, setSearchParams] = useState(null);
  const [showResults, setShowResults] = useState(false);

  // Use the flight search hook
  const { data: flightsData, isLoading, error } = useFlightSearch.useSearchFlights(
    searchParams,
    showResults
  );

  const handleSearch = (params) => {
    setSearchParams(params);
    setShowResults(true);
  };

  const flights = flightsData?.data || flightsData || [];

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
   
      <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 2,
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
            lineHeight: 1.2,
          }}
        >
          Find Your Perfect Flight
        </Typography>
        <Typography 
          variant="h6" 
          color="text.secondary" 
          sx={{ 
            mb: 4,
            fontSize: { xs: '1rem', md: '1.25rem' },
            maxWidth: '600px',
            mx: 'auto'
          }}
        >
          Search, compare, and book flights with ease using real-time data
        </Typography>
      </Box>

     
      <FlightSearchForm onSearch={handleSearch} />

      {showResults && (
        <Box sx={{ mt: { xs: 4, md: 6 } }}>
          <Typography 
            variant="h4" 
            gutterBottom
            sx={{
              fontSize: { xs: '1.5rem', md: '2rem' },
              mb: 3
            }}
          >
            Flight Results
          </Typography>
          <FlightResults
            flights={flights}
            isLoading={isLoading}
            error={error}
          />
        </Box>
      )}

     
      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setShowResults(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          severity="error" 
          onClose={() => setShowResults(false)}
          sx={{ width: '100%' }}
        >
          {error?.message || 'An error occurred while searching flights'}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Home; 