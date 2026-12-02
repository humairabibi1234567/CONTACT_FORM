const form = document.getElementById("contactForm");
const feedback = document.getElementById("feedback");
const submitBtn = document.getElementById("submitBtn");

// Listen for form submission
form.addEventListener("submit", async function (event) {

// Prevent page refresh
event.preventDefault();

// Collect form data
const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const subject = document.getElementById("subject").value.trim();
const message = document.getElementById("message").value.trim();

// Email format check
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// JavaScript validation
if (name.length < 3 || !emailPattern.test(email) || !subject || message.length < 10) {
feedback.textContent = "Please enter valid information in all fields.";
feedback.className = "alert alert-danger mt-3";
return;
}

// Store data in an object
const formData = {
name,
email,
subject,
message
};

try {
// Show loading message
submitBtn.disabled = true;
submitBtn.textContent = "Sending...";
feedback.textContent = "Please wait, submitting your message...";
feedback.className = "alert alert-info mt-3";

// Send data to backend
const response = await fetch("http://localhost:5000/api/contact", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(formData)
});

// Receive backend response
const result = await response.json();

// Check response
if (!response.ok) {
throw new Error(result.message);
}

// Success feedback
feedback.textContent = result.message;
feedback.className = "alert alert-success mt-3";

// Clear form
form.reset();

} catch (error) {
// Error feedback
feedback.textContent = error.message || "Something went wrong!";
feedback.className = "alert alert-danger mt-3";

} finally {
// Enable button again
submitBtn.disabled = false;
submitBtn.textContent = "Send Message";
}
});