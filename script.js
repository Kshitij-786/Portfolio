const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

function setTheme(mode) {
  root.setAttribute("data-theme", mode);
  themeBtn.textContent = mode === "dark" ? "LIGHT" : "DARK";
  document.querySelector('meta[name="theme-color"]').content =
    mode === "dark" ? "#121211" : "#f6f5f0";
}

let stored = null;
try {
  stored = localStorage.getItem("kv-theme");
} catch (e) {}
setTheme(stored || "light");

themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try {
    localStorage.setItem("kv-theme", next);
  } catch (e) {}
});

const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navList");
const siteHeader = document.getElementById("siteHeader");

function closeMenu() {
  navList.classList.remove("open");
  menuBtn.textContent = "MENU";
  menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
  const open = navList.classList.toggle("open");
  menuBtn.textContent = open ? "CLOSE" : "MENU";
  menuBtn.setAttribute("aria-expanded", String(open));
});

navList.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", closeMenu);
});

document.addEventListener("click", (e) => {
  if (navList.classList.contains("open") && !siteHeader.contains(e.target)) {
    closeMenu();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navList.classList.contains("open")) {
    closeMenu();
    menuBtn.focus();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();