import React, { useEffect, useState } from 'react'
import {
  Box,
  Paper,
  Card,
  CardContent,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  CircularProgress,
  Alert,
  Typography,
  Grid,
  Chip,
  LinearProgress,
  Button
} from '@mui/material'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import { fetchNotifications } from '../utils/api'
import { getTopNotifications } from '../utils/priorityCalculator'
import { getViewedIds, markAsViewed, markAllAsViewed } from '../utils/viewedState'

function PriorityInbox() {
  const [topNotifications, setTopNotifications] = useState([])
  const [allNotifications, setAllNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [limit, setLimit] = useState(10)
  const [viewedIds, setViewedIds] = useState(new Set())

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        setLoading(true)
        const data = await fetchNotifications()
        setAllNotifications(data || [])
        setViewedIds(getViewedIds())
        const top = getTopNotifications(data || [], limit)
        setTopNotifications(top)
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

  const handleLimitChange = (event) => {
    const newLimit = event.target.value
    setLimit(newLimit)
    const top = getTopNotifications(allNotifications, newLimit)
    setTopNotifications(top)
  }

  const handleMarkAsViewed = (id) => {
    const updated = markAsViewed(id)
    setViewedIds(updated)
  }

  const handleMarkAllAsViewed = () => {
    const idsToMark = topNotifications.map(n => n.id)
    const updated = markAllAsViewed(idsToMark)
    setViewedIds(updated)
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'Placement':
        return { gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', icon: '🎯', light: 'rgba(245, 87, 108, 0.1)' }
      case 'Result':
        return { gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', icon: '✅', light: 'rgba(0, 242, 254, 0.1)' }
      case 'Event':
        return { gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', icon: '📅', light: 'rgba(67, 233, 123, 0.1)' }
      default:
        return { gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', icon: '📬', light: 'rgba(102, 126, 234, 0.1)' }
    }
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
          Priority Inbox
        </Typography>
        <Typography 
          variant="body1"
          sx={{ 
            color: '#666',
            fontSize: '1rem',
          }}
        >
          Your most important notifications ranked by priority.
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }} alignItems="center">
        <Grid item xs={12} sm={6} md={3}>
          <FormControl fullWidth>
            <InputLabel sx={{ '&.Mui-focused': { color: '#667eea' } }}>Show Top</InputLabel>
            <Select 
              value={limit} 
              label="Show Top" 
              onChange={handleLimitChange}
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
              <MenuItem value={10}>🔝 Top 10</MenuItem>
              <MenuItem value={15}>🔝 Top 15</MenuItem>
              <MenuItem value={20}>🔝 Top 20</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={5}>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button
              variant="contained"
              onClick={handleMarkAllAsViewed}
              disabled={topNotifications.every(n => viewedIds.has(n.id))}
              sx={{
                background: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)',
                color: 'white',
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: 2,
                py: 1.2,
                px: 2,
                boxShadow: '0 4px 12px rgba(245, 87, 108, 0.2)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 16px rgba(245, 87, 108, 0.3)',
                }
              }}
            >
              ✓ Mark All Top as Read
            </Button>
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.1) 0%, rgba(245, 87, 108, 0.1) 100%)',
              borderRadius: 2,
              border: '1px solid rgba(245, 87, 108, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <LocalFireDepartmentIcon sx={{ color: '#f5576c' }} />
            <Typography variant="body2" sx={{ color: '#666' }}>
              Unread Top: <strong>{topNotifications.filter(n => !viewedIds.has(n.id)).length}</strong> | Total Top: <strong>{topNotifications.length}</strong>
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {topNotifications.length === 0 ? (
        <Alert 
          severity="info"
          sx={{
            borderRadius: 2,
            background: 'rgba(33, 150, 243, 0.1)',
            border: '1px solid rgba(33, 150, 243, 0.2)',
            color: '#1976d2',
          }}
        >
          No notifications available
        </Alert>
      ) : (
        <Grid container spacing={2}>
          {topNotifications.map((notification, index) => {
            const colors = getTypeColor(notification.type)
            const maxScore = 150
            const scorePercentage = (notification.priorityScore / maxScore) * 100
            const isRead = viewedIds.has(notification.id)
            
            return (
              <Grid item xs={12} key={notification.id || index}>
                <Card
                  onClick={() => handleMarkAsViewed(notification.id)}
                  elevation={0}
                  sx={{
                    cursor: 'pointer',
                    opacity: isRead ? 0.65 : 1,
                    position: 'relative',
                    overflow: 'hidden',
                    border: '1px solid rgba(102, 126, 234, 0.1)',
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    background: isRead ? 'rgba(240, 240, 240, 0.4)' : 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(10px)',
                    '&:before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: '4px',
                      background: isRead ? '#ccc' : colors.gradient,
                    },
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 32px rgba(102, 126, 234, 0.2)',
                      borderColor: '#667eea',
                    },
                  }}
                >
                  <CardContent sx={{ pl: 3 }}>
                    <Grid container spacing={2} alignItems="flex-start">
                      <Grid item xs={12} sm="auto">
                        <Box
                          sx={{
                            background: isRead ? '#ccc' : colors.gradient,
                            color: 'white',
                            p: 2,
                            borderRadius: 2,
                            minWidth: '70px',
                            textAlign: 'center',
                            fontWeight: 'bold',
                            fontSize: '1.2rem',
                            boxShadow: isRead ? 'none' : '0 8px 16px rgba(102, 126, 234, 0.3)',
                          }}
                        >
                          #{index + 1}
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: isRead ? '#777' : '#333', flex: 1 }}>
                            {colors.icon} {notification.title || 'No Title'}
                          </Typography>
                          
                          {/* Read/Unread badge */}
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
                                animation: 'pulseCard 2s infinite',
                                '@keyframes pulseCard': {
                                  '0%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(0, 242, 254, 0.4)' },
                                  '70%': { transform: 'scale(1.05)', boxShadow: '0 0 0 6px rgba(0, 242, 254, 0)' },
                                  '100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(0, 242, 254, 0)' }
                                }
                              }}
                            />
                          )}
                        </Box>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: isRead ? '#888' : '#666',
                            mb: 2,
                            lineHeight: 1.6,
                          }}
                        >
                          {notification.message || 'No Message'}
                        </Typography>

                        <Box sx={{ mb: 2 }}>
                          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1 }}>
                            <Chip
                              label={notification.type}
                              size="small"
                              sx={{
                                background: isRead ? '#e0e0e0' : colors.light,
                                color: isRead ? '#666' : colors.gradient.split(', ')[1].split(' ')[0],
                                fontWeight: 600,
                              }}
                            />
                            <Chip
                              icon={<TrendingUpIcon />}
                              label={`Score: ${notification.priorityScore.toFixed(0)}`}
                              size="small"
                              color="primary"
                              variant="outlined"
                              sx={{
                                color: isRead ? '#888' : 'inherit',
                                borderColor: isRead ? '#ccc' : 'inherit',
                                '& .MuiChip-icon': {
                                  color: isRead ? '#999' : 'inherit'
                                }
                              }}
                            />
                            
                            {/* Action to Mark Read */}
                            {!isRead && (
                              <Button
                                size="small"
                                variant="text"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleMarkAsViewed(notification.id);
                                }}
                                sx={{
                                  textTransform: 'none',
                                  color: '#667eea',
                                  fontWeight: 600,
                                  ml: 'auto',
                                  p: 0,
                                  minWidth: 0,
                                  '&:hover': {
                                    background: 'transparent',
                                    textDecoration: 'underline'
                                  }
                                }}
                              >
                                Mark as Read
                              </Button>
                            )}
                          </Box>
                          <Box sx={{ mb: 1 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                              <Typography variant="caption" sx={{ fontWeight: 600, color: '#666' }}>
                                Priority Level
                              </Typography>
                              <Typography variant="caption" sx={{ fontWeight: 700, color: isRead ? '#999' : '#667eea' }}>
                                {scorePercentage.toFixed(0)}%
                              </Typography>
                            </Box>
                            <LinearProgress 
                              variant="determinate" 
                              value={scorePercentage}
                              sx={{
                                height: 6,
                                borderRadius: 3,
                                background: 'rgba(0, 0, 0, 0.05)',
                                '& .MuiLinearProgress-bar': {
                                  background: isRead ? '#ccc' : colors.gradient,
                                  borderRadius: 3,
                                },
                              }}
                            />
                          </Box>
                        </Box>

                        <Typography 
                          variant="caption" 
                          sx={{ 
                            color: '#999',
                            display: 'block',
                            fontSize: '0.8rem',
                          }}
                        >
                          📅 {new Date(notification.createdAt).toLocaleString()}
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      )}

      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 3,
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 247, 255, 0.95) 100%)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          mt: 4,
        }}
      >
        <Typography 
          variant="h6" 
          sx={{ 
            mb: 3, 
            fontWeight: 700,
            color: '#333',
            fontSize: '1.1rem',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <LocalFireDepartmentIcon sx={{ color: '#f5576c' }} />
          How Priority is Calculated
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Box sx={{ background: 'rgba(102, 126, 234, 0.08)', p: 2.5, borderRadius: 2, mb: 2 }}>
              <Typography sx={{ color: '#667eea', fontWeight: 700, mb: 1 }}>
                📊 Priority Score Formula
              </Typography>
              <Typography sx={{ color: '#333', fontFamily: 'monospace', fontSize: '0.95rem', fontWeight: 600 }}>
                priorityScore = typeWeight + recencyScore
              </Typography>
            </Box>

            <Box sx={{ background: 'rgba(245, 87, 108, 0.08)', p: 2.5, borderRadius: 2 }}>
              <Typography sx={{ color: '#f5576c', fontWeight: 700, mb: 1.5 }}>
                🎯 Type Weights
              </Typography>
              <Box sx={{ display: 'grid', gap: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#666', fontWeight: 500 }}>Placement</Typography>
                  <Typography sx={{ color: '#f5576c', fontWeight: 700, fontSize: '1.1rem' }}>100</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#666', fontWeight: 500 }}>Result</Typography>
                  <Typography sx={{ color: '#f5576c', fontWeight: 700, fontSize: '1.1rem' }}>70</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#666', fontWeight: 500 }}>Event</Typography>
                  <Typography sx={{ color: '#f5576c', fontWeight: 700, fontSize: '1.1rem' }}>40</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ background: 'rgba(0, 242, 254, 0.08)', p: 2.5, borderRadius: 2 }}>
              <Typography sx={{ color: '#00f2fe', fontWeight: 700, mb: 1.5 }}>
                ⏰ Recency Scores
              </Typography>
              <Box sx={{ display: 'grid', gap: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#666', fontWeight: 500, fontSize: '0.9rem' }}>&lt; 1 hour</Typography>
                  <Typography sx={{ color: '#00f2fe', fontWeight: 700, fontSize: '1.1rem' }}>50</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#666', fontWeight: 500, fontSize: '0.9rem' }}>&lt; 24 hours</Typography>
                  <Typography sx={{ color: '#00f2fe', fontWeight: 700, fontSize: '1.1rem' }}>40</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#666', fontWeight: 500, fontSize: '0.9rem' }}>&lt; 72 hours</Typography>
                  <Typography sx={{ color: '#00f2fe', fontWeight: 700, fontSize: '1.1rem' }}>30</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#666', fontWeight: 500, fontSize: '0.9rem' }}>&lt; 7 days</Typography>
                  <Typography sx={{ color: '#00f2fe', fontWeight: 700, fontSize: '1.1rem' }}>20</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: '#666', fontWeight: 500, fontSize: '0.9rem' }}>&gt; 7 days</Typography>
                  <Typography sx={{ color: '#00f2fe', fontWeight: 700, fontSize: '1.1rem' }}>10</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  )
}

export default PriorityInbox
