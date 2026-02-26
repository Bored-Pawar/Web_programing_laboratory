// function filterBooks(type) {

//     let books = document.querySelectorAll(".gallery-card");

//     switch (type) {

//         case "all":
//             books.forEach(book => {
//                 book.style.display = "inline-block";
//             });
//             break;

//         case "english":
//             books.forEach(book => {
//                 if (book.dataset.author === "english")
//                     book.style.display = "inline-block";
//                 else
//                     book.style.display = "none";
//             });
//             break;

//         case "american":
//             books.forEach(book => {
//                 if (book.dataset.author === "american")
//                     book.style.display = "inline-block";
//                 else
//                     book.style.display = "none";
//             });
//             break;

//         default:
//             books.forEach(book => {
//                 book.style.display = "inline-block";
//             });
//     }
// }

function filterBooks(type) {

    let books = document.querySelectorAll(".gallery-card");

    switch (type) {

        case "all":
            books.forEach(book => {
                book.style.display = "inline-block";
            });
            break;

        case "english":
            books.forEach(book => {
                if (book.dataset.author === "english")
                    book.style.display = "inline-block";
                else
                    book.style.display = "none";
            });
            break;

        case "american":
            books.forEach(book => {
                if (book.dataset.author === "american")
                    book.style.display = "inline-block";
                else
                    book.style.display = "none";
            });
            break;

        default:
            books.forEach(book => {
                book.style.display = "inline-block";
            });
    }
}



// -------- Task 9: Search Book Using Loop & Control Flow --------
function searchBook() {
    let input = document.getElementById("searchInput").value.trim();
    let result = document.getElementById("searchResult");
    let found = false;

    for (let i = 0; i < bookArray.length; i++) {
        if (bookArray[i].toLowerCase() === input.toLowerCase()) {
            found = true;
            break;
        }
    }


    if (found) {
        result.textContent = "✔ Book Available";
        result.style.color = "lightgreen";
    } else {
        result.textContent = "✘ Out of Stock";
        result.style.color = "salmon";
    }
}

let bookArray = [
    "introduction to algorithms",
    "clean code",
    "the pragmatic programmer",
    "artificial intelligence"
];

let listContainer = document.getElementById("bookList");

bookArray.forEach(function(book) {
    let li = document.createElement("li");
    li.textContent = book;
    listContainer.appendChild(li);
});
