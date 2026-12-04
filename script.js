
/* ========
   ATTENDANCEX - JAVASCRIPT
   HTML + CSS + JavaScript
======= */


/* ======
   Select Elements
====== */

const body = document.body;

const themeToggle = document.getElementById("theme-toggle");

const loginOpen = document.getElementById("login-open");
const loginModal = document.getElementById("login-modal");
const loginCancel = document.getElementById("login-cancel");
const loginForm = document.getElementById("login-form");

const accountRole = document.getElementById("account-role");

const currentTime = document.getElementById("current-time");
const currentDate = document.getElementById("current-date");

const calendar = document.getElementById("calendar");
const calendarMonth = document.getElementById("calendar-month");

const previousMonth = document.getElementById("prev-month");
const nextMonth = document.getElementById("next-month");

const selectedDateText = document.getElementById("selected-date");
const selectedStatus = document.getElementById("selected-status");

const markAttendanceBtn = document.getElementById("mark-attendance");
const editAttendanceBtn = document.getElementById("edit-attendance");

const attendanceMessage = document.getElementById("attendance-message");

const attendanceHistory = document.getElementById("attendance-history");


/* =====
   APPLICATION DATA
====== */

// Current logged-in user
let currentUser = null;

// Attendance records
// Demo data stored in browser memory only.
const attendanceRecords = {};

// Selected calendar date
let selectedDate = new Date();

// Current calendar month
let calendarDate = new Date();


// Today's date
function getToday() {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return today;

}


// Format date as YYYY-MM-DD
function formatDate(date) {

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// Check whether two dates are the same
function isSameDate(date1, date2) {

    return formatDate(date1) === formatDate(date2);

}


/* =======
   BANGLADESH LIVE CLOCK
======= */

function updateClock() {

    const now = new Date();

    const time = new Intl.DateTimeFormat("en-US", {

        timeZone: "Asia/Dhaka",

        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",

        hour12: true

    }).format(now);


    const date = new Intl.DateTimeFormat("en-GB", {

        timeZone: "Asia/Dhaka",

        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"

    }).format(now);


    currentTime.textContent = time;

    currentDate.textContent = date;

}


// Update clock immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);


/* =====
   DARK AND LIGHT MODE
===== */

function updateThemeButton() {

    if (body.classList.contains("dark-mode")) {

        themeToggle.innerHTML = `
            <i class="fa-solid fa-sun"></i>
            Light
        `;

    } else {

        themeToggle.innerHTML = `
            <i class="fa-solid fa-moon"></i>
            Dark
        `;

    }

}


// Load saved theme
const savedTheme = localStorage.getItem("attendanceXTheme");

if (savedTheme === "dark") {

    body.classList.add("dark-mode");

} else {

    body.classList.remove("dark-mode");

}

updateThemeButton();


// Theme button click
themeToggle.addEventListener("click", function () {

    body.classList.toggle("dark-mode");

    const isDark = body.classList.contains("dark-mode");

    localStorage.setItem(
        "attendanceXTheme",
        isDark ? "dark" : "light"
    );

    updateThemeButton();

});


/* ======
   SIDEBAR PAGE NAVIGATION
====== */

const navigationLinks = document.querySelectorAll(".nav-link");

const pages = document.querySelectorAll(".page");


function showPage(pageName) {

    // Hide all pages
    pages.forEach(page => {

        page.classList.remove("active");

    });


    // Show selected page
    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {

        selectedPage.classList.add("active");

    }


    // Update active navigation
    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.dataset.page === pageName) {

            link.classList.add("active");

        }

    });


    // Scroll to top
    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// Sidebar navigation
navigationLinks.forEach(link => {

    link.addEventListener("click", function () {

        const pageName = this.dataset.page;

        showPage(pageName);

    });

});


// Explore Attendance and View All buttons
const gotoButtons = document.querySelectorAll("[data-goto]");

gotoButtons.forEach(button => {

    button.addEventListener("click", function () {

        const pageName = this.dataset.goto;

        showPage(pageName);

    });

});


/* =====
   LOGIN MODAL
===== */

// Open login modal
loginOpen.addEventListener("click", function () {

    loginModal.classList.add("active");

});


