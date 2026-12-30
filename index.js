import { menuArray } from "./data.js";

const menuHtml = menuArray
  .map((item) => {
    return `
        <div class="menu-item">
            <div class="menu-emoji">${item.emoji}</div>
            <div class="menu-info">
                <h2>${item.name}</h2>
                <p>${item.ingredients}</p>
                <p>$${item.price}</p>
                <button class="add-btn" data-id="${item.id}">+</button>
            </div>
        </div>
    `;
  })
  .join("");

document.querySelector(".main").innerHTML = menuHtml;
