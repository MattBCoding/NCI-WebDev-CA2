/* index - home page - JavaScript 
Applied on Today`s classes days to filter by day*/

/* First it gets all the day buttons - from Mon to Sun - and all the class rows */
const dayButtons = document.querySelectorAll(".class-days button");
const classCards = document.querySelectorAll(".class-card");

/* Function to show only a specific day and available classes
The button will be highlighted so the user can easily identify */
function showDay(day) {
  /* The for loop shows the cards of the specific day and hide the others */
  for (const card of classCards) {
    if (card.dataset.day === day) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  }

  /* Now setting up the button */
  for (const button of dayButtons) {
    if (button.dataset.filter === day) {
      button.classList.add("btn-solid");
      button.classList.remove("btn-outline");
    } else {
      button.classList.add("btn-outline");
      button.classList.remove("btn-solid");
    }
  }
}

/* Finding the correct day. We use "en-GB" so the user language does not interfer in the process.
Also, we use "long" to the weekday because the long name was used in the data-set on index.html*
new Date() read the dates in the user`s device to apply the correct filtering*/
const today = new Date()
  .toLocaleDateString("en-GB", { weekday: "long" })
  .toLowerCase();

/* To the home page opens showing only Today`s classes */
showDay(today);

/* When a day is selected, show the specific classes for this day */
for (const button of dayButtons) {
  button.addEventListener("click", () => {
    showDay(button.dataset.filter);
  });
}
