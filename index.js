import { menuArray } from "./data.js";

const modal = document.querySelector(".payment-modal");
const orderDetails = document.querySelector(".your-order");
const menuHtml = menuArray
  .map((item) => {
    return `
        <div class="menu-item">
            <div class="menu-emoji">${item.emoji}</div>
            <div class="menu-info">
                <h2>${item.name}</h2>
                <p class="menu-item-ingredients">${item.ingredients}</p>
                <p>$${item.price}</p>
            </div>
                <button class="add-btn" data-id="${item.id}">+</button>
        </div>
    `;
  })
  .join("");

document.querySelector(".main").innerHTML = menuHtml;

const orderArray = [];

document.querySelector(".main").addEventListener("click", (e) => {
  if (e.target.classList.contains("add-btn")) {
    orderDetails.classList.remove("hidden");
    const buttonId = Number(e.target.dataset.id);
    const selectedItem = menuArray.find((item) => {
      return item.id === buttonId;
    });
    orderArray.push(selectedItem);
    console.log(orderArray);
    renderOrder(orderArray);
  }
});

const renderOrder = function (orderArr) {
  const order = orderArr
    .map((item, index) => {
      return `
      <div class="order-item">
        <p class="order-name">${item.name}</p>
        <button class="remove-btn" data-index="${index}">remove</button>
        <p class="order-price">$${item.price}</p>
      </div>
    `;
    })
    .join("");

  const totalPrice = orderArr.reduce((acc, item) => {
    return acc + item.price;
  }, 0);

  document.querySelector(".total-amount").textContent = `$${totalPrice}`;
  document.querySelector(".order-items").innerHTML = order;
};

document.querySelector(".order-items").addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-btn")) {
    const itemIndex = Number(e.target.dataset.index);
    orderArray.splice(itemIndex, 1);
    renderOrder(orderArray);
  }
});

document
  .querySelector(".complete-order-btn")
  .addEventListener("click", function () {
    modal.showModal();
  });

document.querySelector(".payment-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.querySelector('input[name="name"]').value;
  modal.close();
  orderDetails.classList.add("hidden");
  const message = `<p>Thanks, ${name}! Your order is on its way!</p>`;
  document.querySelector(".order-confirmation").innerHTML = message;
});
