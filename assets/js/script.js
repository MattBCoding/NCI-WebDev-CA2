// Custom JavaScript file for the contact page
// Author: Matthew Bodden

// importing Bootstrap Dialog component
import { Dialog } from "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.1/dist/js/bootstrap.bundle.min.js";
// Contact Form validation
const contactForm = document.getElementById("contactForm");
// Get the confirmation dialog element
const confirmDialog = document.getElementById("confirmDialog");

if (contactForm && confirmDialog) {
  console.log("got form element and dialog");
  // get elements
  const firstName = document.getElementById("fieldFirstName");
  const lastName = document.getElementById("fieldLastName");
  const email = document.getElementById("fieldEmail");
  const phone = document.getElementById("fieldPhone");
  const message = document.getElementById("fieldTextarea");
  const firstNameFeedback = document.getElementById("firstNameFeedback");
  const lastNameFeedback = document.getElementById("lastNameFeedback");
  const emailFeedback = document.getElementById("emailFeedback");
  const phoneFeedback = document.getElementById("phoneFeedback");
  const messageFeedback = document.getElementById("messageFeedback");
  const dialogInstance = Dialog.getOrCreateInstance(confirmDialog);
  const confirmName = document.getElementById("confirmName");
  const confirmEmail = document.getElementById("confirmEmail");

  // Shounak Roy JavaScript Code
  // Pre-fill the message when the user comes from "Continue to join" on the Membership page
  // e.g. contact.html?plan=allaccess&rate=standard
  const parameters = new URLSearchParams(window.location.search);
  const joinPlans = {
    offpeak: {
      studentName: "Off-Peak Student",
      standardName: "Off-Peak",
      studentPrice: 35,
    },
    allaccess: {
      studentName: "All-Access Student",
      standardName: "All-Access",
      studentPrice: 49,
    },
    pro: {
      studentName: "Pro & Recovery",
      standardName: "Pro & Recovery",
      studentPrice: 65,
    },
  };
  const NON_STUDENT_EXTRA = 10; // same rule as membership.js
  const planKey = parameters.get("plan");
  const isStudent = parameters.get("rate") !== "standard";

  // Only accept the three real plan names, so the URL can't inject anything else
  if (planKey && Object.hasOwn(joinPlans, planKey)) {
    const plan = joinPlans[planKey];
    const planName = isStudent ? plan.studentName : plan.standardName;
    const price = isStudent
      ? plan.studentPrice
      : plan.studentPrice + NON_STUDENT_EXTRA;
    message.value = isStudent
      ? `I would like to join QUAYFORM on the ${planName} membership at €${price}/month (student rate). I have a valid student ID.`
      : `I would like to join QUAYFORM on the ${planName} membership at €${price}/month.`;
    firstName.focus();
  }
  // End of Shonuak Roy JavaScript Code

  // Colm Stapleton start of JavaScript Code
  //e.g ./contact.html?enquiry=tour
  if (parameters.get("enquiry") === "tour") {
    message.value =
      "I would like to request a tour of the facilities at Quayform. I am interested in becoming a member.";
    firstName.focus();
  }
  // End of Colm Stapleton JavaScript Code

  const getValidations = () => [
    [
      firstName,
      firstNameFeedback,
      firstName.value.trim().length >= 2 && firstName.value.trim().length <= 50,
    ],
    [
      lastName,
      lastNameFeedback,
      lastName.value.trim().length >= 2 && lastName.value.trim().length <= 50,
    ],
    [
      email,
      emailFeedback,
      /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(email.value.trim()),
    ],
    [
      phone,
      phoneFeedback,
      phone.value.trim() === "" || /^\+?[0-9 ]{7,15}$/.test(phone.value.trim()),
    ],
    [
      message,
      messageFeedback,
      message.value.trim().length >= 10 && message.value.trim().length <= 1000,
    ],
  ];

  let hasSubmitted = false;

  const applyValidation = (field, feedback, isValid) => {
    field.setCustomValidity(isValid ? "" : "Invalid field");
    field.classList.toggle("is-invalid", !isValid);
    field.classList.toggle("is-valid", isValid && field.value.trim() !== "");
  };

  const validateOneField = (f) => {
    for (const [field, feedback, isValid] of getValidations()) {
      if (field === f) {
        applyValidation(field, feedback, isValid);
      }
    }
  };

  // Add event listeners for individual field validation
  [firstName, lastName, email, phone, message].forEach((field) => {
    field.addEventListener("blur", () => {
      if (hasSubmitted) {
        validateOneField(field);
      }
    });
    field.addEventListener("input", () => {
      if (
        field.classList.contains("is-invalid") ||
        field.classList.contains("is-valid")
      ) {
        validateOneField(field);
      }
    });
  });

  // Add event listener for form submission
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();
    hasSubmitted = true;

    // validation
    let firstInvalidInput = null;
    for (const [field, feedback, isValid] of getValidations()) {
      applyValidation(field, feedback, isValid);
      if (!isValid && !firstInvalidInput) {
        firstInvalidInput = field;
      }
    }
    if (firstInvalidInput) {
      firstInvalidInput.focus();
      return;
    }

    // If form is valid - print to console, display confirmation modal
    console.log("Form submitted successfully");
    console.log("Form data:", {
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      message: message.value.trim(),
    });
    confirmName.textContent = firstName.value.trim();
    confirmEmail.textContent = email.value.trim();
    dialogInstance.show();
    contactForm.reset();

    hasSubmitted = false;
    [firstName, lastName, email, phone, message].forEach((field) => {
      field.setCustomValidity("");
      field.classList.remove("is-invalid", "is-valid");
    });
  });
}

/* Igor - JS Code for dark/light mode toggle using style set up by Matthew - located in the header of each page.
If the user never clicked on the toggle option, it will follow the prefer-color-scheme set up in the device.
If they click at anytime, the specific choice is saved in locaStorage so it keeps consistent when moving accross pages and for next visits*/
const themeButton = document.getElementById("toggle-theme");

if (themeButton) {
  const themeIcons = themeButton.querySelectorAll("span");

  /* Shows the correct icon to the user */
  function showIcon(theme) {
    themeIcons[0].hidden = theme === "dark";
    themeIcons[1].hidden = theme === "light";
  }

  /* When the user opens the page it will be using the saved choice if there is any, if not, it will use the device settings*/
  let currentTheme = localStorage.getItem("theme");
  if (currentTheme) {
    document.documentElement.style.colorScheme = currentTheme;
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    currentTheme = "dark";
  } else {
    currentTheme = "light";
  }
  showIcon(currentTheme);

  /* Switch between modes when the button is clicked.
When clicked, it switches to the other mode, apply the set up, save and update/change the icon */
  themeButton.addEventListener("click", () => {
    if (currentTheme === "dark") {
      currentTheme = "light";
    } else {
      currentTheme = "dark";
    }
    document.documentElement.style.colorScheme = currentTheme;
    localStorage.setItem("theme", currentTheme);
    showIcon(currentTheme);
  });
}

/* Igor - End of the dark/light mode - JS */
