document.addEventListener("DOMContentLoaded", async () => {
  const username = localStorage.getItem('username');
  if (!username) {
    console.error("No username found in local storage.");
    return;
  }

  const tbody = document.querySelector('tbody'); // Ensure tbody is defined in the correct scope

  const timeSlots = {
    slot1: '06:00 AM - 07:30 AM',
    slot2: '08:00 AM - 09:30 AM',
    slot3: '10:00 AM - 11:30 AM',
    slot4: '12:00 PM - 01:30 PM',
    slot5: '02:00 PM - 03:30 PM',
    slot6: '04:00 PM - 05:30 PM',
    slot7: '06:00 PM - 07:30 PM',
    slot8: '08:00 PM - 09:30 PM',
    slot9: '10:00 PM - 11:30 PM'
  };

  try {
    const response = await fetch(`http://localhost:5000/schedule?username=${encodeURIComponent(username)}`);
    const data = await response.json();

    if (data.success) {
      const bookings = data.bookings;

      // Sort bookings by date in ascending order
      bookings.sort((a, b) => new Date(a.date) - new Date(b.date));

      bookings.forEach(booking => {
        const slots = ['slot1', 'slot2', 'slot3', 'slot4', 'slot5', 'slot6', 'slot7', 'slot8', 'slot9'];
        if (booking.date >= new Date().toISOString().split('T')[0]) {
          slots.forEach(slot => {
            if (booking[slot] === username) {
              const row = document.createElement('tr');
              const dateCell = document.createElement('td');
              const venueCell = document.createElement('td');
              const timeCell = document.createElement('td');
              const statusCell = document.createElement('td');

              dateCell.textContent = booking.date;
              venueCell.textContent = booking.venue;
              timeCell.textContent = timeSlots[slot];
              statusCell.textContent = 'Booked';

              row.appendChild(dateCell);
              row.appendChild(venueCell);
              row.appendChild(timeCell);
              row.appendChild(statusCell);

              tbody.appendChild(row);

              // Add event listener to each row
              row.addEventListener('click', () => {
                // Store the values of the clicked row in local storage
                localStorage.setItem('selectedBookingDate', booking.date);
                localStorage.setItem('selectedBookingVenue', booking.venue);
                localStorage.setItem('selectedBookingTime', timeSlots[slot]);
                localStorage.setItem('selectedBookingSlot', slot);

                // Show the modal
                const modal = document.getElementById('modal');
                modal.style.display = 'block';
              });
            }
          });
        }
      });
    } else {
      console.error('Failed to fetch bookings:', data.message);
    }
  } catch (error) {
    console.error('Error fetching bookings:', error);
  }

  // Get modal elements
  const modal = document.getElementById('modal');
  const closeButton = document.getElementById('close');
  const submitButton = document.getElementById('submit_');
  const cancelButton = document.getElementById('cancel_');

  // Close the modal when the close button is clicked
  closeButton.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Close the modal when the cancel button is clicked
  cancelButton.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Handle submit button click
  submitButton.addEventListener('click', async () => {
    const reason = document.getElementById('reason').value;
    const username = localStorage.getItem('username');
    const venue = localStorage.getItem('selectedBookingVenue');
    const date = localStorage.getItem('selectedBookingDate');
    const slot = localStorage.getItem('selectedBookingSlot');

    if (!reason) {
      alert('Please provide a reason for cancellation.');
      return;
    }

    const cancellationDetails = {
      username,
      venue,
      date,
      slot,
      reason
    };

    try {
      const response = await fetch('http://localhost:5000/cancel-booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(cancellationDetails)
      });

      const result = await response.json();
      if (result.success) {
        alert('Cancellation saved successfully!');
        modal.style.display = 'none';

        // Update the status cell in the table
        const rows = tbody.querySelectorAll('tr');
        rows.forEach(row => {
          const rowDate = row.cells[0].textContent;
          const rowVenue = row.cells[1].textContent;
          const rowTime = row.cells[2].textContent;
          if (rowDate === date && rowVenue === venue && rowTime === timeSlots[slot]) {
            row.cells[3].textContent = 'Pending';
          }
        });
      } else {
        alert('Failed to save cancellation: ' + result.message);
      }
    } catch (error) {
      console.error('Error saving cancellation:', error);
      alert('An error occurred while saving the cancellation.');
    }
  });
});