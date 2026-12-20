document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
}));
const projects = Array.isArray(window.CIRCUBOTIX_PROJECTS) ? window.CIRCUBOTIX_PROJECTS : [];
const list = document.getElementById("project-list");
const empty = document.getElementById("project-empty");
if (projects.length) {
  empty.hidden = true;
  projects.forEach((project, index) => {
    const item = document.createElement("article"); item.className = "project-item";
    const number = document.createElement("span"); number.className = "project-number"; number.textContent = project.number || String(index + 1).padStart(3, "0");
    const info = document.createElement("div"); const title = document.createElement("h3"); title.textContent = project.title || "Untitled project";
    const desc = document.createElement("p"); desc.textContent = project.description || "";
    info.append(title, desc);
    const status = document.createElement(project.url ? "a" : "span"); status.className = "project-status"; status.textContent = project.url ? "VIEW PROJECT ↗" : (project.status || "IN PROGRESS");
    if (project.url) { status.href = project.url; status.target = "_blank"; status.rel = "noopener"; }
    item.append(number, info, status); list.append(item);
  });
}
