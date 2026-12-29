/* =========================================================
   GLOBAL SCOPE & CONSTANTS (Module 1: Variables & Scope)
   ========================================================= */
const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05; // 5% GST
var legacyMessage = "Legacy var variable (global/function scoped)";
let customerName = "Guest";
let cart = [];

// DOM References for Menu & Cart
const foodSearch = document.getElementById("foodSearch");
const categoryFilter = document.getElementById("categoryFilter");
const cartItemsEl = document.getElementById("cartItems");

/* =========================================================
   MODULE 2: FUNCTIONS
   ========================================================= */

// A. Function Declaration (with parameters & return value)
function calculateTotal(price, quantity) {
  return price * quantity;
}

// B. Function Expression (calculate GST)
const calculateGST = function (amount) {
  return amount * gstRate;
};

// C. Arrow Function (calculate 10% discount)
const calculateDiscount = (amount) => amount * 0.10;

// Function without parameters & without return value
function showWelcomeMessage() {
  console.log("Welcome to " + canteenName);
}

// E. IIFE (Immediately Invoked Function Expression) - initializes app
(function () {
  console.log("IIFE Executed: Canteen Application Initialized");
  showWelcomeMessage();
})();

/* =========================================================
   MODULE 1 BUTTON: EXPLORE VARIABLES & SCOPE
   ========================================================= */
document.getElementById("scopeBtn").addEventListener("click", function () {
  // Function Scope
  let functionBill = 500;

  // Block Scope
  let blockOutput = "";
  if (true) {
    let blockDiscount = 50;
    const blockGst = 5;
    blockOutput = `Block Scope -> discount: ₹${blockDiscount}, gst: ${blockGst}%`;
  }

  // Lexical Scope (nested function accessing outer variable)
  function outerCart() {
    let cartTotal = 350;
    function innerDisplay() {
      return `Lexical Scope -> inner function accessed cartTotal: ₹${cartTotal}`;
    }
    return innerDisplay();
  }

  const report = [
    `Global Scope (const) -> canteenName: "${canteenName}", gstRate: ${gstRate}`,
    `Global Scope (var)   -> legacyMessage: "${legacyMessage}"`,
    `Function Scope (let) -> functionBill: ₹${functionBill}`,
    blockOutput,
    outerCart()
  ].join("\n");

  document.getElementById("scopeOutput").textContent = report;
  console.log("--- MODULE 1: VARIABLES & SCOPE ---\n" + report);
});

/* =========================================================
   MODULE 2 BUTTONS: FUNCTIONS
   ========================================================= */
const fnOutput = document.getElementById("functionOutput");

document.getElementById("fnDeclBtn").addEventListener("click", () => {
  const total = calculateTotal(150, 2);
  fnOutput.textContent = `Function Declaration: calculateTotal(150, 2) = ₹${total}`;
  console.log(fnOutput.textContent);
});

document.getElementById("fnExprBtn").addEventListener("click", () => {
  const gst = calculateGST(500);
  fnOutput.textContent = `Function Expression: calculateGST(500) = ₹${gst.toFixed(2)}`;
  console.log(fnOutput.textContent);
});

document.getElementById("fnArrowBtn").addEventListener("click", () => {
  const discount = calculateDiscount(500);
  fnOutput.textContent = `Arrow Function: calculateDiscount(500) = ₹${discount.toFixed(2)}`;
  console.log(fnOutput.textContent);
});

// D. Anonymous Function callback
document.getElementById("fnAnonBtn").addEventListener("click", function () {
  fnOutput.textContent = "Anonymous Function executed as a click callback!";
  console.log("Anonymous Function executed");
});

document.getElementById("fnIifeBtn").addEventListener("click", () => {
  fnOutput.textContent = "IIFE already executed automatically when script.js loaded. Check the Console!";
});

/* =========================================================
   MODULE 3: EVENTS (Mouse, Keyboard, Form, Window/Document)
   ========================================================= */
const eventOutput = document.getElementById("eventOutput");
const mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("mouseover", () => {
  mouseBox.classList.add("hovered");
  eventOutput.textContent = "Mouse Event: mouseover (entered box)";
});

mouseBox.addEventListener("mouseout", () => {
  mouseBox.classList.remove("hovered");
  eventOutput.textContent = "Mouse Event: mouseout (left box)";
});

mouseBox.addEventListener("dblclick", () => {
  eventOutput.textContent = "Mouse Event: dblclick (double-clicked box!)";
  console.log("Double click detected");
});

document.getElementById("testMouseBtn").addEventListener("mousedown", function () {
  this.textContent = "Pressed!";
});
document.getElementById("testMouseBtn").addEventListener("mouseup", function () {
  this.textContent = "Test Mouse Events";
  eventOutput.textContent = "Mouse Event: mousedown & mouseup tested";
});

