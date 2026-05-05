


// Set today's date in the topbar

const dateEl = document.getElementById("current-date");
if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString("en-GB", {
        weekday: "short",
        day:     "numeric",
        month:   "short",
        year:    "numeric"
    });
}

// menu mobile toggle
const sidebarToggleBtn = document.getElementById("mobile-toggle");
const hamburgerBtn     = document.getElementById("hamburger");

function toggleSidebar() {
    document.body.classList.toggle("sidebar-open");
}
if (sidebarToggleBtn) sidebarToggleBtn.addEventListener("click", toggleSidebar);
if (hamburgerBtn)     hamburgerBtn.addEventListener("click",     toggleSidebar);



// featers 

const memberForm       = document.getElementById("member-form");
const membersTableBody = document.getElementById("members-table-body");
const totalMembersEl   = document.getElementById("total-members");
const memberNbEl       = document.getElementById("memberNb");
const searchMemberEl   = document.getElementById("search-member");
const filterPlanEl     = document.getElementById("filter-plan");
const saveMemberBtn    = document.getElementById("save-member");

let editMemberIndex = null;

const DEFAULT_MEMBERS = [
    { name: "Youssef Khelifi", email: "youssef@gmail.com", phone: "0550123456", plan: "Silver", joinDate: "2025-03-20" },
    { name: "Amira Boussouf",  email: "amira@gmail.com",   phone: "0550456789", plan: "Gold",   joinDate: "2025-03-19" },
    { name: "Riad Meziane",    email: "riad@gmail.com",    phone: "0660123456", plan: "Bronze",  joinDate: "2025-03-18" },
    { name: "Lyna Aouati",     email: "lyna@gmail.com",    phone: "0770123456", plan: "Silver",  joinDate: "2025-03-17" },
    { name: "Bilal Ferhat",    email: "bilal@gmail.com",   phone: "0790123456", plan: "Gold",   joinDate: "2025-03-16" }
];

function getMembers() {
    const stored = JSON.parse(localStorage.getItem("members"));

    if (!stored) {
        localStorage.setItem("members", JSON.stringify(DEFAULT_MEMBERS));
        return DEFAULT_MEMBERS;
    }

    return stored;
}

function saveMembers(members) {
    localStorage.setItem("members", JSON.stringify(members));
}

// Called on: page load, add, edit, delete, search input, plan filter change
function renderMembers() {
    const members     = getMembers();
    const searchValue = searchMemberEl.value.toLowerCase();
    const planFilter  = filterPlanEl.value;

    // Filter by search text and plan, then show only the 5 most recent
    const filtered = members.filter(function(m) {

            const matchSearch = m.name.toLowerCase().includes(searchValue) || m.email.toLowerCase().includes(searchValue);
            const matchPlan = planFilter === "all" || m.plan === planFilter;

            return matchSearch && matchPlan;
        })
        .slice(-5)
        .reverse();

    if (totalMembersEl) totalMembersEl.textContent = filtered.length;

    membersTableBody.innerHTML = "";

    filtered.forEach(function(member, displayIndex) {
        // Real index in the FULL members array — required for correct edit/delete
        const realIndex = members.indexOf(member);
        const planClass = member.plan.toLowerCase();

        membersTableBody.innerHTML += `
            <tr>
                <td>${displayIndex + 1}</td>
                <td class="member-name">${member.name}</td>
                <td>${member.email}</td>
                <td>${member.phone}</td>
                <td><span class="plan-badge">${member.plan}</span></td>
                <td>${member.joinDate}</td>
                <td>
                    <button class="btn-edit"   onclick="editMember(${realIndex})">Edit</button>
                    <button class="btn-delete" onclick="deleteMember(${realIndex})">Delete</button>
                </td>
            </tr>
        `;
    });

    updateDashboard();
}





// add a member 
memberForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const members = getMembers();
    const newMember = {
        name:     document.getElementById("member-name").value.trim(),
        email:    document.getElementById("member-email").value.trim(),
        phone:    document.getElementById("member-phone").value.trim(),
        plan:     document.getElementById("member-plan").value,
        joinDate: document.getElementById("member-date").value
    };

    if (editMemberIndex === null) {
        members.push(newMember);
    } else {
        members[editMemberIndex]  = newMember;
        editMemberIndex           = null;
        saveMemberBtn.textContent = "Add Member";
    }

    saveMembers(members);
    memberForm.reset();
    renderMembers();
});

// editing or remmoving an memebr or class

