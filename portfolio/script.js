
// Smooth scroll to projects section
function scrollToProjects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}

// Dark / Light mode toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

// Form validation
function validateForm() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Please enter your name");
        return false;
    }

    return true;
}

// Scroll animation (fade-in effect)
window.addEventListener("scroll", () => {
    let elements = document.querySelectorAll(".fade-in");

    elements.forEach(el => {
        let position = el.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});

// AI suggestion generator (skills advice)
function recommend() {
    let suggestions = [
        "Learn React for frontend development",
        "Improve cybersecurity skills",
        "Build more real-world projects",
        "Practice database design",
        "Learn Git & GitHub deeply"
    ];

    let random = suggestions[Math.floor(Math.random() * suggestions.length)];

    document.getElementById("ai").innerText = random;
}

// Optional: filter projects (if you use categories)
function filterProjects(category) {
    let projects = document.querySelectorAll(".card");

    projects.forEach(project => {
        if (category === "all") {
            project.style.display = "block";
        } else if (project.classList.contains(category)) {
            project.style.display = "block";
        } else {
            project.style.display = "none";
        }
    });
}
