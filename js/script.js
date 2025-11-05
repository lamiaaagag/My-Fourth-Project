// var userInfo=document.querySelector("#user_info")
// var userData=document.querySelector("#user")
// var links=document.querySelector("#links")
// if(localStorage.getItem("firstName")){
//     links.remove()
//     userInfo.style.display="flex"
//     userData.innerHTML=localStorage.getItem("firstName")
// }
// var logOutBtn=document.querySelector("#logout")
// logOutBtn.addEventListener("click",function(){
//     localStorage.clear()
//     setTimeout(() => {
//         window.location="login.html"
//     }, 1500);
// })
// // ////////////////////////////////////////////////////////header
  // const select = document.getElementById("select");
  // const searchInput = document.getElementById("search");
  // const products = document.querySelectorAll(".product-item");

  // function filterProducts() {
  //   const searchType = select.value.toLowerCase();
  //   const searchValue = searchInput.value.toLowerCase().trim();

  //   products.forEach((item) => {
  //     const name = item.querySelector(".name").textContent.toLowerCase();
  //     const categoryText = item.querySelector(".category").textContent.toLowerCase();
  //     const category = categoryText.replace("category:", "").trim();

  //     let match = false;
  //     if (searchType.includes("product")) {
  //       match = name.includes(searchValue);
  //     } else if (searchType.includes("category")) {
  //       match = category.includes(searchValue);
  //     }

  //     if (match || searchValue === "") {
  //       item.style.display = "block";
  //     } else {
  //       item.style.display = "none";
  //     }
  //   });
  // }

  // searchInput.addEventListener("input", filterProducts);
  // select.addEventListener("change", filterProducts);
// // ///////////////////////////////////////////////////////search
// var allProduct=document.querySelector(".product")
// var product=[
//     {
//         imageUrl:"images/VMJAI44703_CS_5ca48a9f-581b-46f5-aae5-ea180b0dc136_900x.webp",
//         id:1,
//         title:"Golden Watch",
//         price:"price: $400",
//         category:"category: watches"
//     },
//         {
//         imageUrl:"images/1e36e280fe3de37e05bc336ade3edb5a.jpeg",
//         id:2,
//         title:"Silver Necklace",
//         price:"price: $150",
//         category:"category: Necklace"
//     },
//     {
//         imageUrl:"images/71Ss8Rhda8L._AC_UY1100_.jpg",
//         id:3,
//         title:"Golden Earrings",
//         price:"price: $200",
//         category:"category: Earrings"
//     },
//         {
//         imageUrl:"images/28000088_l_2.jpg",
//         id:4,
//         title:"Black Watch3",
//         price:"price: $350",
//         category:"category: watches"
//     },    {
//         imageUrl:"images/s-l1200.jpg",
//         id:5,
//         title:"Silver Set Rings",
//         price:"price: $580",
//         category:"category: Raings"
//     },
//         {
//         imageUrl:"images/4a743ac07ff92853f8b929b3e1d3524aa50af912.webp",
//         id:6,
//         title:"Silver Necklace",
//         price:"price: $150",
//         category:"category: Necklace"
//     },
//         {
//         imageUrl:"images/5989345b-7e1d-4230-b3f4-c05f2f27b0e1.jpg",
//         id:7,
//         title:"Black bracelet",
//         price:"price: $100",
//         category:"category: Bracelet"
//     },
//         {
//         imageUrl:"images/29764.jpeg",
//         id:8,
//         title:"Set Necklace",
//         price:"price: $500",
//         category:"category: Necklace"
//     },
//         {
//         imageUrl:"images/5d1bd6c0-896b-4020-9409-7bf86829854e.webp",
//         id:9,
//         title:"Golden Set bracelet",
//         price:"price: $300",
//         category:"category: Bracelet"
//     }
// ]
// function drawItems(){
//     let y=product.map((item)=>{
//         return `
//                         <div class="product-item">
//     <div class="item-img">
// <img src="${item.imageUrl}">
// </div>
// <div class="produt-contant">
// <h2>${item.title}</h2>
// <span>${item.price}</span>
// <p>${item.category}</p>
// <i class="fa-solid fa-heart favorite"></i>
// <button class="btn bg-primary text-light ms-2 addcart" onClick="addToCart(${item.id})">Add to Cart</button>
// </div>
// </div> 

