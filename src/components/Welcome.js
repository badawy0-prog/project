import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const Welcome = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#1a1a1a',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h2"
          component="h1"
          sx={{
            textAlign: 'center',
            mb: 4,
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #4a90e2, #50E3C2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Welcome to Glass Wiper Project
        </Typography>
        <Typography
          variant="h5"
          sx={{
            textAlign: 'center',
            color: '#cccccc',
          }}
        >
          Department of Mechatronics Engineering
        </Typography>
      </Container>
    </Box>
  );
};

export default Welcome;