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
// Colm Stapleton JavaScript Code for the request button
const parameters = new URLSearchParams(window.location.search);
if (parameters.get('enquiry') === 'tour' ){
    message.value = 'I would like to request a tour of the facilities at Quayform. I am interested in becoming a member.';
    firstName.focus();
}

// Connect each box to its own pop-up
setupModal("gym-info", "gym-info-modal");
setupModal("studio-info", "studio-info-modal");
setupModal("spa-info", "spa-info-modal");
setupModal("locker-info", "locker-info-modal");