import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Flight, Menu } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Header = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <AppBar position="static" sx={{ backgroundColor: 'white', color: 'black', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <Toolbar sx={{ px: { xs: 1, sm: 2, md: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <Flight sx={{ color: '#1976d2', mr: 1, fontSize: { xs: 20, sm: 24 } }} />
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              textDecoration: 'none',
              color: 'inherit',
              fontWeight: 'bold',
              color: '#1976d2',
              fontSize: { xs: '1.1rem', sm: '1.25rem' }
            }}
          >
            FlightSearch
          </Typography>
        </Box>

        {!isMobile && (
          <Box sx={{ display: 'flex', gap: { md: 2, lg: 3 } }}>
            <Button
              component={Link}
              to="/"
              sx={{ 
                color: 'black', 
                fontSize: { md: '0.875rem', lg: '1rem' },
                '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' } 
              }}
            >
              Flights
            </Button>
            <Button
              sx={{ 
                color: 'black', 
                fontSize: { md: '0.875rem', lg: '1rem' },
                '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' } 
              }}
            >
              Hotels
            </Button>
            <Button
              sx={{ 
                color: 'black', 
                fontSize: { md: '0.875rem', lg: '1rem' },
                '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' } 
              }}
            >
              Vacation Rentals
            </Button>
            <Button
              sx={{ 
                color: 'black', 
                fontSize: { md: '0.875rem', lg: '1rem' },
                '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' } 
              }}
            >
              Explore
            </Button>
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 2 }}>
          {!isSmallMobile && (
            <Button
              variant="outlined"
              sx={{
                borderColor: '#1976d2',
                color: '#1976d2',
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                px: { xs: 1.5, sm: 2 },
                '&:hover': { borderColor: '#1565c0', backgroundColor: 'rgba(25, 118, 210, 0.04)' }
              }}
            >
              Sign in
            </Button>
          )}
          {isMobile && (
            <IconButton sx={{ color: 'black' }}>
              <Menu />
            </IconButton>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header; 