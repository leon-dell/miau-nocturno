// Initial tasks and JSON storage key.
const STORAGE_KEY = "miau-nocturno-care";
const CARE_FORM = document.getElementById("care-form");
const CARE_NAME = document.getElementById("care-name");
const CARE_FREQUENCY = document.getElementById("care-frequency");
const CARE_LIST = document.getElementById("care-list");
const CARE_SUBMIT = document.getElementById("care-submit");
const CARE_CANCEL = document.getElementById("care-cancel");
const CARE_MESSAGE = document.getElementById("care-message");

let careTasks = [
    { name: "Renovar el agua", frequency: "Cada día" },
    { name: "Limpiar el arenero", frequency: "Cada día" },
    { name: "Jugar con el gato", frequency: "Cada día" }
];
let editingIndex = -1;

// Read saved JSON when the page loads.
try {
    let savedTasks = localStorage.getItem(STORAGE_KEY);
    if (savedTasks !== null) {
        careTasks = JSON.parse(savedTasks);
    }
} catch (error) {
    CARE_MESSAGE.textContent = "No se han podido cargar los datos guardados.";
}

// Store the array as JSON in the browser.
function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(careTasks));
    } catch (error) {
        CARE_MESSAGE.textContent = "No se han podido guardar los cambios en el navegador.";
    }
}

// Read: display each object as a card.
function showTasks() {
    CARE_LIST.textContent = "";
    for (let i = 0; i < careTasks.length; i++) {
        let card = document.createElement("article");
        card.className = "care-task";
        let title = document.createElement("h3");
        title.textContent = careTasks[i].name;
        let frequency = document.createElement("p");
        frequency.textContent = careTasks[i].frequency;
        let actions = document.createElement("div");
        actions.className = "care-actions";
        let editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Modificar";
        editButton.onclick = function () {
            editTask(i);
        };
        let deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Eliminar";
        deleteButton.onclick = function () {
            deleteTask(i);
        };
        actions.append(editButton, deleteButton);
        card.append(title, frequency, actions);
        CARE_LIST.append(card);
    }
    if (careTasks.length === 0) {
        CARE_LIST.textContent = "Todavía no hay tareas. Añade una para empezar.";
    }
}

// Update: copy the selected task into the form.
function editTask(index) {
    editingIndex = index;
    CARE_NAME.value = careTasks[index].name;
    CARE_FREQUENCY.value = careTasks[index].frequency;
    CARE_SUBMIT.textContent = "Guardar cambios";
    CARE_CANCEL.hidden = false;
    CARE_NAME.focus();
}

function resetForm() {
    editingIndex = -1;
    CARE_FORM.reset();
    CARE_SUBMIT.textContent = "Añadir";
    CARE_CANCEL.hidden = true;
}

// Create or update, depending on the selected index.
CARE_FORM.addEventListener("submit", function (event) {
    event.preventDefault();
    let name = CARE_NAME.value.trim();
    let frequency = CARE_FREQUENCY.value.trim();
    if (name === "" || frequency === "") {
        CARE_MESSAGE.textContent = "Completa los dos campos.";
        return;
    }
    let task = { name: name, frequency: frequency };
    if (editingIndex === -1) {
        careTasks.push(task);
        CARE_MESSAGE.textContent = "Tarea añadida.";
    } else {
        careTasks[editingIndex] = task;
        CARE_MESSAGE.textContent = "Tarea modificada.";
    }
    saveTasks();
    resetForm();
    showTasks();
});

// Delete: remove one object from the array.
function deleteTask(index) {
    careTasks.splice(index, 1);
    resetForm();
    CARE_MESSAGE.textContent = "Tarea eliminada.";
    saveTasks();
    showTasks();
}

CARE_CANCEL.addEventListener("click", resetForm);
showTasks();
