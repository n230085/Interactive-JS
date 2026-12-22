const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05; // 5% GST
var legacyMessage = "Legacy var variable (global/function scoped)";
let customerName = "Guest";
let cart = [];

// Menu data (at least 5 food items as required)
const menuItems = [
  { id: 1, name: "Veg Fried Rice", price: 80, category: "Meals" },
  { id: 2, name: "Chicken Biryani", price: 150, category: "Meals" },
  { id: 3, name: "Masala Dosa", price: 60, category: "Meals" },
  { id: 4, name: "Sandwich", price: 50, category: "Snacks" },
  { id: 5, name: "Fresh Juice", price: 40, category: "Drinks" }
];

const foodGrid = document.getElementById("foodGrid");
const foodSearch = document.getElementById("foodSearch");
const categoryFilter = document.getElementById("categoryFilter");
const cartItemsEl = document.getElementById("cartItems");

function renderMenu() {
  const query = foodSearch.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(query);
    const matchesCat = category === "All" || item.category === category;
    return matchesSearch && matchesCat;
  });

  foodGrid.innerHTML = filtered
    .map(
      (item) => `
      <div class="food-card">
        <div class="category">${item.category}</div>
        <h4>${item.name}</h4>
        <div class="price">₹${item.price}</div>
        <button class="btn primary small full-width add-to-cart-btn" onclick="addToCart(${item.id})">
          Add to Cart
        </button>
      </div>
    `
    )
    .join("");
}

function addToCart(id) {
  const item = menuItems.find((i) => i.id === id);
  const existing = cart.find((c) => c.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCart();
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  updateCart();
}

function updateCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("navCartCount").textContent = totalCount;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
  } else {
    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong><br />
            <small>₹${item.price} × ${item.qty} = ₹${calculateTotal(item.price, item.qty)}</small>
          </div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove">×</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  const subtotal = cart.reduce((sum, item) => sum + calculateTotal(item.price, item.qty), 0);
  const gst = calculateGST(subtotal);
  const discount = calculateDiscount(subtotal);
  const finalBill = subtotal + gst - discount;

  document.getElementById("subtotalAmount").textContent = `₹${subtotal.toFixed(2)}`;
  document.getElementById("gstAmount").textContent = `₹${gst.toFixed(2)}`;
  document.getElementById("discountAmount").textContent = `-₹${discount.toFixed(2)}`;
  document.getElementById("finalAmount").textContent = `₹${finalBill.toFixed(2)}`;
}

// Search (input event) & Filter (change event)
foodSearch.addEventListener("input", renderMenu);
categoryFilter.addEventListener("change", renderMenu);

// Place Order (confirm + prompt + alert + CustomEvent)
document.getElementById("placeOrderBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add items first.");
    return;
  }

  const confirmed = confirm("Do you want to confirm and place your order?");
  if (!confirmed) return;

  const name = prompt("Enter your name for the order:", customerName);
  if (name !== null && name.trim() !== "") {
    customerName = name.trim();
    document.getElementById("customerDisplay").textContent = customerName;
  }

  const orderId = Math.floor(100 + Math.random() * 900);
  const finalText = document.getElementById("finalAmount").textContent;

  document.dispatchEvent(
    new CustomEvent("orderPlaced", {
      detail: { orderId, status: "Success" }
    })
  );

  alert(`Order #${orderId} placed successfully for ${customerName}!\nTotal Bill: ${finalText}`);
  cart = [];
  updateCart();
});

// Initialize menu when HTML parsing is complete
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  updateCart();
  console.log("DOMContentLoaded: Page is ready");
});