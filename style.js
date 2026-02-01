document.addEventListener("DOMContentLoaded", () => {
  const phoneInput = document.getElementById("phone");
  const passwordInput = document.getElementById("password");
  const signInButton = document.querySelector(".btn");

  if (!signInButton || !phoneInput || !passwordInput) {
    console.error("Required elements not found in the DOM.");
    return;
  }

  signInButton.addEventListener("click", async (event) => {
    event.preventDefault(); // Prevent form submission

    const mobile = phoneInput.value.trim();
    const password = passwordInput.value.trim();

    // Validate inputs
    if (!mobile) {
      alert("Please enter your phone number.");
      phoneInput.focus();
      return;
    }

    if (!password) {
      alert("Please enter your password.");
      passwordInput.focus();
      return;
    }

    // Disable the button to prevent multiple submissions
    signInButton.disabled = true;
    signInButton.textContent = "Signing In...";

    try {
      // Send login request to the backend
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mobile, password }),
      });

      // Handle the response
      if (!response.ok) {
        throw new Error(`Server error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();

      if (data.success) {
        // Successful login: Redirect to the dashboard
        localStorage.setItem("username", data.username);
        window.location.href = "../user/dashboard.html";
      } else {
        // Failed login: Show error message
        alert("Login failed: " + data.message);
      }
    } catch (error) {
      console.error('Error during login:', error);
      alert('An error occurred during login.');
    } finally {
      // Re-enable the button
      signInButton.disabled = false;
      signInButton.textContent = "Sign In";
    }
  });
});