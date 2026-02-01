document.addEventListener("DOMContentLoaded", () => {
    const fullNameInput = document.getElementById("fullname");
    const mobileInput = document.getElementById("mobile");
    const passwordInput = document.getElementById("password");
    const termsCheckbox = document.getElementById("terms");
    const registerButton = document.querySelector(".register-button");
  
    const validateInputs = () => {
      const fullName = fullNameInput.value.trim();
      const mobile = mobileInput.value.trim();
      const password = passwordInput.value.trim();
      const isTermsChecked = termsCheckbox.checked;
  
      if (fullName && mobile && password && isTermsChecked) {
        registerButton.disabled = false;
        registerButton.style.opacity = 1;
      } else {
        registerButton.disabled = true;
        registerButton.style.opacity = 0.6;
      }
    };
  
    fullNameInput.addEventListener("input", validateInputs);
    mobileInput.addEventListener("input", validateInputs);
    passwordInput.addEventListener("input", validateInputs);
    termsCheckbox.addEventListener("change", validateInputs);
  
    validateInputs();
  
    registerButton.addEventListener("click", async (event) => {
      event.preventDefault();
  
      const fullName = fullNameInput.value.trim();
      const mobile = mobileInput.value.trim();
      const password = passwordInput.value.trim();
  
      try {
        const response = await fetch('http://localhost:5000/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fullName: fullName,
            mobile: mobile,
            password: password,
          }),
        });
  
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `Error: ${response.statusText}`);
        }
  
        const data = await response.json();
        if (data.success) {
          alert("Account registered successfully!");
          window.location.href = './user_login.html';
        } else {
          alert("Registration failed: " + data.message);
        }
      } catch (error) {
        alert("An error occurred: " + error.message);
      }
    });
  });
  