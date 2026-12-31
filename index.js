import { menuArray } from "./data.js";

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
