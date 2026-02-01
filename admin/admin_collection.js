document.addEventListener("DOMContentLoaded", async () => {
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    const groundCards = document.querySelector('.ground-cards');
  
    if (!startDateInput || !endDateInput || !groundCards) {
      console.error('Required input elements not found');
      return;
    }
  
    const fetchTotalAmount = async () => {
      let startDate = startDateInput.value;
      let endDate = endDateInput.value;
  
      // Set to today's date if no input is provided
      const today = new Date().toISOString().split('T')[0];
      if (!startDate) {
        startDate = today;
        startDateInput.value = today;
      }
      if (!endDate) {
        endDate = today;
        endDateInput.value = today;
      }
  
      try {
        const response = await fetch(`http://localhost:5000/admin_collection?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
  
        if (data.success) {
          const venueAmounts = data.venueAmounts;
          displayVenues(venueAmounts);
        } else {
          console.error('Failed to fetch total amount:', data.message);
        }
      } catch (error) {
        console.error('Error fetching total amount:', error);
      }
    };
  
    const displayVenues = (venueAmounts) => {
      groundCards.innerHTML = ''; // Clear existing cards
      Object.keys(venueAmounts).forEach(venueName => {
        const card = document.createElement('div');
        card.classList.add('card');
  
        const cardImage = document.createElement('img');
        cardImage.classList.add('card-image');
        cardImage.src = venueAmounts[venueName].image || 'images/default_venue_image.jpg'; // Use image from database or default image
        cardImage.alt = 'Venue Image';
  
        const cardContent = document.createElement('div');
        cardContent.classList.add('card-content');
  
        const cardTitle = document.createElement('div');
        cardTitle.classList.add('card-title');
        cardTitle.textContent = venueName;
  
        const cardDetails = document.createElement('div');
        cardDetails.classList.add('card-details');
        cardDetails.innerHTML = `Total Amount: ${venueAmounts[venueName].amount || 0}`;
  
        cardContent.appendChild(cardTitle);
        cardContent.appendChild(cardDetails);
        card.appendChild(cardImage);
        card.appendChild(cardContent);
  
        groundCards.appendChild(card);
      });
    };
  
    startDateInput.addEventListener('change', fetchTotalAmount);
    endDateInput.addEventListener('change', fetchTotalAmount);
  
    // Fetch total amount for today on page load
    fetchTotalAmount();
  });