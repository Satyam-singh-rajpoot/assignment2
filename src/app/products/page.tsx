'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import {
  Box,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  CircularProgress,
  Alert,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Rating,
  InputAdornment,
  Paper,
} from '@mui/material';
import { SearchOutlined, ArrowForwardOutlined } from '@mui/icons-material';
import Link from 'next/link';
import { useProductsStore } from '@/store/productsStore';

/**
 * Products List Page
 * Features:
 * - Display products in a responsive grid
 * - Pagination with limit and skip
 * - Search functionality
 * - Category filter dropdown
 * - Product preview cards with rating
 */
export default function ProductsPage() {
  const {
    products,
    isLoading,
    error,
    pagination,
    categories,
    fetchProducts,
    searchProducts,
    fetchProductsByCategory,
    fetchCategories,
  } = useProductsStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const limit = 12;

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Fetch initial products
  useEffect(() => {
    fetchProducts(0, limit);
  }, []);

  /**
   * Handle pagination change
   * Uses useCallback to prevent unnecessary re-renders
   */
  const handlePageChange = useCallback(
    (event: unknown, newPage: number) => {
      const skip = (newPage - 1) * limit;

      if (selectedCategory) {
        fetchProductsByCategory(selectedCategory, skip, limit);
      } else if (isSearching && searchQuery) {
        searchProducts(searchQuery, skip, limit);
      } else {
        fetchProducts(skip, limit);
      }
    },
    [limit, selectedCategory, isSearching, searchQuery, fetchProducts, searchProducts, fetchProductsByCategory]
  );

  /**
   * Handle search
   * Triggers API call with search query
   */
  const handleSearch = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (searchQuery.trim()) {
        setIsSearching(true);
        setSelectedCategory('');
        await searchProducts(searchQuery, 0, limit);
      } else {
        setIsSearching(false);
        await fetchProducts(0, limit);
      }
    },
    [searchQuery, limit, searchProducts, fetchProducts]
  );

  /**
   * Handle category filter change
   */
  const handleCategoryChange = useCallback(
    async (category: string) => {
      setSelectedCategory(category);
      setIsSearching(false);
      setSearchQuery('');

      if (category) {
        await fetchProductsByCategory(category, 0, limit);
      } else {
        await fetchProducts(0, limit);
      }
    },
    [limit, fetchProductsByCategory, fetchProducts]
  );

  /**
   * Clear all filters
   */
  const handleClearFilters = useCallback(async () => {
    setSearchQuery('');
    setSelectedCategory('');
    setIsSearching(false);
    await fetchProducts(0, limit);
  }, [fetchProducts, limit]);

  // Memoize current page calculation
  const currentPage = useMemo(
    () => Math.floor(pagination.skip / limit) + 1,
    [pagination.skip, limit]
  );

  // Memoize total pages calculation
  const totalPages = useMemo(
    () => Math.ceil(pagination.total / limit),
    [pagination.total, limit]
  );

  return (
    <Box sx={{ py: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        Products Catalog
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="flex-end">
          {/* Search */}
          <Grid item xs={12} sm={6} md={4}>
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
              <TextField
                fullWidth
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchOutlined />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                size="small"
              />
              <Button variant="contained" type="submit">
                Search
              </Button>
            </form>
          </Grid>

          {/* Category Filter */}
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedCategory}
                label="Category"
                onChange={(e) => handleCategoryChange(e.target.value)}
              >
                <MenuItem value="">All Categories</MenuItem>
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Clear Filters */}
          <Grid item xs={12} md={4}>
            <Button variant="outlined" fullWidth onClick={handleClearFilters}>
              Clear Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Results Info */}
      <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
        Showing {products.length > 0 ? pagination.skip + 1 : 0} to{' '}
        {Math.min(pagination.skip + limit, pagination.total)} of {pagination.total} products
      </Typography>

      {/* Products Grid */}
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
          <CircularProgress />
        </Box>
      ) : products.length > 0 ? (
        <>
          <Grid container spacing={3} sx={{ mb: 3 }}>
            {products.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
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
                    <CardActionArea sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <CardMedia
                        component="img"
                        height="200"
                        image={product.thumbnail}
                        alt={product.title}
                        sx={{ objectFit: 'cover' }}
                      />
                      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold', display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden' }}>
                          {product.title}
                        </Typography>

                        <Typography variant="caption" color="textSecondary" sx={{ mb: 1 }}>
                          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                        </Typography>

                        <Box sx={{ my: 1 }}>
                          <Rating
                            value={product.rating}
                            readOnly
                            precision={0.1}
                            size="small"
                          />
                          <Typography variant="caption" color="textSecondary">
                            ({product.rating})
                          </Typography>
                        </Box>

                        <Box sx={{ mt: 'auto' }}>
                          <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 'bold' }}>
                            ${product.price.toFixed(2)}
                          </Typography>
                          {product.discountPercentage > 0 && (
                            <Typography variant="caption" sx={{ color: '#d32f2f' }}>
                              {product.discountPercentage}% off
                            </Typography>
                          )}
                        </Box>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Link>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
            />
          </Box>
        </>
      ) : (
        <Box sx={{ p: 3, textAlign: 'center' }}>
          <Typography color="textSecondary">No products found</Typography>
        </Box>
      )}
    </Box>
  );
}
