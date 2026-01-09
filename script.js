/*************************
 * GLOBAL CART DATA
 *************************/
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/*************************
 * ADD TO CART
 *************************/
function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  showToast(name + " added to cart");
}

/*************************
 * TOAST MESSAGE
 *************************/
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 1500);
}

/*************************
 * GO TO CHECKOUT
 *************************/
function goToCheckout() {
  window.location.href = "checkout.html";
}

/*************************
 * RENDER CART (cart.html)
 *************************/
function renderCart() {
  const cartContainer = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");

  // إذا مش بصفحة cart
  if (!cartContainer || !totalEl) return;

  cartContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    cartContainer.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>$${item.price}</span>
        <button onclick="removeItem(${index})">✖</button>
      </div>
    `;
  });

  totalEl.textContent = total;
}

/*************************
 * REMOVE ITEM
 *************************/
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

/*************************
 * PAY (checkout.html)
 *************************/
function pay(event) {
  event.preventDefault();
  showToast("Payment successful!");
  localStorage.removeItem("cart");
  cart = [];

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
}

/*************************
 * INIT
 *************************/
renderCart();
/*************************
 * CHECKOUT TOTAL
 *************************/
function renderCheckoutTotal() {
  const totalEl = document.getElementById("checkout-total");
  if (!totalEl) return;

  let total = 0;
  cart.forEach(item => {
    total += item.price;
  });

  totalEl.textContent = total;
}

function handlePaymentChange() {
  const method = document.querySelector('input[name="payment"]:checked').value;

  const cardForm = document.getElementById("card-form");
  const paypalForm = document.getElementById("paypal-form");
  const deliveryNote = document.getElementById("delivery-note");

  if (cardForm) cardForm.style.display = "none";
  if (paypalForm) paypalForm.style.display = "none";
  if (deliveryNote) deliveryNote.style.display = "none";

  if (method === "card" && cardForm) {
    cardForm.style.display = "block";
  }

  if (method === "paypal" && paypalForm) {
    paypalForm.style.display = "block";
  }

  if (method === "cash" && deliveryNote) {
    deliveryNote.style.display = "block";
  }

  renderCheckoutTotal();
}