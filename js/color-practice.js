// Select the circle and the buttons by their HTML IDs.
const COLOR_BOX = document.getElementById("box-change-color");
const GREEN_BUTTON = document.getElementById("button-green");
const BLUE_BUTTON = document.getElementById("button-blue");
const RED_BUTTON = document.getElementById("button-red");
const CHANGE_BUTTON = document.getElementById("change-color");

// Array of available colors. -1 means no color has been selected yet.
const COLORS = ["green", "blue", "red"];
let colorIndex = -1;

// Change the background and remember the selected color.
function changeColor(id) {
    colorIndex = id;
    COLOR_BOX.style.backgroundColor = COLORS[colorIndex];
}

// Execute a function when a button is clicked.
GREEN_BUTTON.addEventListener("click", function () {
    changeColor(0);
});

BLUE_BUTTON.addEventListener("click", function () {
    changeColor(1);
});

RED_BUTTON.addEventListener("click", function () {
    changeColor(2);
});

// Move to the next color. Return to the first after the last.
CHANGE_BUTTON.addEventListener("click", function () {
    colorIndex++;
    if (colorIndex >= COLORS.length) {
        colorIndex = 0;
    }
    changeColor(colorIndex);
});