//         `
//     })
//     allProduct.innerHTML=y.join("");



//   document.querySelectorAll(".addcart, .favorite").forEach(btn => {
//     btn.addEventListener("click", function() {
//       chack(this);
//     });
//   });
// }
// drawItems()

// function chack(button) {
//   if (!localStorage.getItem("firstName")) {
//     window.location = "login.html";
//   } else {
//     if (button.classList.contains("favorite")) {
    
//       button.style.color = "red";
//     } else if (button.classList.contains("addcart")) {
      
//       button.setAttribute("style", "background-color: red !important");
//     }
//   }
// }

// ///////////////////////////////////
// var badge=document.querySelector(".badge")
// let cartProductDiv=document.querySelector(".carts-products div")

// let addItem =[]
// function addToCart(id){
//   let choosenItem = product.find((item)=>item.id===id);
//   cartProductDiv.innerHTML+=`<p>${choosenItem.title}</p>`
//   addItem=[...addItem,choosenItem]
//   localStorage.setItem("productsItem",JSON.stringify(addItem))
//   let catProductLength=document.querySelectorAll(".carts-products div p")
//   badge.innerHTML=catProductLength.length;
// }
// /////////////////////////////////////////////////////
// let shoppingCartIcon = document.querySelector(".shopping-cart")
// let cartsProducts = document.querySelector(".carts-products")
// shoppingCartIcon.addEventListener("click", opencart)

// function opencart(){
//      if(cartProductDiv.innerHTML !=""){
//          if(cartsProducts.style.display=="block"){
//             cartsProducts.style.display="none"
//          }else {
//             cartsProducts.style.display="block"
//          }
//      } 
// }
// // //////////////////////////////////////////////////


// var userInfo = document.querySelector("#user_info");
// var userData = document.querySelector("#user");
// var links = document.querySelector("#links");

// if (localStorage.getItem("firstName")) {
//   links.remove();
//   userInfo.style.display = "flex";
//   userData.innerHTML = localStorage.getItem("firstName");
// }

// var logOutBtn = document.querySelector("#logout");
// logOutBtn.addEventListener("click", function () {
//   localStorage.clear();
//   setTimeout(() => {
//     window.location = "login.html";
//   }, 1500);
// });

// // ////////////////////////////////////////////////////////header
// const select = document.getElementById("select");
// const searchInput = document.getElementById("search");
// // const products = document.querySelectorAll(".product-item");

// function filterProducts() {
//   const products = document.querySelectorAll(".product-item");

//   const searchType = select.value.toLowerCase();
//   const searchValue = searchInput.value.toLowerCase().trim();

//   products.forEach((item) => {
//     const name = item.querySelector(".name").textContent.toLowerCase();
//     const categoryText = item.querySelector(".category").textContent.toLowerCase();
//     const category = categoryText.replace("category:", "").trim();

//     let match = false;
//     if (searchType.includes("product")) {
//       match = name.includes(searchValue);
//     } else if (searchType.includes("category")) {
//       match = category.includes(searchValue);
//     }

//     if (match || searchValue === "") {
//       item.style.display = "block";
//     } else {
//       item.style.display = "none";
//     }
//   });
// }

// searchInput.addEventListener("input", filterProducts);
// select.addEventListener("change", filterProducts);

// // ///////////////////////////////////////////////////////search

