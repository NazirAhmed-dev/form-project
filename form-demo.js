// Front-end learning demo: form data is not transmitted or stored.
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#registration-form");
  const status = document.querySelector("#form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Demo only: your information was not sent or saved. A real application needs a secure backend.";
  });

  form.addEventListener("reset", () => {
    status.textContent = "";
  });
});
