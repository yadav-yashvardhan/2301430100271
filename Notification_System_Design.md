# Notification Management System Design

## Overview
A simple React-based notification management system that fetches notifications from an API and displays them with priority-based sorting and filtering capabilities.

---

## Priority Calculation

### Formula
```
priorityScore = typeWeight + recencyScore
```

### Type Weights (Based on Notification Type)
| Type | Weight |
|------|--------|
| Placement | 100 |
| Result | 70 |
| Event | 40 |

**Explanation:** Placement notifications are given the highest weight because they are typically critical updates about job placements. Result notifications have medium weight as they contain important information about examination or evaluation results. Event notifications have the lowest weight as they are general information updates.

---

## Recency Score Calculation

The recency score is calculated based on how recently the notification was created. Newer notifications receive higher scores to ensure urgent messages appear first.

| Time Since Creation | Score |
|---------------------|-------|
| Less than 1 hour | 50 |
| Less than 24 hours | 40 |
| Less than 72 hours (3 days) | 30 |
| Less than 7 days | 20 |
| More than 7 days | 10 |

**Explanation:** This time-based decay ensures that:
- Very recent notifications get maximum recency boost (50 points)
- Important information from the last day still gets significant boost (40 points)
- Older notifications gradually lose visibility (20-10 points)
- Users see the most current and relevant notifications first

---

## Top N Notifications Selection

### Process
1. **Fetch Data:** Retrieve all notifications from the API
2. **Calculate Scores:** For each notification, calculate:
   - Type weight based on notification type
   - Recency score based on creation time
   - Total priority score = type weight + recency score
3. **Sort:** Sort all notifications by priority score in descending order (highest score first)
4. **Select:** Take the first N notifications (default: 10, can be adjusted to 15 or 20)

### Example Calculation
```
Notification 1: Placement + 2 hours old
  typeWeight = 100
  recencyScore = 50
  priorityScore = 150 ✓ (Rank 1)

Notification 2: Result + 12 hours old
  typeWeight = 70
  recencyScore = 40
  priorityScore = 110 ✓ (Rank 2)

Notification 3: Event + 5 days old
  typeWeight = 40
  recencyScore = 20
  priorityScore = 60 ✓ (Rank 3)

Notification 4: Placement + 10 days old
  typeWeight = 100
  recencyScore = 10
  priorityScore = 110 ✓ (Rank 2 - tied with Notification 2)
```

---

## System Features

### Stage 1: Data Processing
- **API Integration:** Fetches notifications from `http://4.224.186.213/evaluation-service/notifications`
- **Priority Calculation:** Implements priority scoring algorithm
- **Top Selection:** Selects and sorts top N notifications

### Stage 2: React Frontend

#### Dashboard Page
- Displays total notification count
- Shows breakdown by type (Placement, Result, Event)
- Quick overview statistics

#### All Notifications Page
- Lists all notifications in a table format
- **Pagination:** Shows 5 items per page with navigation
- **Filtering:** Filter by notification type (Placement, Result, Event)
- **Status Indicators:** Loading and error states
- **Sorting:** Organized by creation date

#### Priority Inbox Page
- Displays top notifications based on priority score
- **Dropdown Selector:** Choose to view Top 10, Top 15, or Top 20 notifications
- **Priority Display:** Shows priority score for each notification
- **Visual Ranking:** Displays rank number prominently
- **Detailed Information:** Shows notification title, message, type, and creation date

---

## Technical Stack
- **React 18.2:** UI framework
- **Vite:** Build tool and dev server
- **Material-UI (MUI):** Component library
- **React Router:** Navigation between pages
- **JavaScript (ES6+):** Vanilla JavaScript implementation

---

## Implementation Approach

### Simplicity First
- No TypeScript, Redux, or complex state management
- Direct API calls using Fetch API
- Simple sorting and filtering algorithms
- Beginner-friendly code suitable for college assignments

### Code Organization
```
src/
├── pages/               # Page components
│   ├── Dashboard.jsx    # Statistics and overview
│   ├── AllNotifications.jsx  # Full notification list
│   └── PriorityInbox.jsx     # Top priority notifications
├── components/          # Reusable components
├── utils/              # Utility functions
│   ├── api.js          # API calls
│   └── priorityCalculator.js  # Priority logic
├── App.jsx             # Main app component
└── main.jsx            # React entry point
```

---

## Algorithm Complexity

| Operation | Complexity |
|-----------|------------|
| Fetch notifications | O(1) - API call |
| Calculate score for all | O(n) - where n = total notifications |
| Sort by priority | O(n log n) - standard sort |
| Select top N | O(n) - linear scan + top N |
| **Total** | **O(n log n)** |

This is efficient for typical notification volumes (under 10,000 items).

---

## Future Enhancement Possibilities
- Real-time updates with WebSocket
- User preferences for priority weights
- Search functionality
- Notification archiving
- Read/unread status tracking
- Notification categories with custom sorting

---

## Notes
- All priority calculations are done on the client-side
- No backend processing or database is required
- API token is embedded for demonstration (consider environment variables in production)
- Responsive design works on mobile, tablet, and desktop
