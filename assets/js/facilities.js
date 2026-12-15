// Opens a pop-up when its box is clicked, and closes it again
function setupModal(boxId, modalId) {
  var box = document.getElementById(boxId);
  var modal = document.getElementById(modalId);
  var closeX = document.getElementById(modalId + "-x");
  var closeButton = document.getElementById(modalId + "-close");

  // Show the pop-up when the box is clicked
  box.onclick = function (event) {
    event.preventDefault();          // stops the link jumping to the top of the page
    modal.style.display = "block";
  };

  // Close with the X button
  closeX.onclick = function () {
    modal.style.display = "none";
  };

  // Close with the Close button
  closeButton.onclick = function () {
    modal.style.display = "none";
  };

  // Close by clicking the dark area outside the white box
  modal.onclick = function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };
}

// Connect each box to its own pop-up
setupModal("gym-info", "gym-info-modal");
setupModal("studio-info", "studio-info-modal");
setupModal("spa-info", "spa-info-modal");
setupModal("locker-info", "locker-info-modal");