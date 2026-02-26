'use client';

import { useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Button,
  CircularProgress,
  Alert,
  Divider,
} from '@mui/material';
import { ArrowBackOutlined } from '@mui/icons-material';
import Link from 'next/link';
import { useUsersStore } from '@/store/usersStore';

/**
 * Single User View Page
 * Features:
 * - Display full user details
 * - Back to users link
 * - Responsive grid layout
 * - Memoized rendering for performance
 */
export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const userId = Number(params.id);
  
  const { selectedUser, isLoading, error, fetchUserById } = useUsersStore();

  useEffect(() => {
    if (userId) {
      fetchUserById(userId);
    }
  }, [userId, fetchUserById]);

  // Memoize user details to prevent unnecessary re-renders
  const userDetails = useMemo(() => {
    if (!selectedUser) return null;

    return {
      name: `${selectedUser.firstName} ${selectedUser.lastName}`,
      email: selectedUser.email,
      phone: selectedUser.phone,
      gender: selectedUser.gender,
      age: selectedUser.age,
      company: selectedUser.company?.name || 'N/A',
      department: selectedUser.company?.department || 'N/A',
      address: selectedUser.address?.address || 'N/A',
      city: selectedUser.address?.city || 'N/A',
      state: selectedUser.address?.state || 'N/A',
      country: selectedUser.address?.country || 'N/A',
      username: selectedUser.username,
      website: selectedUser.website || 'N/A',
    };
  }, [selectedUser]);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">{error}</Alert>
    );
  }

  if (!userDetails) {
    return (
      <Alert severity="warning">User not found</Alert>
    );
  }

  return (
    <Box sx={{ py: 3 }}>
      <Link href="/users">
        <Button startIcon={<ArrowBackOutlined />} sx={{ mb: 3 }}>
          Back to Users
        </Button>
      </Link>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>
          {userDetails.name}
        </Typography>

        <Divider sx={{ mb: 3 }} />

        {/* Personal Information */}
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
          Personal Information
        </Typography>

        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Email
            </Typography>
            <Typography variant="body1">{userDetails.email}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Phone
            </Typography>
            <Typography variant="body1">{userDetails.phone}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Username
            </Typography>
            <Typography variant="body1">{userDetails.username}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Gender
            </Typography>
            <Typography variant="body1">{userDetails.gender}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Age
            </Typography>
            <Typography variant="body1">{userDetails.age}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Website
            </Typography>
            <Typography variant="body1">{userDetails.website}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ mb: 3 }} />

        {/* Work Information */}
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
          Work Information
        </Typography>

        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Company
            </Typography>
            <Typography variant="body1">{userDetails.company}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Department
            </Typography>
            <Typography variant="body1">{userDetails.department}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ mb: 3 }} />

        {/* Address Information */}
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
          Address
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="body2" color="textSecondary">
              Address
            </Typography>
            <Typography variant="body1">{userDetails.address}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              City
            </Typography>
            <Typography variant="body1">{userDetails.city}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              State
            </Typography>
            <Typography variant="body1">{userDetails.state}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Country
            </Typography>
            <Typography variant="body1">{userDetails.country}</Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
