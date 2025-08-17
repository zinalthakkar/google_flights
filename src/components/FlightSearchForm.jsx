import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Button,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Chip,
  Divider,
  Alert,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { SwapHoriz, Search, Person } from '@mui/icons-material';
import AirportSearch from './AirportSearch';

const FlightSearchForm = ({ onSearch }) => {
  const [formData, setFormData] = useState({
    origin: null,
    destination: null,
    departureDate: null,
    returnDate: null,
    adults: 1,
    children: 0,
    infants: 0,
    cabinClass: 'economy',
    tripType: 'ROUND_TRIP',
  });

  const [errors, setErrors] = useState({});
  const [isSearching, setIsSearching] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSwapAirports = () => {
    setFormData(prev => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin,
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.origin) newErrors.origin = 'Origin is required';
    if (!formData.destination) newErrors.destination = 'Destination is required';
    if (!formData.departureDate) newErrors.departureDate = 'Departure date is required';
    if (formData.tripType === 'ROUND_TRIP' && !formData.returnDate) {
      newErrors.returnDate = 'Return date is required for round trip';
    }
    if (formData.origin && formData.destination && 
        formData.origin.skyId === formData.destination.skyId) {
      newErrors.destination = 'Origin and destination cannot be the same';
    }

    if (formData.departureDate && formData.returnDate && 
        formData.returnDate <= formData.departureDate) {
      newErrors.returnDate = 'Return date must be after departure date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSearch = async () => {
    if (validateForm()) {
      setIsSearching(true);
      try {
        const searchParams = {
          originSkyId: formData.origin.skyId,
          destinationSkyId: formData.destination.skyId,
          originEntityId: formData.origin.entityId,
          destinationEntityId: formData.destination.entityId,
          date: formData.departureDate.toISOString().split('T')[0],
          adults: formData.adults,
          children: formData.children,
          infants: formData.infants,
          cabinClass: formData.cabinClass,
        };

        if (formData.returnDate) {
          searchParams.returnDate = formData.returnDate.toISOString().split('T')[0];
        }

        await onSearch(searchParams);
      } catch (error) {
        console.error('Search error:', error);
        setErrors({ general: 'Failed to search flights. Please try again.' });
      } finally {
        setIsSearching(false);
      }
    }
  };

  const totalPassengers = formData.adults + formData.children + formData.infants;

  
  const formatCabinClass = (cabinClass) => {
    return cabinClass.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Card sx={{ maxWidth: 1200, mx: 'auto', mt: 4, boxShadow: 3 }}>
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
         
          {errors.general && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {errors.general}
            </Alert>
          )}

         
          <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1 }}>
            <Chip
              label="Round Trip"
              onClick={() => handleInputChange('tripType', 'ROUND_TRIP')}
              color={formData.tripType === 'ROUND_TRIP' ? 'primary' : 'default'}
              sx={{ 
                minWidth: '120px',
                '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.08)' }
              }}
            />
            <Chip
              label="One Way"
              onClick={() => handleInputChange('tripType', 'ONE_WAY')}
              color={formData.tripType === 'ONE_WAY' ? 'primary' : 'default'}
              sx={{ 
                minWidth: '120px',
                '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.08)' }
              }}
            />
          </Box>

          <Grid container spacing={3}>
           
            <Grid item xs={12} md={6}>
              <AirportSearch
                label="From"
                placeholder="Enter departure city or airport"
                value={formData.origin}
                onChange={(value) => handleInputChange('origin', value)}
                error={!!errors.origin}
                helperText={errors.origin}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ position: 'relative' }}>
                <AirportSearch
                  label="To"
                  placeholder="Enter destination city or airport"
                  value={formData.destination}
                  onChange={(value) => handleInputChange('destination', value)}
                  error={!!errors.destination}
                  helperText={errors.destination}
                />
                <Button
                  onClick={handleSwapAirports}
                  sx={{
                    position: 'absolute',
                    right: 8,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    minWidth: 'auto',
                    p: 1,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(25, 118, 210, 0.1)',
                    '&:hover': {
                      backgroundColor: 'rgba(25, 118, 210, 0.2)',
                    },
                  }}
                >
                  <SwapHoriz />
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <DatePicker
                label="Departure Date"
                value={formData.departureDate}
                onChange={(date) => handleInputChange('departureDate', date)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    fullWidth
                    error={!!errors.departureDate}
                    helperText={errors.departureDate}
                  />
                )}
                minDate={new Date()}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <DatePicker
                label="Return Date"
                value={formData.returnDate}
                onChange={(date) => handleInputChange('returnDate', date)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    fullWidth
                    error={!!errors.returnDate}
                    helperText={errors.returnDate}
                    disabled={formData.tripType === 'ONE_WAY'}
                  />
                )}
                minDate={formData.departureDate || new Date()}
                disabled={formData.tripType === 'ONE_WAY'}
              />
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 3 }} />
            </Grid>
            
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel id="adults-label">Adults</InputLabel>
                <Select
                  labelId="adults-label"
                  value={formData.adults}
                  label="Adults"
                  onChange={(e) => handleInputChange('adults', e.target.value)}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                    <MenuItem key={num} value={num}>{num} Adult{num > 1 ? 's' : ''}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel id="children-label">Children</InputLabel>
                <Select
                  labelId="children-label"
                  value={formData.children}
                  label="Children"
                  onChange={(e) => handleInputChange('children', e.target.value)}
                >
                  {[0, 1, 2, 3, 4, 5, 6].map(num => (
                    <MenuItem key={num} value={num}>{num} Child{num !== 1 ? 'ren' : ''}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel id="cabin-label">Cabin Class</InputLabel>
                <Select
                  labelId="cabin-label"
                  value={formData.cabinClass}
                  label="Cabin Class"
                  onChange={(e) => handleInputChange('cabinClass', e.target.value)}
                >
                  <MenuItem value="economy">Economy</MenuItem>
                  <MenuItem value="premium_economy">Premium Economy</MenuItem>
                  <MenuItem value="business">Business</MenuItem>
                  <MenuItem value="first">First Class</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'stretch', sm: 'center' }, 
                justifyContent: 'space-between', 
                mt: 3,
                gap: 2
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Person sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {totalPassengers} passenger{totalPassengers !== 1 ? 's' : ''} • {formatCabinClass(formData.cabinClass)}
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleSearch}
                  startIcon={<Search />}
                  disabled={isSearching}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '1.1rem',
                    minWidth: { xs: '100%', sm: 'auto' }
                  }}
                >
                  {isSearching ? 'Searching...' : 'Search Flights'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </LocalizationProvider>
  );
};

export default FlightSearchForm; 