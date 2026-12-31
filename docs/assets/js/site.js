(function () {
  "use strict";

  var root = document.documentElement;

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  var clock = document.getElementById("clock");
  if (clock) {
    var format;
    try {
      format = new Intl.DateTimeFormat(root.lang || "pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (error) {
      format = null;
    }
    if (format) {
      var tick = function () { clock.textContent = format.format(new Date()); };
      tick();
      setInterval(tick, 15000);
    }
  }

  var copy = document.querySelector(".copy");
  var address = document.getElementById("address");
  var feedback = document.querySelector(".feedback");
  if (copy && address && feedback) {
    var copied = copy.getAttribute("data-copied") || "Copied.";
    var fallback = copy.getAttribute("data-fallback") || "Select and copy the address.";
    var timer;
    copy.hidden = !navigator.clipboard || !navigator.clipboard.writeText;
    copy.addEventListener("click", function () {
      window.clearTimeout(timer);
      navigator.clipboard.writeText(address.textContent.trim()).then(function () {
        feedback.textContent = copied;
      }, function () {
        window.getSelection().selectAllChildren(address);
        feedback.textContent = fallback;
      });
      timer = window.setTimeout(function () { feedback.textContent = ""; }, 3500);
    });
  }
})();
