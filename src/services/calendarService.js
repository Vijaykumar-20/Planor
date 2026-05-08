export const syncTripToCalendar = async (trip, accessToken) => {
  if (!accessToken) {
    throw new Error("No Google Calendar access token found. Please log out and log back in.");
  }

  // Calculate start date (tomorrow)
  const startDate = new Date();
  startDate.setDate(startDate.getDate() + 1);

  const events = trip.activities.map((activity, index) => {
    // Parse 'Day X' to get offset
    const dayMatch = activity.day.match(/\d+/);
    const dayOffset = dayMatch ? parseInt(dayMatch[0]) - 1 : index;

    // Parse 'HH:MM' time
    const [hours, minutes] = activity.time.split(':');
    
    // Create actual Date objects for start/end
    const eventStart = new Date(startDate);
    eventStart.setDate(eventStart.getDate() + dayOffset);
    eventStart.setHours(parseInt(hours), parseInt(minutes), 0);
    
    // Assume 2 hours duration for each activity
    const eventEnd = new Date(eventStart);
    eventEnd.setHours(eventStart.getHours() + 2);

    return {
      summary: `${activity.title} (${trip.title})`,
      location: activity.location,
      description: `Planor AI generated activity. Weather expected: ${activity.weather}. Vibe: ${activity.type}.`,
      start: {
        dateTime: eventStart.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      end: {
        dateTime: eventEnd.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
    };
  });

  let successCount = 0;

  for (const event of events) {
    try {
      const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event)
      });

      if (!response.ok) {
        throw new Error(`Failed to add event: ${response.statusText}`);
      }
      successCount++;
    } catch (error) {
      console.error("Calendar Sync Error:", error);
    }
  }

  return successCount;
};
