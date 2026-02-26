// let title = "Introduction to Algorithms";
// let author = "Thomas H. Cormen";
// let category = "Computer Science";
// let price = 899;
// let inStock = true;

// let description =
// "Comprehensive textbook covering a wide range of algorithms used in universities.";

// document.getElementById("title").textContent = title;
// document.getElementById("author").textContent = author;
// document.getElementById("category").textContent = category;
// document.getElementById("price").textContent = price;
// document.getElementById("stock").textContent = inStock ? "Yes" : "No";
// document.getElementById("description").textContent = description;

// function calculateTotal() {
//     let quantity = document.getElementById("quantity").value;
//     let total = price * quantity;

//     document.getElementById("totalPrice").textContent =
//         "Total Price = ₹" + total;

//     if (total > 1000) {
//         let final = total * 0.9;
//         document.getElementById("finalPrice").textContent =
//             "Discount Applied! Final Price = ₹" + final;
//     } else {
//         document.getElementById("finalPrice").textContent =
//             "No discount applied.";
//     }
// }

let title = "Introduction to Algorithms";
let author = "Thomas H. Cormen";
let category = "Computer Science";
let price = 899;
let inStock = true;

let description =
"Comprehensive textbook covering a wide range of algorithms used in universities.";

document.getElementById("title").textContent = title;
document.getElementById("author").textContent = author;
document.getElementById("category").textContent = category;
document.getElementById("price").textContent = price;
document.getElementById("stock").textContent = inStock ? "Yes" : "No";
document.getElementById("description").textContent = description;


// -------- Existing Total Calculation --------
function calculateTotal() {
    let quantity = document.getElementById("quantity").value;
    let total = price * quantity;

    document.getElementById("totalPrice").textContent =
        "Total Price = ₹" + total;

    if (total > 1000) {
        let final = total * 0.9;
        document.getElementById("finalPrice").textContent =
            "Discount Applied! Final Price = ₹" + final;
    } else {
        document.getElementById("finalPrice").textContent =
            "No discount applied.";
    }
}


// -------- NEW: Send book to global cart --------
function addCurrentBookToCart() {
    let quantity = document.getElementById("quantity").value;

    addToCart(title, price, quantity);
}
