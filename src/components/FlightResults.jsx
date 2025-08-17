import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Button,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Checkbox,
  FormControlLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  CircularProgress,
  Alert,
  Avatar,
} from '@mui/material';
import {
  ExpandMore,
  Flight,
  AccessTime,
  AttachMoney,
  FilterList,
  FlightTakeoff,
  FlightLand,
  Schedule,
} from '@mui/icons-material';

const FlightResults = ({ flights, isLoading, error }) => {
  const [sortBy, setSortBy] = useState('price');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedAirlines, setSelectedAirlines] = useState([]);
  const [selectedStops, setSelectedStops] = useState([]);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Error loading flights: {error.message || 'Failed to load flight results'}
      </Alert>
    );
  }

  if (!flights || flights.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h6" color="text.secondary">
          No flights found for your search criteria
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Try adjusting your search parameters or dates
        </Typography>
      </Box>
    );
  }

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    try {
      return new Date(timeString).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
    } catch (error) {
      return timeString;
    }
  };

  const formatDuration = (minutes) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatPrice = (price) => {
    if (!price) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
    } catch (error) {
      return dateString;
    }
  };

  const getAirlineName = (flight) => {
    return flight.legs?.[0]?.carriers?.marketing?.[0]?.name || 
           flight.legs?.[0]?.carriers?.operating?.[0]?.name || 
           'Unknown Airline';
  };

  const getFlightNumber = (flight) => {
    return flight.legs?.[0]?.carriers?.marketing?.[0]?.flightNumber || 
           flight.legs?.[0]?.carriers?.operating?.[0]?.flightNumber || 
           'N/A';
  };

  const getStops = (flight) => {
    if (!flight.legs || flight.legs.length === 0) return 0;
    return flight.legs.length - 1;
  };

  const getOrigin = (flight) => {
    return flight.legs?.[0]?.origin?.name || 
           flight.legs?.[0]?.origin?.displayCode || 
           'N/A';
  };

  const getDestination = (flight) => {
    const lastLeg = flight.legs?.[flight.legs.length - 1];
    return lastLeg?.destination?.name || 
           lastLeg?.destination?.displayCode || 
           'N/A';
  };

  const getDepartureTime = (flight) => {
    return flight.legs?.[0]?.departure || 'N/A';
  };

  const getArrivalTime = (flight) => {
    const lastLeg = flight.legs?.[flight.legs.length - 1];
    return lastLeg?.arrival || 'N/A';
  };

  const getDuration = (flight) => {
    return flight.legs?.[0]?.durationInMinutes || 'N/A';
  };

  const renderFlightCard = (flight) => {
    const airlineName = getAirlineName(flight);
    const flightNumber = getFlightNumber(flight);
    const stops = getStops(flight);
    const origin = getOrigin(flight);
    const destination = getDestination(flight);
    const departureTime = getDepartureTime(flight);
    const arrivalTime = getArrivalTime(flight);
    const duration = getDuration(flight);
    const price = flight.pricingOptions?.[0]?.price?.amount || flight.price?.amount || flight.price;

    return (
      <Card key={flight.id || Math.random()} sx={{ mb: 2, '&:hover': { boxShadow: 4 } }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            {/* Airline Info */}
            <Grid item xs={12} md={3}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ mr: 1, bgcolor: 'primary.main' }}>
                  <Flight />
                </Avatar>
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {airlineName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Flight {flightNumber}
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Flight Times */}
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    {formatTime(departureTime)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {origin}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'center', flex: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    {formatDuration(duration)}
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    {stops === 0 ? 'Direct' : `${stops} stop${stops > 1 ? 's' : ''}`}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="h6" fontWeight="bold">
                    {formatTime(arrivalTime)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {destination}
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Cabin Class */}
            <Grid item xs={12} md={2}>
              <Chip
                label={flight.cabinClass || 'Economy'}
                color="primary"
                variant="outlined"
                size="small"
              />
            </Grid>

            {/* Price */}
            <Grid item xs={12} md={3}>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="h5" fontWeight="bold" color="primary">
                  {formatPrice(price)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  per passenger
                </Typography>
                <Button
                  variant="contained"
                  size="small"
                  sx={{ mt: 1, textTransform: 'none' }}
                >
                  Select
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    );
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Sort by</InputLabel>
              <Select
                value={sortBy}
                label="Sort by"
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="price">Price</MenuItem>
                <MenuItem value="duration">Duration</MenuItem>
                <MenuItem value="departure">Departure Time</MenuItem>
                <MenuItem value="arrival">Arrival Time</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={9}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <FilterList sx={{ mr: 1 }} />
                <Typography>Filters</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2" gutterBottom>
                      Price Range
                    </Typography>
                    <Slider
                      value={priceRange}
                      onChange={(e, newValue) => setPriceRange(newValue)}
                      valueLabelDisplay="auto"
                      min={0}
                      max={10000}
                      step={100}
                    />
                    <Typography variant="body2" color="text.secondary">
                      ${priceRange[0]} - ${priceRange[1]}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2" gutterBottom>
                      Stops
                    </Typography>
                    {['Direct', '1 Stop', '2+ Stops'].map((stop) => (
                      <FormControlLabel
                        key={stop}
                        control={
                          <Checkbox
                            checked={selectedStops.includes(stop)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedStops([...selectedStops, stop]);
                              } else {
                                setSelectedStops(selectedStops.filter(s => s !== stop));
                              }
                            }}
                          />
                        }
                        label={stop}
                      />
                    ))}
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2" gutterBottom>
                      Airlines
                    </Typography>
                    {['American Airlines', 'Delta', 'United', 'Southwest'].map((airline) => (
                      <FormControlLabel
                        key={airline}
                        control={
                          <Checkbox
                            checked={selectedAirlines.includes(airline)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedAirlines([...selectedAirlines, airline]);
                              } else {
                                setSelectedAirlines(selectedAirlines.filter(a => a !== airline));
                              }
                            }}
                          />
                        }
                        label={airline}
                      />
                    ))}
                  </Grid>
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        </Grid>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography variant="h6">
          {flights.length} flight{flights.length !== 1 ? 's' : ''} found
        </Typography>
      </Box>

  
      <Box>
        {flights.map(renderFlightCard)}
      </Box>
    </Box>
  );
};

export default FlightResults; 