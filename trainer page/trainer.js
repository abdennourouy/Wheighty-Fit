
// default object or data 

const trainersData = [
    {
        name: "Karim Bensalem",
        specialty: "HIIT & Olympic Lifting",
        image: "/trainers/mediamodifier-m6Hw3FybWPA-unsplash.jpg",
        bio: "Karim is a certified strength & conditioning specialist with 7 years of competitive powerlifting experience. He designs programs that build explosive power while minimising injury risk — perfect for athletes of all levels.",
        schedule: [
            "Monday - 18:00 HIIT",
            "Wednesday - 19:00 Olympic Lifting",
            "Friday - 17:00 Strength Training"
        ]
    },

    {
        name: "Riad Jouan",
        specialty: "Cardio & Endurance",
        image: "/trainers/cardio image.png",
        bio: "Cardio & Endurance Trainer with 4+ years of experience, leading dynamic classes and helping members improve stamina and conditioning.",
        schedule: [
            "Tuesday - 18:00 Cardio Blast",
            "Thursday - 19:00 Endurance Training",
            "Saturday - 10:00 Fat Burn"
        ]
    },

    {
        name: "Sonia Hadj",
        specialty: "Yoga & Pilates",
        image: "/trainers/front-view-woman-holding-yoga-mat.jpg",
        bio: "Sonia blends mindful movement with functional core training, making her classes ideal for recovery and long-term mobility.",
        schedule: [
            "Monday - 09:00 Yoga",
            "Wednesday - 10:00 Pilates",
            "Friday - 08:00 Stretch & Relax"
        ]
    },

    {
        name: "Nadia Bouali",
        specialty: "Zumba & Aqua Aerobics",
        image: "/trainers/Smiling fitness coach by the pool.png",
        bio: "Nadia creates joyful and inclusive classes that burn calories while keeping workouts fun and energetic.",
        schedule: [
            "Tuesday - 17:00 Zumba",
            "Thursday - 16:00 Aqua Aerobics",
            "Saturday - 11:00 Dance Fitness"
        ]
    },

    {
        name: "Amine Zerrouki",
        specialty: "CrossFit & Conditioning",
        image: "/trainers/crosfit.png",
        bio: "Amine delivers challenging CrossFit sessions adapted for both beginners and advanced athletes.",
        schedule: [
            "Monday - 19:00 CrossFit",
            "Wednesday - 18:00 Conditioning",
            "Friday - 20:00 WOD Session"
        ]
    },

    {
        name: "Yacine Mokhtar",
        specialty: "Kickboxing",
        image: "/trainers/Kickboxing coach in dynamic gym setting.png",
        bio: "Yacine teaches high-energy kickboxing classes focused on technique, endurance, and confidence.",
        schedule: [
            "Tuesday - 20:00 Kickboxing",
            "Thursday - 20:00 Combat Fitness",
            "Sunday - 11:00 Sparring Basics"
        ]
    }
];




const searchInput = document.getElementById("trainer-search");
const trainerCards = document.querySelectorAll(".trainer-portfulios");
const noResults = document.getElementById("no-results");

//SEARCH FUNCTION
searchInput.addEventListener("input", () => {

    const value = searchInput.value.toLowerCase();

    let visibleCards = 0;

    trainerCards.forEach((card) => {

        const name =
            card.querySelector("figcaption").textContent.toLowerCase();

        const specialty =
            card.querySelector("h4").textContent.toLowerCase();

        if (name.includes(value) ||specialty.includes(value) ){
            card.style.display ="";
            visibleCards++;
        } else {
            card.style.display = "none";
        }
    });

    if (visibleCards === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
});


/* =========================
   MODAL
========================= */

const modal = document.getElementById("trainer-modal");
const closeModal = document.getElementById("close-modal");

const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalSpecialty = document.getElementById("modal-specialty");
const modalBio = document.getElementById("modal-bio");
const modalSchedule = document.getElementById("modal-schedule-list");


trainerCards.forEach((card, index) => {

    card.addEventListener("click", () => {

        const trainer = trainersData[index];

        modalImg.src = trainer.image;
        modalName.textContent = trainer.name;
        modalSpecialty.textContent = trainer.specialty;
        modalBio.textContent = trainer.bio;

        modalSchedule.innerHTML = "";

        trainer.schedule.forEach((item) => {

            const li = document.createElement("li");

            li.textContent = item;

            modalSchedule.appendChild(li);
        });

        modal.classList.add("active");
    });
});


// closs butto * modal
closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});


window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.classList.remove("active");
    }
});


// mobileToggle

const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.querySelector(".nav-links");

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
}

