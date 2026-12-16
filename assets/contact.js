(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var note = document.getElementById("sent-note");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var email = String(data.get("email") || "").trim();
    var message = String(data.get("message") || "").trim();
    var subject = encodeURIComponent("Portfolio note from " + (name || "a visitor"));
    var body = encodeURIComponent(message + "\n\n\u2014 " + name + "\n" + email);
    if (note) note.hidden = false;
    window.location.href = "mailto:" + form.getAttribute("data-to") + "?subject=" + subject + "&body=" + body;
  });
})();