// var allProduct = document.querySelector(".product");
// var product = [
//   {
//     imageUrl: "images/VMJAI44703_CS_5ca48a9f-581b-46f5-aae5-ea180b0dc136_900x.webp",
//     id: 1,
//     title: "Golden Watch",
//     price: "price: $400",
//     category: "category: watches",
//   },
//   {
//     imageUrl: "images/1e36e280fe3de37e05bc336ade3edb5a.jpeg",
//     id: 2,
//     title: "Silver Necklace",
//     price: "price: $150",
//     category: "category: Necklace",
//   },
//   {
//     imageUrl: "images/71Ss8Rhda8L._AC_UY1100_.jpg",
//     id: 3,
//     title: "Golden Earrings",
//     price: "price: $200",
//     category: "category: Earrings",
//   },
//   {
//     imageUrl: "images/28000088_l_2.jpg",
//     id: 4,
//     title: "Black Watch3",
//     price: "price: $350",
//     category: "category: watches",
//   },
//   {
//     imageUrl: "images/s-l1200.jpg",
//     id: 5,
//     title: "Silver Set Rings",
//     price: "price: $580",
//     category: "category: Raings",
//   },
//   {
//     imageUrl: "images/4a743ac07ff92853f8b929b3e1d3524aa50af912.webp",
//     id: 6,
//     title: "Silver Necklace",
//     price: "price: $150",
//     category: "category: Necklace",
//   },
//   {
//     imageUrl: "images/5989345b-7e1d-4230-b3f4-c05f2f27b0e1.jpg",
//     id: 7,
//     title: "Black bracelet",
//     price: "price: $100",
//     category: "category: Bracelet",
//   },
//   {
//     imageUrl: "images/29764.jpeg",
//     id: 8,
//     title: "Set Necklace",
//     price: "price: $500",
//     category: "category: Necklace",
//   },
//   {
//     imageUrl: "images/5d1bd6c0-896b-4020-9409-7bf86829854e.webp",
//     id: 9,
//     title: "Golden Set bracelet",
//     price: "price: $300",
//     category: "category: Bracelet",
//   },
// ];

// function drawItems() {
//   let y = product.map((item) => {
//     return `
//       <div class="product-item">
//         <div class="item-img">
//           <img src="${item.imageUrl}">
//         </div>
//         <div class="produt-contant">
//         <h4 class="name">${item.title}</h4>
//         <span>${item.price}</span>
//         <p class="category">${item.category}</p>
//           <i class="fa-solid fa-heart favorite"></i>
//           <button class="btn bg-primary text-light ms-2 addcart" onClick="addToCart(${item.id})">Add to Cart</button>
//         </div>
//       </div>
//     `;
//   });
//   allProduct.innerHTML = y.join("");

//   document.querySelectorAll(".addcart, .favorite").forEach((btn) => {
//     btn.addEventListener("click", function () {
//       chack(this);
//     });
//   });
// }
// drawItems();
// filterProducts();
// searchInput.addEventListener("input", filterProducts);
// select.addEventListener("change", filterProducts);

// function chack(button) {
//   if (!localStorage.getItem("firstName")) {
//     window.location = "login.html";
//   } else {
//     if (button.classList.contains("favorite")) {
//       let productCard = button.closest(".product-item");
//       let title = productCard.querySelector("h2").textContent;
//       let img = productCard.querySelector("img").src;
//       let category = productCard.querySelector("p").textContent;

//       let existingFavorites = JSON.parse(localStorage.getItem("favoriteItems")) || [];
//       let existingItem = existingFavorites.find((x) => x.title === title);

//       if (existingItem) {
//         // لو المنتج موجود بالفعل، احذفه (إلغاء المفضلة)
//         existingFavorites = existingFavorites.filter((x) => x.title !== title);
//         button.style.color = "black";
//       } else {
//         // أضف المنتج للمفضلة
//         existingFavorites.push({ imageUrl: img, title, category, id: Date.now() });
//         button.style.color = "red";
//       }

//       localStorage.setItem("favoriteItems", JSON.stringify(existingFavorites));
//     } else if (button.classList.contains("addcart")) {
//       button.setAttribute("style", "background-color: red !important");
//     }
//   }
// }


