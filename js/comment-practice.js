// Array of objects. Every comment needs an initial number of likes.
let comment = [
    {
        comment: "Más vale pájaro en mano que ciento volando",
        likes: 1
    },
    {
        comment: "Más vale prevenir que curar",
        likes: 4
    },
    {
        comment: "Más sabe el diablo por viejo que por diablo",
        likes: 3
    }
];

// Build the HTML from the array and display it in the container.
function showComments() {
    const COMMENT_CONTAINER = document.getElementById("box-exam-2");
    let allComments = "";

    for (let i = 0; i < comment.length; i++) {
        allComments += `
            <article class="comment">
                <p>${comment[i].comment}</p>
                <p>${comment[i].likes} votos</p>
                <button type="button" onclick="incrementLikes(${i})">+</button>
                <button type="button" onclick="decrementLikes(${i})">-</button>
            </article>
        `;
    }

    COMMENT_CONTAINER.innerHTML = allComments;
}

// Increase the likes of the selected comment and refresh the HTML.
function incrementLikes(id) {
    comment[id].likes++;
    showComments();
}

// Decrease the likes without going below zero, then refresh the HTML.
function decrementLikes(id) {
    if (comment[id].likes > 0) {
        comment[id].likes--;
    }
    showComments();
}

// Display all comments when the page loads.
showComments();
