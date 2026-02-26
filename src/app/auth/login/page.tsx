'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Demo credentials for DummyJSON API
  const demoCredentials = [
    { username: 'atuny0', password: 'password' },
    { username: 'hbingley1', password: 'password' },
    { username: 'adelaidee', password: 'password' },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    if (!username || !password) {
      setLoginError('Please fill in all fields');
      return;
    }

    try {
      await login(username, password);
      router.push('/dashboard');
    } catch (err) {
      setLoginError('Invalid username or password');
    }
  };

  const handleDemoLogin = async (demoUsername: string, demoPassword: string) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
    
    try {
      await login(demoUsername, demoPassword);
      router.push('/dashboard');
    } catch (err) {
      setLoginError('Demo login failed. Please try another account.');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          py: 2,
        }}
      >
        <Paper
          sx={{
            p: 4,
            width: '100%',
            borderRadius: 2,
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          }}
        >
          <Typography variant="h4" align="center" sx={{ mb: 1, fontWeight: 'bold' }}>
            Admin Dashboard
          </Typography>
          <Typography variant="body2" align="center" sx={{ mb: 3, color: 'text.secondary' }}>
            Sign in with your credentials
          </Typography>

          {(loginError || error) && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {loginError || error}
            </Alert>
          )}

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              margin="normal"
              variant="outlined"
              disabled={isLoading}
              placeholder="e.g., atuny0"
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              variant="outlined"
              disabled={isLoading}
              placeholder="e.g., password"
            />

            <Button
              fullWidth
              variant="contained"
              color="primary"
              sx={{ mt: 3, py: 1.5, fontSize: '1rem' }}
              onClick={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? <CircularProgress size={24} /> : 'Sign In'}
            </Button>
          </form>

          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle2" align="center" sx={{ mb: 2, color: 'text.secondary' }}>
              Demo Credentials (DummyJSON API):
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr', gap: 1 }}>
              {demoCredentials.map((cred) => (
                <Button
                  key={cred.username}
                  variant="outlined"
                  size="small"
                  onClick={() => handleDemoLogin(cred.username, cred.password)}
                  disabled={isLoading}
                  sx={{ textTransform: 'none' }}
                >
                  Try as {cred.username}
                </Button>
              ))}
            </Box>
          </Box>

          <Box sx={{ mt: 3, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
            <Typography variant="caption" display="block">
              <strong>Note:</strong> This is a demo application using the public DummyJSON API.
              No sensitive information is stored.
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
