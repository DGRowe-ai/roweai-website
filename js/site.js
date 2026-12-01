(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var dialog = document.getElementById("lightbox");
  if (!dialog || !dialog.showModal) return;

  var shots = Array.prototype.slice.call(document.querySelectorAll("[data-shot]"));
  var image = dialog.querySelector("img");
  var caption = dialog.querySelector(".lightbox-caption");
  var index = 0;

  function show(next) {
    index = (next + shots.length) % shots.length;
    var shot = shots[index];
    image.src = shot.getAttribute("data-src");
    image.alt = shot.getAttribute("data-alt") || "";
    caption.textContent = shot.getAttribute("data-caption") || "";
  }

  shots.forEach(function (shot, shotIndex) {
    shot.addEventListener("click", function () {
      show(shotIndex);
      dialog.showModal();
    });
  });

  dialog.querySelector("[data-prev]").addEventListener("click", function () {
    show(index - 1);
  });
  dialog.querySelector("[data-next]").addEventListener("click", function () {
    show(index + 1);
  });
  dialog.querySelector("[data-close]").addEventListener("click", function () {
    dialog.close();
  });
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") show(index + 1);
    if (event.key === "ArrowLeft") show(index - 1);
  });
})();
