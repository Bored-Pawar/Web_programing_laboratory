// let title = "Clean Code";
// let author = "Robert C. Martin";
// let category = "Programming";
// let price = 750;
// let inStock = true;

// let description =
// "Teaches principles and best practices for writing readable and maintainable software.";

// document.getElementById("title").textContent = title;
// document.getElementById("author").textContent = author;
// document.getElementById("category").textContent = category;
// document.getElementById("price").textContent = price;
// document.getElementById("stock").textContent = inStock ? "Yes" : "No";
// document.getElementById("description").textContent = description;

let title = "Clean Code";
let author = "Robert C. Martin";
let category = "Programming";
let price = 750;
let inStock = true;

let description =
"Teaches principles and best practices for writing readable and maintainable software.";

document.getElementById("title").textContent = title;
document.getElementById("author").textContent = author;
document.getElementById("category").textContent = category;
document.getElementById("price").textContent = price;
document.getElementById("stock").textContent = inStock ? "Yes" : "No";
document.getElementById("description").textContent = description;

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

function addCurrentBookToCart() {
    let quantity = document.getElementById("quantity").value;
    addToCart(title, price, quantity);
}

