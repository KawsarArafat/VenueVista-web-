document.addEventListener("DOMContentLoaded", async () => {
    try {
      // Fetch events for the admin event notification page
      const eventResponse = await fetch('http://localhost:5000/events');
      if (!eventResponse.ok) {
        throw new Error(`HTTP error! status: ${eventResponse.status}`);
      }
      const eventData = await eventResponse.json();
  
      console.log('Fetched event data:', eventData); // Debugging line
  
      if (eventData.success) {
        const events = eventData.events;
        const eventContainer = document.querySelector('.ground-cards');
  
        if (!eventContainer) {
          console.error('Event container element not found');
          return;
        }
  
        const displayEvents = (filteredEvents) => {
          eventContainer.innerHTML = ''; // Clear existing cards
          filteredEvents.forEach(event => {
            const eventCard = document.createElement('div');
            eventCard.classList.add('card');
  
            const eventImage = document.createElement('img');
            eventImage.classList.add('card-image');
            eventImage.src = event.event_image || 'images/default_event_image.jpg';
            eventImage.alt = event.event_name;
  
            const eventContent = document.createElement('div');
            eventContent.classList.add('card-content');
  
            const eventTitle = document.createElement('div');
            eventTitle.classList.add('card-title');
            eventTitle.textContent = event.event_name;
  
            const eventDetails = document.createElement('div');
            eventDetails.classList.add('card-details');
            eventDetails.innerHTML = `
              <p>Place: ${event.event_location}</p>
              <p>Date: ${event.event_date}</p>
            `;
  
            eventContent.appendChild(eventTitle);
            eventContent.appendChild(eventDetails);
            eventCard.appendChild(eventImage);
            eventCard.appendChild(eventContent);
  
            eventCard.addEventListener('click', async () => {
              console.log(`Selected Event Name: ${event.event_name}`); // Log the selected event name
  
              try {
                // Fetch event booking data for the selected event
                const response = await fetch(`http://localhost:5000/event_booking?event_name=${encodeURIComponent(event.event_name)}`);
                if (!response.ok) {
                  throw new Error(`HTTP error! status: ${response.status}`);
                }
                const bookingData = await response.json();
  
                const modalDetails = document.getElementById('modalDetails');
                if (bookingData.success && bookingData.bookings && bookingData.bookings.length > 0) {
                  modalDetails.innerHTML = `
                    <h2>Event Booking Details</h2>
                    <p><strong>Event Name:</strong> ${event.event_name}</p>
                    <p><strong>Date:</strong> ${event.event_date}</p>
                    <p><strong>Location:</strong> ${event.event_location}</p>
                    <h3>Registered Users:</h3>
                    <ul>
                      ${bookingData.bookings.map(booking => `
                        <li>
                          <p><strong>Username:</strong> ${booking.username}</p>
                          <p><strong>Phone Number:</strong> ${booking.phone_number}</p>
                        </li>
                      `).join('')}
                    </ul>
                  `;
                } else {
                  modalDetails.innerHTML = `
                    <h2>Event Booking Details</h2>
                    <p><strong>Event Name:</strong> ${event.event_name}</p>
                    <p><strong>Date:</strong> ${event.event_date}</p>
                    <p><strong>Location:</strong> ${event.event_location}</p>
                    <h3>Registered Users:</h3>
                    <ul>
                      <li>No registered users found.</li>
                    </ul>
                  `;
                }
  
                // Show the modal
                const modal = document.getElementById('eventModal');
                modal.style.display = 'block';
              } catch (error) {
                console.error('Error fetching event booking data:', error);
                alert('An error occurred while fetching event booking data.');
              }
            });
  
            eventContainer.appendChild(eventCard);
          });
        };
  
        // Display all events initially
        displayEvents(events);
  
        // Add event listener to search input
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', () => {
          const searchTerm = searchInput.value.toLowerCase();
          const filteredEvents = events.filter(event => 
            event.event_name.toLowerCase().includes(searchTerm) || 
            event.event_location.toLowerCase().includes(searchTerm)
          );
          displayEvents(filteredEvents);
        });
  
        // Add event listener to search date
        const searchDate = document.getElementById('searchDate');
        searchDate.addEventListener('change', () => {
          const selectedDate = searchDate.value;
          const filteredEvents = events.filter(event => event.event_date === selectedDate);
          displayEvents(filteredEvents);
        });
  
        // Add event listener to add event button
        const addEventBtn = document.getElementById('addEventBtn');
        addEventBtn.addEventListener('click', () => {
          window.location.href = './admin_add_event.html';
        });
  
        // Close the modal when the close button is clicked
        const closeModal = document.getElementById('closeModal');
        closeModal.addEventListener('click', () => {
          const modal = document.getElementById('eventModal');
          modal.style.display = 'none';
        });
  
        // Close the modal if the user clicks outside the modal content
        window.addEventListener('click', (event) => {
          const modal = document.getElementById('eventModal');
          if (event.target === modal) {
            modal.style.display = 'none';
          }
        });
      } else {
        console.error('Failed to fetch events:', eventData.message);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  });