// Keyboard Events
document.getElementById("keyInput").addEventListener("keydown", (e) => {
  eventOutput.textContent = `Keyboard Event: keydown -> "${e.key}"`;
});
document.getElementById("keyInput").addEventListener("keyup", (e) => {
  console.log("keyup:", e.key);
});
document.getElementById("testKeyBtn").addEventListener("click", () => {
  document.getElementById("keyInput").focus();
  eventOutput.textContent = "Input focused! Press any key to test keydown & keyup.";
});

// Form Events (focus, blur, submit)
const nameInput = document.getElementById("nameInput");
nameInput.addEventListener("focus", () => {
  eventOutput.textContent = "Form Event: focus on name input";
});
nameInput.addEventListener("blur", () => {
  eventOutput.textContent = `Form Event: blur (value: "${nameInput.value}")`;
});
document.getElementById("demoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  eventOutput.textContent = `Form Event: submit! Entered name: "${nameInput.value}"`;
  nameInput.value = "";
});

// Window Scroll Event (Back to Top button)
const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTopBtn.style.display = window.scrollY > 250 ? "block" : "none";
});
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================================================
   MODULE 4: EVENT TRIGGERS & EVENT HANDLING
   ========================================================= */
const triggerOutput = document.getElementById("triggerOutput");

// A. Inline Event Handler (called from HTML onclick)
function inlineWelcome() {
  triggerOutput.textContent = "Inline Event Handling: inlineWelcome() executed!";
  console.log("Inline event clicked");
}

// B. DOM Event Property
document.getElementById("domPropBtn").onclick = function () {
  triggerOutput.textContent = "DOM Event Property: .onclick handler executed!";
  console.log("DOM property clicked");
};

// C. addEventListener & D. removeEventListener
function triggerHandler() {
  triggerOutput.textContent = "addEventListener(): Trigger Event button fired!";
  console.log("Trigger Event fired");
}
const triggerEventBtn = document.getElementById("triggerEventBtn");
triggerEventBtn.addEventListener("click", triggerHandler);

document.getElementById("removeListenerBtn").addEventListener("click", () => {
  triggerEventBtn.removeEventListener("click", triggerHandler);
  triggerOutput.textContent = "removeEventListener(): Disabled 'Trigger Event' button handler.";
  console.log("Event listener removed");
});

// Programmatic click() -> Auto Add to Cart
document.getElementById("autoAddBtn").addEventListener("click", () => {
  const firstAddBtn = document.querySelector(".add-to-cart-btn");
  if (firstAddBtn) {
    firstAddBtn.click(); // programmatically triggers click
    triggerOutput.textContent = "Programmatic click(): Automatically added first menu item to cart!";
  }
});

// CustomEvent & dispatchEvent()
document.addEventListener("orderPlaced", (e) => {
  const msg = `CustomEvent received -> orderPlaced | Order ID: ${e.detail.orderId}, Status: ${e.detail.status}`;
  triggerOutput.textContent = msg;
  console.log(msg);
});

document.getElementById("customEventBtn").addEventListener("click", () => {
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: { orderId: Math.floor(100 + Math.random() * 900), status: "Success" }
  });
  document.dispatchEvent(orderEvent);
});

/* =========================================================
   MODULE 5: POPUP BOXES (alert, confirm, prompt)
   ========================================================= */
const popupOutput = document.getElementById("popupOutput");

document.getElementById("alertBtn").addEventListener("click", () => {
  alert("Welcome to " + canteenName + "! Order placed notification demo.");
  popupOutput.textContent = "Alert Box displayed and dismissed.";
});

document.getElementById("confirmBtn").addEventListener("click", () => {
  const confirmed = confirm("Do you want to place the order?");
  popupOutput.textContent = confirmed
    ? "Confirm Box returned TRUE -> Order Confirmed!"
    : "Confirm Box returned FALSE -> Order Cancelled.";
  console.log(popupOutput.textContent);
});

document.getElementById("promptBtn").addEventListener("click", () => {
  const input = prompt("Enter your name:", customerName);
  if (input !== null && input.trim() !== "") {
    customerName = input.trim();
    document.getElementById("customerDisplay").textContent = customerName;
    popupOutput.textContent = `Prompt Box captured customer name: "${customerName}"`;
  } else {
    popupOutput.textContent = "Prompt Box cancelled or empty.";
  }
});

/* =========================================================
   MINI APPLICATION: FOOD MENU & SHOPPING CART
   ========================================================= */

// Filter static HTML food cards by search text & category
function renderMenu() {
  const query = foodSearch.value.trim().toLowerCase();
  const category = categoryFilter.value;

  document.querySelectorAll(".static-card").forEach((card) => {
    const name = (card.dataset.name || "").trim().toLowerCase();
    const cat = (card.dataset.category || "").trim();
    const matchesSearch = name.includes(query);
    const matchesCat = category === "All" || cat === category;
    card.style.display = matchesSearch && matchesCat ? "block" : "none";
  });
}

// Add static HTML food item to cart
function addStaticItem(name, price) {
  const existing = cart.find((c) => c.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: Date.now() + Math.floor(Math.random() * 1000), name, price, qty: 1 });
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


