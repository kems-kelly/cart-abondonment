const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

menuToggle?.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  const expanded = sidebar.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", String(expanded));
});

document.addEventListener("click", (e) => {
  if (window.innerWidth <= 760) {
    const target = e.target;
    if (
      !sidebar.contains(target) &&
      !menuToggle.contains(target) &&
      sidebar.classList.contains("open")
    ) {
      sidebar.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sidebar.classList.contains("open")) {
    sidebar.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});
