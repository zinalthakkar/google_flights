import React from 'react';
import { Box } from '@mui/material';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <Box sx={{ 
      minHeight: '100vh', 
      backgroundColor: '#f5f5f5',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Header />
      <Box component="main" sx={{ pt: 2, flex: 1 }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
};

export default Layout; 