import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = () => (
  <AppBar position="static" sx={{ background: 'linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)', boxShadow: 4 }}>
    <Toolbar sx={{ minHeight: 70 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
        <img src="/logo192.png" alt="logo" style={{ height: 40, marginRight: 16 }} />
        <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: 2, color: '#fff', textShadow: '1px 1px 4px #1976d2' }}>
          JOB PORTAL
        </Typography>
      </Box>
      <Box>
        <Button color="inherit" component={Link} to="/" sx={{ fontWeight: 700, mx: 1, fontSize: 18, borderRadius: 2, transition: 'background 0.2s', '&:hover': { background: '#1565c0' } }}>
          Home
        </Button>
        <Button color="inherit" component={Link} to="/contact" sx={{ fontWeight: 700, mx: 1, fontSize: 18, borderRadius: 2, transition: 'background 0.2s', '&:hover': { background: '#1565c0' } }}>
          Contact
        </Button>
      </Box>
    </Toolbar>
  </AppBar>
);

export default Navbar;
