// Priority weights for different notification types
const TYPE_WEIGHTS = {
  'Placement': 100,
  'Result': 70,
  'Event': 40
}

// Calculate recency score based on how recent the notification is
export const calculateRecencyScore = (createdAt) => {
  if (!createdAt) return 0
  
  const notificationDate = new Date(createdAt)
  const currentDate = new Date()
  const ageInHours = (currentDate - notificationDate) / (1000 * 60 * 60)
  
  // Newer notifications get higher score
  // Score decays over time
  if (ageInHours < 1) return 50
  if (ageInHours < 24) return 40
  if (ageInHours < 72) return 30
  if (ageInHours < 168) return 20
  return 10
}

// Calculate priority score for a notification
export const calculatePriorityScore = (notification) => {
  const typeWeight = TYPE_WEIGHTS[notification.type] || 0
  const recencyScore = calculateRecencyScore(notification.createdAt)
  
  return typeWeight + recencyScore
}

// Get top N notifications sorted by priority
export const getTopNotifications = (notifications, limit = 10) => {
  if (!Array.isArray(notifications)) {
    return []
  }

  // Add priority score to each notification
  const notificationsWithScore = notifications.map(notification => ({
    ...notification,
    priorityScore: calculatePriorityScore(notification)
  }))

  // Sort by priority score (highest first)
  const sorted = notificationsWithScore.sort((a, b) => {
    return b.priorityScore - a.priorityScore
  })

  // Return top N
  return sorted.slice(0, limit)
}

// Get statistics about notifications
export const getNotificationStats = (notifications) => {
  if (!Array.isArray(notifications)) {
    return {
      total: 0,
      placement: 0,
      result: 0,
      event: 0
    }
  }

  return {
    total: notifications.length,
    placement: notifications.filter(n => n.type === 'Placement').length,
    result: notifications.filter(n => n.type === 'Result').length,
    event: notifications.filter(n => n.type === 'Event').length
  }
}
