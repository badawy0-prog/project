import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';

const ProjectIntroduction = () => {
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
          Project Introduction
        </Typography>
        
        <Paper
          elevation={3}
          sx={{
            backgroundColor: '#2d2d2d',
            p: 4,
            color: '#ffffff',
            mb: 4
          }}
        >
          <Typography variant="h5" sx={{ mb: 3, color: '#4a90e2' }}>
            Why We Need a Glass Wiper
          </Typography>
          <Typography paragraph sx={{ color: '#cccccc' }}>
            In industrial and commercial settings, maintaining clear visibility through glass surfaces is crucial for safety and operational efficiency. Traditional manual cleaning methods are time-consuming, labor-intensive, and sometimes dangerous, especially in hard-to-reach areas. Our automated glass wiper system addresses these challenges by providing an efficient, consistent, and safe solution.
          </Typography>
          
          <Typography variant="h5" sx={{ mb: 3, mt: 4, color: '#4a90e2' }}>
            How It Works
          </Typography>
          <Typography paragraph sx={{ color: '#cccccc' }}>
            Our glass wiper system utilizes advanced mechatronic principles to create an efficient and reliable cleaning mechanism. The system consists of several key components:
          </Typography>
          
          <Typography component="div" sx={{ color: '#cccccc', pl: 2 }}>
            <ul>
              <li>Mechanical Structure: Lightweight yet durable frame with precision-engineered wiping mechanisms</li>
              <li>Drive System: High-efficiency motors controlled by the ESP32 microcontroller</li>
              <li>Control System: Advanced ESP32-based controller with wireless connectivity</li>
              <li>Sensors: Integrated moisture and dirt sensors for automated operation</li>
              <li>User Interface: Web-based control panel for remote operation and monitoring</li>
            </ul>
          </Typography>
          
          <Typography variant="h5" sx={{ mb: 3, mt: 4, color: '#4a90e2' }}>
            Key Features
          </Typography>
          <Typography component="div" sx={{ color: '#cccccc', pl: 2 }}>
            <ul>
              <li>Automated cleaning cycles based on sensor readings</li>
              <li>Remote control capabilities via web interface</li>
              <li>Energy-efficient operation with smart power management</li>
              <li>Customizable cleaning patterns and speeds</li>
              <li>Real-time monitoring and status updates</li>
              <li>Fail-safe mechanisms for enhanced safety</li>
            </ul>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default ProjectIntroduction;