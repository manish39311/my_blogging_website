document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');
    
    if (!form) return;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');


    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const phoneError = document.getElementById('phone-error');
    const subjectError = document.getElementById('subject-error');
    const messageError = document.getElementById('message-error');


    function validateName() {
        const value = nameInput.value.trim();
        
        if (value === '') {
            showError(nameInput, nameError, 'Name is required');
            return false;
        }
        
        if (value.length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters');
            return false;
        }
        
        if (value.length > 50) {
            showError(nameInput, nameError, 'Name must not exceed 50 characters');
            return false;
        }
        
        if (!/^[a-zA-Z\s'-]+$/.test(value)) {
            showError(nameInput, nameError, 'Name can only contain letters, spaces, hyphens, and apostrophes');
            return false;
        }
        
        showSuccess(nameInput, nameError);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        
        if (value === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        }
        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            return false;
        }
        
        showSuccess(emailInput, emailError);
        return true;
    }

    function validatePhone() {
        const value = phoneInput.value.trim();
        

        if (value === '') {
            showSuccess(phoneInput, phoneError);
            return true;
        }
        
        const phonePattern = /^[0-9\-\+\(\)\s]+$/;
        if (!phonePattern.test(value)) {
            showError(phoneInput, phoneError, 'Please enter a valid phone number');
            return false;
        }
        
        if (value.replace(/\D/g, '').length < 10) {
            showError(phoneInput, phoneError, 'Phone number must have at least 10 digits');
            return false;
        }
        
        showSuccess(phoneInput, phoneError);
        return true;
    }

    function validateSubject() {
        const value = subjectInput.value.trim();
        
        if (value === '') {
            showError(subjectInput, subjectError, 'Subject is required');
            return false;
        }
        
        if (value.length < 5) {
            showError(subjectInput, subjectError, 'Subject must be at least 5 characters');
            return false;
        }
        
        if (value.length > 100) {
            showError(subjectInput, subjectError, 'Subject must not exceed 100 characters');
            return false;
        }
        
        showSuccess(subjectInput, subjectError);
        return true;
    }

    function validateMessage() {
        const value = messageInput.value.trim();
        
        if (value === '') {
            showError(messageInput, messageError, 'Message is required');
            return false;
        }
        
        if (value.length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters');
            return false;
        }
        
        if (value.length > 1000) {
            showError(messageInput, messageError, 'Message must not exceed 1000 characters');
            return false;
        }
        
        showSuccess(messageInput, messageError);
        return true;
    }

    function showError(input, errorElement, message) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.textContent = message;
        errorElement.classList.add('show');
        input.setAttribute('aria-invalid', 'true');
    }

    function showSuccess(input, errorElement) {
        input.classList.remove('error');
        input.classList.add('success');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
        input.setAttribute('aria-invalid', 'false');
    }


    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    phoneInput.addEventListener('blur', validatePhone);
    subjectInput.addEventListener('blur', validateSubject);
    messageInput.addEventListener('blur', validateMessage);


    let validationAttempted = false;

    nameInput.addEventListener('input', function() {
        if (validationAttempted) validateName();
    });

    emailInput.addEventListener('input', function() {
        if (validationAttempted) validateEmail();
    });

    phoneInput.addEventListener('input', function() {
        if (validationAttempted) validatePhone();
    });

    subjectInput.addEventListener('input', function() {
        if (validationAttempted) validateSubject();
    });

    messageInput.addEventListener('input', function() {
        if (validationAttempted) validateMessage();
    });


    form.addEventListener('submit', function(event) {
        event.preventDefault();
        validationAttempted = true;


        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();


        const isFormValid = isNameValid && isEmailValid && isPhoneValid && isSubjectValid && isMessageValid;

        if (isFormValid) {

            successMessage.classList.add('show');
            successMessage.setAttribute('role', 'alert');
            

            form.reset();
            

            const inputs = form.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.classList.remove('success', 'error');
                input.setAttribute('aria-invalid', 'false');
            });
            

            const errorMessages = form.querySelectorAll('.error-message');
            errorMessages.forEach(msg => msg.classList.remove('show'));
            

            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            

            setTimeout(function() {
                successMessage.classList.remove('show');
            }, 5000);
            

            validationAttempted = false;
            
            console.log('Form submitted successfully!');
        } else {

            const firstInvalidField = form.querySelector('.error');
            if (firstInvalidField) {
                firstInvalidField.focus();
                firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
});
