// Function to handle the mobile hamburger menu toggle
function setupMobileMenu() {
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    if (hamburgerMenu && navLinks) {
        hamburgerMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Function to handle form validation on the contact page
function setupContactForm() {
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission

            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');

            // Reset error messages
            document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

            // Validate Name
            if (name.value.trim() === '') {
                document.getElementById('name-error').textContent = 'Name is required.';
                isValid = false;
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                document.getElementById('email-error').textContent = 'Please enter a valid email address.';
                isValid = false;
            }

            // Validate Message
            if (message.value.trim() === '') {
                document.getElementById('message-error').textContent = 'Message is required.';
                isValid = false;
            }

            if (isValid) {
                // If the form is valid, you can send the data
                // For this example, we'll just show a success message
                formStatus.textContent = 'Message sent successfully!';
                formStatus.style.color = 'green';
                form.reset(); // Clear the form
            } else {
                formStatus.textContent = 'Please fix the errors in the form.';
                formStatus.style.color = 'red';
            }
        });
    }
}

// Event listener to run the functions once the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    setupContactForm();
});