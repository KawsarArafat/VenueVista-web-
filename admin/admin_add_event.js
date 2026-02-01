document.addEventListener("DOMContentLoaded", () => {
    const eventForm = document.getElementById("eventForm");
    const eventDateInput = document.getElementById('event-date');
    const today = new Date().toISOString().split('T')[0];

    if (!eventForm) {
        console.error('Event form element not found');
        return;
    }

    // Add event listener to the event date input field
    eventDateInput.addEventListener('change', () => {
        const eventDate = eventDateInput.value;
        if (eventDate < today) {
            alert("Please select a valid date. The event date cannot be earlier than today.");
            eventDateInput.value = ''; // Clear the invalid date
        }
    });

    eventForm.addEventListener("submit", async function(event) {
        event.preventDefault(); // Prevent the default form submission behavior

        const eventDate = eventDateInput.value;

        // Check if the selected event date is earlier than today's date
        if (eventDate < today) {
            alert("Please select a valid date. The event date cannot be earlier than today.");
            return;
        }

        const formData = new FormData();
        formData.append('event_name', document.getElementById('event-name').value);
        formData.append('event_date', eventDate);
        formData.append('event_time', document.getElementById('event-time').value);
        formData.append('event_location', document.getElementById('event-location').value);
        formData.append('no_of_participants', document.getElementById('no-of-participants').value);
        formData.append('no_of_teams', document.getElementById('no-of-teams').value);
        formData.append('entry_fee', document.getElementById('entry-fee').value);
        formData.append('event_image', document.getElementById('event-image').files[0]);

        try {
            const response = await fetch('http://localhost:5000/add-event', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();
            if (result.success) {
                alert('Event added successfully!');
                window.location.href = './admin_search_ground.html';
            } else {
                alert('Failed to add event: ' + result.message);
            }
        } catch (error) {
            console.error('Error adding event:', error);
            alert('An error occurred while adding the event.');
        }
    });
});