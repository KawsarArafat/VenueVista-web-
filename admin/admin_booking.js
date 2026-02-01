document.addEventListener("DOMContentLoaded", async () => {
  const totalCost = localStorage.getItem("totalCost");
  const selectedSports = JSON.parse(localStorage.getItem("selectedSports"));

  const venue = localStorage.getItem('selectedGroundName');
  const date = localStorage.getItem('selectedDate');
  console.log(venue, date);
  if (!venue) {
    console.error("No venue found in local storage.");
    return;
  }

  try {
    const response = await fetch(`http://localhost:5000/searching/slotCheck?venue=${encodeURIComponent(venue)}&date=${encodeURIComponent(date)}`);
    const data = await response.json();

    if (data.success) {
      const bookings = data.bookings;
      if (bookings) {
        for (let i = 1; i <= 9; i++) {
          if (bookings[`slot${i}`]) {
            const slotBox = document.getElementById(`slot${i}`);
            if (slotBox) {
              slotBox.classList.add('booked'); // Add a class to indicate that the slot is booked
            }
          }
        }
      } else {
        console.error('No bookings found for the selected date and venue.');
      }
    } else {
      console.error('Failed to fetch bookings:', data.message);
    }
  } catch (error) {
    console.error('Error fetching bookings:', error);
  }

  const discountButton = document.querySelector('.discount');
  const discountModal = document.getElementById('discountModal');
  const closeDiscountModal = document.getElementById('closeDiscountModal');
  const cancelDiscount = document.getElementById('cancelDiscount');
  const confirmDiscount = document.getElementById('confirmDiscount');

  // Show the discount modal when the discount button is clicked
  discountButton.addEventListener('click', () => {
    discountModal.style.display = 'flex';
  });

  // Close the discount modal when the close button or cancel button is clicked
  closeDiscountModal.addEventListener('click', () => {
    discountModal.style.display = 'none';
  });

  cancelDiscount.addEventListener('click', () => {
    discountModal.style.display = 'none';
  });

  // Handle the confirm button click
  confirmDiscount.addEventListener('click', async () => {
    const discountValue = document.getElementById('discountInput').value;
    if (discountValue) {
      try {
        const venue = localStorage.getItem('selectedGroundName');
        const response = await fetch('http://localhost:5000/update-discount', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ venue, discount: discountValue })
        });

        const result = await response.json();
        if (result.success) {
          alert(`Discount of ${discountValue}% applied!`);
          discountModal.style.display = 'none';
        } else {
          alert('Failed to apply discount: ' + result.message);
        }
      } catch (error) {
        console.error('Error applying discount:', error);
        alert('An error occurred while applying the discount.');
      }
    } else {
      alert('Please enter a discount value.');
    }
  });

  // Close the discount modal if the user clicks outside the modal content
  window.addEventListener('click', (event) => {
    if (event.target === discountModal) {
      discountModal.style.display = 'none';
    }
  });
});