// // ///////////////////////////////////////////////////////// add to cart
// var badge = document.querySelector(".badge");
// let cartProductDiv = document.querySelector(".carts-products div");
// let addItem = JSON.parse(localStorage.getItem("productsItem")) || [];

// function addToCart(id) {
//   let choosenItem = product.find((item) => item.id === id);
//   let existingItem = addItem.find((x) => x.id === id);

//   if (existingItem) {
//     existingItem.quantity += 1;
//     document.getElementById(`qty-${id}`).textContent = existingItem.quantity;
//   } else {
//     choosenItem.quantity = 1;
//     addItem.push(choosenItem);
//     cartProductDiv.innerHTML += `
//       <div class="cart-item" id="cart-item-${choosenItem.id}">
//         <h5>${choosenItem.title}</h5>
//         <p>${choosenItem.price}</p>
//         <div class="quantity">
//           <button onclick="decreaseQuantity(${choosenItem.id}, event)">-</button>
//           <span id="qty-${choosenItem.id}">${choosenItem.quantity}</span>
//           <button onclick="increaseQuantity(${choosenItem.id}, event)">+</button>
//         </div>
//       </div>
//     `;
//   }

//   updateBadge();
//   localStorage.setItem("productsItem", JSON.stringify(addItem));
// }

// function increaseQuantity(id, event) {
//   event.stopPropagation();
//   let item = addItem.find((x) => x.id === id);
//   if (item) {
//     item.quantity++;
//     document.getElementById(`qty-${id}`).textContent = item.quantity;
//     updateBadge();
//     localStorage.setItem("productsItem", JSON.stringify(addItem));
//   }
// }

// function decreaseQuantity(id, event) {
//   event.stopPropagation();
//   let item = addItem.find((x) => x.id === id);
//   if (item) {
//     if (item.quantity > 1) {
//       item.quantity--;
//       document.getElementById(`qty-${id}`).textContent = item.quantity;
//     } else {
//       addItem = addItem.filter((x) => x.id !== id);
//       document.getElementById(`cart-item-${id}`).remove();
//     }
//     updateBadge();
//     localStorage.setItem("productsItem", JSON.stringify(addItem));
//   }
// }

// function updateBadge() {
//   let total = addItem.reduce((sum, item) => sum + item.quantity, 0);
//   badge.textContent = total;
// }

// window.addEventListener("load", () => {
//   if (addItem.length > 0) {
//     addItem.forEach((item) => {
//       cartProductDiv.innerHTML += `
//         <div class="cart-item" id="cart-item-${item.id}">
//           <h5>${item.title}</h5>
//           <p>${item.price}</p>
//           <div class="quantity">
//             <button onclick="decreaseQuantity(${item.id}, event)">-</button>
//             <span id="qty-${item.id}">${item.quantity}</span>
//             <button onclick="increaseQuantity(${item.id}, event)">+</button>
//           </div>
//         </div>
//       `;
//     });
//     updateBadge();
//   }
// });
// // ////////////////////////////////////////////////////////

// let shoppingCartIcon = document.querySelector(".shopping-cart");
// let cartsProducts = document.querySelector(".carts-products");
// shoppingCartIcon.addEventListener("click", opencart);

// function opencart() {
//   if (cartProductDiv.innerHTML != "") {
//     if (cartsProducts.style.display == "block") {
//       cartsProducts.style.display = "none";
//     } else {
//       cartsProducts.style.display = "block";
//     }
//   }
// }



// ===================== USER INFO & LOGOUT =====================
var userInfo = document.querySelector("#user_info");
var userData = document.querySelector("#user");
var links = document.querySelector("#links");
var badge = document.querySelector(".badge");
var cartProductDiv = document.querySelector(".carts-products div");

if (localStorage.getItem("firstName")) {
  if (links) links.remove();
  if (userInfo) userInfo.style.display = "flex";
  if (userData) userData.innerHTML = localStorage.getItem("firstName");
}

