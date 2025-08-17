import React, { useState, useEffect } from 'react';
import {
  TextField,
  Autocomplete,
  Box,
  Typography,
  CircularProgress,
  Paper,
} from '@mui/material';
import { Flight, LocationOn } from '@mui/icons-material';
import { useFlightSearch } from '../hooks/useFlightSearch';
import { createDebouncedFunction } from '../utils/debounce';

const AirportSearch = ({ 
  label, 
  value, 
  onChange, 
  placeholder = "Enter city or airport",
  error = false,
  helperText = ""
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');

  const debouncedSetSearch = createDebouncedFunction((query) => {
    setDebouncedSearchQuery(query);
  }, 300);

  useEffect(() => {
    if (searchQuery) {
      debouncedSetSearch(searchQuery);
    }
  }, [searchQuery]);

  // Use the flight search hook
  const { data: airportsData, isLoading, error: searchError } = useFlightSearch.useSearchAirports(
    debouncedSearchQuery,
    debouncedSearchQuery.length > 2
  );

  const airports = airportsData?.data || [];

  const handleInputChange = (event, newValue) => {
    setSearchQuery(newValue);
  };

  const handleOptionSelect = (event, selectedOption) => {
    if (selectedOption) {
      onChange(selectedOption);
      setSearchQuery(selectedOption.presentation.suggestionTitle);
    }
  };

  const getOptionLabel = (option) => {
    if (typeof option === 'string') return option;
    return option.presentation?.suggestionTitle || '';
  };

  const renderOption = (props, option) => {
    const { key, ...otherProps } = props;
    return (
      <Box component="li" key={key} {...otherProps}>
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', py: 1 }}>
          <LocationOn sx={{ color: 'text.secondary', mr: 2, fontSize: 20 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="body1" sx={{ fontWeight: 500, mb: 0.5 }}>
              {option.presentation.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ 
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {option.presentation.subtitle}
            </Typography>
          </Box>
        </Box>
      </Box>
    );
  };

  return (
    <Autocomplete
      freeSolo
      options={airports}
      getOptionLabel={getOptionLabel}
      renderOption={renderOption}
      value={value}
      onChange={handleOptionSelect}
      onInputChange={handleInputChange}
      loading={isLoading}
      filterOptions={(x) => x}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          style={{
            minWidth :'200px'
          }}
          error={error}
          helperText={helperText}
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
                <Flight sx={{ color: 'text.secondary', fontSize: 20 }} />
              </Box>
            ),
            endAdornment: (
              <>
                {isLoading ? <CircularProgress color="inherit" size={20} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              '&:hover fieldset': {
                borderColor: '#1976d2',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#1976d2',
              },
            },
            '& .MuiInputLabel-root': {
              color: 'text.secondary',
            },
            '& .MuiInputLabel-root.Mui-focused': {
              color: '#1976d2',
            },
          }}
        />
      )}
      PaperComponent={({ children }) => (
        <Paper 
          elevation={3} 
          sx={{ 
            mt: 1,
            '& .MuiAutocomplete-listbox': {
              maxHeight: 250,
              '& li': {
                padding: '8px 16px',
                '&:hover': {
                  backgroundColor: 'rgba(25, 118, 210, 0.08)',
                },
              },
            }
          }}
        >
          {children}
        </Paper>
      )}
      noOptionsText="No airports found"
      loadingText="Searching airports..."
    />
  );
};

export default AirportSearch; 