function editMember(index) {
    const member = getMembers()[index];

    document.getElementById("member-name").value  = member.name;
    document.getElementById("member-email").value = member.email;
    document.getElementById("member-phone").value = member.phone;
    document.getElementById("member-plan").value  = member.plan;
    document.getElementById("member-date").value  = member.joinDate;

    editMemberIndex           = index;
    saveMemberBtn.textContent = "Update Member";
    memberForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

// delete a memeber 
function deleteMember(index) {
    if (!confirm("Are you sure you want to delete this member?")) return;
    const members = getMembers();
    members.splice(index, 1);
    saveMembers(members);
    renderMembers();
}

searchMemberEl.addEventListener("input",  renderMembers);
filterPlanEl.addEventListener("change",   renderMembers);



// last feature



const classForm        = document.getElementById("class-form");
const classesTableBody = document.getElementById("classes-table-body");
const saveClassBtn     = document.getElementById("save-class");

// null   = adding a new class
// number = editing the class at that index
let editClassIndex = null;

const DEFAULT_CLASSES = [
    { name: "HIIT",  trainer: "Karim Bensalem", day: "Monday",  time: "18:00", duration: "45 min", level: "Advanced",     capacity: 20 },
    { name: "Yoga",  trainer: "Sonia Hadj",     day: "Monday",  time: "09:00", duration: "60 min", level: "Beginner",     capacity: 15 },
    { name: "Zumba", trainer: "Nadia Bouali",   day: "Tuesday", time: "17:00", duration: "50 min", level: "Intermediate", capacity: 18 }
];

function getClasses() {
    const stored = JSON.parse(localStorage.getItem("classes"));
    if (!stored) {
        localStorage.setItem("classes", JSON.stringify(DEFAULT_CLASSES));
        return DEFAULT_CLASSES;
    }
    return stored;
}

function saveClasses(classes) {
    localStorage.setItem("classes", JSON.stringify(classes));
}


function renderClasses() {
    const classes = getClasses();
    classesTableBody.innerHTML = "";

    const display = classes.slice(-3).reverse();

    display.forEach(function(item) {
        // Real index in the full array — critical for correct edit/delete
        const realIndex  = classes.indexOf(item);
        const levelClass = item.level.toLowerCase();

        classesTableBody.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.trainer}</td>
                <td>${item.day}</td>
                <td>${item.time}</td>
                <td>${item.duration}</td>
                <td><span class="class-badge ${levelClass}">${item.level}</span></td>
                <td>${item.capacity}</td>
                <td>
                    <button class="btn-edit"   onclick="editClass(${realIndex})">Edit</button>
                    <button class="btn-delete" onclick="deleteClass(${realIndex})">Delete</button>
                </td>
            </tr>
        `;
    });

    updateDashboard();
}

classForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const classes  = getClasses();
    const newClass = {
        name:     document.getElementById("class-name").value.trim(),
        trainer:  document.getElementById("trainer-name").value,
        day:      document.getElementById("class-day").value,
        time:     document.getElementById("class-time").value,
        duration: document.getElementById("class-duration").value.trim(),
        level:    document.getElementById("class-level").value,
        capacity: document.getElementById("class-capacity").value
    };

    // Duplicate check: same trainer + day + time (excluding the row being edited)
    const isDuplicate = classes.some(function(item, i) {
        return (
            item.trainer === newClass.trainer &&
            item.day     === newClass.day     &&
            item.time    === newClass.time    &&
            i            !== editClassIndex
        );
    });

    if (isDuplicate) {
        alert("Duplicate class! This trainer already has a class on that day at that time.");
        return;
    }

    if (editClassIndex === null) {
        classes.push(newClass);
    } else {
        classes[editClassIndex]  = newClass;
        editClassIndex           = null;
        saveClassBtn.textContent = "Add Class";
    }

    saveClasses(classes);
    classForm.reset();
    renderClasses();
});

function editClass(index) {
    const item = getClasses()[index];

    document.getElementById("class-name").value     = item.name;
    document.getElementById("trainer-name").value   = item.trainer;
    document.getElementById("class-day").value      = item.day;
    document.getElementById("class-time").value     = item.time;
    document.getElementById("class-duration").value = item.duration;
    document.getElementById("class-level").value    = item.level;
    document.getElementById("class-capacity").value = item.capacity;

    editClassIndex           = index;
    saveClassBtn.textContent = "Update Class";
    classForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteClass(index) {
    if (!confirm("Delete this class from the schedule?")) return;
    const classes = getClasses();
    classes.splice(index, 1);
    saveClasses(classes);
    renderClasses();
}



const activeSubsEl   = document.getElementById("active-subs");
const classesCountEl = document.getElementById("classes-count");
const popularPlanEl  = document.getElementById("popular-plan");

// Called automatically at the end of renderMembers() and renderClasses()
function updateDashboard() {
    const members = getMembers();
    const classes = getClasses();

    /* 1 — Stat card numbers */
    if (memberNbEl)     memberNbEl.textContent     = members.length;
    if (activeSubsEl)   activeSubsEl.textContent   = members.length;
    if (classesCountEl) classesCountEl.textContent = classes.length;

    /* 2 — Plan counts */
    let bronze = 0, silver = 0, gold = 0;
    members.forEach(function(m) {
        if      (m.plan === "Bronze") bronze++;
        else if (m.plan === "Silver") silver++;
        else if (m.plan === "Gold")   gold++;
    });

    /* 3 — Most popular plan */
    let popular = "Bronze", highest = bronze;
    if (silver > highest) { popular = "Silver"; highest = silver; }
    if (gold   > highest) { popular = "Gold"; }
    if (popularPlanEl) popularPlanEl.textContent = popular;

    /* 4 — Plan distribution percentages + progress bars */
    const total         = members.length || 1;
    const bronzePercent = Math.round((bronze / total) * 100);
    const silverPercent = Math.round((silver / total) * 100);
    const goldPercent   = Math.round((gold   / total) * 100);

    const pcts = document.querySelectorAll(".prog-pct");
    const bars = document.querySelectorAll(".progress-bar-fill");

    if (pcts[0]) pcts[0].textContent = bronzePercent + "%";
    if (pcts[1]) pcts[1].textContent = silverPercent + "%";
    if (pcts[2]) pcts[2].textContent = goldPercent   + "%";

    if (bars[0]) bars[0].style.width = bronzePercent + "%";
    if (bars[1]) bars[1].style.width = silverPercent + "%";
    if (bars[2]) bars[2].style.width = goldPercent   + "%";

}

// Redraw chart on resize so it stays sharp and proportional
window.addEventListener("resize", updateDashboard);


renderMembers();
renderClasses();