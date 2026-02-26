// let title = "The Pragmatic Programmer";
// let author = "Andrew Hunt & David Thomas";
// let category = "Software Development";
// let price = 820;
// let inStock = true;

// let description =
// "A classic guide providing practical techniques to improve coding practices.";

// document.getElementById("title").textContent = title;
// document.getElementById("author").textContent = author;
// document.getElementById("category").textContent = category;
// document.getElementById("price").textContent = price;
// document.getElementById("stock").textContent = inStock ? "Yes" : "No";
// document.getElementById("description").textContent = description;

let title = "The Pragmatic Programmer";
let author = "Andrew Hunt & David Thomas";
let category = "Software Development";
let price = 820;
let inStock = true;

let description =
"A classic guide providing practical techniques to improve coding practices.";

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
