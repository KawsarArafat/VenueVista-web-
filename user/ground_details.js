let cost = 0;
let discount = 0;

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const groundName = localStorage.getItem('selectedGroundName');
    if (!groundName) {
      console.error('No ground name found in local storage');
      return;
    }

    const response = await fetch(`http://localhost:5000/ground_details?name=${groundName}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    console.log('Fetched data:', data); // Debugging line
    discount = data.discount; // Store the discount percentage
    console.log(`Discount: ${discount}%`); // Log the discount value to the console

    if (data.success) {
      const footballImage = document.getElementById('footballImage');
      const footballSize = document.getElementById('footballSize');
      const footballCapacity = document.getElementById('footballCapacity');
      const badmintonImage = document.getElementById('badmintonImage');
      const badmintonSize = document.getElementById('badmintonSize');
      const badmintonCapacity = document.getElementById('badmintonCapacity');
      const swimmingImage = document.getElementById('swimmingImage');
      const swimmingSize = document.getElementById('swimmingSize');
      const swimmingCapacity = document.getElementById('swimmingCapacity');
      const sportsShop = document.getElementById('sports_shop');
      const foodCourt = document.getElementById('food_court');
      const snacksShop = document.getElementById('snacks_shop');
      const discountElement = document.getElementById('discount');

      if (footballImage) footballImage.src = data.football_image || 'images/default_football_image.jpg';
      if (footballSize) footballSize.textContent = `${data.football_length} X ${data.football_width}` || 'N/A';
      if (footballCapacity) footballCapacity.textContent = data.football_capacity || 'N/A';

      if (badmintonImage) badmintonImage.src = data.badminton_image || 'images/default_badminton_image.jpg';
      if (badmintonSize) badmintonSize.textContent = `${data.badminton_length} X ${data.badminton_width}` || 'N/A';
      if (badmintonCapacity) badmintonCapacity.textContent = data.badminton_capacity || 'N/A';

      if (swimmingImage) swimmingImage.src = data.swimming_image || 'images/default_swimming_image.jpg';
      if (swimmingSize) swimmingSize.textContent = `${data.swimming_length} X ${data.swimming_width}` || 'N/A';
      if (swimmingCapacity) swimmingCapacity.textContent = data.swimming_capacity || 'N/A';

      if (sportsShop) sportsShop.textContent = data.sports_shop ? '1.Sports Shop: Available' : '1.Sports Shop: Not Available';
      if (foodCourt) foodCourt.textContent = data.food_court ? '2.Food court: Available' : '2.Food court: Not Available';
      if (snacksShop) snacksShop.textContent = data.snacks_counter ? '3.Snacks Counter: Available' : '3.Snacks Counter: Not Available';

      // Display the discount percentage if it is more than 0
      if (discount > 0 && discountElement) {
        discountElement.textContent = `  (${discount}% OFF)`;
      }
    } else {
      console.error('Failed to fetch ground details:', data.message);
    }
  } catch (error) {
    console.error('Error fetching ground details:', error);
  }
});

const updateCost = () => {
  const discountedCost = cost - (cost * (discount / 100));
  document.getElementById("fixed-button").textContent = `Cost: ${discountedCost}`;
};

const footballCheckbox = document.getElementById("football");
footballCheckbox.addEventListener('change', (event) => {
  if (event.target.checked) {
    cost += 5000;
  } else {
    cost -= 5000;
  }
  updateCost();
});

const badmintonCheckbox = document.getElementById("badminton");
badmintonCheckbox.addEventListener('change', (event) => {
  if (event.target.checked) {
    cost += 3000;
  } else {
    cost -= 3000;
  }
  updateCost();
});

const swimmingCheckbox = document.getElementById("swimming");
swimmingCheckbox.addEventListener('change', (event) => {
  if (event.target.checked) {
    cost += 2000;
  } else {
    cost -= 2000;
  }
  updateCost();
});

document.getElementById("fixed-button").addEventListener('click', async () => {
  if (cost > 0) {
    localStorage.setItem("totalCost", cost);
    const footballSelected = document.getElementById("football").checked;
    localStorage.setItem("footballSelected", footballSelected);

    const badmintonSelected = document.getElementById("badminton").checked;
    localStorage.setItem("badmintonSelected", badmintonSelected);

    const swimmingSelected = document.getElementById("swimming").checked;
    localStorage.setItem("swimmingSelected", swimmingSelected);

    window.location.href = "./booking.html";
  } else {
    alert("Please select a sport to continue");
  }
});

// let cost=0;

// document.addEventListener("DOMContentLoaded", async () => {
//   try {
//     const groundName = localStorage.getItem('selectedGroundName');
//     if (!groundName) {
//       console.error('No ground name found in local storage');
//       return;
//     }

//     const response = await fetch(`http://localhost:5001/ground_details?name=${groundName}`);
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
//     const data = await response.json();

//     console.log('Fetched data:', data); // Debugging line

//     if (data.success) {
//       document.getElementById('footballImage').src = data.football_image || 'images/default_football_image.jpg';
//       document.getElementById('footballSize').textContent = `${data.football_length} X ${data.football_width}` || 'N/A';
//       document.getElementById('footballCapacity').textContent = data.football_capacity || 'N/A';

//       document.getElementById('badmintonImage').src = data.badminton_image || 'images/default_badminton_image.jpg';
//       document.getElementById('badmintonSize').textContent = `${data.badminton_length} X ${data.badminton_width}` || 'N/A';
//       document.getElementById('badmintonCapacity').textContent = data.badminton_capacity || 'N/A';

//       document.getElementById('swimmingImage').src = data.swimming_image || 'images/default_swimming_image.jpg';
//       document.getElementById('swimmingSize').textContent = `${data.swimming_length} X ${data.swimming_width}` || 'N/A';
//       document.getElementById('swimmingCapacity').textContent = data.swimming_capacity || 'N/A';

//       document.getElementById('sports_shop').textContent = data.sports_shop ? '1.Sports Shop: Available' : '1.Sports Shop: Not Available';
//       document.getElementById('food_court').textContent = data.food_court ? '2.Food court: Available' : '2.Food court: Not Available';
//       document.getElementById('snacks_shop').textContent = data.snacks_counter ? '3.Snacks Counter: Available' : '3.Snacks Counter: Not Available';

//     } else {
//       console.error('Failed to fetch ground details:', data.message);
//     }
//   } catch (error) {
//     console.error('Error fetching ground details:', error);
//   }
// });
  

// const footballCheckbox = document.getElementById("football");
// footballCheckbox.addEventListener('change', (event) => {
//   if (event.target.checked) {
//     cost += 5000;
//   } else {
//     cost -= 5000;
//   }
//   document.getElementById("fixed-button").textContent = `Cost: ${cost}`;
// });

// const badmintonCheckbox = document.getElementById("badminton");
// badmintonCheckbox.addEventListener('change', (event) => {
//   if (event.target.checked) {
//     cost += 3000;
//   } else {
//     cost -= 3000;
//   }
//   document.getElementById("fixed-button").textContent = `Cost: ${cost}`;
// });

// const swimmingCheckbox = document.getElementById("swimming");
// swimmingCheckbox.addEventListener('change', (event) => {
//   if (event.target.checked) {
//     cost += 2000;
//   } else {
//     cost -= 2000;
//   }
//   document.getElementById("fixed-button").textContent = `Cost: ${cost}`;
// });

//         const name1 = localStorage.getItem('username');
//         const venue = localStorage.getItem('selectedGroundName');
//         console.log(name1, venue);

// document.getElementById("fixed-button").addEventListener('click', async () => {
//     if(cost>0){
//       localStorage.setItem("totalCost", cost);
//       const footballSelected = document.getElementById("football").checked;
//       localStorage.setItem("footballSelected", footballSelected);

//       const badmintonSelected = document.getElementById("badminton").checked;
//       localStorage.setItem("badmintonSelected", badmintonSelected);

//       const swimmingSelected = document.getElementById("swimming").checked;
//       localStorage.setItem("swimmingSelected", swimmingSelected);

//       // alert(`Total cost of booking is: ${cost}`);
//       window.location.href = "./booking.html";
//     }
//     else alert("Please select a sport to continue");
//   });
