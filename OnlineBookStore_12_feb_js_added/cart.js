// -------- Global Cart Array (persisted via localStorage) --------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// -------- Add to Cart Function --------
function addToCart(title, price, quantity) {
    quantity = Number(quantity);

    // check if book already exists in cart
    let existing = cart.find(item => item.title === title);

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ title, price, quantity });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(title + " added to cart!");
}

// -------- Display Cart Items as Table --------
function displayCart(containerId) {
    let container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    let table = document.createElement("table");
    table.id = "cartTable";

    // Header row
    let thead = document.createElement("thead");
    thead.innerHTML =
        "<tr>" +
            "<th>#</th>" +
            "<th>Book Title</th>" +
            "<th>Price (₹)</th>" +
            "<th>Qty</th>" +
            "<th>Total (₹)</th>" +
            "<th>Action</th>" +
        "</tr>";
    table.appendChild(thead);

    // Body rows
    let tbody = document.createElement("tbody");
    cart.forEach(function(item, index) {
        let tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + (index + 1) + "</td>" +
            "<td>" + item.title + "</td>" +
            "<td>" + item.price + "</td>" +
            "<td>" + item.quantity + "</td>" +
            "<td>" + (item.price * item.quantity) + "</td>" +
            "<td><button class='remove-btn' onclick=\"removeFromCart('" + item.title + "')\">Remove</button></td>";
        tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    // Footer row with grand total
    let grandTotal = 0;
    cart.forEach(function(item) {
        grandTotal += item.price * item.quantity;
    });

    let tfoot = document.createElement("tfoot");
    tfoot.innerHTML =
        "<tr>" +
            "<td colspan='5'><strong>Grand Total</strong></td>" +
            "<td><strong>₹" + grandTotal + "</strong></td>" +
        "</tr>";
    table.appendChild(tfoot);

    container.appendChild(table);
}

// -------- Remove One Item from Cart --------
function removeFromCart(title) {
    let existing = cart.find(item => item.title === title);

    if (existing) {
        existing.quantity -= 1;

        if (existing.quantity === 0) {
            cart = cart.filter(item => item.title !== title);
        }
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("itemCount").textContent = "Items in cart: " + cart.length;
    displayCart("cartItems");

    if (cart.length === 0) {
        document.getElementById("cartItems").textContent = "No items added yet.";
    }
}

// -------- Calculate Total Bill --------
function calculateCartTotal(totalId) {
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    let el = document.getElementById(totalId);
    if (el) {
        el.textContent = "Final Total = ₹" + total;
    }
}
