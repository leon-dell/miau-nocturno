// Open or close the mobile navigation.
const MENU_TOGGLE = document.getElementById("menu-toggle");
const MAIN_NAVIGATION = document.getElementById("main-navigation");

MENU_TOGGLE.addEventListener("click", function () {
    let isOpen = MAIN_NAVIGATION.classList.toggle("is-open");
    MENU_TOGGLE.setAttribute("aria-expanded", String(isOpen));
    MENU_TOGGLE.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});
