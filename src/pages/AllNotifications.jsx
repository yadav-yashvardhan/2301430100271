import React, { useEffect, useState } from 'react'
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
  Alert,
  Typography,
  Grid,
  Chip,
  Button
} from '@mui/material'
import FilterListIcon from '@mui/icons-material/FilterList'
import { fetchNotifications } from '../utils/api'
import { getViewedIds, markAsViewed, markAllAsViewed, resetViewed } from '../utils/viewedState'

function AllNotifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [filterType, setFilterType] = useState('All')
  const [viewedIds, setViewedIds] = useState(new Set())
  const itemsPerPage = 5

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        setLoading(true)
        const data = await fetchNotifications()
        setNotifications(data || [])
        setViewedIds(getViewedIds())
        setError(null)
      } catch (err) {
        setError('Failed to load notifications')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    loadNotifications()
  }, [])

  // Filter notifications
  const filteredNotifications = (Array.isArray(notifications) ? notifications : []).filter(n => {
    if (filterType === 'All') return true
    return n.type === filterType
  })

  // Paginate
  const startIndex = (page - 1) * itemsPerPage
  const paginatedNotifications = filteredNotifications.slice(startIndex, startIndex + itemsPerPage)
  const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage)

  const handlePageChange = (event, value) => {
    setPage(value)
  }

  const handleFilterChange = (event) => {
    setFilterType(event.target.value)
    setPage(1)
  }

  const handleMarkAsViewed = (id) => {
    const updated = markAsViewed(id)
    setViewedIds(updated)
  }

  const handleMarkAllAsViewed = () => {
    const idsToMark = filteredNotifications.map(n => n.id)
    const updated = markAllAsViewed(idsToMark)
    setViewedIds(updated)
  }
  
  const handleResetUnread = () => {
    const updated = resetViewed()
    setViewedIds(updated)
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress sx={{ color: '#667eea' }} size={60} />
      </Box>
    )
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'Placement':
        return { bg: '#f5576c', light: 'rgba(245, 87, 108, 0.1)' }
      case 'Result':
        return { bg: '#00f2fe', light: 'rgba(0, 242, 254, 0.1)' }
      case 'Event':
        return { bg: '#43e97b', light: 'rgba(67, 233, 123, 0.1)' }
      default:
        return { bg: '#667eea', light: 'rgba(102, 126, 234, 0.1)' }
    }
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h3" 
          sx={{ 
            fontWeight: 800,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1,
          }}
        >
          All Notifications
        </Typography>
        <Typography 
          variant="body1"
          sx={{ 
            color: '#666',
            fontSize: '1rem',
          }}
        >
          Browse and filter through all your notifications.
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }} alignItems="center">
        <Grid item xs={12} sm={6} md={3}>
          <FormControl fullWidth>
            <InputLabel sx={{ '&.Mui-focused': { color: '#667eea' } }}>Filter by Type</InputLabel>
            <Select 
              value={filterType} 
              label="Filter by Type" 
              onChange={handleFilterChange}
              sx={{
                borderRadius: 2,
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: '#667eea',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#667eea',
                  },
                },
              }}
            >
              <MenuItem value="All">All Types</MenuItem>
              <MenuItem value="Placement">🎯 Placement</MenuItem>
              <MenuItem value="Result">✅ Result</MenuItem>
              <MenuItem value="Event">📅 Event</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={5}>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button
              variant="contained"
              onClick={handleMarkAllAsViewed}
              disabled={filteredNotifications.every(n => viewedIds.has(n.id))}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: 2,
                py: 1.2,
                px: 2,
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 16px rgba(102, 126, 234, 0.3)',
                }
              }}
            >
              ✓ Mark Filtered as Read
            </Button>
            <Button
              variant="outlined"
              onClick={handleResetUnread}
              disabled={viewedIds.size === 0}
              sx={{
                borderColor: '#f5576c',
                color: '#f5576c',
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: 2,
                py: 1.2,
                px: 2,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: '#f5576c',
                  background: 'rgba(245, 87, 108, 0.05)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              ↺ Reset All to Unread
            </Button>
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
              borderRadius: 2,
              border: '1px solid rgba(102, 126, 234, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <FilterListIcon sx={{ color: '#667eea' }} />
            <Typography variant="body2" sx={{ color: '#666' }}>
              Unread: <strong>{filteredNotifications.filter(n => !viewedIds.has(n.id)).length}</strong> | Total: <strong>{filteredNotifications.length}</strong>
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {filteredNotifications.length === 0 ? (
        <Alert 
          severity="info"
          sx={{
            borderRadius: 2,
            background: 'rgba(33, 150, 243, 0.1)',
            border: '1px solid rgba(33, 150, 243, 0.2)',
            color: '#1976d2',
          }}
        >
          No notifications found
        </Alert>
      ) : (
        <>
          <TableContainer 
            component={Paper}
            elevation={0}
            sx={{
              borderRadius: 2,
              border: '1px solid rgba(0, 0, 0, 0.05)',
              overflow: 'hidden',
            }}
          >
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%)',
                    '& th': {
                      fontWeight: 700,
                      color: '#333',
                      fontSize: '0.95rem',
                      textTransform: 'uppercase',
                      letterSpacing: 0.5,
                      borderBottom: '2px solid rgba(102, 126, 234, 0.2)',
                    }
                  }}
                >
                  <TableCell align="center">Status</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell align="center">Type</TableCell>
                  <TableCell>Message</TableCell>
                  <TableCell align="right">Created At</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedNotifications.map((notification, index) => {
                  const isRead = viewedIds.has(notification.id)
                  return (
                    <TableRow 
                      key={notification.id || index}
                      onClick={() => handleMarkAsViewed(notification.id)}
                      sx={{
                        cursor: 'pointer',
                        opacity: isRead ? 0.65 : 1,
                        backgroundColor: isRead ? 'rgba(0, 0, 0, 0.02)' : 'inherit',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          background: 'rgba(102, 126, 234, 0.05)',
                          transform: 'scale(1.002)',
                        },
                        '& td': {
                          borderBottomColor: 'rgba(0, 0, 0, 0.05)',
                          py: 2,
                        }
                      }}
                    >
                      <TableCell align="center" onClick={(e) => e.stopPropagation()}>
                        {isRead ? (
                          <Chip 
                            label="Read" 
                            size="small" 
                            variant="outlined"
                            sx={{ color: '#999', borderColor: '#ccc', borderRadius: 1 }}
                          />
                        ) : (
                          <Chip 
                            label="New" 
                            size="small" 
                            sx={{ 
                              background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)', 
                              color: 'white', 
                              fontWeight: 700,
                              borderRadius: 1,
                              animation: 'pulse 2s infinite',
                              '@keyframes pulse': {
                                '0%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(0, 242, 254, 0.4)' },
                                '70%': { transform: 'scale(1.05)', boxShadow: '0 0 0 6px rgba(0, 242, 254, 0)' },
                                '100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(0, 242, 254, 0)' }
                              }
                            }}
                          />
                        )}
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontWeight: 600, color: '#333' }}>
                          {notification.title || 'N/A'}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={notification.type}
                          sx={{
                            background: getTypeColor(notification.type).light,
                            color: getTypeColor(notification.type).bg,
                            fontWeight: 600,
                            fontSize: '0.8rem',
                            borderRadius: 1,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ color: '#666', fontSize: '0.9rem' }}>
                          {notification.message || 'N/A'}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography sx={{ color: '#999', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                          {new Date(notification.createdAt).toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell align="center" onClick={(e) => e.stopPropagation()}>
                        {!isRead && (
                          <Button 
                            variant="text" 
                            size="small"
                            onClick={() => handleMarkAsViewed(notification.id)}
                            sx={{ 
                              textTransform: 'none', 
                              color: '#667eea', 
                              fontWeight: 600,
                              '&:hover': {
                                background: 'rgba(102, 126, 234, 0.08)'
                              }
                            }}
                          >
                            Mark Read
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              color="standard"
              sx={{
                '& .Mui-selected': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white !important',
                }
              }}
            />
          </Box>
        </>
      )}
    </Box>
  )
}

export default AllNotifications
