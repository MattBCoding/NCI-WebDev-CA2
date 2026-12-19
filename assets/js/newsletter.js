// This will find the newsletter form and submit button
var newsletterForm = document.getElementById("newsletter-form");
var newsletterButton = document.getElementById("newsletter-submit");

// It will only work if the page has the form
if (newsletterForm && newsletterButton) {
  // When the button is clicked, run the validate function
  newsletterButton.addEventListener("click", validateNewsletterSignup);
}

function validateNewsletterSignup(event) {
  // Stop the form sending and the page reloading
  event.preventDefault();

  var emailInput = document.getElementById("newsletter-email");
  var message = document.getElementById("newsletter-message");

  // Email with start or end 
  var email = emailInput.value.trim();

  // This is a simple check for the required characters
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    // There will be a message if nothing is typed
    message.textContent = "Please enter your email address.";
    message.className = "fg-danger";
  } else if (!emailPattern.test(email)) {
    // There was something typed in the area but nothing that was suitable
    message.textContent = "Please enter a valid email address, like name@example.com.";
    message.className = "fg-danger";
  } else {
    // If the credientals were properly followed, it will be fine and show a thank-you and clear the box
    message.textContent = "Thanks for subscribing! Look out for the next 'Get the Drop email'.";
    message.className = "fg-success";
    newsletterForm.reset();
  }
}