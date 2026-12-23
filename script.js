// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK
const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// CONTACT FORM DEMO
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;

    formStatus.textContent =
        "Terima kasih, " + name +
        "! Pesan kamu berhasil diproses secara lokal.";

    console.log("Nama:", name);
    console.log("Pesan:", message);

    contactForm.reset();
});
const button = document.getElementById("greetingBtn");
const text = document.getElementById("greetingText");

button.addEventListener("click", function() {
    text.textContent = "Halo! Selamat datang di SATYA DIGITAL!";
});const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");
});const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let particles = [];

const mouse = {
    x: null,
    y: null,
    radius: 120
};

// Deteksi pergerakan mouse
window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
});

// Mengatur ukuran canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    particles = [];

    const total = Math.min(
        Math.floor(canvas.width / 12),
        100
    );

    for (let i = 0; i < total; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            radius: Math.random() * 2 + 1
        });
    }
}

// Animasi partikel
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {

        p.x += p.vx;
        p.y += p.vy;

        // Pantulan di batas layar
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Interaksi dengan mouse
        if (mouse.x !== null && mouse.y !== null) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius && distance > 0) {
                const force = (mouse.radius - distance) / mouse.radius;

                p.x += (dx / distance) * force * 3;
                p.y += (dy / distance) * force * 3;
            }
        }

        // Menggambar titik
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#a78bfa";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#8b5cf6";
        ctx.fill();

        // Menghubungkan titik
        particles.slice(i + 1).forEach(other => {
            const dx = p.x - other.x;
            const dy = p.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(other.x, other.y);

                ctx.strokeStyle =
                    `rgba(139, 92, 246, ${1 - distance / 120})`;

                ctx.lineWidth = 0.6;
                ctx.stroke();
            }
        });
    });

    requestAnimationFrame(animateParticles);
}

// Jalankan animasi
resizeCanvas();

window.addEventListener("resize", resizeCanvas);

animateParticles();
const typingElement = document.getElementById("typingText");

const words = [
    "Web Developer",
    "Creative Thinker",
    "Future Entrepreneur",
    "Technology Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingElement) {
    typeEffect();
}/* SATYA DIGITAL - SCROLL REVEAL */

const revealElements = document.querySelectorAll(
    ".about, .skills, .projects, .contact, .skill-card, .project-card"
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal", "active");
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});const knowledgeArticles = {
    "Technology": {
        title: "Masa Depan Teknologi",
        description: "Teknologi terus mengubah kehidupan manusia. Kecerdasan buatan, otomatisasi, dan sistem digital menciptakan berbagai peluang baru sekaligus mengubah cara manusia belajar, bekerja, dan berkomunikasi."
    },

    "Business": {
        title: "Memahami Strategi Bisnis",
        description: "Strategi bisnis merupakan proses menentukan bagaimana sebuah organisasi menciptakan nilai, menghadapi persaingan pasar, dan mencapai pertumbuhan yang berkelanjutan."
    },

    "Financial Literacy": {
        title: "Dasar-Dasar Literasi Keuangan",
        description: "Literasi keuangan membantu seseorang memahami pendapatan, pengeluaran, tabungan, anggaran, risiko, dan cara mengambil keputusan keuangan secara bertanggung jawab."
    },

    "Science": {
        title: "Menjelajahi Dunia Sains",
        description: "Sains membantu manusia memahami alam melalui pengamatan, eksperimen, bukti ilmiah, dan pemikiran kritis. Perkembangan sains menjadi fondasi berbagai inovasi."
    },

    "History & Geopolitics": {
        title: "Memahami Sejarah dan Geopolitik Dunia",
        description: "Sejarah dan geopolitik membantu kita memahami bagaimana geografi, sumber daya, institusi, dan peristiwa masa lalu memengaruhi hubungan antarnegara."
    },

    "Education": {
        title: "Kekuatan Pembelajaran Sepanjang Hayat",
        description: "Belajar merupakan proses berkelanjutan untuk mengembangkan pengetahuan, keterampilan praktis, kreativitas, dan kemampuan memecahkan masalah."
    }
};alert("SATYA DIGITAL JavaScript Berfungsi!");