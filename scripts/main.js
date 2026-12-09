// DEVELOPER: Xavier Stroman, IS117-001, Fall 2026
// Shows a thank-you message on the Suggest a Spot form (nothing is sent anywhere).
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("suggestForm");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    document.getElementById("thanks").classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  });
});
