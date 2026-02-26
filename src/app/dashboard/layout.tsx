'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Box, AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import { useAuthStore } from '@/store/authStore';
import { LogoutOutlined } from '@mui/icons-material';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { token, user, logout } = useAuthStore();

  useEffect(() => {
    // Protect dashboard - redirect if not authenticated
    if (!token) {
      router.push('/auth/login');
    }
  }, [token, router]);

  if (!token) {
    return null; // Loading state while redirecting
  }

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Admin Dashboard
          </Typography>
          <Typography variant="body2" sx={{ mr: 3 }}>
            Welcome, {user?.firstName} {user?.lastName}
          </Typography>
          <Button
            color="inherit"
            startIcon={<LogoutOutlined />}
            onClick={handleLogout}
            sx={{ textTransform: 'none' }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 3, flex: 1 }}>
        {children}
      </Container>

      <Box
        component="footer"
        sx={{
          py: 2,
          px: 2,
          mt: 'auto',
          backgroundColor: '#f5f5f5',
          borderTop: '1px solid #ddd',
          textAlign: 'center',
        }}
      >
        <Typography variant="caption" color="textSecondary">
          © 2024 Admin Dashboard. Built with Next.js, MUI & Zustand.
        </Typography>
      </Box>
    </Box>
  );
}
