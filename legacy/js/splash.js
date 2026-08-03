(function () {
  function k() {
    var s = document.getElementById("splash");
    if (s) {
      s.classList.add("fade");
      setTimeout(function () {
        s.style.display = "none";
      }, 700);
    }
  }
  setTimeout(k, 2200);
  setTimeout(function () {
    var s = document.getElementById("splash");
    if (s) {
      s.style.transition = "none";
      s.style.display = "none";
    }
  }, 5000);
})();
