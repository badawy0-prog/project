import React from 'react';
import { Box, Grid, Card, CardContent, Typography, Container } from '@mui/material';

const teamMembers = [
  {
    name: "mostafa moataz",
    role: "Team Leader",
    mission: "Project Management and System Architecture"
  },
  {
    name: "mohammed emad",
    role: "Hardware Engineer",
    mission: "ESP32 Integration and Circuit Design"
  },
  {
    name: "abdullah mohammed",
    role: "Software Developer",
    mission: "Control System Programming"
  },
  {
    name: "mostafa alasar",
    role: "Mechanical Engineer",
    mission: "Wiper Mechanism Design"
  },
  {
    name: "yousef hosny",
    role: "Electronics Engineer",
    mission: "Sensor Integration"
  },
  {
    name: "moataz amr",
    role: "Testing Engineer",
    mission: "System Testing and Quality Assurance"
  },
  {
    name: "mahmoud elsaid",
    role: "Documentation Specialist",
    mission: "Technical Documentation"
  },
  {
    name: "Abdullrahman mahmoud ",
    role: "UI/UX Designer",
    mission: "Interface Design"
  },
  {
    name: "abdullrahman hossam",
    role: "Mechanical Designer",
    mission: "CAD Modeling and Prototyping"
  },
  {
    name: "Mohammed safwat",
    role: "Systems Integration",
    mission: "Component Integration and Testing"
  }
];

const TeamMembers = () => {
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
          Our Team
        </Typography>
        <Grid container spacing={4}>
          {teamMembers.map((member, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  backgroundColor: '#2d2d2d',
                  color: '#ffffff',
                  transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h5" component="h3" sx={{ mb: 2, color: '#4a90e2' }}>
                    {member.name}
                  </Typography>
                  <Typography variant="h6" sx={{ mb: 1, color: '#50E3C2' }}>
                    {member.role}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#cccccc' }}>
                    {member.mission}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default TeamMembers;