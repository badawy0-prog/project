import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';

const MatlabSimulation = () => {
  return (
    <Box sx={{ backgroundColor: '#1a1a1a', minHeight: '100vh', py: 6 }}>
      <Container>
        <Typography
          variant="h3"
          component="h2"
          sx={{
            textAlign: 'center',
            mb: 6,
            color: '#ffffff',
            fontWeight: 'bold'
          }}
        >
          MATLAB Simulation
        </Typography>

        <Paper sx={{ p: 4, backgroundColor: '#2d2d2d', color: '#ffffff' }}>
          <Typography variant="h6" sx={{ mb: 2, color: '#4a90e2' }}>
            Simulation Code / Files
          </Typography>
          <Typography paragraph sx={{ color: '#cccccc' }}>
            (Placeholder) Add your MATLAB simulation scripts and explanations here when ready.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default MatlabSimulation;
