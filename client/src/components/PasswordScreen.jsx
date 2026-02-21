import React, { useState } from 'react';
import {
  Paper,
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  IconButton,
} from '@mui/material';
import KeyIcon from '@mui/icons-material/Key';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import './PasswordScreen.css'; // We will create this file next

// This component receives a function from its parent (App.jsx)
// to send the final password back up.
export default function PasswordScreen({ onSubmitPassword }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
    // Validate the password length
    if (password.length < 5 || password.length > 8) {
      setError('Password must be between 5 and 8 characters.');
      return; // Stop the submission
    }
    
    // If validation passes, clear any previous error and submit
    setError('');
    onSubmitPassword(password);
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="password-wrapper">
      <Paper elevation={12} className="password-container">
        <Typography 
          variant="h3" 
          component="h1" 
          gutterBottom
          sx={{ fontWeight: 'bold', color: 'var(--color-primary)' }}
        >
          Enter Key
        </Typography>

        <Typography variant="body1" sx={{ mb: 4, color: 'rgba(255, 255, 255, 0.7)' }}>
          Create a secret key for your disguise.
        </Typography>

        <Box sx={{ width: '80%', margin: '0 auto' }}>
          <TextField
            fullWidth
            variant="outlined"
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!error} // !!error converts the error string to a boolean
            helperText={error}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <KeyIcon sx={{ color: 'rgba(255, 255, 255, 0.7)'}} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleTogglePasswordVisibility}
                    edge="end"
                    sx={{ color: 'rgba(255, 255, 255, 0.7)'}}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
        </Box>

        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleSubmit}
            sx={{ px: 8, py: 1.5, fontWeight: 'bold', fontSize: '1rem' }}
          >
            Submit
          </Button>
        </Box>
      </Paper>
    </div>
  );
}
