import React from 'react';
import { Box, Typography, CircularProgress, Paper, keyframes } from '@mui/material';

// Define a keyframe animation for the text pulse effect
const pulse = keyframes`
  0% {
    opacity: 0.7;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.7;
  }
`;

const WaitingScreen = () => {
  return (
    // Main container Box that covers the entire viewport
    <Box
      sx={{
        position: 'fixed', // Use fixed to cover the whole screen regardless of scroll
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // Set the background image from the public folder
        backgroundImage: 'url(/images/source.gif)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        // Add a semi-transparent overlay to ensure text is readable
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          zIndex: 1,
        },
      }}
    >
      {/* Content container that sits on top of the overlay */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          color: 'white',
          p: { xs: 2, sm: 4 }, // Responsive padding
        }}
      >
        {/* Use Paper component for a contained, "screen-like" feel */}
        <Paper
          elevation={12}
          sx={{
            p: { xs: 3, sm: 4, md: 6 },
            backgroundColor: 'rgba(17, 24, 39, 0.85)', // Semi-transparent dark background
            backdropFilter: 'blur(10px)', // Frosted glass effect
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            maxWidth: '600px',
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 'bold',
              color: '#67e8f9', // A nice cyan accent color
              letterSpacing: '1px',
              mb: 3,
            }}
          >
            Game Completed  !!.....   
            Awaiting Operative Action
          </Typography>

          <CircularProgress color="primary" size={60} sx={{ mb: 4 }} />

          <Typography
            variant="h6"
            component="p"
            sx={{
              animation: `${pulse} 2s infinite ease-in-out`,
              fontStyle: 'italic',
              color: '#e5e7eb', // Off-white for better readability
            }}
          >
            Waiting for your teammate to...
          </Typography>

          <Typography
            variant="body1"
            component="p"
            sx={{
                mt: 1,
                fontWeight: 'medium',
                color: '#d1d5db'
            }}
          >
            ...disguise the agent, crack the password, and locate the target.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default WaitingScreen;
