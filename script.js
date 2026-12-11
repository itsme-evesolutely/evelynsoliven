
// Update the macOS-style menu bar clock.
function updateClock() {
  const now = new Date();

  document.getElementById("clock").textContent =
    now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
}

updateClock();
setInterval(updateClock, 30000);


// Send contact messages through Formspree.
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const sendButton = contactForm.querySelector(".send-button");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Validate the contact form.
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  // Display sending status.
  sendButton.disabled = true;
  sendButton.textContent = "Sending...";
  formStatus.textContent = "Sending your message...";
  formStatus.className = "form-status";

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: {
        "Accept": "application/json"
      }
    });

    if (response.ok) {

      // Display success message below the button.
      formStatus.textContent =
        "Message sent! Thank you for reaching out.";

      formStatus.className = "form-status success";

      // Clear the form fields.
      contactForm.reset();

      // Display success pop-up alert.
      alert(
        "Thank you for contacting me!\n" +
        "Your message has been sent successfully."
      );

    } else {
      throw new Error("Unable to send message.");
    }

  } catch (error) {

    // Display error message below the button.
    formStatus.textContent =
      "Unable to send your message. Please try again.";

    formStatus.className = "form-status error";

    // Display error pop-up alert.
    alert("Message failed to send. Please try again.");

    console.error("Contact form error:", error);

  } finally {

    // Restore the Send button.
    sendButton.disabled = false;
    sendButton.innerHTML = "Send <span>↑</span>";

  }
});


// Automatically update the copyright year.
document.getElementById("year").textContent =
  new Date().getFullYear();


// Dark mode toggle with saved preference.
const themeButton = document.getElementById("theme-toggle");

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);

  themeButton.setAttribute("aria-pressed", String(dark));

  themeButton.textContent = dark ? "☀" : "☾";
}

// Load the previously selected theme.
try {
  applyTheme(localStorage.getItem("evelyn-theme") === "dark");
} catch {
  applyTheme(false);
}

// Switch between light and dark mode.
themeButton.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");

  applyTheme(dark);

  try {
    localStorage.setItem(
      "evelyn-theme",
      dark ? "dark" : "light"
    );
  } catch {}
});


// Highlight the current navigation shortcut.
const shortcuts = document.querySelectorAll(".dock-item");

function highlightShortcut() {
  const current = location.hash || "#home";

  shortcuts.forEach(link => {
    if (link.getAttribute("href") === current) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("hashchange", highlightShortcut);

highlightShortcut();
