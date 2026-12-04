// Stride Kinetics - main.js
document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu
  var mb = document.querySelector(".mb"), nav = document.getElementById("nav");
  if (mb && nav) mb.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    mb.setAttribute("aria-expanded", open ? "true" : "false");
  });
  // Scroll reveals
  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add("in"); }); }
  // Animated stats (index only, elements may not exist)
  document.querySelectorAll(".num[data-n]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-n"), 10), suffix = el.getAttribute("data-s") || "", n = 0;
    var timer = setInterval(function () { n++; el.textContent = n + suffix; if (n >= target) clearInterval(timer); }, 180);
  });
  // Service card expanders (index only)
  document.querySelectorAll(".sc h3 button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".sc"), open = card.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  // Sticky booking bar
  var bar = document.getElementById("bar");
  if (bar) window.addEventListener("scroll", function () {
    bar.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });
  // Contact form placeholder handler - [FORM HANDLER - TO SUPPLY]
  // Replace the form action in contact.html and remove this block when a real handler is connected.
  var cf = document.getElementById("cf");
  if (cf) cf.addEventListener("submit", function (e) {
    e.preventDefault();
    var fm = document.getElementById("fm");
    if (fm) fm.textContent = "Form handler not connected yet. Please use the contact details on this page.";
  });
});
