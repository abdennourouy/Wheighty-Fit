document.addEventListener('DOMContentLoaded', function () {
const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.querySelector(".nav-links");

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
}
    
    
    // Select HTML elements
    const daySelect = document.getElementById('dayFilter');
    const trainerSelect = document.getElementById('trainerFilter');
    const difficultySelect = document.getElementById('difficultyFilter');
    const filterBtn = document.getElementById('applyFilterBtn');

    const table = document.querySelector('.classes-table');
    const tableBody = table.querySelector('tbody');

    console.log('✓ Filter system initialized');

    // ─── POPULATE DAYS ───
    function populateDays() {
        // we create a set insted of array directly to avoid a repitetion 
        const days = new Set();

        tableBody.querySelectorAll('tr').forEach(function (row) {
            const day = row.cells[2].textContent.trim(); // Column 3 = Day
            days.add(day);
        });
        // we convert into an array to sort the data
        const sortedDays = Array.from(days).sort();

        sortedDays.forEach(function (day) {
            const option = document.createElement('option');
            option.value = day;
            option.textContent = day;
            daySelect.appendChild(option);
        });

        console.log('✓ Days populated:',   );
    }

    // ─── POPULATE TRAINERS ───
    function populateTrainers() {
        const trainers = new Set();

        tableBody.querySelectorAll('tr').forEach(function (row) {
            const trainer = row.cells[1].textContent.trim(); // Column 2 = Trainer
            trainers.add(trainer);
        });
        
        // we covert into an array to sort the data 
        const sortedTrainers = Array.from(trainers).sort();

        sortedTrainers.forEach(function (trainer) {
            const option = document.createElement('option');
            option.value = trainer;
            option.textContent = trainer;
            trainerSelect.appendChild(option);
        });

        console.log('✓ Trainers populated:', sortedTrainers);
    }

    // ─── POPULATE DIFFICULTIES ───
    function populateDifficulties() {
        const difficulties = new Set();

        tableBody.querySelectorAll('tr').forEach(function (row) {
            const badge = row.cells[5].querySelector('.badge');
            if (badge) {
                const difficulty = badge.textContent.trim();
                difficulties.add(difficulty);
            }
        });

        const sortedDifficulties = Array.from(difficulties).sort();

        sortedDifficulties.forEach(function (difficulty) {
            const option = document.createElement('option');
            option.value = difficulty;
            option.textContent = difficulty;
            difficultySelect.appendChild(option);
        });

        console.log('✓ Difficulties populated:', sortedDifficulties);
    }

    // ─── MAIN FILTER FUNCTION ───

    function filterClasses() {

        const selectedDay = daySelect.value;
        const selectedTrainer = trainerSelect.value;
        const selectedDifficulty = difficultySelect.value;

        console.log('🔍 Filtering by:', {
            day: selectedDay,
            trainer: selectedTrainer ,
            difficulty: selectedDifficulty 
        });

        let visibleCount = 0;

        tableBody.querySelectorAll('tr').forEach(row => {

            const rowDay = row.cells[2].textContent.trim();
            const rowTrainer = row.cells[1].textContent.trim();
            const rowDifficulty = row.cells[5].querySelector('.badge').textContent.trim();

            const dayMatches = selectedDay === '' || rowDay === selectedDay;
            const trainerMatches = selectedTrainer === '' || rowTrainer === selectedTrainer;
            const difficultyMatches = selectedDifficulty === '' || rowDifficulty === selectedDifficulty;

            if (dayMatches && trainerMatches && difficultyMatches) {
                row.style.display = 'table-row';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });

        const totalRows = tableBody.querySelectorAll('tr').length;
        console.log(`✓ Showing ${visibleCount} out of ${totalRows} classes`);

        if (totalRows === 0) {
            console.warn('⚠ No classes match your filters');
        }
    }

    // ─── EVENT LISTENERS ───
    filterBtn.addEventListener('click', function () {
        console.log('🔘 Filter button clicked');
        filterClasses();
    });

    daySelect.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') filterClasses();
    });
    trainerSelect.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') filterClasses();
    });
    difficultySelect.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') filterClasses();
    });

    // ─── INITIALIZE ───
    populateDays();
    populateTrainers();
    populateDifficulties();

    console.log('✅ Filter system ready!');

});



