// Desktop: sidebar starts open, "collapsed" class closes it.
// Mobile (<=720px): sidebar starts closed by pure CSS (no flash on load),
// "open" class is what shows it as an overlay. Same button, different
// class depending on screen size.
function toggleSidebar() {
  var sidebar = document.getElementById("sidebar");
  if (!sidebar) return;
  if (window.matchMedia("(max-width: 720px)").matches) {
    sidebar.classList.toggle("open");
  } else {
    sidebar.classList.toggle("collapsed");
  }
}

// Dark mode: persisted in localStorage so it stays the same across pages
// and visits. The actual <html data-theme="dark"> attribute is set as
// early as possible by a small inline script in <head> (see the pages)
// so the page never flashes light-then-dark on load.
function isDarkMode() {
  return document.documentElement.getAttribute("data-theme") === "dark";
}

function setDarkMode(on) {
  if (on) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  try {
    localStorage.setItem("pc-theme", on ? "dark" : "light");
  } catch (e) {
    // localStorage can be unavailable (private browsing, blocked storage) -
    // dark mode still works for this page load, it just won't be remembered.
  }
  syncThemeControls();
}

function toggleTheme() {
  setDarkMode(!isDarkMode());
}

// Keeps every dark-mode control on the page (the sidebar moon icon,
// the switch on the Settings page) showing the current state.
function syncThemeControls() {
  var dark = isDarkMode();
  document.querySelectorAll(".theme-toggle").forEach(function (el) {
    el.textContent = dark ? "☀️" : "🌙";
  });
  var checkbox = document.getElementById("darkModeSwitch");
  if (checkbox) checkbox.checked = dark;
}

document.addEventListener("DOMContentLoaded", function () {
  syncThemeControls();
});
