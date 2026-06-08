const LOCAL_STORAGE_KEY = 'viewed_notification_ids';

// Get set of viewed notification IDs from LocalStorage
export const getViewedIds = () => {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? new Set(JSON.parse(saved)) : new Set();
  } catch (error) {
    console.error('Error reading viewed notifications from LocalStorage:', error);
    return new Set();
  }
};

// Save set of viewed notification IDs to LocalStorage
const saveViewedIds = (viewedSet) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(Array.from(viewedSet)));
  } catch (error) {
    console.error('Error writing viewed notifications to LocalStorage:', error);
  }
};

// Mark a single notification as viewed
export const markAsViewed = (id) => {
  if (!id) return new Set();
  const viewedSet = getViewedIds();
  viewedSet.add(id);
  saveViewedIds(viewedSet);
  return viewedSet;
};

// Mark multiple notifications as viewed
export const markAllAsViewed = (ids) => {
  if (!Array.isArray(ids)) return new Set();
  const viewedSet = getViewedIds();
  ids.forEach(id => {
    if (id) viewedSet.add(id);
  });
  saveViewedIds(viewedSet);
  return viewedSet;
};

// Reset viewed notifications (mark all as unread)
export const resetViewed = () => {
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch (error) {
    console.error('Error resetting viewed notifications in LocalStorage:', error);
  }
  return new Set();
};
