'use client';

import { useEffect, useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  CircularProgress,
  Alert,
  Divider,
  Rating,
  Chip,
} from '@mui/material';
import { ArrowBackOutlined, ShoppingCartOutlined } from '@mui/icons-material';
import Link from 'next/link';
import Image from 'next/image';
import { useProductsStore } from '@/store/productsStore';

/**
 * Single Product View Page
 * Features:
 * - Display full product details
 * - Image carousel
 * - Product specifications
 * - Rating and reviews
 * - Back to products link
 */
export default function ProductDetailPage() {
  const params = useParams();
  const productId = Number(params.id);
  
  const { selectedProduct, isLoading, error, fetchProductById } = useProductsStore();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    if (productId) {
      fetchProductById(productId);
    }
  }, [productId, fetchProductById]);

  // Memoize product details to prevent unnecessary re-renders
  const productDetails = useMemo(() => {
    if (!selectedProduct) return null;

    return {
      title: selectedProduct.title,
      price: selectedProduct.price,
      discount: selectedProduct.discountPercentage,
      rating: selectedProduct.rating,
      stock: selectedProduct.stock,
      category: selectedProduct.category,
      description: selectedProduct.description,
      images: selectedProduct.images || [],
      thumbnail: selectedProduct.thumbnail,
      brand: selectedProduct.brand || 'N/A',
      sku: selectedProduct.sku || 'N/A',
      weight: selectedProduct.weight || 'N/A',
      dimensions: selectedProduct.dimensions || {},
      warranty: selectedProduct.warrantyInformation || 'No warranty info',
      shipping: selectedProduct.shippingInformation || 'Standard shipping',
      reviews: selectedProduct.reviews || [],
    };
  }, [selectedProduct]);

  // Get all images including thumbnail
  const allImages = useMemo(() => {
    if (!productDetails) return [];
    return [productDetails.thumbnail, ...(productDetails.images || [])];
  }, [productDetails]);

  const calculateDiscountedPrice = (price: number, discount: number) => {
    return (price - (price * discount) / 100).toFixed(2);
  };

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

  if (!productDetails) {
    return (
      <Alert severity="warning">Product not found</Alert>
    );
  }

  return (
    <Box sx={{ py: 3 }}>
      <Link href="/products">
        <Button startIcon={<ArrowBackOutlined />} sx={{ mb: 3 }}>
          Back to Products
        </Button>
      </Link>

      <Paper sx={{ p: 3 }}>
        <Grid container spacing={3}>
          {/* Images Section */}
          <Grid item xs={12} md={5}>
            <Box sx={{ mb: 2 }}>
              <Box
                sx={{
                  width: '100%',
                  height: 400,
                  backgroundColor: '#f5f5f5',
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  mb: 2,
                }}
              >
                <Box
                  component="img"
                  src={allImages[selectedImageIndex]}
                  alt={productDetails.title}
                  sx={{
                    maxWidth: '100%',
                    maxHeight: 400,
                    objectFit: 'contain',
                  }}
                />
              </Box>

              {/* Thumbnails */}
              {allImages.length > 1 && (
                <Box sx={{ display: 'flex', gap: 1, overflow: 'auto' }}>
                  {allImages.map((image, index) => (
                    <Box
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      sx={{
                        width: 80,
                        height: 80,
                        backgroundColor: '#f5f5f5',
                        borderRadius: 1,
                        cursor: 'pointer',
                        border: selectedImageIndex === index ? '2px solid #1976d2' : 'none',
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        component="img"
                        src={image}
                        alt={`Thumbnail ${index}`}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </Grid>

          {/* Product Info Section */}
          <Grid item xs={12} md={7}>
            <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>
              {productDetails.title}
            </Typography>

            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Rating value={productDetails.rating} readOnly precision={0.1} />
              <Typography variant="body2" color="textSecondary">
                ({productDetails.rating})
              </Typography>
              <Chip
                label={productDetails.category.toUpperCase()}
                size="small"
                variant="outlined"
              />
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Price Section */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  ${calculateDiscountedPrice(productDetails.price, productDetails.discount)}
                </Typography>
                {productDetails.discount > 0 && (
                  <>
                    <Typography
                      variant="h6"
                      sx={{ textDecoration: 'line-through', color: 'textSecondary' }}
                    >
                      ${productDetails.price.toFixed(2)}
                    </Typography>
                    <Chip
                      label={`${productDetails.discount}% OFF`}
                      color="error"
                      size="small"
                    />
                  </>
                )}
              </Box>
            </Box>

            {/* Stock Status */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="textSecondary">
                Stock Status
              </Typography>
              <Chip
                label={
                  productDetails.stock > 0
                    ? `${productDetails.stock} items in stock`
                    : 'Out of Stock'
                }
                color={productDetails.stock > 0 ? 'success' : 'error'}
                variant="outlined"
              />
            </Box>

            {/* Action Buttons */}
            <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
              <Button
                variant="contained"
                color="primary"
                startIcon={<ShoppingCartOutlined />}
                fullWidth
                disabled={productDetails.stock === 0}
              >
                Add to Cart
              </Button>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Product Details */}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Brand
                </Typography>
                <Typography variant="body1">{productDetails.brand}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  SKU
                </Typography>
                <Typography variant="body1">{productDetails.sku}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Weight
                </Typography>
                <Typography variant="body1">{productDetails.weight}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="textSecondary">
                  Warranty
                </Typography>
                <Typography variant="body1">{productDetails.warranty}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="textSecondary">
                  Shipping
                </Typography>
                <Typography variant="body1">{productDetails.shipping}</Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* Description */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
            Description
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ lineHeight: 1.6 }}>
            {productDetails.description}
          </Typography>
        </Box>

        {/* Reviews */}
        {productDetails.reviews.length > 0 && (
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Reviews ({productDetails.reviews.length})
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {productDetails.reviews.slice(0, 3).map((review: any, index: number) => (
                <Paper key={index} sx={{ p: 2 }}>
                  <Box sx={{ mb: 1 }}>
                    <Rating value={review.rating} readOnly size="small" />
                    <Typography variant="caption" color="textSecondary">
                      by {review.reviewerName}
                    </Typography>
                  </Box>
                  <Typography variant="body2">{review.comment}</Typography>
                </Paper>
              ))}
            </Box>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
