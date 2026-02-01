const phoneNumberInput = document.querySelector('.mobile-text');
const doneButton = document.querySelector('.submit');
const bkashButton = document.getElementById('baksh');
const nogodButton = document.getElementById('nogod');

// Add event listeners to bkash and nogod buttons
bkashButton.addEventListener('click', () => {
  bkashButton.classList.add('selected');
  nogodButton.classList.remove('selected');
});

nogodButton.addEventListener('click', () => {
  nogodButton.classList.add('selected');
  bkashButton.classList.remove('selected');
});

phoneNumberInput.addEventListener('input', function() {
  const phoneNumber = phoneNumberInput.value;
  const isValid = /^(017|016|018|019|015)\d{8}$/.test(phoneNumber);
  doneButton.disabled = !isValid;
});

let slot = localStorage.getItem('selectedSlot');
const timeSlots = {
  slot1: '6:00 AM - 07:30 AM',
  slot2: '08:00 AM - 09:30 AM',
  slot3: '10:00 AM - 11:30 AM',
  slot4: '12:00 PM - 01:30 PM',
  slot5: '02:00 PM - 03:30 PM',
  slot6: '04:00 PM - 05:30 PM',
  slot7: '06:00 PM - 07:30 PM',
  slot8: '08:00 PM - 09:30 PM',
  slot9: '10:00 PM - 11:30 PM'
};
const time_ = timeSlots[slot];

doneButton.addEventListener('click', async function() {
  const name = localStorage.getItem('username');
  const venue = localStorage.getItem('selectedGroundName');
  const slot = localStorage.getItem('selectedSlot');
  const date = new Date().toISOString().split('T')[0]; // Assuming current date for simplicity
  const football = localStorage.getItem('footballSelected') === 'true';
  const badminton = localStorage.getItem('badmintonSelected') === 'true';
  const swimming = localStorage.getItem('swimmingSelected') === 'true';
  const amount = parseFloat(localStorage.getItem('totalCost'));

  console.log(name, venue, date, slot, football, badminton, swimming, amount);

  const bookingDetails = {
    name,
    venue,
    date,
    slot,
    football,
    badminton,
    swimming,
    amount
  };

  if(phoneNumberInput.value) {
  try {
    const response = await fetch('http://localhost:5000/booking', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bookingDetails)
    });

    const result = await response.json();
    if (result.success) {
      alert('Booking details stored successfully!');
      generatePDF(bookingDetails); // Generate PDF after storing booking details
      window.location.href = './dashboard.html';
    } else {
      alert('Failed to store booking details.');
    }
  } catch (error) {
    console.error('Error storing booking details:', error);
    alert('An error occurred while storing booking details.');
  }}
  else alert('Please enter a valid phone number');
});

function generatePDF(details) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.text('Booking Details', 10, 10);
  doc.text(`Name: ${details.name}`, 10, 20);
  doc.text(`Venue: ${details.venue}`, 10, 30);
  doc.text(`Date: ${details.date}`, 10, 40);
  doc.text(`Slot: ${details.slot}`, 10, 50);
  doc.text(`phone: ${phoneNumberInput.value}`, 10, 60);
  doc.text(`Football: ${details.football ? 'Yes' : 'No'}`, 10, 70);
  doc.text(`Badminton: ${details.badminton ? 'Yes' : 'No'}`, 10, 80);
  doc.text(`Swimming: ${details.swimming ? 'Yes' : 'No'}`, 10, 90);
  doc.text(`Amount: ${details.amount}`, 10, 100);

  doc.save('booking_details.pdf');
}