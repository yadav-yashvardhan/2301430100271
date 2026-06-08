import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Container, Box, Button } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import NotificationsIcon from '@mui/icons-material/Notifications'
import PriorityHighIcon from '@mui/icons-material/PriorityHigh'
import Dashboard from './pages/Dashboard'
import AllNotifications from './pages/AllNotifications'
import PriorityInbox from './pages/PriorityInbox'

function App() {
  return (
    <Router>
      <AppBar 
        position="static"
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Toolbar sx={{ py: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
            <Box
              sx={{
                p: 1,
                background: 'rgba(255, 255, 255, 0.15)',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.8rem',
              }}
            >
              🔔
            </Box>
            <Typography 
              variant="h5" 
              component="div"
              sx={{
                fontWeight: 700,
                letterSpacing: 0.5,
                background: 'linear-gradient(90deg, #ffffff 0%, #e8f0ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              NotifyHub
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button 
              color="inherit" 
              component={Link} 
              to="/"
              sx={{
                fontSize: '0.95rem',
                fontWeight: 500,
                textTransform: 'none',
                px: 2,
                py: 1,
                borderRadius: 2,
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.15)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              📊 Dashboard
            </Button>
            <Button 
              color="inherit" 
              component={Link} 
              to="/all-notifications"
              sx={{
                fontSize: '0.95rem',
                fontWeight: 500,
                textTransform: 'none',
                px: 2,
                py: 1,
                borderRadius: 2,
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.15)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              🔔 All Notifications
            </Button>
            <Button 
              color="inherit" 
              component={Link} 
              to="/priority-inbox"
              sx={{
                fontSize: '0.95rem',
                fontWeight: 500,
                textTransform: 'none',
                px: 2,
                py: 1,
                borderRadius: 2,
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.15)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              🎯 Priority Inbox
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        py: 4
      }}>
        <Container maxWidth="lg">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/all-notifications" element={<AllNotifications />} />
            <Route path="/priority-inbox" element={<PriorityInbox />} />
          </Routes>
        </Container>
      </Box>
    </Router>
  )
}

export default App
