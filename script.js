// قائمة الهواتف الموجودة في المتجر
const products = [
  { id: 1, name: "iPhone 15", price: 799, description: "سعة 128GB" },
  { id: 2, name: "Samsung Galaxy S24", price: 699, description: "سعة 256GB" },
  { id: 3, name: "Xiaomi Redmi Note 13", price: 229, description: "سعة 128GB" },
  { id: 4, name: "Google Pixel 8", price: 549, description: "سعة 128GB" }
];

// المنتجات التي يضيفها المستخدم إلى السلة
let cart = [];

const productsContainer = document.getElementById("products");
const cartItemsContainer = document.getElementById("cart-items");

// عرض المنتجات على الصفحة
function displayProducts() {
  productsContainer.innerHTML = "";

  products.forEach(function(product) {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="phone-icon">📱</div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p class="price">${product.price} دولار</p>
      <button class="add-button" onclick="addToCart(${product.id})">
        أضف إلى السلة
      </button>
    `;

    productsContainer.appendChild(card);
  });
}

// إضافة هاتف إلى السلة
function addToCart(productId) {
  const product = products.find(function(item) {
    return item.id === productId;
  });

  cart.push(product);
  displayCart();
}

// عرض محتويات السلة وحساب المجموع
function displayCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty">السلة فارغة حالياً.</p>';
  }

  cart.forEach(function(product, index) {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <span>${product.name} - ${product.price} دولار</span>
      <button class="remove-button" onclick="removeFromCart(${index})">حذف</button>
    `;
    cartItemsContainer.appendChild(row);
  });

  const total = cart.reduce(function(sum, product) {
    return sum + product.price;
  }, 0);

  document.getElementById("cart-total").textContent = total;
  document.getElementById("cart-count").textContent = cart.length;
  document.getElementById("checkout-message").textContent = "";
}

// حذف منتج من السلة
function removeFromCart(index) {
  cart.splice(index, 1);
  displayCart();
}

// رسالة تجريبية عند إتمام الطلب
document.getElementById("checkout-button").addEventListener("click", function() {
  const message = document.getElementById("checkout-message");

  if (cart.length === 0) {
    message.textContent = "أضف هاتفاً إلى السلة أولاً.";
  } else {
    message.textContent = "تم تسجيل طلبك التجريبي بنجاح! شكراً لزيارتك.";
    cart = [];
    displayCart();
  }
});

// تشغيل عرض المنتجات عند فتح الصفحة
displayProducts();
displayCart();
