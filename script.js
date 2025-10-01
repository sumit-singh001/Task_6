document.addEventListener('DOMContentLoaded', function() {
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const successMessage = document.getElementById('successMessage');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

nameInput.addEventListener('blur', function() {
validateName();
});

emailInput.addEventListener('blur', function() {
validateEmail();
});

messageInput.addEventListener('blur', function() {
validateMessage();
});

form.addEventListener('submit', function(e) {
e.preventDefault();

const isNameValid = validateName();
const isEmailValid = validateEmail();
const isMessageValid = validateMessage();

if (isNameValid && isEmailValid && isMessageValid) {

    successMessage.style.display = 'block';
    

    form.reset();
    
    nameInput.classList.remove('valid');
    emailInput.classList.remove('valid');
    messageInput.classList.remove('valid');
    
    
    setTimeout(function() {
        successMessage.style.display = 'none';
    }, 5000);
}
});


function validateName() {
const nameValue = nameInput.value.trim();

if (nameValue === '') {
    showError(nameInput, nameError, 'Please enter your name');
    return false;
} else if (nameValue.length < 2) {
    showError(nameInput, nameError, 'Name must be at least 2 characters');
    return false;
} else {
    showSuccess(nameInput, nameError);
    return true;
}
}

function validateEmail() {
const emailValue = emailInput.value.trim();

if (emailValue === '') {
    showError(emailInput, emailError, 'Please enter your email address');
    return false;
} else if (!emailRegex.test(emailValue)) {
    showError(emailInput, emailError, 'Please enter a valid email address');
    return false;
} else {
    showSuccess(emailInput, emailError);
    return true;
}
}

function validateMessage() {
const messageValue = messageInput.value.trim();

if (messageValue === '') {
    showError(messageInput, messageError, 'Please enter your message');
    return false;
} else if (messageValue.length < 10) {
    showError(messageInput, messageError, 'Message must be at least 10 characters');
    return false;
} else {
    showSuccess(messageInput, messageError);
    return true;
}
}

function showError(input, errorElement, message) {
errorElement.textContent = message;
errorElement.style.display = 'block';
input.classList.remove('valid');
input.classList.add('invalid');
}

function showSuccess(input, errorElement) {
errorElement.style.display = 'none';
input.classList.remove('invalid');
input.classList.add('valid');
}
});