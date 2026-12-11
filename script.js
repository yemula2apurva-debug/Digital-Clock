function updateClock() {

    const now = new Date();

    // Get current time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds} ${ampm}`;

    // Get date
    const options = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", options);

    // Greeting
    let greeting;

    if (now.getHours() < 12) {
        greeting = "Good Morning! ☀️";
    } else if (now.getHours() < 17) {
        greeting = "Good Afternoon! 🌤️";
    } else {
        greeting = "Good Evening! 🌙";
    }

    document.getElementById("greeting").textContent = greeting;
}

// Update every second
setInterval(updateClock, 1000);
updateClock();

// Dark and Light Mode
document.getElementById("themeBtn").addEventListener("click", function() {

    document.body.classList.toggle("light");

    this.textContent =
        document.body.classList.contains("light") ? "🌙" : "☀";
});
