// contact.js



document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const charCounter = document.getElementById("char-counter");
    const toast = document.getElementById("toast");

    // length  Counter
    messageInput.addEventListener("input", () => {
        charCounter.textContent = messageInput.value.length;
    });


    // Validation Functions
    function showError(input, message) {
        const error = input.nextElementSibling;
        error.textContent = message;
        input.classList.add("input-error");
        input.classList.remove("input-success");
    }

    function showSuccess(input) {
        const error = input.nextElementSibling;
        error.textContent = "";
        input.classList.remove("input-error");
        input.classList.add("input-success");
    }


    function validateName() {
        const value = nameInput.value.trim();

        if (value === "") {
            showError(nameInput, "Name is required.");
            return false;
        }

        if (value.length < 2) {
            showError(nameInput, "Name must be at least 2 characters.");
            return false;
        }

        showSuccess(nameInput);
        return true;
    }



    function validateEmail() {
        const value = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value === "") {
            showError(emailInput, "Email is required.");
            return false;
        }

        if (!emailPattern.test(value)) {
            showError(emailInput, "Enter a valid email address.");
            return false;
        }

        showSuccess(emailInput);
        return true;
    }



    function validateSubject() {
        const value = subjectInput.value.trim();

        if (value === "") {
            showError(subjectInput, "Subject is required.");
            return false;
        }

        if (value.length < 5) {
            showError(subjectInput, "Subject must be at least 5 characters.");
            return false;
        }

        showSuccess(subjectInput);
        return true;
    }



    function validateMessage() {
        const value = messageInput.value.trim();

        if (value === "") {
            showError(messageInput, "Message is required.");
            return false;
        }

        if (value.length < 20) {
            showError(
                messageInput,
                "Message must be at least 20 characters."
            );
            return false;
        }

        showSuccess(messageInput);
        return true;
    }


    // Real-Time Validation
    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    subjectInput.addEventListener("blur", validateSubject);
    messageInput.addEventListener("blur", validateMessage);



    // Toast Notification
    function showToast() {
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 6000);
    }



    // Save to LocalStorage
    
    function saveMessage() {
        const newMessage = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            subject: subjectInput.value.trim(),
            message: messageInput.value.trim(),
            date: new Date().toLocaleString(),
        };
        // check if it's exist if yes continue push if not will be the varyiabel is null array 
        const existingMessages = JSON.parse(localStorage.getItem("contactMessages")) || [];

        existingMessages.push(newMessage);

        localStorage.setItem("contactMessages",JSON.stringify(existingMessages));
    }


    // Form Submission
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();

        if (
            isNameValid &&
            isEmailValid &&
            isSubjectValid &&
            isMessageValid
        ) {
            saveMessage();
            showToast();

            form.reset();
            charCounter.textContent = "0";

            // Remove success styles after reset
            [nameInput, emailInput, subjectInput, messageInput].forEach(
                (input) => {
                    input.classList.remove("input-success");
                }
            );
        }
    });
});


// mobileToggle
const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.querySelector(".nav-links");

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
}