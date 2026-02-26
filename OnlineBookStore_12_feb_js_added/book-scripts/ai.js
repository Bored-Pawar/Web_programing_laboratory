// let title = "Artificial Intelligence";
// let author = "Stuart Russell & Peter Norvig";
// let category = "AI";
// let price = 950;
// let inStock = true;

// let description =
// "Introduces core concepts of artificial intelligence including learning and reasoning.";

// document.getElementById("title").textContent = title;
// document.getElementById("author").textContent = author;
// document.getElementById("category").textContent = category;
// document.getElementById("price").textContent = price;
// document.getElementById("stock").textContent = inStock ? "Yes" : "No";
// document.getElementById("description").textContent = description;

let title = "Artificial Intelligence";
let author = "Stuart Russell & Peter Norvig";
let category = "AI";
let price = 950;
let inStock = true;

let description =
"Introduces core concepts of artificial intelligence including learning and reasoning.";

document.getElementById("title").textContent = title;
document.getElementById("author").textContent = author;
document.getElementById("category").textContent = category;
document.getElementById("price").textContent = price;
document.getElementById("stock").textContent = inStock ? "Yes" : "No";
document.getElementById("description").textContent = description;


// existing total calculation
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


// NEW cart connection
function addCurrentBookToCart() {
    let quantity = document.getElementById("quantity").value;
    addToCart(title, price, quantity);
}
