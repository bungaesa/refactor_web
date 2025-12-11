const API_URL = "https://server.rentalmobilosborn.com/api/v1/car-models/public";

const cardContainer = document.querySelector("card-container");
const tableBody = document.getElementById("table-body");



const tr = document.createElement("tr");
tr.innerHTML = `
    <td>${no++}</td>
    <td>${name}</td>
    <td>${price}/days</td>
    <td>
    <button class="btn-card" onclick="sewaMobil('${name}', ${price})">Sewa</button>
    </td>`;
tableBody.appendChild(tr);

const card = document.createElement("div");
card.className = "card";
card.innerHTML = `
    <h3 class="card-title">${name}</h3>
    <p class="card-content">${car.brand || "Brand"}</p>
    <img src="${img}" width="40%"><br>
    ${price}/days
    <br><br>
    <button class="btn-card" onclick="sewaMobil('${name}', ${price})">Pesan Sekarang</button>`;
cardContainer.appendChild(card);