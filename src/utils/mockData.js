// Mock data for development/testing purposes
export const mockNotifications = [
  {
    id: 1,
    title: 'Amazon Placement',
    message: 'Amazon has released the interview results',
    type: 'Placement',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 hours ago
  },
  {
    id: 2,
    title: 'Quiz Results',
    message: 'Your quiz results are now available',
    type: 'Result',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() // 12 hours ago
  },
  {
    id: 3,
    title: 'Tech Talk Event',
    message: 'Join us for a tech talk on React',
    type: 'Event',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() // 5 days ago
  },
  {
    id: 4,
    title: 'Google Placement Update',
    message: 'Google has shortlisted 10 candidates',
    type: 'Placement',
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString() // 30 minutes ago
  },
  {
    id: 5,
    title: 'Assignment Deadline',
    message: 'DSA assignment deadline is tomorrow',
    type: 'Event',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
  },
  {
    id: 6,
    title: 'Internship Results',
    message: 'Internship selection round 1 results declared',
    type: 'Result',
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString() // 2 days ago
  },
  {
    id: 7,
    title: 'Microsoft Interview',
    message: 'Microsoft interview scheduled for next week',
    type: 'Placement',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString() // 6 hours ago
  },
  {
    id: 8,
    title: 'Exam Scores',
    message: 'Your exam scores have been uploaded',
    type: 'Result',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString() // 1 hour ago
  },
  {
    id: 9,
    title: 'Placement Drive',
    message: 'TCS placement drive registration open',
    type: 'Placement',
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() // 8 hours ago
  },
  {
    id: 10,
    title: 'Workshop Announcement',
    message: 'Web development workshop this Saturday',
    type: 'Event',
    createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString() // 3 days ago
  },
  {
    id: 11,
    title: 'Project Submission',
    message: 'Final project submission deadline extended',
    type: 'Event',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() // 10 days ago
  },
  {
    id: 12,
    title: 'Infosys Placement',
    message: 'Infosys has released offer letters',
    type: 'Placement',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() // 4 hours ago
  },
  {
    id: 13,
    title: 'Lab Report Score',
    message: 'Your lab report has been evaluated',
    type: 'Result',
    createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString() // 18 hours ago
  },
  {
    id: 14,
    title: 'Coding Challenge',
    message: 'Monthly coding challenge has started',
    type: 'Event',
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString() // 1 hour ago
  },
  {
    id: 15,
    title: 'Capgemini Interview',
    message: 'Capgemini technical interview scheduled',
    type: 'Placement',
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() // 3 hours ago
  }
]
