
const form = document.getElementById('contactForm')
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const queryType = document.getElementsByName('queryType');
const message = document.getElementById('message');
const consent = document.getElementById('consent');
const success = document.querySelector('.success-state');
// errors
const firstNameError = document.getElementById('firstNameError');
const lastNameError = document.getElementById('lastNameError');
const emailError = document.getElementById('emailError');
const queryTypeError = document.getElementById('queryTypeError');
const messageError = document.getElementById('messageError');
const consentError = document.getElementById('consentError');

form.addEventListener('submit', function(event){
    event.preventDefault();

    let validation = true;

    if (firstName.value.trim() === ''){
        firstNameError.style.display = 'block';
        validation = false;
    }else{
        firstNameError.style.display = 'none';
    }
    if(lastName.value.trim() === ''){
        lastNameError.style.display = 'block';
        validation = false
    }else{
        lastNameError.style.display = 'none'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "" || !emailPattern.test(email.value.trim())) {
    emailError.style.display = "block";
    isValid = false;
    } else {
        emailError.style.display = "none";
    }
    let querySelected = false;
    for(let i = 0; i < queryType.length; i++){
        if(queryType[i].checked){
            querySelected = true;
            break;
        }
    }
    if(!querySelected){
        queryTypeError.style.display = 'block'
    } else {
        queryTypeError.style.display = "none";
    }

    if(message.value.trim() === ''){
        messageError.style.display = 'block';
        validation = false;
    }else{
        messageError.style.display = 'none'
    }
    if (!consent.checked) {
        consentError.style.display = "block";
        isValid = false;
    } else {
        consentError.style.display = "none";
    }

    if (validation) {
        
        alert("Form submitted successfully!");
        form.reset();
        success.style.display = 'block';
        
    }
});