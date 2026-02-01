document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".option-btn");
  const modal1 = document.getElementById("modal1");
  const modal2 = document.getElementById("modal2");
  const modal3 = document.getElementById("modal3");
  const cancelBtn1 = document.querySelector(".cancel-btn1");
  const submitBtn1 = document.querySelector(".submit-btn1");
  const cancelBtn2 = document.querySelector(".cancel-btn2");
  const submitBtn2 = document.querySelector(".submit-btn2");
  const cancelBtn3 = document.querySelector(".cancel-btn3");
  const submitBtn3 = document.querySelector(".submit-btn3");

  let venueData = {
    name: '',
    location: '',
    football: {},
    badminton: {},
    swimming: {},
    resources: {
      sports_shop: false,
      snacks_counter: false,
      food_court: false
    }
  };

  // Show modals
  document.querySelector(".option-btn1").addEventListener("click", () => {
    modal1.style.display = "flex";
  });

  document.querySelector(".option-btn2").addEventListener("click", () => {
    modal2.style.display = "flex";
  });

  document.querySelector(".option-btn3").addEventListener("click", () => {
    modal3.style.display = "flex";
  });

  // Handle submit and cancel for modal1
  submitBtn1.addEventListener("click", () => {
    const footballLength = document.querySelector(".football_length").value;
    const footballWidth = document.querySelector(".football_width").value;
    const footballCapacity = document.querySelector(".football_capacity").value;
    const footballImage = document.querySelector(".football_image").files[0];

    if (!footballLength || !footballWidth || !footballCapacity || !footballImage) {
      alert("Please fill out all football details.");
      return;
    }

    venueData.football = {
      length: parseFloat(footballLength),
      width: parseFloat(footballWidth),
      capacity: parseInt(footballCapacity),
      image: footballImage,
    };
    modal1.style.display = "none";
  });

  cancelBtn1.addEventListener("click", () => {
    modal1.style.display = "none";
  });

  // Handle submit and cancel for modal2
  submitBtn2.addEventListener("click", () => {
    const badmintonLength = document.querySelector(".badminton_length").value;
    const badmintonWidth = document.querySelector(".badminton_width").value;
    const badmintonCapacity = document.querySelector(".badminton_capacity").value;
    const badmintonImage = document.querySelector(".badminton_image").files[0];

    if (!badmintonLength || !badmintonWidth || !badmintonCapacity || !badmintonImage) {
      alert("Please fill out all badminton details.");
      return;
    }

    venueData.badminton = {
      length: parseFloat(badmintonLength),
      width: parseFloat(badmintonWidth),
      capacity: parseInt(badmintonCapacity),
      image: badmintonImage,
    };
    modal2.style.display = "none";
  });

  cancelBtn2.addEventListener("click", () => {
    modal2.style.display = "none";
  });

  // Handle submit and cancel for modal3
  submitBtn3.addEventListener("click", () => {
    const swimmingLength = document.querySelector(".swimming_length").value;
    const swimmingWidth = document.querySelector(".swimming_width").value;
    const swimmingCapacity = document.querySelector(".swimming_capacity").value;
    const swimmingImage = document.querySelector(".swimming_image").files[0];

    if (!swimmingLength || !swimmingWidth || !swimmingCapacity || !swimmingImage) {
      alert("Please fill out all swimming details.");
      return;
    }

    venueData.swimming = {
      length: parseFloat(swimmingLength),
      width: parseFloat(swimmingWidth),
      capacity: parseInt(swimmingCapacity),
      image: swimmingImage,
    };
    modal3.style.display = "none";
  });

  cancelBtn3.addEventListener("click", () => {
    modal3.style.display = "none";
  });

  // Submit all data
  document.querySelector(".submit-btn").addEventListener("click", () => {
    const venueName = document.querySelector('input[placeholder="Venue Name"]').value;
    const venueLocation = document.querySelector('input[placeholder="Location"]').value;

    if (!venueName || !venueLocation) {
      alert("Please fill out venue name and location.");
      return;
    }

    venueData.name = venueName;
    venueData.location = venueLocation;

    // Additional resources data
    venueData.resources.sports_shop = document.querySelector(".sports_shop").checked;
    venueData.resources.snacks_counter = document.querySelector(".snacks_counter").checked;
    venueData.resources.food_court = document.querySelector(".food_court").checked;

    console.log("Venue Data to send:", venueData); // Debugging log

    try {
      sendDataToBackend(venueData);
    } catch (error) {
      alert("An error occurred: " + error.message);
    }
  });

  // Send data to backend
  async function sendDataToBackend(data) {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('location', data.location);

    if (data.football.image) {
      formData.append('football_length', data.football.length);
      formData.append('football_width', data.football.width);
      formData.append('football_capacity', data.football.capacity);
      formData.append('football_image', data.football.image);
    }

    if (data.badminton.image) {
      formData.append('badminton_length', data.badminton.length);
      formData.append('badminton_width', data.badminton.width);
      formData.append('badminton_capacity', data.badminton.capacity);
      formData.append('badminton_image', data.badminton.image);
    }

    if (data.swimming.image) {
      formData.append('swimming_length', data.swimming.length);
      formData.append('swimming_width', data.swimming.width);
      formData.append('swimming_capacity', data.swimming.capacity);
      formData.append('swimming_image', data.swimming.image);
    }

    formData.append('sports_shop', data.resources.sports_shop.toString());
    formData.append('snacks_counter', data.resources.snacks_counter.toString());
    formData.append('food_court', data.resources.food_court.toString());
    formData.append('discount', '0');

    const response = await fetch('http://localhost:5000/add-venue', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `Error: ${response.statusText}`);
    }

    const responseData = await response.json();
    if (responseData.success) {
      alert("Account registered successfully!");
      window.location.href = './admin_search_ground.html';
    } else {
      alert("Registration failed: " + responseData.message);
    }
  }
});
