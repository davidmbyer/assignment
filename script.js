// Step 3: Basic interactivity

// Toggle navigation menu (hamburger menu)
function toggleMenu() {
  const nav = document.querySelector("nav ul");
  nav.classList.toggle("show");
}

// Smooth scrolling for navigation links
document.querySelectorAll("nav a").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: "smooth" });
  });
});

// Step 4: Interactivity for portfolio sections

// Filter projects by category (example categories: frontend, backend)
function filterProjects(category) {
  const projects = document.querySelectorAll("#projects article");
  projects.forEach(project => {
    if (category === "all" || project.classList.contains(category)) {
      project.style.display = "block";
    } else {
      project.style.display = "none";
    }
  });
}

// Lightbox effect for project images
const images = document.querySelectorAll("#projects img");
images.forEach(img => {
  img.addEventListener("click", () => {
    const modal = document.createElement("div");
    modal.classList.add("lightbox");
    modal.innerHTML = `
      <div class="lightbox-content">
        <img src="${img.src}" alt="${img.alt}" />
        <span class="close">&times;</span>
      </div>
    `;
    document.body.appendChild(modal);

    // Close lightbox
    modal.querySelector(".close").addEventListener("click", () => {
      modal.remove();
    });

    // Close when clicking outside content
    modal.addEventListener("click", e => {
      if (e.target === modal) modal.remove();
    });
  });
});

// Step 5: Form validation
const form = document.querySelector("form");
form.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  let valid = true;

  // Name validation
  if (name.value.trim() === "") {
    alert("Please enter your name.");
    valid = false;
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    alert("Please enter a valid email address.");
    valid = false;
  }

  // Message validation
  if (message.value.trim() === "") {
    alert("Please enter a message.");
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});
