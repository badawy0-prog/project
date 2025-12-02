import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Slider,
  Paper,
  Grid,
} from '@mui/material';

import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import SpeedIcon from '@mui/icons-material/Speed';

// ================================
// 🔗 SET YOUR ESP32 IP HERE
// ================================
const ESP_IP = "http://192.168.1.123";

const ProjectControl = () => {
  const [power, setPower] = useState(false);
  const [speed, setSpeed] = useState(50);

  // ================================
  // 📡 GET STATUS FROM ESP
  // ================================
  const getStatus = async () => {
    try {
      const response = await fetch(`${ESP_IP}/status`);
      const data = await response.json();

      setPower(data.power === "on");
      setSpeed(data.speed);
    } catch (err) {
      console.log("ESP not reachable:", err);
    }
  };

  // ================================
  // 📡 SEND POWER TO ESP
  // ================================
  const sendPower = async (state) => {
    try {
      await fetch(`${ESP_IP}/setPower?state=${state}`, {
        method: "POST",
      });
    } catch (err) {
      console.log("Failed to send power:", err);
    }
  };

  // ================================
  // 📡 SEND SPEED TO ESP
  // ================================
  const sendSpeed = async (value) => {
    try {
      await fetch(`${ESP_IP}/setSpeed?value=${value}`, {
        method: "POST",
      });
    } catch (err) {
      console.log("Failed to send speed:", err);
    }
  };

  // ================================
  // 🔘 HANDLE POWER BUTTON
  // ================================
  const handlePowerChange = () => {
    const newState = !power;
    setPower(newState);
    sendPower(newState ? "on" : "off");
  };

  // ================================
  // 🎚 HANDLE SPEED SLIDER
  // ================================
  const handleSpeedChange = (event, newValue) => {
    setSpeed(newValue);
    sendSpeed(newValue);
  };

  // ================================
  // 🔄 AUTO UPDATE FROM ESP
  // ================================
  useEffect(() => {
    getStatus();
    const interval = setInterval(() => {
      getStatus();
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // ================================
  // 🖥 UI RENDERING
  // ================================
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
          Project Control Panel
        </Typography>

        <Grid container spacing={4}>
          
          {/* LEFT PANEL */}
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                p: 4,
                backgroundColor: '#2d2d2d',
                color: '#ffffff',
              }}
            >
              <Typography variant="h5" sx={{ mb: 4, color: '#4a90e2' }}>
                Main Controls
              </Typography>
              
              {/* POWER BUTTON */}
              <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<PowerSettingsNewIcon />}
                  onClick={handlePowerChange}
                  sx={{
                    backgroundColor: power ? '#50E3C2' : '#ff4444',
                    '&:hover': {
                      backgroundColor: power ? '#3da893' : '#cc3333',
                    },
                    width: '200px',
                    height: '60px',
                  }}
                >
                  {power ? 'Turn Off' : 'Turn On'}
                </Button>
              </Box>

              {/* SPEED SLIDER */}
              <Box sx={{ mb: 4 }}>
                <Typography sx={{ color: '#cccccc', display: 'flex', alignItems: 'center', mb: 2 }}>
                  <SpeedIcon sx={{ mr: 1 }} /> Speed Control
                </Typography>
                <Slider
                  value={speed}
                  onChange={handleSpeedChange}
                  aria-labelledby="speed-slider"
                  valueLabelDisplay="auto"
                  min={0}
                  max={100}
                  sx={{
                    color: '#4a90e2',
                    '& .MuiSlider-thumb': {
                      backgroundColor: '#50E3C2',
                    },
                  }}
                />
                <Typography sx={{ color: '#999999', mt: 1 }}>
                  Use this slider to set motor speed (0 = stopped, 100 = max)
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* RIGHT PANEL */}
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                p: 4,
                backgroundColor: '#2d2d2d',
                color: '#ffffff',
                height: '100%',
              }}
            >
              <Typography variant="h5" sx={{ mb: 4, color: '#4a90e2' }}>
                System Status
              </Typography>

              <Box sx={{ mt: 4 }}>
                <Typography variant="body1" sx={{ color: '#cccccc', mb: 2 }}>
                  System Status: <span style={{ color: power ? '#50E3C2' : '#ff4444' }}>{power ? 'Active' : 'Inactive'}</span>
                </Typography>
                <Typography variant="body1" sx={{ color: '#cccccc', mb: 2 }}>
                  Current Speed: <span style={{ color: '#50E3C2' }}>{speed}%</span>
                </Typography>
                <Typography variant="body1" sx={{ color: '#cccccc', mb: 2 }}>
                  Mode: <span style={{ color: '#50E3C2' }}>{power ? 'Active (Speed control)' : 'Inactive'}</span>
                </Typography>
              </Box>
            </Paper>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default ProjectControl;
