document.addEventListener("DOMContentLoaded", async () => {
    try {
      const eventName = localStorage.getItem('selectedEventName');
      if (!eventName) {
        console.error('No event name found in local storage');
        return;
      }
  
      const response = await fetch(`http://localhost:5000/event_details?event_name=${encodeURIComponent(eventName)}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
  
      console.log('Fetched event data:', data); // Debugging line
  
      if (data.success) {
        const event = data.event;
        document.querySelector('.event-title').textContent = event.event_name;
        document.querySelector('.event-banner img').src = event.event_image || 'images/default_event_image.jpg';
        document.querySelector('.venue').textContent = event.event_location;
        document.querySelector('#no-of-teams span').textContent = event.no_of_teams;
        document.querySelector('#no-of-participants span').textContent = event.no_of_participants;
        document.querySelector('#Fees span').textContent = event.entry_fee;
        document.querySelector('#date span').textContent = event.event_date;
        document.querySelector('#time span').textContent = event.event_time;
  
        // Store event details in local storage
        localStorage.setItem('eventDate', event.event_date);
        localStorage.setItem('eventTime', event.event_time);
        localStorage.setItem('eventFees', event.entry_fee);
        localStorage.setItem('eventName', event.event_name);
  
        console.log(event.event_date + " " + event.event_time + " " + event.entry_fee + " " + event.event_name);
      } else {
        console.error('Failed to fetch event details:', data.message);
      }
    } catch (error) {
      console.error('Error fetching event details:', error);
    }
  });