// Close login modal
loginCancel.addEventListener("click", function () {

    loginModal.classList.remove("active");

});


// Close modal by clicking outside
loginModal.addEventListener("click", function (event) {

    if (event.target === loginModal) {

        loginModal.classList.remove("active");

    }

});


// Close modal using Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        loginModal.classList.remove("active");

    }

});


/* =====
   LOGIN SYSTEM - DEMO
===== */

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const role = accountRole.value;


    // Basic validation
    if (!email || !password || !role) {

        alert("Please fill in all fields.");

        return;

    }


    if (password.length < 4) {

        alert("Password must contain at least 4 characters.");

        return;

    }


    // Demo login
    currentUser = {

        email: email,

        role: role

    };


    // Update login button
    loginOpen.innerHTML = `
        <i class="fa-solid fa-user"></i>
        ${role}
    `;


    // Update role badge
    const roleBadge = document.getElementById("user-role");

    roleBadge.textContent = `${role} Mode`;


    // Update attendance permissions
    updateAttendancePermissions();


    // Close modal
    loginModal.classList.remove("active");


    // Reset login form
    loginForm.reset();


    // Show success message
    alert(`Welcome to AttendanceX, ${role}!`);

});


/* =====
   ATTENDANCE PERMISSIONS
===== */

function updateAttendancePermissions() {

    if (!currentUser) {

        attendanceMessage.textContent =
            "Please login to mark attendance.";

        return;

    }


    if (currentUser.role === "Student") {

        attendanceMessage.textContent =
            "You can mark your attendance for today only. Previous records cannot be edited.";

    }

    else if (currentUser.role === "Teacher") {

        attendanceMessage.textContent =
            "You can mark today's attendance and edit previous attendance records.";

    }

    else if (currentUser.role === "Admin") {

        attendanceMessage.textContent =
            "Admin access enabled. You can manage and edit previous attendance records.";

    }


    updateCalendar();

}


/* =====
  CALENDAR GENERATION
===== */

function generateCalendar() {

    calendar.innerHTML = "";


    const year = calendarDate.getFullYear();

    const month = calendarDate.getMonth();


    // Month title
    calendarMonth.textContent = calendarDate.toLocaleDateString(

        "en-US",

        {

            month: "long",

            year: "numeric"

        }

    );


    // Weekday names
    const weekDays = [

        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat"

    ];


    weekDays.forEach(day => {

        const dayElement = document.createElement("div");

        dayElement.textContent = day;

        calendar.appendChild(dayElement);

    });


    // First day of month
    const firstDay = new Date(year, month, 1).getDay();


    // Total days
    const totalDays = new Date(year, month + 1, 0).getDate();


    // Empty spaces
    for (let i = 0; i < firstDay; i++) {

        const empty = document.createElement("span");

        calendar.appendChild(empty);

    }


    // Today's date
    const today = getToday();


    // Generate dates
    for (let day = 1; day <= totalDays; day++) {

        const date = new Date(year, month, day);

        date.setHours(0, 0, 0, 0);


        const button = document.createElement("button");

        button.type = "button";

        button.textContent = day;


        // Highlight today
        if (isSameDate(date, today)) {

            button.classList.add("today");

        }


        // Highlight selected date
        if (isSameDate(date, selectedDate)) {

            button.classList.add("selected");

        }


        // Disable future dates
        if (date > today) {

            button.disabled = true;

        }


        // Select date
        button.addEventListener("click", function () {

            selectedDate = new Date(date);

            updateCalendar();

            updateSelectedDate();

        });


        calendar.appendChild(button);

    }

}


/* =====
  CALENDAR MONTH NAVIGATION
===== */

previousMonth.addEventListener("click", function () {

    calendarDate.setMonth(calendarDate.getMonth() - 1);

    generateCalendar();

});


nextMonth.addEventListener("click", function () {

    const nextDate = new Date(

        calendarDate.getFullYear(),

        calendarDate.getMonth() + 1,

        1

    );


    const today = getToday();


    // Prevent future month navigation
    if (nextDate <= today) {

        calendarDate = nextDate;

        generateCalendar();

    }

});


/* ====
  UPDATE CALENDAR
==== */

