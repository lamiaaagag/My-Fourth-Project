var userInfo = document.querySelector("#user_info");
var userData = document.querySelector("#user");
var links = document.querySelector("#links");
var badge = document.querySelector(".badge");
var allCartProducts = document.querySelector(".cart-products");

if (localStorage.getItem("firstName")) {
  links.remove();
  userInfo.style.display = "flex";
  userData.innerHTML = localStorage.getItem("firstName");
}

var logOutBtn = document.querySelector("#logout");
logOutBtn.addEventListener("click", function () {
  localStorage.clear();
  setTimeout(() => {
    window.location = "login.html";
  }, 1500);
});

// ===================== Load Cart Products =====================
let cartProducts = JSON.parse(localStorage.getItem("productsItem")) || [];

function drawCartProduct() {
  allCartProducts.innerHTML = "";

  if (cartProducts.length === 0) {
    allCartProducts.innerHTML = `<p class="text-center text-danger fs-5">Your cart is empty 🛒</p>`;
    document.getElementById("cartTotalPrice").textContent = "$0";
    badge.textContent = 0;
    return;
  }

  cartProducts.forEach((item) => {
    allCartProducts.innerHTML += `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.imageUrl}" alt="${item.title}">
        </div>
        <div class="cart-item-details">
          <h2 class="name">${item.title}</h2>
          <p class="category">${item.category}</p>
          <span>${item.price}</span>
          <div class="quantity">
            <button onclick="decreaseQuantity(${item.id})">-</button>
            <span id="qty-${item.id}">${item.quantity || 1}</span>
            <button onclick="increaseQuantity(${item.id})">+</button>
            <button class="btn btn-danger btn-sm ms-3" onClick="removeFromCart(${item.id})">Remove From Cart</button>
          </div>
        </div>
      </div>
    `;
  });

  updateBadge();
  updateTotal();
}

drawCartProduct();

// ===================== Quantity Functions =====================
function increaseQuantity(id) {
  let item = cartProducts.find((x) => x.id === id);
  item.quantity = (item.quantity || 1) + 1;
  document.getElementById(`qty-${id}`).textContent = item.quantity;
  saveCart();
}

function decreaseQuantity(id) {
  let item = cartProducts.find((x) => x.id === id);
  if (item.quantity > 1) {
    item.quantity--;
    document.getElementById(`qty-${id}`).textContent = item.quantity;
  } else {
    removeFromCart(id);
  }
  saveCart();
}

// ===================== Remove From Cart =====================
function removeFromCart(id) {
  cartProducts = cartProducts.filter((x) => x.id !== id);
  saveCart();
  drawCartProduct();
}

// ===================== Update Total & Badge =====================
function updateTotal() {
  let total = 0;
  cartProducts.forEach((item) => {
    let price = parseFloat(item.price.replace(/[^\d.]/g, ""));
    total += price * (item.quantity || 1);
  });
  document.getElementById("cartTotalPrice").textContent = `$${total}`;
}

function updateBadge() {
  let totalItems = cartProducts.reduce((sum, item) => sum + (item.quantity || 1), 0);
  badge.textContent = totalItems;
}

function saveCart() {
  localStorage.setItem("productsItem", JSON.stringify(cartProducts));
  updateBadge();
  updateTotal();
}
// ////////////////////////////////////////////////////////////////


// ============ عرض المنتجات المفضلة ============

// استرجاع المفضلات من localStorage
let favoriteItems = JSON.parse(localStorage.getItem("favoriteItems")) || [];

// عنصر القسم اللي هيعرض المنتجات
let favoritesContainer = document.querySelector(".favorites-container");

function drawFavorites() {
  favoritesContainer.innerHTML = "";

  if (favoriteItems.length === 0) {
    favoritesContainer.innerHTML = "<p class='text-muted'>No favorite items yet.</p>";
    return;
  }

  favoriteItems.forEach((item) => {
    let favDiv = document.createElement("div");
    favDiv.classList.add("favorite-item");

    favDiv.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.title}">
      <h4>${item.title}</h4>
      <p>${item.category}</p>
      <i class="fa-solid fa-heart" data-id="${item.id}"></i>
    `;

    // حدث عند الضغط على القلب
    favDiv.querySelector("i").addEventListener("click", function () {
      removeFavorite(item.id);
    });

    favoritesContainer.appendChild(favDiv);
  });
}

// حذف المنتج من المفضلة
function removeFavorite(id) {
  favoriteItems = favoriteItems.filter((x) => x.id !== id);
  localStorage.setItem("favoriteItems", JSON.stringify(favoriteItems));
  drawFavorites();
}

// أول ما الصفحة تفتح
drawFavorites();
// ///////////////////////////////////////////////////////