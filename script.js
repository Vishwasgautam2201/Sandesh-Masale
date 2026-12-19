
const WHATSAPP_NUMBER = "917417312540";
const SECOND_WHATSAPP_NUMBER = "917503969797";


const products = [
  {
    id: 1,
    name: "Haldi Powder",
    price: 80,
    weight: "200g",
    category: "Powder",
    description: "Pure turmeric with natural colour and aroma.",
    image: "https://cdn.shopify.com/s/files/1/0276/1457/6758/files/Using_Turmeric_Powder_for_Hair_Natural_Growth_Dandruff_Remedies_1_15d82414-20e6-4079-9d4e-346e116624f0.jpg?v=1751367514"
  },
  {
    id: 2,
    name: "Red Chilli Powder",
    price: 100,
    weight: "200g",
    category: "Powder",
    description: "Spicy flavour with rich colour.",
    image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500"
  },
  {
    id: 3,
    name: "Dhaniya Powder",
    price: 70,
    weight: "200g",
    category: "Powder",
    description: "Fresh aroma for everyday cooking.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500"
  },
  {
    id: 4,
    name: "Garam Masala",
    price: 120,
    weight: "100g",
    category: "Special",
    description: "A perfect blend of authentic Indian spices.",
    image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=500"
  },
  {
    id: 5,
    name: "Jeera",
    price: 90,
    weight: "200g",
    category: "Whole",
    description: "Aromatic cumin seeds for delicious dishes.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500"
  },
  {
    id: 6,
    name: "Black Pepper",
    price: 150,
    weight: "100g",
    category: "Whole",
    description: "Bold flavour and natural spice.",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=500"
  }
];

let cart = [];

function displayProducts(list = products) {
  const grid = document.getElementById("product-grid");

  if (list.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  grid.innerHTML = list.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}"
           onerror="this.src='https://placehold.co/500x350?text=Sandesh+Masale'">
      <div class="product-info">
        <h3>${product.name}</h3>
       <p>${product.description}</p>
<p>Pack Size: ${product.weight}</p>
        <div class="price">₹${product.price}</div>
        <button class="add-btn" onclick="addToCart(${product.id})">
          Add to Cart +
        </button>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({
      ...products.find(p => p.id === id),
      quantity: 1
    });
  }

  updateCart();
}


function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = count;

  const items = document.getElementById("cart-items");

  items.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>₹${item.price} × ${item.quantity}</p>
      </div>
      <div class="quantity">
        <button onclick="changeQty(${item.id}, -1)">−</button>
        ${item.quantity}
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cart-total").textContent = `Total: ₹${total}`;
}


function changeQty(id, change) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  updateCart();
}

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
}


function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const address = document.getElementById("customer-address").value.trim();
  const pincode = document.getElementById("customer-pincode").value.trim();

  if (!name || !phone || !address || !pincode) {
    alert("Please fill all delivery details!");
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    alert("Please enter a valid 10-digit mobile number!");
    return;
  }

  if (!/^\d{6}$/.test(pincode)) {
    alert("Please enter a valid 6-digit PIN Code!");
    return;
  }

  let message = `Namaste Sandesh Masale! I want to place an order.

Customer Name: ${name}
Mobile: ${phone}
Address: ${address}
PIN Code: ${pincode}

Order Details:\n\n`;

  cart.forEach(item => {
    message += `${item.name} (${item.weight}) x ${item.quantity} = ₹${item.price * item.quantity}\n`;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  message += `\nTotal: ₹${total}`;

  const number = confirm("OK for WhatsApp 7417312540\nCancel for 7503969797")
    ? WHATSAPP_NUMBER
    : SECOND_WHATSAPP_NUMBER;

  window.open(
    "https://wa.me/" + number + "?text=" + encodeURIComponent(message),
    "_blank"
  );
}


function contactWhatsApp(event) {
  event.preventDefault();

  window.open("https://wa.me/" + WHATSAPP_NUMBER, "_blank");
}

document.getElementById("search").addEventListener("input", function() {
  const value = this.value.toLowerCase();
  displayProducts(products.filter(p =>
    p.name.toLowerCase().includes(value)
  ));
});

document.getElementById("category").addEventListener("change", function() {
  const value = this.value;
  displayProducts(
    value === "All" ? products : products.filter(p => p.category === value)
  );
});

displayProducts();
updateCart();
