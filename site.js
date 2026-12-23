// Text size buttons. The choice is remembered on every page.
const sizes = [1, 1.15, 1.3, 1.5];
const bigger = document.querySelector("#bigger");
const smaller = document.querySelector("#smaller");
let level = 0;
try { level = Number(localStorage.getItem("textSize")) || 0; } catch {}

function setSize(next) {
  level = Math.min(sizes.length - 1, Math.max(0, next));
  document.documentElement.style.setProperty("--scale", sizes[level]);
  bigger.disabled = level === sizes.length - 1;
  smaller.disabled = level === 0;
  try { localStorage.setItem("textSize", level); } catch {}
}
bigger.addEventListener("click", () => setSize(level + 1));
smaller.addEventListener("click", () => setSize(level - 1));
setSize(level);

// Help form: opens the visitor's email app with the message filled in.
const form = document.querySelector("#help-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const body = `Name: ${data.get("name")}\nHow to reach me: ${data.get("contact")}\n\nWhat I need help with:\n${data.get("message")}`;
    document.querySelector("#form-status").textContent =
      "Your email app should now be open with your message filled in. Press Send there to finish. If nothing opened, write to burlingametechtutoring@gmail.com.";
    location.href = "mailto:burlingametechtutoring@gmail.com?subject=" +
      encodeURIComponent("Tech help request") + "&body=" + encodeURIComponent(body);
  });
}
