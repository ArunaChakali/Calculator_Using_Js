// Handle Admission Form Submission
document.getElementById("admissionform").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent page refresh

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const course = document.getElementById("course").value;

    // Alert box
    const alertBox = document.getElementById("alertBox");
    alertBox.innerHTML = "";
    let isValid = true;

    // Validation checks
    if (!name || !email || !contact || !course) {
        alertBox.innerHTML = '<div class="alert alert-danger">All fields are required!</div>';
        isValid = false;
    } else if (!email.includes("@")) {
        alertBox.innerHTML = '<div class="alert alert-warning">Invalid email format!</div>';
        isValid = false;
    } else if (!/^\d{10}$/.test(contact)) {
        alertBox.innerHTML = '<div class="alert alert-warning">Contact number must be 10 digits.</div>';
        isValid = false;
    }

    // If valid, show success and submitted data
    if (isValid) {
        alertBox.innerHTML = '<div class="alert alert-success">Form submitted successfully!</div>';
        document.getElementById("submittedData").innerHTML = `
            <h5>Submitted Information:</h5>
            <ul>
                <li><strong>Name:</strong> ${name}</li>
                <li><strong>Email:</strong> ${email}</li>
                <li><strong>Contact:</strong> ${contact}</li>
                <li><strong>Course:</strong> ${course}</li>
            </ul>
        `;
        document.getElementById("admissionform").reset(); // Clear form
    }

    // Debug logs (optional)
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Contact:", contact);
    console.log("Course:", course);
});
