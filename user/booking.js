document.addEventListener("DOMContentLoaded", async () => {
  const venue = localStorage.getItem('selectedGroundName');
  const selectedDate = new Date().toISOString().split('T')[0]; // Set to today's date
  if (!venue) {
    console.error("No venue found in local storage.");
    return;
  }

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
    const response = await fetch(`http://localhost:5000/searching/slotCheck?venue=${encodeURIComponent(venue)}&date=${encodeURIComponent(selectedDate)}`);
    const data = await response.json();

    if (data.success) {
      const bookings = data.bookings;

      for (let i = 1; i <= 9; i++) {
        const slotBox = document.getElementById(`slot${i}`);
        if (slotBox) {
          if (bookings[`slot${i}`]) {
            slotBox.classList.add('booked'); // Add a class to indicate that the slot is booked
          } else {
            slotBox.classList.remove('booked'); // Remove the booked class if the slot is free
          }
        }
      }
    } else {
      console.error('Failed to fetch bookings:', data.message);
    }
  } catch (error) {
    console.error('Error fetching bookings:', error);
  }

  const boxes = document.querySelectorAll('.box');

  // Store the selected slot in localStorage
  boxes.forEach((box) => {
    box.addEventListener('click', () => {
      // Reset the background color of all boxes
      boxes.forEach((b) => {
        if (!b.classList.contains('booked')) {
          b.style.backgroundColor = ''; // Reset all boxes to default color if not booked
        }
      });

      // Set the background color of the clicked box if it's not booked
      if (!box.classList.contains('booked')) {
        box.style.backgroundColor = '#4CAF50'; // Green for the clicked box
        // Store the selected slot in localStorage
        localStorage.setItem('selectedSlot', box.id); // Assuming each box has a unique id
      }
    });
  });

  // Retrieve the selected slot from localStorage on page load
  const selectedSlot = localStorage.getItem('selectedSlot');
  if (selectedSlot) {
    const selectedBox = document.getElementById(selectedSlot);
    if (selectedBox && !selectedBox.classList.contains('booked')) {
      selectedBox.style.backgroundColor = '#4CAF50'; // Green for the selected box if not booked
    }
  }
});