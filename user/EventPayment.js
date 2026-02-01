document.addEventListener("DOMContentLoaded", () => {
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
  
    doneButton.addEventListener('click', async function() {
      const username = localStorage.getItem('username');
      const eventName = localStorage.getItem('eventName');
      const eventDate = localStorage.getItem('eventDate');
      const eventTime = localStorage.getItem('eventTime');
      const entryFee = parseFloat(localStorage.getItem('eventFees'));
      const phoneNumber = phoneNumberInput.value;
      console.log('Event details:', eventName, eventDate, eventTime, entryFee, phoneNumber);
  
      const eventBookingDetails = {
        username,
        event_name: eventName,
        event_date: eventDate,
        event_time: eventTime,
        entry_fee: entryFee,
        phone_number: phoneNumber
      };
  
      try {
        const response = await fetch('http://localhost:5000/event_booking', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(eventBookingDetails)
        });
  
        const result = await response.json();
        if (result.success) {
          alert('Event booking created successfully!');
          generatePDF(eventBookingDetails);
          window.location.href = './dashboard.html';
        } else {
          alert('Failed to create event booking: ' + result.message);
        }
      } catch (error) {
        console.error('Error creating event booking:', error);
        alert('An error occurred while creating the event booking.');
      }
    });
  });

  function generatePDF(details) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.text('Payment Details', 10, 10);
    doc.text(`Username: ${details.username}`, 10, 20);
    doc.text(`Event Name: ${details.event_name}`, 10, 30);
    doc.text(`Event Date: ${details.event_date}`, 10, 40);
    doc.text(`Event Time: ${details.event_time}`, 10, 50);
    doc.text(`Entry Fee: ${details.entry_fee}`, 10, 60);
    doc.text(`Phone Number: ${details.phone_number}`, 10, 70);

    doc.save('payment_details.pdf');
  }