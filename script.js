function registerStudent() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let course = document.getElementById("course").value;

  let errorMessage = "";

  // Validation
  if (name === "" || email === "" || phone === "" || course === "") {
    errorMessage = "⚠ Please fill in all fields!";
  } else if (!email.includes("@") || !email.includes(".")) {
    errorMessage = "⚠ Enter a valid email!";
  } else if (isNaN(phone) || phone.length !== 10) {
    errorMessage = "⚠ Phone number must be 10 digits!";
  }

  if (errorMessage !== "") {
    document.getElementById("error-message").innerText = errorMessage;
  } else {
    // Success - Show confirmation
    document.getElementById("error-message").innerText = "";
    document.getElementById("form-container").style.display = "none";
    document.getElementById("confirmation-container").style.display = "block";

    document.getElementById("conf-name").innerText = name;
    document.getElementById("conf-email").innerText = email;
    document.getElementById("conf-phone").innerText = phone;
    document.getElementById("conf-course").innerText = course;
  }
}

function goBack() {
  document.getElementById("confirmation-container").style.display = "none";
  document.getElementById("form-container").style.display = "block";
}
