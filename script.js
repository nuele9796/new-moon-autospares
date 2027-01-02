
// =====================================
// NEW MOON AUTO SPARES - WEBSITE SCRIPT
// =====================================

// WhatsApp contacts
const WHATSAPP_CONTACTS = {
  zimbabwe1: "263778198964",
  zimbabwe2: "263782516248",
  nigeria: "2349019293192"
};

// Add real products here when your product details are ready.
// Do not add imaginary prices or stock information.
const products = [];

// Shopping cart
let cart = [];

// Automatically display the current year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// =====================================
// WHATSAPP ENQUIRY CONTACT SELECTOR
// =====================================

const form = document.getElementById("enquiry-form");

if (form) {
  const contactLabel = document.createElement("label");
  contactLabel.className = "contact-choice";
  contactLabel.textContent = "Choose WhatsApp contact";

  const contactSelect = document.createElement("select");
  contactSelect.name = "whatsapp-contact";
  contactSelect.required = true;

  const contacts = [
    {
      value: "zimbabwe1",
      text: "Zimbabwe - Contact 1 (+263 778 198 964)"
    },
    {
      value: "zimbabwe2",
      text: "Zimbabwe - Contact 2 (+263 782 516 248)"
    },
    {
      value: "nigeria",
      text: "Nigeria (+234 901 929 3192)"
    }
  ];

  contacts.forEach((contact) => {
    const option = document.createElement("option");
    option.value = contact.value;
    option.textContent = contact.text;
    contactSelect.appendChild(option);
  });

  contactLabel.appendChild(contactSelect);

  const submitButton = form.querySelector(
    'button[type="submit"], input[type="submit"]'
  );

  if (submitButton) {
    form.insertBefore(contactLabel, submitButton);
  } else {
    form.appendChild(contactLabel);
  }
}

// =====================================
// VEHICLE BRAND CARD SELECTION
// =====================================

document.querySelectorAll(".brand-card").forEach((card) => {
  card.addEventListener("click", () => {
    const brand = card.dataset.brand;
    const brandSelect = document.querySelector('select[name="brand"]');

    if (brandSelect) {
      brandSelect.value = brand;
    }
  });
});

// =====================================
// PRODUCT CATALOGUE
// =====================================

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("product-search");
const brandFilter = document.getElementById("brand-filter");
const categoryFilter = document.getElementById("category-filter");
const clearFiltersButton = document.getElementById("clear-filters");

function renderProducts() {
  if (!productGrid) return;

  const searchTerm = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const selectedBrand = brandFilter ? brandFilter.value : "";
  const selectedCategory = categoryFilter ? categoryFilter.value : "";

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm) ||
      product.partNumber.toLowerCase().includes(searchTerm);

    const matchesBrand =
      !selectedBrand || product.brand === selectedBrand;

    const matchesCategory =
      !selectedCategory || product.category === selectedCategory;

    return matchesSearch && matchesBrand && matchesCategory;
  });

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = `
      <div class="catalogue-empty">
        <h3>Our catalogue is being prepared</h3>
        <p>
          Product listings will appear here as we add our available
          spare parts. Contact us if you need assistance finding a part.
        </p>
        <a href="#contact">Make an enquiry</a>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filteredProducts.map((product) => `
    <article class="product-card">
      ${product.image ? `
        <img src="${product.image}" alt="${product.name}">
      ` : ""}
      <div class="product-card-content">
        <p>${product.brand}</p>
        <h3>${product.name}</h3>
        <p>Category: ${product.category}</p>
        <p>Part number: ${product.partNumber}</p>
        <p class="product-price">US$${Number(product.price).toFixed(2)}</p>
        <p>${product.stock ? "Available" : "Availability to be confirmed"}</p>
        <button type="button" data-add-to-cart="${product.id}">
          Add to cart
        </button>
      </div>
    </article>
  `).join("");
}

if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

if (brandFilter) {
  brandFilter.addEventListener("change", renderProducts);
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", renderProducts);
}

if (clearFiltersButton) {
  clearFiltersButton.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    if (brandFilter) brandFilter.value = "";
    if (categoryFilter) categoryFilter.value = "";
    renderProducts();
  });
}

// =====================================
// SHOPPING CART
// =====================================

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartEnquiryButton = document.getElementById("cart-enquiry");

function renderCart() {
  if (!cartItems || !cartCount || !cartTotal) return;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  cartCount.textContent =
    `${totalItems} ${totalItems === 1 ? "item" : "items"}`;

  cartTotal.textContent = `US$${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your shopping cart is empty.</p>";
  } else {
    cartItems.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <p>
          <strong>${item.name}</strong><br>
          ${item.brand} |
          Quantity: ${item.quantity}<br>
          US$${(Number(item.price) * item.quantity).toFixed(2)}
        </p>
        <button type="button" data-remove-from-cart="${item.id}">
          Remove
        </button>
      </div>
    `).join("");
  }

  if (cartEnquiryButton) {
    cartEnquiryButton.disabled = cart.length === 0;
  }
}

// Add products to cart
if (productGrid) {
  productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-to-cart]");

    if (!button) return;

    const product = products.find(
      (item) => String(item.id) === button.dataset.addToCart
    );

    if (!product) return;

    const existingItem = cart.find(
      (item) => String(item.id) === String(product.id)
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    renderCart();
  });
}

// Remove products from cart
if (cartItems) {
  cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-from-cart]");

    if (!button) return;

    cart = cart.filter(
      (item) => String(item.id) !== button.dataset.removeFromCart
    );

    renderCart();
  });
}

// Send selected cart products to the enquiry form
if (cartEnquiryButton) {
  cartEnquiryButton.addEventListener("click", () => {
    if (cart.length === 0) return;

    const partField = form
      ? form.querySelector('[name="part"]')
      : null;

    if (!partField) return;

    const orderDetails = cart.map((item) =>
      `${item.name} (${item.brand}) x ${item.quantity}`
    ).join("\n");

    partField.value = "Shopping cart enquiry:\n" + orderDetails;

    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// =====================================
// SEND ENQUIRY THROUGH WHATSAPP
// =====================================

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const selectedContact = formData.get("whatsapp-contact");
    const phoneNumber = WHATSAPP_CONTACTS[selectedContact];

    if (!phoneNumber) {
      alert("Please choose a valid WhatsApp contact.");
      return;
    }

    const message = [
      "Hello New Moon Auto Spares, I would like to enquire about a part.",
      `Name: ${formData.get("name")}`,
      `Vehicle: ${formData.get("brand")} ${formData.get("vehicle")}`,
      `Part needed: ${formData.get("part")}`,
      `Location: ${formData.get("location")}`
    ].join("\n");

    const url =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// Display the catalogue and empty cart
renderProducts();
renderCart();