var logOutBtn = document.querySelector("#logout");
if (logOutBtn) {
  logOutBtn.addEventListener("click", function () {
    localStorage.clear();
    setTimeout(() => {
      window.location = "login.html";
    }, 1500);
  });
}

// ===================== SEARCH ELEMENTS =====================
const select = document.getElementById("select");
const searchInput = document.getElementById("search");

// ===================== PRODUCTS DATA (9 items as original) =====================
var product = [
  {
    imageUrl:
      "images/O1CN01xGUHdo1eLBKsajMX2__2216788763854-0-cib.webp",
    id: 1,
    title: "Golden Plant",
    price: "price: $40",
    category: "category: Indoor Plants",
  },
  {
    imageUrl: "images/a900f367ee713e3eb39c741f0ef09fa4.jpg",
    id: 2,
    title: "Silver Leaf Plant",
    price: "price: $25",
    category: "category: Decorative Plants",
  },
  {
    imageUrl: "images/20867c7686f3f47053ea1d8bde1e6f1e.jpg",
    id: 3,
    title: "Golden Bloom",
    price: "price: $35",
    category: "category: Flowering Plants",
  },
  {
    imageUrl: "images/0efcdcb632888977882827a554526287.jpg",
    id: 4,
    title: "Green Glow Plant",
    price: "price: $50",
    category: "category: Indoor Plants",
  },
  {
    imageUrl: "images/dc5ebdb983b7a396598d0157b2bb0df6.jpg",
    id: 5,
    title: "Spider Lily Plant",
    price: "price: $60",
    category: "category: Decorative Plants",
  },
  {
     imageUrl: "images/bbdfa70f8f3230af15d52166dd80e6b0.jpg",
    id: 6,
    title: "Silver Leaf Plant",
    price: "price: $30",
    category: "category: Small Plants",
  },
  {
    imageUrl:"images/ae64bd8f5bf84c455252293b4d6b5cbb.jpg",
    id: 7,
    title: "Lucky Bamboo",
    price: "price: $70",
    category: "category: Indoor Plants",
  },
  {
    imageUrl:"images/dbc020c2686f14f38ff383b39a1cdc58.jpg",
    id: 8,
    title: "Heartleaf Plant",
    price: "price: $50",
    category: "category: Decorative Plants",
  },
  {
    imageUrl:"images/6922f6920fd159321e1612ecb14993f5.jpg",
    id: 9,
    title: "Golden Shine Plant",
    price: "price: $35",
    category: "category: Table Plants",
  },
];

// ===================== LOAD localStorage =====================
let addItem = JSON.parse(localStorage.getItem("productsItem")) || [];
let favoriteItems = JSON.parse(localStorage.getItem("favoriteItems")) || [];

// ===================== DRAW PRODUCTS (main page) =====================
var allProduct = document.querySelector(".product");

function drawItems() {
  if (!allProduct) return;
  let y = product.map((item) => {
    const isFav = favoriteItems.some((f) => f.id === item.id);
    const inCart = addItem.some((c) => c.id === item.id);

    return `
      <div class="product-item" data-id="${item.id}">
        <div class="item-img">
          <img src="${item.imageUrl}">
        </div>
        <div class="produt-contant">
          <h3 class="name">${item.title}</h3>
          <span>${item.price}</span>
          <p class="category">${item.category}</p>
<i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart favorite" data-id="${item.id}" style="color: green;"></i>
<button class="btn border-success text-success ms-2 addcart" data-id="${item.id}" ${inCart ? 'style="background-color: green !important; color: white !important;"' : ''}>
  ${inCart ? "Remove from Cart" : "Add to Cart"}
</button>
        </div>
      </div>
    `;
  });
  allProduct.innerHTML = y.join("");

  // attach listeners AFTER DOM elements are created
  document.querySelectorAll(".favorite").forEach((icon) => {
    icon.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleFavorite(+this.dataset.id, this);
    });
  });

  document.querySelectorAll(".addcart").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      addToCart(+this.dataset.id);
    });
  });
}

