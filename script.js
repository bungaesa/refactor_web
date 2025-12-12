const API_URL = "https://server.rentalmobilosborn.com/api/v1/car-models/public";

const cardContainer = document.querySelector(".card-container");
const tableBody = document.getElementById("table-body");



function getData() {
    axios.get(API_URL)
    .then((response) => {
        let no = 1;
        const data = response.data.data;
        data.forEach (m => {
            m.cars.forEach (car => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
            <td>${no++}</td>
            <td>${car.model} ${car.CarBrands.brand}</td>
            <td>Rp ${car.pricePerDay.toLocaleString()}/days</td>
            <td>
            <button class="btn-sewa">Sewa</button>
            </td>`;
            tableBody.appendChild(tr);

            const button = tr.querySelector('.btn-sewa');
            button.addEventListener('click', () => {
                const yakin = confirm(`Apakah Anda yakin ingin menyewa ${car.model} dengan harga Rp ${car.pricePerDay.toLocaleString()} ?`);
                if (yakin) {
                    alert("Pemesanan Berhasil!");
                } else {
                    alert("Dibatalkan");
                }
            });
            
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <h3 class="card-title">${car.model}</h3>
                <p class="card-content">${car.CarBrands.brand}</p>
                <img src="https://image.rentalmobilosborn.com/${car.image}" width="40%"><br>
                ${car.pricePerDay.toLocaleString()}/days
                <br><br>
                <a href="/detail/${car.CarBrands.brand.toLowerCase()}-${car.model.toLowerCase().replace(/\s+/g, '-')}">
                <button class="btn-card">Detail</button></a>` ;
            cardContainer.appendChild(card);
            });

            
        });


    })
    .catch((error) => {
        
    });
}
getData();






