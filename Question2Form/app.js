// ===== PAYMENT TOGGLE =====
var paymentRadios = document.getElementsByName("payment");
var cardFields = ["cardNumber", "expiry", "cvv"];

function togglePaymentFields() {
  var selected = document.querySelector('input[name="payment"]:checked');

  cardFields.forEach(id => {
    var field = document.getElementById(id);

    if (selected && selected.value === "paypal") {
      field.disabled = true;
      field.required = false;
    } else {
      field.disabled = false;
      field.required = true;
    }
  });
}

paymentRadios.forEach(radio => {
  radio.addEventListener("change", togglePaymentFields);
});

// ===== SHIPPING TOGGLE =====
var sameAsBilling = document.getElementById("sameAsBilling");
var shippingFields = document.getElementById("shippingFields");
var shippingInputs = shippingFields.querySelectorAll("input");

function toggleShipping() {
  if (sameAsBilling.checked) {
    shippingFields.style.display = "none";

    shippingInputs.forEach(input => {
      input.disabled = true;
    });

  } else {
    shippingFields.style.display = "block";

    shippingInputs.forEach(input => {
      input.disabled = false;
    });
  }
}

toggleShipping();
sameAsBilling.addEventListener("change", toggleShipping);

// ===== FORM VALIDATION =====
var form = document.getElementById("paymentForm");

form.addEventListener("submit", function(event) {

  // Clear previous messages
  document.querySelectorAll("input, select").forEach(field => {
    field.setCustomValidity("");
  });

  //email validation 
var emailValue = email.value.trim();

if (!emailRegex.test(emailValue)) {
  email.setCustomValidity("Enter a valid email (example: user@email.com)");
} else {
  email.setCustomValidity("");
}

  // Stop submit if invalid
  if (!form.checkValidity()) {
    event.preventDefault();
    form.reportValidity();
    return;
  }

  // Success
  event.preventDefault();
  document.getElementById("formMessage").textContent =
    "Thank you! Payment submitted successfully.";

  form.reset();

  // Reset UI state after form reset
  togglePaymentFields();
  toggleShipping();
});