const foods = [
  {
    name: "Chicken Rice",
    price: 120,
    image: "images (1).jpeg",
    desc: "Delicious chicken fried rice with vegetables"
  },

  {
    name: "Veg Puff",
    price: 20,
    image: "maxresdefault.jpg",
    desc: "Crispy and tasty vegetable puff"
  },

  {
    name: "Egg Puff",
    price: 30,
    image: "kerala egg puffs recipe 500x500.jpg",
    desc: "Golden crispy egg puff"
  },

  {
    name: "Water Bottle",
    price: 20,
    image: "images.jpeg",
    desc: "Fresh drinking water"
  },

  {
    name: "Parotta",
    price: 40,
    image: "kerala-parotta.jpg",
    desc: "Soft and flaky South Indian parotta"
  },

  {
    name: "Pongal",
    price: 60,
    image: "ven-pongal-3.jpg",
    desc: "Hot and delicious South Indian pongal"
  },

  {
    name: "Veg Rice",
    price: 90,
    image: "veg-fried-rice.jpg",
    desc: "Fresh vegetable fried rice"
  }
];

let cart = [];

const grid = document.getElementById("menuGrid");

grid.innerHTML = foods.map((food, index) => `
  <article class="food-card">

    <img
      class="food-img"
      src="${food.image}"
      alt="${food.name}"
      onerror="this.style.display='none'"
    >

    <h3>${food.name}</h3>

    <p class="desc">${food.desc}</p>

    <div class="price">₹${food.price}</div>

    <button
      class="add"
      onclick="addToCart(${index})"
    >
      + Add to Cart
    </button>

  </article>
`).join("");


function addToCart(index) {

  cart.push(foods[index]);

  renderCart();

}


function removeItem(index) {

  cart.splice(index, 1);

  renderCart();

}


function renderCart() {

  document.getElementById("cartCount").textContent =
    cart.length;

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  document.getElementById("total").textContent =
    total;

  const box =
    document.getElementById("cartItems");


  if (cart.length === 0) {

    box.innerHTML = `
      <p class="empty">
        Your cart is empty 😋
      </p>
    `;

    return;
  }


  box.innerHTML = cart.map((item, index) => `

    <div class="cart-row">

      <span>
        ${item.name}
      </span>

      <span>
        ₹${item.price}

        <button
          class="remove"
          onclick="removeItem(${index})"
        >
          ✕
        </button>

      </span>

    </div>

  `).join("");

}


function goToPayment() {

  if (cart.length === 0) {

    alert(
      "Please add at least one food item first!"
    );

    return;
  }


  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );


  localStorage.setItem(
    "alphaFoodlineTotal",
    total
  );


  window.location.href =
    "payment.html";

}


function scrollToCart() {

  document
    .getElementById("cart")
    .scrollIntoView({
      behavior: "smooth"
    });

}
