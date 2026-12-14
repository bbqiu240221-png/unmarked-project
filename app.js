let products = [
  {
    id: 1,
    title: "Data Structures & Algorithms in Java",
    price: 15000,
    university: "University of Sulaimani",
    type: "Sell"
  },
  {
    id: 2,
    title: "Human Anatomy Lecture Notes",
    price: 0,
    university: "Salahaddin University",
    type: "Swap"
  },
  {
    id: 3,
    title: "Engineering Drawing Kit",
    price: 20000,
    university: "Polytechnic University",
    type: "Sell"
  },
  {
    id: 4,
    title: "Database Systems Textbook",
    price: 12000,
    university: "University of Sulaimani",
    type: "Sell"
  },
  {
    id: 5,
    title: "Academic English Workbook",
    price: 0,
    university: "Salahaddin University",
    type: "Swap"
  },
  {
    id: 6,
    title: "Digital Logic Design Lab Manual",
    price: 10000,
    university: "Polytechnic University",
    type: "Sell"
  }
];

let cart = [];

const productsGrid = document.getElementById("products-grid");
const searchInput = document.getElementById("search-input");
const universityFilter = document.getElementById("university-filter");
const typeFilter = document.getElementById("type-filter");
const addProductForm = document.getElementById("add-product-form");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const pickupMethodEl = document.getElementById("pickup-method");
const checkoutBtn = document.getElementById("checkout-btn");
const orderResultEl = document.getElementById("order-result");

function renderProducts(list) {
  productsGrid.innerHTML = "";

  if (list.length === 0) {
    productsGrid.innerHTML = "<p>No matching books or items found.</p>";
    return;
  }

  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "product-card";

    const priceText = item.type === "Swap" || item.price === 0
      ? "Swap / Free"
      : `${Number(item.price).toLocaleString()} IQD`;

    card.innerHTML = `
      <span class="badge">${item.type}</span>
      <div class="product-title">${item.title}</div>
      <div class="product-meta">${item.university}</div>
      <div class="product-price">${priceText}</div>
      <button class="add-cart-btn" type="button" onclick="addToCart(${item.id})">
        Add to Cart
      </button>
    `;

    productsGrid.appendChild(card);
  });
}

function filterProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedUni = universityFilter.value;
  const selectedType = typeFilter.value;

  const filtered = products.filter((item) => {
    const matchesTitle = item.title.toLowerCase().includes(query);
    const matchesUni = selectedUni === "all" || item.university === selectedUni;
    const matchesType = selectedType === "all" || item.type === selectedType;
    return matchesTitle && matchesUni && matchesType;
  });

  renderProducts(filtered);
}

function addToCart(productId) {
  const found = products.find((item) => item.id === productId);
  if (!found) return;

  cart.push(found);
  renderCart();
}

function renderCart() {
  cartCountEl.textContent = cart.length;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "Your cart is empty.";
    return;
  }

  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const listHtml = cart
    .map((item, index) => `<li>${index + 1}. ${item.title} — ${Number(item.price || 0).toLocaleString()} IQD</li>`)
    .join("");

  cartItemsEl.innerHTML = `
    <ul>${listHtml}</ul>
    <p style="margin-top: 10px;"><strong>Total: ${totalPrice.toLocaleString()} IQD</strong></p>
  `;
}

addProductForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("prod-title").value.trim();
  const price = Number(document.getElementById("prod-price").value) || 0;
  const university = document.getElementById("prod-university").value;
  const type = document.getElementById("prod-type").value;

  if (!title || !university) return;

  const newProduct = {
    id: Date.now(),
    title,
    price,
    university,
    type
  };

  products.unshift(newProduct);
  addProductForm.reset();
  filterProducts();
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    orderResultEl.textContent = "Please add at least one item to the cart before checking out.";
    return;
  }

  const orderCode = "ORD-" + Math.floor(1000 + Math.random() * 9000);
  const method = pickupMethodEl.value;

  orderResultEl.textContent = `Demo Order Confirmed! Code: ${orderCode} | Method: ${method}`;
  cart = [];
  renderCart();
});

searchInput.addEventListener("input", filterProducts);
universityFilter.addEventListener("change", filterProducts);
typeFilter.addEventListener("change", filterProducts);

renderProducts(products);
renderCart();