function updateCalendar() {

    generateCalendar();

    updateSelectedDate();

    updateAttendancePermissionsUI();

}


/* ====
  SELECTED DATE INFORMATION
==== */

function updateSelectedDate() {

    const formattedDate = selectedDate.toLocaleDateString(

        "en-GB",

        {

            weekday: "long",

            day: "numeric",

            month: "long",

            year: "numeric"

        }

    );


    selectedDateText.textContent = formattedDate;


    const record = attendanceRecords[formatDate(selectedDate)];


    if (record) {

        selectedStatus.textContent = record;

    } else {

        selectedStatus.textContent = "Not Marked";

    }


    updateAttendanceButtons();

}


/* =====
  ATTENDANCE BUTTON PERMISSIONS
==== */

function updateAttendancePermissionsUI() {

    const today = getToday();

    const isToday = isSameDate(selectedDate, today);

    const isTeacherOrAdmin = currentUser &&

        (

            currentUser.role === "Teacher" ||

            currentUser.role === "Admin"

        );


    // Previous edit button
    if (isTeacherOrAdmin && !isToday) {

        editAttendanceBtn.style.display = "flex";

    } else {

        editAttendanceBtn.style.display = "none";

    }

}


function updateAttendanceButtons() {

    const today = getToday();

    const isToday = isSameDate(selectedDate, today);


    if (isToday) {

        markAttendanceBtn.textContent = "Mark Today's Attendance";

        markAttendanceBtn.disabled = false;

    } else {

        markAttendanceBtn.textContent = "Today's Date Only";

        markAttendanceBtn.disabled = true;

    }

}


/* =====
   MARK TODAY'S ATTENDANCE
=====*/

markAttendanceBtn.addEventListener("click", function () {


    // Check login
    if (!currentUser) {

        attendanceMessage.textContent =
            "Please login first to mark attendance.";

        loginModal.classList.add("active");

        return;

    }


    const today = getToday();


    // Only current date allowed
    if (!isSameDate(selectedDate, today)) {

        alert("You can only mark attendance for today's date.");

        return;

    }


    const dateKey = formatDate(today);


    // Prevent duplicate attendance
    if (attendanceRecords[dateKey]) {

        alert("Your attendance has already been marked today.");

        return;

    }


    // Mark attendance
    attendanceRecords[dateKey] = "Present";


    // Update UI
    updateSelectedDate();

    updateHistory();

    updateDashboardStats();


    attendanceMessage.textContent =
        "Your attendance has been marked successfully!";


    alert("Attendance marked successfully!");

});


/* =====
   EDIT PREVIOUS ATTENDANCE
===== */

editAttendanceBtn.addEventListener("click", function () {


    // Check role
    if (

        !currentUser ||

        !["Teacher", "Admin"].includes(currentUser.role)

    ) {

        alert("Only Teacher or Admin can edit previous attendance.");

        return;

    }


    const today = getToday();


    // Prevent editing today using previous edit
    if (isSameDate(selectedDate, today)) {

        alert("Use the Mark Today's Attendance button for today.");

        return;

    }


    const dateKey = formatDate(selectedDate);


    const currentStatus = attendanceRecords[dateKey] || "Absent";


    // Ask for status
    const newStatus = prompt(

        "Enter Attendance Status:\nPresent / Absent / Late",

        currentStatus

    );


    if (!newStatus) {

        return;

    }


    const status = newStatus.trim().toLowerCase();


    if (!["present", "absent", "late"].includes(status)) {

        alert("Invalid status. Please enter Present, Absent or Late.");

        return;

    }


    attendanceRecords[dateKey] =

        status.charAt(0).toUpperCase() + status.slice(1);


    // Update UI
    updateSelectedDate();

    updateHistory();


    attendanceMessage.textContent =
        "Previous attendance record updated successfully.";


    alert("Attendance updated successfully!");

});


/* ====
   ATTENDANCE HISTORY
====*/