// ===================== FILTER PRODUCTS (search) =====================
function filterProducts() {
  const productsDOM = document.querySelectorAll(".product-item");
  const searchType = (select && select.value ? select.value : "").toLowerCase();
  const searchValue = (searchInput && searchInput.value ? searchInput.value : "").toLowerCase().trim();

  productsDOM.forEach((item) => {
    const nameEl = item.querySelector(".name");
    const catEl = item.querySelector(".category");
    const name = nameEl ? nameEl.textContent.toLowerCase() : "";
    const categoryText = catEl ? catEl.textContent.toLowerCase() : "";
    const category = categoryText.replace("category:", "").trim();

    let match = false;
    if (searchType.includes("product")) {
      match = name.includes(searchValue);
    } else if (searchType.includes("category")) {
      match = category.includes(searchValue);
    }

    item.style.display = match || searchValue === "" ? "block" : "none";
  });
}

if (searchInput) searchInput.addEventListener("input", filterProducts);
if (select) select.addEventListener("change", filterProducts);

// ===================== FAVORITE TOGGLE =====================
// function toggleFavorite(id, iconElement) {
//   if (!localStorage.getItem("firstName")) {
//     window.location = "login.html";
//     return;
//   }

//   const existing = favoriteItems.find((f) => f.id === id);
//   if (existing) {
//     favoriteItems = favoriteItems.filter((f) => f.id !== id);
//     if (iconElement) iconElement.style.color = "black";
//   } else {
//     const prod = product.find((p) => p.id === id);
//     if (prod) {
//       favoriteItems.push({ id: prod.id, title: prod.title, imageUrl: prod.imageUrl, category: prod.category });
//       if (iconElement) iconElement.style.color = "green";
//     }
//   }
//   localStorage.setItem("favoriteItems", JSON.stringify(favoriteItems));
// }
function toggleFavorite(id, iconElement) {
  if (!localStorage.getItem("firstName")) {
    window.location = "login.html";
    return;
  }

  const existing = favoriteItems.find((f) => f.id === id);
  if (existing) {
    favoriteItems = favoriteItems.filter((f) => f.id !== id);
    if (iconElement) {
      iconElement.classList.remove("fa-solid");
      iconElement.classList.add("fa-regular");
      iconElement.style.color = "green";
    }
  } else {
    const prod = product.find((p) => p.id === id);
    if (prod) {
      favoriteItems.push({
        id: prod.id,
        title: prod.title,
        imageUrl: prod.imageUrl,
        category: prod.category,
      });
      if (iconElement) {
        iconElement.classList.remove("fa-regular");
        iconElement.classList.add("fa-solid");
        iconElement.style.color = "green";
      }
    }
  }
  localStorage.setItem("favoriteItems", JSON.stringify(favoriteItems));
}

// ===================== ADD TO CART =====================
function addToCart(id) {
  if (!localStorage.getItem("firstName")) {
    window.location = "login.html";
    return;
  }

  const choosenItem = product.find((p) => p.id === id);
  if (!choosenItem) return;

  let existingItem = addItem.find((x) => x.id === id);
  const mainBtn = document.querySelector(`.product-item[data-id="${id}"] .addcart`);

  if (existingItem) {
    // المنتج موجود → نحذفه من السلة ونرجّع الزرار
    addItem = addItem.filter((x) => x.id !== id);
    if (mainBtn) {
      mainBtn.textContent = "Add to Cart";
      mainBtn.style.backgroundColor = "";
       mainBtn.style.color = "green"; // ✅ يرجّع لون النص للأخضر
    }
  } else {
    // المنتج مش موجود → نضيفه للسلة
    const toAdd = { ...choosenItem, quantity: 1 };
    addItem.push(toAdd);
    if (mainBtn) {
      mainBtn.textContent = "Remove from Cart";
mainBtn.setAttribute("style", "background-color: green !important; color: white !important;");
    }
  }

  localStorage.setItem("productsItem", JSON.stringify(addItem));
  updateBadge();
  renderCartDropdown();
}

