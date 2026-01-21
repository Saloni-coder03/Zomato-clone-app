// Smooth fade-in on load
window.addEventListener("load", () => {
    document.querySelector(".content").style.opacity = "1";
});

// Button hover animation
const buttons = document.querySelectorAll(".app-links a");

buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.boxShadow = "0 10px 20px rgba(226,55,68,0.6)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.boxShadow = "none";
    });
});
