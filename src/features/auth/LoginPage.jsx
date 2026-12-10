import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  keyframes,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import logoUrl from '../../assets/mark-exhaust-logo.svg';

const sparkDriftA = keyframes`
  0% {
    transform: translate3d(0, 0, 0) scale(0.4);
    opacity: 0;
  }
  20% {
    opacity: 0.9;
    transform: translate3d(14px, -28px, 0) scale(1);
  }
  60% {
    opacity: 0.55;
    transform: translate3d(-10px, -78px, 0) scale(0.85);
  }
  100% {
    transform: translate3d(18px, -135px, 0) scale(0.2);
    opacity: 0;
  }
`;

const sparkDriftB = keyframes`
  0% {
    transform: translate3d(0, 0, 0) scale(0.3);
    opacity: 0;
  }
  25% {
    opacity: 0.85;
    transform: translate3d(-18px, -35px, 0) scale(1);
  }
  70% {
    opacity: 0.4;
    transform: translate3d(12px, -92px, 0) scale(0.7);
  }
  100% {
    transform: translate3d(-8px, -145px, 0) scale(0.15);
    opacity: 0;
  }
`;

const BACKGROUND_SPARKS = [
  { left: '8%', top: '26%', size: 4, color: '#38bdf8', anim: sparkDriftA, dur: '6.5s', delay: '0s' },
  { left: '16%', top: '74%', size: 3, color: '#facc15', anim: sparkDriftB, dur: '7.2s', delay: '1.1s' },
  { left: '24%', top: '45%', size: 3.5, color: '#7dd3fc', anim: sparkDriftA, dur: '5.8s', delay: '2.3s' },
  { left: '33%', top: '85%', size: 3, color: '#fb923c', anim: sparkDriftB, dur: '8s', delay: '0.6s' },
  { left: '42%', top: '20%', size: 4, color: '#38bdf8', anim: sparkDriftB, dur: '6.8s', delay: '3.1s' },
  { left: '53%', top: '68%', size: 3, color: '#fde047', anim: sparkDriftA, dur: '7.5s', delay: '1.7s' },
  { left: '62%', top: '32%', size: 3.5, color: '#7dd3fc', anim: sparkDriftB, dur: '6.2s', delay: '2.8s' },
  { left: '71%', top: '80%', size: 4, color: '#38bdf8', anim: sparkDriftA, dur: '7.8s', delay: '0.9s' },
  { left: '80%', top: '42%', size: 3, color: '#fb923c', anim: sparkDriftB, dur: '6.4s', delay: '1.9s' },
  { left: '88%', top: '64%', size: 4, color: '#fde047', anim: sparkDriftA, dur: '7.1s', delay: '3.4s' },
  { left: '93%', top: '24%', size: 3, color: '#38bdf8', anim: sparkDriftB, dur: '6.9s', delay: '0.4s' },
  { left: '12%', top: '52%', size: 2.5, color: '#bae6fd', anim: sparkDriftA, dur: '8.2s', delay: '2.6s' },
];

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (username.trim() === 'admin' && password === 'mark@123') {
      setError('');
      onLogin({ username: 'admin', role: 'Plant Supervisor' });
    } else {
      setError('Invalid credentials. Use admin / mark@123 for demo access.');
    }
  };

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 3,
        background:
          'radial-gradient(circle at 50% 18%, rgba(14, 165, 233, 0.16) 0%, transparent 45%), radial-gradient(circle at top right, #0e2a4d 0%, #061325 65%)',
      }}
    >
      {/* Continuous Floating Sparks Background */}
      <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {BACKGROUND_SPARKS.map((spark, idx) => (
          <Box
            key={idx}
            sx={{
              position: 'absolute',
              left: spark.left,
              top: spark.top,
              width: spark.size,
              height: spark.size,
              borderRadius: '50%',
              bgcolor: spark.color,
              boxShadow: `0 0 10px ${spark.color}`,
              animation: `${spark.anim} ${spark.dur} linear infinite`,
              animationDelay: spark.delay,
            }}
          />
        ))}
      </Box>

      {/* Centered Login Card */}
      <Card
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 440,
          borderRadius: 3,
          bgcolor: 'rgba(10, 24, 45, 0.88)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(56, 189, 248, 0.24)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
        }}
      >
        <CardContent sx={{ px: { xs: 3, sm: 4.5 }, py: { xs: 3.5, sm: 4.5 } }}>
          {/* Header Section: Centered Logo, Title, and Subtitle */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              mb: 4,
            }}
          >
            <Box
              sx={{
                bgcolor: '#ffffff',
                px: 2.5,
                py: 1.1,
                mb: 2.5,
                borderRadius: 2,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.28)',
              }}
            >
              <Box
                component="img"
                src={logoUrl}
                alt="Mark Exhaust Systems Ltd."
                sx={{
                  height: 44,
                  width: 'auto',
                  maxWidth: 220,
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </Box>

            <Typography
              variant="h5"
              fontWeight={700}
              color="text.primary"
              sx={{ width: '100%', textAlign: 'center', letterSpacing: '-0.01em' }}
            >
              Plant Operations Portal
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ width: '100%', textAlign: 'center', mt: 0.75 }}
            >
              Sign in to monitor real-time production &amp; OEE
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2.5}>
              <TextField
                label="Username"
                fullWidth
                size="medium"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlinedIcon fontSize="small" color="primary" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                label="Password"
                type={showPassword ? 'text' : 'password'}
                fullWidth
                size="medium"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon fontSize="small" color="primary" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        size="small"
                      >
                        {showPassword ? (
                          <VisibilityOff fontSize="small" />
                        ) : (
                          <Visibility fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{
                  mt: 0.5,
                  py: 1.4,
                  borderRadius: 2,
                  fontWeight: 700,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
                  boxShadow: '0 8px 22px rgba(14, 165, 233, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)',
                  },
                }}
              >
                Sign In to Dashboard
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}