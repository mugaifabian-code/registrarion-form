const form = document.getElementById("regForm");
const successMsg = document.getElementById("successMsg");
const themeToggle = document.getElementById("themeToggle");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  const nameError = name.nextElementSibling;
  const emailError = email.nextElementSibling;
  const passError = password.nextElementSibling;

  // Name validation
  if (name.value.trim() === "") {
    nameError.textContent = "Name cannot be empty";
    valid = false;
  } else {
    nameError.textContent = "";
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value)) {
    emailError.textContent = "Invalid email format";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // Password validation
  const passPattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[a-z]).{6,}$/;

  if (!passPattern.test(password.value)) {
    passError.textContent =
      "Password must contain uppercase, number & min 6 chars";
    valid = false;
  } else {
    passError.textContent = "";
  }

  if (valid) {
    form.classList.add("hidden");
    successMsg.classList.remove("hidden");
  }
});

// Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
