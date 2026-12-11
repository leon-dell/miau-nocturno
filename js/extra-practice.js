// Toggle each button independently between gray and its color.
const COLOR_BUTTONS = document.querySelectorAll(".toggle-button");

for (let i = 0; i < COLOR_BUTTONS.length; i++) {
    COLOR_BUTTONS[i].addEventListener("click", function () {
        let isActive = this.classList.toggle("is-active");
        this.setAttribute("aria-pressed", isActive);
    });
}

// Remove the selected card. Flexbox rearranges the remaining cards.
const REMOVE_BUTTONS = document.querySelectorAll(".remove-card");

for (let i = 0; i < REMOVE_BUTTONS.length; i++) {
    REMOVE_BUTTONS[i].addEventListener("click", function () {
        this.closest(".extra-card").remove();
    });
}
