'use client';

import { Box, Card, CardContent, CardActionArea, Grid, Typography } from '@mui/material';
import { PeopleOutline, ShoppingBagOutlined } from '@mui/icons-material';
import Link from 'next/link';

export default function Dashboard() {
  const dashboardItems = [
    {
      title: 'Users Management',
      description: 'View and manage users list, search, and view details',
      icon: PeopleOutline,
      href: '/users',
      color: '#1976d2',
    },
    {
      title: 'Products Catalog',
      description: 'Browse products, search, filter by category, and view details',
      icon: ShoppingBagOutlined,
      href: '/products',
      color: '#dc004e',
    },
  ];

  return (
    <Box sx={{ py: 3 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        {dashboardItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <Grid item xs={12} sm={6} md={4} key={item.href}>
              <Link href={item.href} style={{ textDecoration: 'none' }}>
                <Card
                  sx={{
                    height: '100%',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 24px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  <CardActionArea sx={{ height: '100%' }}>
                    <CardContent>
                      <IconComponent
                        sx={{
                          fontSize: 48,
                          color: item.color,
                          mb: 2,
                        }}
                      />
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {item.description}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Link>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
