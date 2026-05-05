// Contact Form Validation
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "⚠️ Please fill in all fields.";
    formMessage.style.color = "red";
    return;
  }

  // Simple email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    formMessage.textContent = "⚠️ Please enter a valid email address.";
    formMessage.style.color = "red";
    return;
  }

  // Success message
  formMessage.textContent = "✅ Thank you! Your message has been sent.";
  formMessage.style.color = "green";

  // Reset form after success
  form.reset();
});

// Modal Logic (simple version)
function openModal(service) {
  const modal = document.getElementById("modal");
  const title = document.getElementById("modal-title");
  const description = document.getElementById("modal-description");

  if (service === "household") {
    title.textContent = "Household Products";
    description.textContent = "We provide safe, effective, and affordable cleaning solutions for homes and businesses.";
  } else if (service === "it") {
    title.textContent = "IT Services";
    description.textContent = "Our IT services include enterprise networking, software solutions, and secure system architecture.";
  } else if (service === "stationery") {
    title.textContent = "Stationery Supply";
    description.textContent = "We supply affordable and durable stationery for schools, offices, and organizations.";
  } else if (service === "networking") {
    title.textContent = "Networking Equipment";
    description.textContent = "We offer secure and scalable networking hardware for enterprises.";
  }

  modal.style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
  const modal = document.getElementById("modal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};
