const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const menu = document.querySelector(".menu");
const nav = document.querySelector("#site-nav");

if (menu && nav) {
  menu.addEventListener("click", () => {
    const open = nav.getAttribute("data-open") !== "true";
    nav.setAttribute("data-open", open ? "true" : "false");
    menu.setAttribute("aria-expanded", open ? "true" : "false");
    menu.textContent = open ? "Close" : "Menu";
  });
}
