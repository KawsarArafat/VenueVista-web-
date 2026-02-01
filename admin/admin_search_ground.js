document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch('http://localhost:5000/admin_dashboard');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    console.log('Fetched data:', data); // Debugging line

    if (data.success) {
      const venues = data.data;
      const groundCards = document.querySelector('.ground-cards');

      if (!groundCards) {
        console.error('Ground cards container element not found');
        return;
      }

      const displayVenues = (filteredVenues) => {
        groundCards.innerHTML = ''; // Clear existing cards
        filteredVenues.forEach(venue => {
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
          cardDetails.innerHTML = `Location: ${venue.location}`;

          cardContent.appendChild(cardTitle);
          cardContent.appendChild(cardDetails);
          card.appendChild(cardImage);
          card.appendChild(cardContent);

          const link = document.createElement('a');
          link.href = './admin_booking.html';
          link.classList.add('linking');
          link.appendChild(card);

          // Store the selected venue name and date in local storage
          link.addEventListener('click', () => {
            localStorage.setItem('selectedGroundName', venue.name);
            console.log(`Selected Ground Name: ${venue.name}`);
            let selectedDate = localStorage.getItem('selectedDate');
            if (!selectedDate) {
              const today = new Date().toISOString().split('T')[0];
              localStorage.setItem('selectedDate', today);
            }
          });

          groundCards.appendChild(link);
        });
      };

      // Display all venues initially
      displayVenues(venues);

      // Add event listener to search input
      const searchInput = document.getElementById('name');
      searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredVenues = venues.filter(venue => 
          venue.name.toLowerCase().includes(searchTerm) || 
          venue.location.toLowerCase().includes(searchTerm)
        );
        displayVenues(filteredVenues);
      });

      // Set the date to today's date if it is not provided
      const searchDate = document.getElementById('date');
      const today = new Date().toISOString().split('T')[0];
      if (!searchDate.value) {
        searchDate.value = today;
        localStorage.setItem('selectedDate', today);
      }

      // Store the selected date in local storage
      searchDate.addEventListener('change', () => {
        const selectedDate = searchDate.value;
        localStorage.setItem('selectedDate', selectedDate);
      });
    } else {
      console.error('Failed to fetch venues:', data.message);
    }
  } catch (error) {
    console.error('Error fetching venues:', error);
  }
});