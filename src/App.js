import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Button, Box } from '@mui/material';
import Welcome from './components/Welcome';
import TeamMembers from './components/TeamMembers';
import ProjectIntroduction from './components/ProjectIntroduction';
import ProjectControl from './components/ProjectControl';
import Calculations from './components/Calculations';
import MatlabSimulation from './components/MatlabSimulation';

function App() {
  return (
    <Router>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{ backgroundColor: '#2d2d2d' }}>
          <Toolbar>
            <Button color="inherit" component={Link} to="/">
              Welcome
            </Button>
            <Button color="inherit" component={Link} to="/team">
              Team
            </Button>
            <Button color="inherit" component={Link} to="/introduction">
              Introduction
            </Button>
            <Button color="inherit" component={Link} to="/control">
              Control Panel
            </Button>
            <Button color="inherit" component={Link} to="/calculations">
              Calculations
            </Button>
            <Button color="inherit" component={Link} to="/matlab">
              MATLAB
            </Button>
          </Toolbar>
        </AppBar>

        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/team" element={<TeamMembers />} />
          <Route path="/introduction" element={<ProjectIntroduction />} />
          <Route path="/control" element={<ProjectControl />} />
          <Route path="/calculations" element={<Calculations />} />
          <Route path="/matlab" element={<MatlabSimulation />} />
        </Routes>
      </Box>
    </Router>
  );
}

export default App;