// ===================== CART DROPDOWN RENDER =====================
function renderCartDropdown() {
  if (!cartProductDiv) cartProductDiv = document.querySelector(".carts-products div");
  if (!cartProductDiv) return;

  if (addItem.length === 0) {
    cartProductDiv.innerHTML = ""; // keep empty as original
    return;
  }

  cartProductDiv.innerHTML = addItem
    .map((it) => {
      return `
      <div class="cart-item" id="cart-item-${it.id}">
        <h3>${it.title}</h3>
        <p>${it.price}</p>
        <div class="quantity">
          <button onclick="decreaseQuantity(${it.id}, event)">-</button>
          <span id="qty-${it.id}">${it.quantity || 1}</span>
          <button onclick="increaseQuantity(${it.id}, event)">+</button>
        </div>
      </div>
    `;
    })
    .join("");
}

// ===================== QUANTITY HELPERS =====================
function increaseQuantity(id, event) {
  if (event) event.stopPropagation();
  const item = addItem.find((x) => x.id === id);
  if (item) {
    item.quantity = (item.quantity || 1) + 1;
    const el = document.getElementById(`qty-${id}`);
    if (el) el.textContent = item.quantity;
    localStorage.setItem("productsItem", JSON.stringify(addItem));
    updateBadge();
    renderCartDropdown();
  }
}

function decreaseQuantity(id, event) {
  if (event) event.stopPropagation();
  const item = addItem.find((x) => x.id === id);
  if (!item) return;
  if ((item.quantity || 1) > 1) {
    item.quantity = item.quantity - 1;
    const el = document.getElementById(`qty-${id}`);
    if (el) el.textContent = item.quantity;
  } else {
    addItem = addItem.filter((x) => x.id !== id);
    const el = document.getElementById(`cart-item-${id}`);
    if (el) el.remove();
    // reset main button
    const mainBtn = document.querySelector(`.product-item[data-id="${id}"] .addcart`);
    if (mainBtn) {
      mainBtn.textContent = "Add to Cart";
      mainBtn.style.backgroundColor = "";
    }
  }
  localStorage.setItem("productsItem", JSON.stringify(addItem));
  updateBadge();
  renderCartDropdown();
}

// ===================== BADGE UPDATE =====================
function updateBadge() {
  if (!badge) badge = document.querySelector(".badge");
  if (!badge) return;
  const total = addItem.reduce((sum, it) => sum + (it.quantity || 1), 0);
  badge.textContent = total;
}

// ===================== CART ICON TOGGLE =====================
let shoppingCartIcon = document.querySelector(".shopping-cart");
let cartsProducts = document.querySelector(".carts-products");
if (shoppingCartIcon) {
  shoppingCartIcon.addEventListener("click", () => {
    if (!cartsProducts) return;
    if (cartProductDiv && cartProductDiv.innerHTML !== "") {
      cartsProducts.style.display = cartsProducts.style.display === "block" ? "none" : "block";
    }
  });
}

// ===================== INITIALIZE ON LOAD =====================
window.addEventListener("load", () => {
  drawItems();
  renderCartDropdown();
  updateBadge();

  // make sure favorites hearts are red for saved favorites
//   favoriteItems.forEach((f) => {
//     const heart = document.querySelector(`.product-item[data-id="${f.id}"] .favorite`);
//     if (heart) heart.style.color = "red";
//   });
// make sure favorites hearts are green for saved favorites
favoriteItems.forEach((f) => {
  const heart = document.querySelector(`.product-item[data-id="${f.id}"] .favorite`);
  if (heart) {
    heart.classList.remove("fa-regular");
    heart.classList.add("fa-solid");
    heart.style.color = "green";
  }
});

});


