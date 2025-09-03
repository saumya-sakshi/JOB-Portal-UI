import React from "react";
import { Box, Typography } from "@mui/material";

const Contact = () => (
  <Box sx={{ mt: 8, display: 'flex', justifyContent: 'center' }}>
    <Box sx={{
      background: 'linear-gradient(120deg, #e0eafc 0%, #cfdef3 100%)',
      boxShadow: 4,
      borderRadius: 6,
      p: 5,
      minWidth: 350,
      textAlign: 'center',
    }}>
      <Typography variant="h3" sx={{ fontWeight: 800, color: '#1976d2', mb: 2, textShadow: '1px 1px 4px #cfdef3' }}>Contact Us</Typography>
      <Typography variant="body1" sx={{ fontSize: 18, mb: 1 }}><strong>Email:</strong> info@jobportal.com</Typography>
      <Typography variant="body1" sx={{ fontSize: 18 }}><strong>Phone:</strong> +1 234 567 890</Typography>
    </Box>
  </Box>
);

export default Contact;
