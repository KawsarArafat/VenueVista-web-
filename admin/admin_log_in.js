document.getElementById("submit").addEventListener("click", (event) => {
    event.preventDefault(); // Prevent the default form submission behavior

    // Get the phone number and password input values
    const phoneInput = document.getElementById("phone").value.trim();
    const passwordInput = document.getElementById("password").value.trim();

    // Validate the credentials
    if (phoneInput === "admin" && passwordInput === "1234") {
        // Redirect to the admin search ground page
        window.location.href = "./admin_search_ground.html";
    } else {
        // Show an error message
        alert("Invalid phone number or password. Please try again.");
    }
});