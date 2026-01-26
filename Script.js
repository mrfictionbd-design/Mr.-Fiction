let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({name, price});
  total += price;
  document.getElementById("cart-count").innerText = cart.length;
  renderCart();
}

function renderCart() {
  let container = document.getElementById("cart-items");
  container.innerHTML = "";
  cart.forEach(item => {
    container.innerHTML += `<p>${item.name} - ৳${item.price}</p>`;
  });
  document.getElementById("cart-total").innerText = total;
}

function openCart() {
  document.getElementById("cart").classList.add("open");
}

function closeCart() {
  document.getElementById("cart").classList.remove("open");
}

function checkout() {
  let message = "Order Details:%0A";
  cart.forEach(item => {
    message += item.name + " - ৳" + item.price + "%0A";
  });
  message += "Total: ৳" + total;
  window.open("https://wa.me/880YOURNUMBER?text=" + message);
}

function scrollToShop() {
  document.getElementById("shop").scrollIntoView({behavior:"smooth"});
}