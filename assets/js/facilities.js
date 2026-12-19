// Opens a pop-up when its box is clicked, and closes it again
function setupModal(boxId, modalId) {
  const box = document.getElementById(boxId);
  const modal = document.getElementById(modalId);
  const closeButton = document.getElementById(modalId + "-close");

  // Show the pop-up when the box is clicked
  box.onclick = function (event) {
    event.preventDefault();          // stops the link jumping up to the top of the page
    modal.showModal();
  };

  // Close with the Close button
  closeButton.onclick = function () {
    modal.close();
  };

  // Close by clicking the dark area outside the white box
  modal.onclick = function (event) {
    if (event.target === modal) {
      modal.close();
    }
  };
}

// Connect each box to its own pop-up
setupModal("gym-info", "gym-info-modal");
setupModal("studio-info", "studio-info-modal");
setupModal("spa-info", "spa-info-modal");
setupModal("locker-info", "locker-info-modal");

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
    message.className = "form-text text-danger";
  } else if (!emailPattern.test(email)) {
    // There was something typed in the area but nothing that was suitable
    message.textContent = "Please enter a valid email address, like name@example.com.";
    message.className = "form-text text-danger";
  } else {
    // If the credientals were properly followed, it will be fine and show a thank-you and clear the box
    message.textContent = "Thanks for subscribing! Look out for the next 'Get the Drop email'.";
    message.className = "form-text text-success";
    newsletterForm.reset();
  }
}