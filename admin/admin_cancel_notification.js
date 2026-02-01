document.addEventListener("DOMContentLoaded", async () => {
  const modal = document.getElementById("modal");
  const cancelBtn = document.getElementById("cancel");
  const submitBtn = document.getElementById("submit");
  const tbody = document.querySelector("tbody");

  // Ensure modal is hidden when page loads
  modal.style.display = 'none'; // Modal hidden by default

  // Mapping object for slot to time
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

  // Fetch cancellation data from the backend
  try {
    const response = await fetch('http://localhost:5001/cancellations');
    const data = await response.json();

    if (data.success) {
      const cancellations = data.cancellations;

      // Remove duplicate rows
      const uniqueCancellations = [];
      const seen = new Set();

      cancellations.forEach(cancellation => {
        const rowData = `${cancellation.username}|${cancellation.venue}|${cancellation.date}|${cancellation.slot}|${cancellation.reason}`;
        if (!seen.has(rowData)) {
          seen.add(rowData);
          uniqueCancellations.push(cancellation);
        }
      });

      // Populate the table with unique cancellations
      uniqueCancellations.forEach(cancellation => {
        const row = document.createElement('tr');
        const nameCell = document.createElement('td');
        const dateCell = document.createElement('td');
        const venueCell = document.createElement('td');
        const timeCell = document.createElement('td');
        const reasonCell = document.createElement('td');

        nameCell.textContent = cancellation.username;
        dateCell.textContent = cancellation.date;
        venueCell.textContent = cancellation.venue;
        timeCell.textContent = timeSlots[cancellation.slot] || cancellation.slot; // Use the mapping object
        reasonCell.textContent = cancellation.reason;

        row.appendChild(nameCell);
        row.appendChild(dateCell);
        row.appendChild(venueCell);
        row.appendChild(timeCell);
        row.appendChild(reasonCell);

        tbody.appendChild(row);

        // Add click event to each row
        row.addEventListener("click", () => {
          // Store the values of the clicked row in local storage
          localStorage.setItem('selectedCancellationUsername', cancellation.username);
          localStorage.setItem('selectedCancellationVenue', cancellation.venue);
          localStorage.setItem('selectedCancellationDate', cancellation.date);
          localStorage.setItem('selectedCancellationSlot', cancellation.slot);

          

          modal.style.display = "flex"; // Show modal
        });
      });
    } else {
      console.error('Failed to fetch cancellations:', data.message);
    }
  } catch (error) {
    console.error('Error fetching cancellations:', error);
  }

  // Close modal on Cancel button click
  cancelBtn.addEventListener("click", async () => {
    const username = localStorage.getItem('selectedCancellationUsername');
    const venue = localStorage.getItem('selectedCancellationVenue');
    const date = localStorage.getItem('selectedCancellationDate');
    const slot = localStorage.getItem('selectedCancellationSlot');

    try {
      const response = await fetch('http://localhost:5000/delete-cancellation/cancelbtn', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, venue, date, slot })
      });

      const result = await response.json();
      if (result.success) {
        alert('cancellation deleted successfully!');
        modal.style.display = "none"; // Hide modal
        location.reload(); // Reload the page to update the table
      } else {
        alert('Failed to delete booking: ' + result.message);
      }
    } catch (error) {
      console.error('Error deleting booking:', error);
      alert('An error occurred while deleting the booking.');
    }
  });

  // Close modal on Submit button click
  submitBtn.addEventListener("click", async () => {
    const username = localStorage.getItem('selectedCancellationUsername');
    const venue = localStorage.getItem('selectedCancellationVenue');
    const date = localStorage.getItem('selectedCancellationDate');
    const slot = localStorage.getItem('selectedCancellationSlot');

    try {
      const response = await fetch('http://localhost:5000/delete-booking', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, venue, date, slot })
      });

      const result = await response.json();
      if (result.success) {
        alert('Booking deleted successfully!');
        modal.style.display = "none"; // Hide modal
        location.reload(); // Reload the page to update the table
      } else {
        alert('Failed to delete booking: ' + result.message);
      }
    } catch (error) {
      console.error('Error deleting booking:', error);
      alert('An error occurred while deleting the booking.');
    }
  });

  // Close modal if user clicks outside the modal-content
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none"; // Hide modal
    }
  });
});