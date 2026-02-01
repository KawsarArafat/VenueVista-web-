document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch('http://localhost:5000/user_searchground');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    if (data.success) {
      const venues = data.venues;
      const groundCards = document.querySelector('.ground-cards');
      const searchInput = document.getElementById('searchInput');
      const searchDate = document.getElementById('searchDate');

      if (!searchInput) {
        console.error('Search input element not found');
        return;
      }

      // Check if the selected date is earlier than today's date
      searchDate.addEventListener('change', () => {
        const selectedDate = searchDate.value;
        const today = new Date().toISOString().split('T')[0];
        if (selectedDate < today) {
          alert("Please select a valid date. The selected date cannot be earlier than today.");
          searchDate.value = today; // Reset to today's date
          return;
        }
        localStorage.setItem('selectedDate', selectedDate);
      });

      const displayVenues = (filteredVenues) => {
        groundCards.innerHTML = ''; // Clear existing cards
        filteredVenues.forEach(venue => {
          const card = document.createElement('div');
          card.classList.add('card');

          const cardImage = document.createElement('img');
          cardImage.classList.add('card-image');
          cardImage.src = venue.football_image; // Assuming venue has an image field
          cardImage.alt = 'Image';

          const cardContent = document.createElement('div');
          cardContent.classList.add('card-content');

          const cardTitle = document.createElement('div');
          cardTitle.classList.add('card-title');
          cardTitle.textContent = venue.name;

          const cardDetails = document.createElement('div');
          cardDetails.classList.add('card-details');
          cardDetails.innerHTML = `Location: ${venue.location}`; // Display the location field

          if (venue.discount && venue.discount > 0) {
            cardTitle.innerHTML += ` <span class="badge">${venue.discount}% OFF</span>`;
  
          }

          cardContent.appendChild(cardTitle);
          cardContent.appendChild(cardDetails);
          card.appendChild(cardImage);
          card.appendChild(cardContent);

          const link = document.createElement('a');
          link.href = './ground_searching_details.html';
          link.classList.add('linking');
          link.appendChild(card);

          // Store the selected venue name and date in local storage
          link.addEventListener('click', () => {
            localStorage.setItem('selectedGroundName', venue.name);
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
      searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredVenues = venues.filter(venue => 
          venue.name.toLowerCase().includes(searchTerm) || 
          venue.location.toLowerCase().includes(searchTerm)
        );
        displayVenues(filteredVenues);
      });
    } else {
      console.error('Failed to fetch venues:', data.message);
    }
  } catch (error) {
    console.error('Error fetching venues:', error);
  }
});