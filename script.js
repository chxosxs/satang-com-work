// ================= SLIDER =================
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}, 3000);

// ================= LOGIN STATE =================
let isLoggedIn = false;
let pendingBooking = false;

// ================= ELEMENT =================
const form = document.getElementById('bookingForm');
const userBox = document.getElementById("userBox");
const usernameDisplay = document.getElementById("usernameDisplay");

// ================= ON LOAD =================
window.addEventListener("load", () => {
    const user = localStorage.getItem("loginUser");
    if (user) {
        isLoggedIn = true;
        showUser(user);
    }
});

// ================= BOOKING =================
form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
        pendingBooking = true;
        openLogin();
        return;
    }

    completeBooking();
});

function completeBooking() {
    const booking = {
        branch: branch.value,
        date: date.value,
        time: time.value,
        guests: guests.value,
        createdAt: Date.now()
    };

    localStorage.setItem('latestBooking', JSON.stringify(booking));
    alert('✅ จองคิวสำเร็จแล้ว!');
    simulateNotification();
    form.reset();
}

// ================= LOGIN =================
function openLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

function login() {
    const username = document.getElementById("username").value.trim();

    if (!username) {
        alert("ใส่ชื่อก่อนดิ 😑");
        return;
    }

    isLoggedIn = true;
    localStorage.setItem("loginUser", username);
    closeLogin();
    showUser(username);

    if (pendingBooking) {
        pendingBooking = false;
        completeBooking();
    }
}

function logout() {
    localStorage.removeItem("loginUser");
    isLoggedIn = false;
    userBox.style.display = "none";
    alert("ออกจากระบบแล้ว 👋");
}

// ================= USER UI =================
function showUser(name) {
    usernameDisplay.textContent = "👤 " + name;
    userBox.style.display = "flex";
}

// ================= NOTIFICATION =================
function simulateNotification() {
    setTimeout(() => {
        alert('🔔 อีกไม่นานจะถึงคิวของคุณแล้ว!');
    }, 8000);
}
function showSection(sectionId) {
    document.querySelectorAll(".page-section").forEach(sec => {
        sec.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");
}
