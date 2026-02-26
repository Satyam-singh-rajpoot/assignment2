'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import {
  Box,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  CircularProgress,
  Alert,
  Button,
  InputAdornment,
} from '@mui/material';
import { SearchOutlined, ArrowForwardOutlined } from '@mui/icons-material';
import Link from 'next/link';
import { useUsersStore } from '@/store/usersStore';

/**
 * Users List Page
 * Features:
 * - Display users in a responsive table
 * - Pagination with limit and skip
 * - Search functionality
 * - Link to individual user details
 */
export default function UsersPage() {
  const {
    users,
    isLoading,
    error,
    pagination,
    fetchUsers,
    searchUsers,
  } = useUsersStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const limit = 10;

  // Fetch initial users
  useEffect(() => {
    fetchUsers(0, limit);
  }, []);

  /**
   * Handle pagination change
   * Uses useCallback to prevent unnecessary re-renders
   */
  const handlePageChange = useCallback(
    (event: unknown, newPage: number) => {
      const skip = newPage * limit;
      if (isSearching && searchQuery) {
        searchUsers(searchQuery, skip, limit);
      } else {
        fetchUsers(skip, limit);
      }
    },
    [limit, isSearching, searchQuery, fetchUsers, searchUsers]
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
        await searchUsers(searchQuery, 0, limit);
      } else {
        setIsSearching(false);
        await fetchUsers(0, limit);
      }
    },
    [searchQuery, limit, searchUsers, fetchUsers]
  );

  /**
   * Clear search
   */
  const handleClearSearch = useCallback(async () => {
    setSearchQuery('');
    setIsSearching(false);
    await fetchUsers(0, limit);
  }, [fetchUsers, limit]);

  // Memoize current page calculation
  const currentPage = useMemo(
    () => Math.floor(pagination.skip / limit),
    [pagination.skip, limit]
  );

  return (
    <Box sx={{ py: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        Users Management
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Search Form */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <form onSubmit={handleSearch}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <TextField
              fullWidth
              placeholder="Search users by name or email..."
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
            <Button variant="contained" type="submit" sx={{ minWidth: 100 }}>
              Search
            </Button>
            {isSearching && (
              <Button variant="outlined" onClick={handleClearSearch} sx={{ minWidth: 100 }}>
                Clear
              </Button>
            )}
          </Box>
        </form>
      </Paper>

      {/* Results Info */}
      <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
        Showing {users.length > 0 ? pagination.skip + 1 : 0} to{' '}
        {Math.min(pagination.skip + limit, pagination.total)} of {pagination.total} users
      </Typography>

      {/* Users Table */}
      <TableContainer component={Paper}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : users.length > 0 ? (
          <>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Gender</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Phone</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Company</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} sx={{ '&:hover': { backgroundColor: '#f9f9f9' } }}>
                    <TableCell>
                      {user.firstName} {user.lastName}
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.gender}</TableCell>
                    <TableCell>{user.phone}</TableCell>
                    <TableCell>{user.company?.name || 'N/A'}</TableCell>
                    <TableCell>
                      <Link href={`/users/${user.id}`}>
                        <Button
                          size="small"
                          variant="outlined"
                          endIcon={<ArrowForwardOutlined />}
                        >
                          View
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <TablePagination
              rowsPerPageOptions={[]}
              component="div"
              count={pagination.total}
              rowsPerPage={limit}
              page={currentPage}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography color="textSecondary">No users found</Typography>
          </Box>
        )}
      </TableContainer>
    </Box>
  );
}
