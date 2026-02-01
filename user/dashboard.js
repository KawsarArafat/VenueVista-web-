document.addEventListener("DOMContentLoaded", async () => {
  try {
    // Fetch venues for the recommended section
    const venueResponse = await fetch('http://localhost:5000/user_dashboard');
    if (!venueResponse.ok) {
      throw new Error(`HTTP error! status: ${venueResponse.status}`);
    }
    const venueData = await venueResponse.json();

    console.log('Fetched venue data:', venueData); // Debugging line

    if (venueData.success) {
      const venues = venueData.data;
      const userContainer = document.querySelector('.recommended-scroller');

      if (!userContainer) {
        console.error('User container element not found');
        return;
      }

      venues.forEach(venue => {
        const card = document.createElement('div');
        card.classList.add('card');

        const cardImage = document.createElement('img');
        cardImage.classList.add('card-image');
        cardImage.src = venue.football_image || 'images/default_football_image.jpg';
        cardImage.alt = 'Football Image';

        const cardContent = document.createElement('div');
        cardContent.classList.add('card-content');

        const cardTitle = document.createElement('div');
        cardTitle.classList.add('card-title');
        cardTitle.textContent = venue.name;

        const cardDetails = document.createElement('div');
        cardDetails.classList.add('card-details');
        cardDetails.innerHTML = `
          <p>Location: ${venue.location}</p>
        `;

        // Check for discount and add discount badge if discount is greater than 0
        if (venue.discount && venue.discount > 0) {
          cardTitle.innerHTML += ` <span class="badge">${venue.discount}% OFF</span>`;

        }

        card.addEventListener('click', () => {
          window.location.href = `./ground_details.html`;
          localStorage.setItem('selectedGroundName', venue.name);
        });

        cardContent.appendChild(cardTitle);
        cardContent.appendChild(cardDetails);
        
        card.appendChild(cardImage);
        card.appendChild(cardContent);

        userContainer.appendChild(card);
      });
    } else {
      console.error('Failed to fetch venues:', venueData.message);
    }

    // Fetch events for the events section
    const eventResponse = await fetch('http://localhost:5000/events');
    if (!eventResponse.ok) {
      throw new Error(`HTTP error! status: ${eventResponse.status}`);
    }
    const eventData = await eventResponse.json();

    console.log('Fetched event data:', eventData); // Debugging line

    if (eventData.success) {
      const events = eventData.events;
      const eventContainer = document.querySelector('.events-scroller');

      if (!eventContainer) {
        console.error('Event container element not found');
        return;
      }

      const today = new Date().toISOString().split('T')[0];

      events
        .filter(event => event.event_date >= today) // Filter events based on date
        .forEach(event => {
          const eventCard = document.createElement('div');
          eventCard.classList.add('event-card');

          const eventImage = document.createElement('img');
          eventImage.src = event.event_image || 'images/default_event_image.jpg';
          eventImage.alt = event.event_name;

          const eventTitle = document.createElement('p');
          eventTitle.textContent = event.event_name;

          const eventLocation = document.createElement('span');
          eventLocation.textContent = `Place: ${event.event_location}`;

          const eventDate = document.createElement('span');
          eventDate.textContent = `Date: ${event.event_date}`;

          eventCard.appendChild(eventImage);
          eventCard.appendChild(eventTitle);
          eventCard.appendChild(eventLocation);
          eventCard.appendChild(eventDate);

          eventCard.addEventListener('click', () => {
            window.location.href = `./EventDetails1.html`;
            localStorage.setItem('selectedEventName', event.event_name);
          });

          eventContainer.appendChild(eventCard);
        });
    } else {
      console.error('Failed to fetch events:', eventData.message);
    }
  } catch (error) {
    console.error('Error fetching data:', error);
  }
});


// document.addEventListener("DOMContentLoaded", async () => {
//   try {
//     // Fetch venues for the recommended section
//     const venueResponse = await fetch('http://localhost:5001/user_dashboard');
//     if (!venueResponse.ok) {
//       throw new Error(`HTTP error! status: ${venueResponse.status}`);
//     }
//     const venueData = await venueResponse.json();

//     console.log('Fetched venue data:', venueData); // Debugging line

//     if (venueData.success) {
//       const venues = venueData.data;
//       const userContainer = document.querySelector('.recommended-scroller');

//       if (!userContainer) {
//         console.error('User container element not found');
//         return;
//       }

//       venues.forEach(venue => {
//         const card = document.createElement('div');
//         card.classList.add('card');

//         const cardImage = document.createElement('img');
//         cardImage.classList.add('card-image');
//         cardImage.src = venue.football_image || 'images/default_football_image.jpg';
//         cardImage.alt = 'Football Image';

//         const cardContent = document.createElement('div');
//         cardContent.classList.add('card-content');

//         const cardTitle = document.createElement('div');
//         cardTitle.classList.add('card-title');
//         cardTitle.textContent = venue.name;

//         const cardDetails = document.createElement('div');
//         cardDetails.classList.add('card-details');
//         cardDetails.innerHTML = `
//           <p>Location: ${venue.location}</p>
//         `;
//         card.addEventListener('click', () => {
//           window.location.href = `./ground_details.html`;
//           localStorage.setItem('selectedGroundName', venue.name);
//         });

//         cardContent.appendChild(cardTitle);
//         cardContent.appendChild(cardDetails);
//         card.appendChild(cardImage);
//         card.appendChild(cardContent);

//         userContainer.appendChild(card);
//       });
//     } else {
//       console.error('Failed to fetch venues:', venueData.message);
//     }

//     // Fetch events for the events section
//     const eventResponse = await fetch('http://localhost:5001/events');
//     if (!eventResponse.ok) {
//       throw new Error(`HTTP error! status: ${eventResponse.status}`);
//     }
//     const eventData = await eventResponse.json();

//     console.log('Fetched event data:', eventData); // Debugging line

//     if (eventData.success) {
//       const events = eventData.events;
//       const eventContainer = document.querySelector('.events-scroller');

//       if (!eventContainer) {
//         console.error('Event container element not found');
//         return;
//       }

//       events.forEach(event => {
//         const eventCard = document.createElement('div');
//         eventCard.classList.add('event-card');

//         const eventImage = document.createElement('img');
//         eventImage.src = event.event_image || 'images/default_event_image.jpg';
//         eventImage.alt = event.event_name;

//         const eventTitle = document.createElement('p');
//         eventTitle.textContent = event.event_name;

//         const eventLocation = document.createElement('span');
//         eventLocation.textContent = `Place: ${event.event_location}`;

        

//         eventCard.appendChild(eventImage);
//         eventCard.appendChild(eventTitle);
//         eventCard.appendChild(eventLocation);

//         eventCard.addEventListener('click', () => {
//           window.location.href = `./EventDetails1.html`;
//           localStorage.setItem('selectedEventName', event.event_name);
//         });

//         eventContainer.appendChild(eventCard);
//       });
//     } else {
//       console.error('Failed to fetch events:', eventData.message);
//     }
//   } catch (error) {
//     console.error('Error fetching data:', error);
//   }
// });

