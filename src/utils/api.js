import { mockNotifications } from './mockData'

const API_URL = '/api/notifications'
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ5YXNodmFyZGhhbnJhbzhAZ21haWwuY29tIiwiZXhwIjoxNzgwOTA1OTIyLCJpYXQiOjE3ODA5MDUwMjIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIyM2M4NzYwZS01NGZmLTQwYWUtYjE0ZS0xZDNjOTYzOGE3NjYiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJ5YXNoIHZhcmRoYW4geWFkYXYiLCJzdWIiOiJkODUxNDU1OC01YjczLTQ0ODItYWEwOC1hYWJhNzIyYjBjMWEifSwiZW1haWwiOiJ5YXNodmFyZGhhbnJhbzhAZ21haWwuY29tIiwibmFtZSI6Inlhc2ggdmFyZGhhbiB5YWRhdiIsInJvbGxObyI6IjIzMDE0MzAxMDAyNzIiLCJhY2Nlc3NDb2RlIjoibnlYUU11IiwiY2xpZW50SUQiOiJkODUxNDU1OC01YjczLTQ0ODItYWEwOC1hYWJhNzIyYjBjMWEiLCJjbGllbnRTZWNyZXQiOiJLUFNES2t6bVNzR2pCdVNYIn0.bjzEpjI-g4rZnoNMM5eaA4RBBwRYKEIYy-v3YWndjA0'
const USE_MOCK_DATA = false // Set to true to use mock data, false for real API

export const fetchNotifications = async () => {
  // Use mock data if enabled
  if (USE_MOCK_DATA) {
    console.log('Using mock data for notifications')
    return mockNotifications
  }

  try {
    console.log('Fetching notifications from:', API_URL)
    
    const headers = {
      'Authorization': `Bearer ${TOKEN}`,
      'Content-Type': 'application/json'
    }
    
    console.log('Request headers:', { 'Content-Type': headers['Content-Type'], 'Authorization': 'Bearer [token]' })
    
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: headers,
      credentials: 'include'
    })

    console.log('Response status:', response.status)

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    const data = await response.json()
    
    // Handle different API response formats
    let notifications = []
    
    if (Array.isArray(data)) {
      notifications = data
    } else if (data.data && Array.isArray(data.data)) {
      notifications = data.data
    } else if (data.notifications && Array.isArray(data.notifications)) {
      notifications = data.notifications
    } else if (data.result && Array.isArray(data.result)) {
      notifications = data.result
    } else {
      console.warn('Unexpected API response format:', data)
      notifications = []
    }
    
    // Map API data (ID, Type, Message, Timestamp) to frontend format (id, title, type, message, createdAt)
    const mappedNotifications = notifications.map(item => {
      let title = item.Type || 'Notification';
      let message = item.Message || '';

      if (item.Type === 'Placement') {
        title = `${item.Message.replace(/\s+hiring/i, '')} Placement`;
        message = item.Message;
      } else if (item.Type === 'Result') {
        const cleanMsg = item.Message || '';
        title = `${cleanMsg.charAt(0).toUpperCase() + cleanMsg.slice(1)} Results`;
        message = `Results have been declared for ${cleanMsg}`;
      } else if (item.Type === 'Event') {
        const cleanMsg = item.Message || '';
        title = `${cleanMsg.charAt(0).toUpperCase() + cleanMsg.slice(1)} Event`;
        message = `Join the event: ${cleanMsg}`;
      }

      return {
        id: item.ID || Math.random().toString(),
        title: title,
        type: item.Type || 'Event',
        message: message,
        createdAt: item.Timestamp ? new Date(item.Timestamp).toISOString() : new Date().toISOString()
      };
    });
    
    console.log('Fetched and mapped notifications:', mappedNotifications.length)
    return mappedNotifications
  } catch (error) {
    console.error('Error fetching notifications:', error)
    console.log('API call failed, returning empty notifications array')
    return []
  }
}
