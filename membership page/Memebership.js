// name checker

const inputName = document.getElementById("name");
inputName.addEventListener("blur", function () {
    if (inputName.value.length < 3) {
        inputName.style.border = " 2px solid red"
    } else {
        inputName.style.borderColor = "green"
    }
})

// email checker

const inputEmail = document.getElementById("email");

inputEmail.addEventListener("blur", function () {

    const regex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;  /* this a regex where it shec in that form  */

    if (regex.test(inputEmail.value)) { /* test chec if the email is matches the regex */
        inputEmail.style.border = "2px solid green";
    } else {
        inputEmail.style.border = "2px solid red";
    }
});


// phone checker 
const phone = document.getElementById("phone");

phone.addEventListener("blur", function () {
    if (!isNaN(phone.value)) {
        if (phone.value.length >= 8 && phone.value.length <= 15) {
            phone.style.border = "2px solid green";
        } else {
            phone.style.border = "2px solid red";
        }
    } else {
        phone.style.border = "2px solid red";
    }
})


// age checker 

const dateInput = document.getElementById("date");
const currentYear = new Date().getFullYear();

dateInput.addEventListener("blur", function () {
    const date = new Date(dateInput.value);
    const year = date.getFullYear();

    if (year > currentYear) {
        dateInput.style.borderColor = "red";
    }

    const age = currentYear - year;
    if (age <= 16) {
        dateInput.style.borderColor = "red";
        isValid = false;
    } else {
        dateInput.style.borderColor = "green";
    }

})


// SUBMIT VALIDATION 

const regex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
const form = document.getElementById("myform");


form.addEventListener("submit", function (e) {

    let isValid = true;
    const message = document.getElementById("name_eroor");
    const message2 = document.getElementById("EmailError");
    const message3 = document.getElementById("PhoneError");
    const message4 = document.getElementById("age_error");




    if (inputName.value.length < 3) {
        message.innerHTML = "pleas enter a valid name !";
        message.style.color = "red";
        isValid = false;
    }


    if (!regex.test(inputEmail.value)) {
        message2.innerHTML = "pleas enter a valid Email ! ";
        message2.style.color = "red";
        isValid = false;

    }


    if (isNaN(phone.value) || phone.value.length < 8 || phone.value.length > 15) {
        message3.innerHTML = "Please enter a valid phone number";
        message3.style.color = "red";
        isValid = false;
    }


    // check age 
    const date = new Date(dateInput.value);


    if (isNaN(date.getTime())) {
        message4.innerHTML = "Please enter a valid date";
        message4.style.color = "red";

        isValid = false;
    } else {
        const year = date.getFullYear();
        const age = currentYear - year;
        if (age <= 16 || year > currentYear) {
            message4.innerHTML = "You are too young to join the gym";
            message4.style.color = "red";
            isValid = false;
        }
    }


    // check the plans 
    const selectedPlan = document.querySelector('input[name="plan"]:checked');

    if (!selectedPlan) {
        document.getElementById("error").textContent = "Please select a plan!";
        document.getElementById("error").style.color = "red";
        isValid = false;
    }

    // check terms
    const terms = document.getElementById("terms");
    if (!terms.checked) {
        isValid = false;
        alert("You must accept terms!");
    }

    if (!isValid) {
        e.preventDefault();
    }


});





//  FEATURE 3 



const planButtons = document.querySelectorAll(".plan-btn, .plan-btn-silver");
const miniCart = document.getElementById("mini-cart");
const cartPlanName = document.getElementById("cart-plan-name");
const cartPlanPrice = document.getElementById("cart-plan-price");
const proceedBtn = document.getElementById("proceed-register");
const clearCartBtn = document.getElementById("clear-cart");

const formSection = document.querySelector(".registration");
const planRadios = document.querySelectorAll('input[name="plan"]');

let selectedMembershipPlan = null;


// save plan 

function savePlan(planName, planPrice) {
    selectedMembershipPlan = {
        name: planName,
        price: planPrice
    };

    sessionStorage.setItem(
        "selectedPlan",
        JSON.stringify(selectedMembershipPlan)
    );

    updateMiniCart();
    prefillFormPlan();
}


// update mini cart 

function updateMiniCart() {
    const savedPlan = JSON.parse(sessionStorage.getItem("selectedPlan"));

    if (savedPlan) {
        miniCart.style.display = "flex";
        cartPlanName.textContent = savedPlan.name;
        cartPlanPrice.textContent = savedPlan.price;
    } else {
        miniCart.style.display = "none";
    }
}


/* ---------- PREFILL RADIO PLAN ---------- */

function prefillFormPlan() {
    const savedPlan = JSON.parse(sessionStorage.getItem("selectedPlan"));

    if (!savedPlan) return;

    planRadios.forEach(function (radio) {
        if (radio.value.toLowerCase() === savedPlan.name.toLowerCase()) {
            radio.checked = true;
        }
    });
}

// submite button 

planButtons.forEach(function (button) {
    button.addEventListener("click", function (e) {
        e.preventDefault();
        // this function here it look if the buttun that has clicked is which of those options 
        // then it assigne the class of that we match to card 
        const card = button.closest(
            ".plan-card, .plan-card-silver"
        );

        let planName = "";
        let planPrice = "";
        // here we check if the plan-name is in card ("plan card") 
        if (card.querySelector(".plan-name")) {
            planName = card.querySelector(".plan-name").textContent;
            planPrice = card.querySelector(".plan-price").textContent;
        }

        if (card.querySelector(".plan-name-silver")) {
            planName = card.querySelector(".plan-name-silver").textContent;
            planPrice = card.querySelector(".plan-price-silver").textContent;
        }

        savePlan(planName, planPrice);
    });
});


//  PROCEED TO REGISTER-buuton on mini-cart

proceedBtn.addEventListener("click", function () {
    formSection.scrollIntoView({
        behavior: "smooth"
    });

    prefillFormPlan();
});


//  CLEAR CART 

clearCartBtn.addEventListener("click", function () {
    sessionStorage.removeItem("selectedPlan");
    selectedMembershipPlan = null;

    miniCart.style.display = "none";

    planRadios.forEach(function (radio) {
        radio.checked = false;
    });
});


//  CLEAR AFTER FORM SUBMIT 
if (isValid) {
    sessionStorage.removeItem("selectedPlan");
} else {
    e.preventDefault();
}


//  LOAD SAVED PLAN AFTER REFRESH 

window.addEventListener("load", function () {
    updateMiniCart();
    prefillFormPlan();
});



// mobileToggle 
const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.querySelector(".nav-links");

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}