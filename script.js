const form = document.getElementById("patientForm");
const message = document.getElementById("message");

// Set today's date automatically
document.getElementById("registrationDate").value =
    new Date().toISOString().split("T")[0];


// Allow only numbers in phone and PIN fields
document.getElementById("phone").addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
});

document.getElementById("emergencyPhone").addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
});

document.getElementById("pincode").addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
});


// Form submission
form.addEventListener("submit", function (event) {

    event.preventDefault();

    const phone = document.getElementById("phone").value;
    const emergencyPhone =
        document.getElementById("emergencyPhone").value;

    const pincode = document.getElementById("pincode").value;

    // Phone validation
    if (phone.length !== 10) {
        showMessage("Please enter a valid 10-digit phone number.", "error");
        return;
    }

    // Emergency phone validation
    if (emergencyPhone.length !== 10) {
        showMessage(
            "Please enter a valid 10-digit emergency phone number.",
            "error"
        );
        return;
    }

    // PIN validation
    if (pincode.length !== 6) {
        showMessage("Please enter a valid 6-digit PIN code.", "error");
        return;
    }

    // Check consent
    if (!document.getElementById("consent").checked) {
        showMessage(
            "Please confirm that the information provided is accurate.",
            "error"
        );
        return;
    }

    // Successful submission
    showMessage(
        "Patient registered successfully!",
        "success"
    );

    // Generate a simple patient ID if one was not entered
    const patientId = document.getElementById("patientId");

    if (patientId.value.trim() === "") {
        patientId.value = generatePatientId();
    }
});


// Generate patient ID
function generatePatientId() {

    const year = new Date().getFullYear();

    const randomNumber = Math.floor(
        10000 + Math.random() * 90000
    );

    return "SH-" + year + "-" + randomNumber;
}


// Display message
function showMessage(text, type) {

    message.textContent = text;
    message.className = type;

    setTimeout(function () {
        message.textContent = "";
        message.className = "";
    }, 4000);
}


// Clear message when form is reset
form.addEventListener("reset", function () {

    setTimeout(function () {
        message.textContent = "";
        message.className = "";

        document.getElementById("registrationDate").value =
            new Date().toISOString().split("T")[0];
    }, 0);
});