function updateHistory() {

    attendanceHistory.innerHTML = "";


    const sortedRecords = Object.entries(attendanceRecords)

        .sort((a, b) => b[0].localeCompare(a[0]));


    if (sortedRecords.length === 0) {

        attendanceHistory.innerHTML = `

            <div class="history-item">

                <span>No attendance records found.</span>

                <strong>--</strong>

            </div>

        `;

        return;

    }


    sortedRecords.forEach(([date, status]) => {

        const formattedDate = new Date(

            date + "T00:00:00"

        ).toLocaleDateString(

            "en-GB",

            {

                day: "numeric",

                month: "short",

                year: "numeric"

            }

        );


        const item = document.createElement("div");

        item.className = "history-item";


        const dateElement = document.createElement("span");

        dateElement.textContent = formattedDate;


        const statusElement = document.createElement("strong");

        statusElement.textContent = status;


        item.appendChild(dateElement);

        item.appendChild(statusElement);


        attendanceHistory.appendChild(item);

    });

}


/* =====
   DASHBOARD STATISTICS
===== */

function updateDashboardStats() {

    const totalStudents = 1250;

    const records = Object.values(attendanceRecords);


    const present = records.filter(

        status => status === "Present"

    ).length;


    const absent = records.filter(

        status => status === "Absent"

    ).length;


    const presentCount = document.getElementById("present-count");

    const absentCount = document.getElementById("absent-count");

    const attendanceRate = document.getElementById("attendance-rate");


    // These are demo dashboard values.
    // Actual institution-wide statistics need backend data.

    const totalPresent = 986 + present;

    const totalAbsent = 264 + absent;

    const rate = (totalPresent / totalStudents) * 100;


    presentCount.textContent = totalPresent.toLocaleString();

    absentCount.textContent = totalAbsent.toLocaleString();

    attendanceRate.textContent = rate.toFixed(1) + "%";

}


/* ====
    CONTACT FORM
==== */

const contactForm = document.getElementById("contact-form");

const contactFeedback = document.getElementById("contact-feedback");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name = document.getElementById("contact-name").value.trim();


    contactFeedback.textContent =

        `Thank you, ${name}! Your demo message has been submitted.`;


    contactFeedback.style.color = "#16a36a";


    contactForm.reset();

});


/* ====
   INITIALIZE APPLICATION
==== */

// Start with today's date
selectedDate = getToday();

calendarDate = new Date(

    selectedDate.getFullYear(),

    selectedDate.getMonth(),

    1

);


// Initial calendar
generateCalendar();

updateSelectedDate();


// Initial attendance history
updateHistory();


// Initial role permissions
updateAttendancePermissionsUI();


// Initial dashboard
updateDashboardStats();


// Default page
showPage("dashboard");


console.log("AttendanceX initialized successfully!");


/* ====
   MOBILE SIDEBAR NAVIGATION
==== */

const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const sidebar = document.getElementById("sidebar");

// Create mobile overlay
const mobileOverlay = document.createElement("div");
mobileOverlay.className = "mobile-menu-overlay";
document.body.appendChild(mobileOverlay);

// Open mobile menu
function openMobileMenu() {

    sidebar.classList.add("active");
    mobileOverlay.classList.add("active");

    mobileMenuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    mobileMenuToggle.setAttribute("aria-expanded", "true");

}

// Close mobile menu
function closeMobileMenu() {

    sidebar.classList.remove("active");
    mobileOverlay.classList.remove("active");

    mobileMenuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    mobileMenuToggle.setAttribute("aria-expanded", "false");

}

// Toggle menu
if (mobileMenuToggle && sidebar) {

    mobileMenuToggle.addEventListener("click", function () {

        if (sidebar.classList.contains("active")) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }

    });

}

// Close menu by clicking outside
mobileOverlay.addEventListener("click", closeMobileMenu);

// Close menu after selecting a navigation item
document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", closeMobileMenu);

});

// Close menu when screen becomes desktop size
window.addEventListener("resize", function () {

    if (window.innerWidth > 650) {
        closeMobileMenu();
    }

});

/* =====
   LOGO CLICK - GO TO DASHBOARD
===== */

const homeLogo = document.getElementById("home-logo");

if (homeLogo) {

    homeLogo.style.cursor = "pointer";

    homeLogo.addEventListener("click", function () {

        showPage("dashboard");

        // Close mobile sidebar if open
        if (typeof closeMobileMenu === "function") {
            closeMobileMenu();
        }

    });

}