# Notification Management System

A simple React-based notification management system that fetches and displays notifications with priority-based sorting.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### 3. Build for Production
```bash
npm build
```

## Features

### Dashboard
- View total notification count
- See breakdown by notification type
- Quick statistics overview

### All Notifications
- View all notifications in a table
- Pagination (5 items per page)
- Filter by type (Placement, Result, Event)
- Loading and error states

### Priority Inbox
- View top notifications sorted by priority
- Dropdown to select top 10, 15, or 20 notifications
- Display priority scores
- Visual ranking indicators

## Priority Calculation

**Formula:** `priorityScore = typeWeight + recencyScore`

**Type Weights:**
- Placement: 100
- Result: 70
- Event: 40

**Recency Scores:**
- Less than 1 hour: 50
- Less than 24 hours: 40
- Less than 72 hours: 30
- Less than 7 days: 20
- More than 7 days: 10

See `Notification_System_Design.md` for detailed explanation.

## Project Structure

```
src/
├── pages/
│   ├── Dashboard.jsx           # Dashboard page
│   ├── AllNotifications.jsx    # All notifications page
│   └── PriorityInbox.jsx       # Priority inbox page
├── utils/
│   ├── api.js                  # API calls
│   └── priorityCalculator.js   # Priority logic
├── App.jsx                     # Main app component
└── main.jsx                    # Entry point
```

## Technologies Used

- React 18.2
- Vite
- Material-UI (MUI)
- React Router
- JavaScript (ES6+)

## API Details

- **Endpoint:** `http://4.224.186.213/evaluation-service/notifications`
- **Authentication:** Bearer Token
- **Method:** GET

## Notes

- This is a beginner-friendly implementation suitable for college assignments
- All processing is done on the client-side
- No backend or database required
- Fully responsive design
