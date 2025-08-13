
'use client';

export const markActivityAsCompleted = (activityId: string) => {
  if (typeof window === 'undefined') return;

  try {
    const completedRaw = localStorage.getItem('completedActivities');
    const completed = completedRaw ? new Set(JSON.parse(completedRaw)) : new Set();
    
    completed.add(activityId);
    
    localStorage.setItem('completedActivities', JSON.stringify(Array.from(completed)));
    
    window.dispatchEvent(new Event('storage'));
  } catch (error) {
    console.error("Failed to update completed activities in localStorage", error);
  }
};
