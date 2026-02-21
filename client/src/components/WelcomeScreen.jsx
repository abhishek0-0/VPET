import React from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Fade,
} from "@mui/material";
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

/**
 * WelcomeScreen Component: A beautiful landing screen to start the game.
 *
 * @param {object} props - The component props.
 * @param {function} props.handleServerConnect - The function to call when the "Start" button is clicked.
 */
export default function WelcomeScreen({ handleServerConnect }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh", // Full viewport height
        width: "100vw", // Full viewport width
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 999, // High z-index to be on top
        // Background image styles
        backgroundImage: 'url("/images/source.gif")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Fade in={true} timeout={800}>
        <Paper
          elevation={12}
          sx={{
            p: { xs: 3, sm: 5 }, // Responsive padding
            borderRadius: 4,
            textAlign: "center",
            width: { xs: '90%', sm: 450 }, // Responsive width
            bgcolor: "rgba(30, 30, 30, 0.85)", // Dark, semi-transparent background
            color: "#fff",
            border: "1px solid #555",
            backdropFilter: 'blur(5px)', // Blur effect for the background
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
          }}
        >
          <Typography 
            variant="h4" 
            component="h1" 
            gutterBottom 
            sx={{ 
              mb: 4, 
              fontWeight: 'bold',
              letterSpacing: '1px'
            }}
          >
            Disguise Your Agent
          </Typography>

          <Typography variant="body1" sx={{ mb: 4, color: "lightgray" }}>
            Your mission, should you choose to accept it, is to create the perfect disguise and challenge your opponent to find the real agent.
          </Typography>

          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleServerConnect}
            startIcon={<PlayArrowIcon />}
            sx={{
              minWidth: "200px",
              p: '12px 24px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              borderRadius: '50px', // Pill-shaped button
              transition: "background-color 0.3s, transform 0.2s",
              '&:hover': {
                backgroundColor: 'primary.dark',
                transform: 'scale(1.05)'
              },
            }}
          >
            Start Mission
          </Button>
        </Paper>
      </Fade>
    </Box>
  );
}
