import React, { useEffect, useState } from 'react'
import { Grid, Paper, Typography, Box, CircularProgress, Alert } from '@mui/material'
import NotificationsIcon from '@mui/icons-material/Notifications'
import AssignmentIcon from '@mui/icons-material/Assignment'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import EventIcon from '@mui/icons-material/Event'
import { fetchNotifications } from '../utils/api'
import { getNotificationStats } from '../utils/priorityCalculator'
import { getViewedIds } from '../utils/viewedState'

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    placement: 0,
    result: 0,
    event: 0
  })
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        setLoading(true)
        const data = await fetchNotifications()
        const calculatedStats = getNotificationStats(data)
        setStats(calculatedStats)
        
        const viewed = getViewedIds()
        const unread = (data || []).filter(n => !viewed.has(n.id)).length
        setUnreadCount(unread)
        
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

  const StatCard = ({ title, value, icon: Icon, gradient, delay = 0 }) => (
    <Box
      sx={{
        animation: `slideUp 0.6s ease-out ${delay}s backwards`,
        '@keyframes slideUp': {
          from: {
            opacity: 0,
            transform: 'translateY(30px)',
          },
          to: {
            opacity: 1,
            transform: 'translateY(0)',
          },
        },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          background: gradient,
          p: 3,
          borderRadius: 3,
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at top right, rgba(255,255,255,0.2), transparent)',
            opacity: 0,
            transition: 'opacity 0.3s ease',
          },
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
            '&:before': {
              opacity: 1,
            },
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Typography 
              sx={{ 
                color: 'rgba(255, 255, 255, 0.9)',
                fontWeight: 500,
                fontSize: '0.95rem',
                letterSpacing: 0.5,
              }}
            >
              {title}
            </Typography>
            <Box
              sx={{
                p: 1.5,
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Icon sx={{ color: 'white', fontSize: 24 }} />
            </Box>
          </Box>
          <Typography 
            variant="h3" 
            sx={{ 
              color: 'white', 
              fontWeight: 800,
              fontSize: '2.5rem',
              mb: 1,
            }}
          >
            {value}
          </Typography>
          <Box sx={{ width: '100%', height: 3, background: 'rgba(255, 255, 255, 0.3)', borderRadius: 2, overflow: 'hidden' }}>
            <Box sx={{ width: `${(value / stats.total) * 100}%`, height: '100%', background: 'rgba(255, 255, 255, 0.8)', borderRadius: 2 }} />
          </Box>
        </Box>
      </Paper>
    </Box>
  )

  return (
    <Box>
      <Box sx={{ mb: 6 }}>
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
          Dashboard
        </Typography>
        <Typography 
          variant="body1"
          sx={{ 
            color: '#666',
            fontSize: '1rem',
          }}
        >
          Welcome to your notification hub. Here's your overview of all notifications.
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Notifications" 
            value={stats.total} 
            icon={NotificationsIcon}
            gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            delay={0}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Placements" 
            value={stats.placement} 
            icon={AssignmentIcon}
            gradient="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
            delay={0.1}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Results" 
            value={stats.result} 
            icon={CheckCircleIcon}
            gradient="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
            delay={0.2}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Events" 
            value={stats.event} 
            icon={EventIcon}
            gradient="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
            delay={0.3}
          />
        </Grid>
      </Grid>

      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 3,
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 247, 255, 0.95) 100%)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        }}
      >
        <Typography 
          variant="h6" 
          sx={{ 
            mb: 2, 
            fontWeight: 700,
            color: '#333',
            fontSize: '1.1rem',
          }}
        >
          📊 Summary
        </Typography>
        <Typography paragraph sx={{ color: '#666', lineHeight: 1.8 }}>
          Your notification dashboard shows <strong style={{ color: '#667eea' }}>{stats.total}</strong> total notifications across different categories, and you currently have <strong style={{ color: '#f5576c' }}>{unreadCount}</strong> new/unread updates. Keep track of all important updates including placements, results, and events.
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' }, gap: 2, mt: 3 }}>
          <Box sx={{ p: 2, background: 'rgba(240, 127, 251, 0.1)', borderRadius: 2 }}>
            <Typography sx={{ color: '#f5576c', fontWeight: 600, fontSize: '0.9rem', mb: 1 }}>Placements</Typography>
            <Typography sx={{ color: '#667eea', fontWeight: 700, fontSize: '1.5rem' }}>{stats.placement}</Typography>
          </Box>
          <Box sx={{ p: 2, background: 'rgba(79, 172, 254, 0.1)', borderRadius: 2 }}>
            <Typography sx={{ color: '#00f2fe', fontWeight: 600, fontSize: '0.9rem', mb: 1 }}>Results</Typography>
            <Typography sx={{ color: '#667eea', fontWeight: 700, fontSize: '1.5rem' }}>{stats.result}</Typography>
          </Box>
          <Box sx={{ p: 2, background: 'rgba(67, 233, 123, 0.1)', borderRadius: 2 }}>
            <Typography sx={{ color: '#38f9d7', fontWeight: 600, fontSize: '0.9rem', mb: 1 }}>Events</Typography>
            <Typography sx={{ color: '#667eea', fontWeight: 700, fontSize: '1.5rem' }}>{stats.event}</Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}

export default Dashboard
