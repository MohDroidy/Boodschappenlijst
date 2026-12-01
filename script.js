const productPrice = document.getElementsByClassName("productPrice");
const productQuantity = document.getElementsByClassName("productQuantity");
const productTotalCost = document.getElementsByClassName("productTotalCost");
const totalCost = document.getElementsByClassName("totalCost");

console.log(productPrice);
console.log(productQuantity);
console.log(productTotalCost);
console.log(totalCost);

const table = document.getElementById('table');

function bericht_en_berekenen() {

    console.log('Aantal producten is gewijzigd');

    // Reset Totaal in html table.
    totalCost[0].innerHTML = 0;

    // Processing the subtotals and total.
    for (let i = 0; i < productPrice.length; i++) {

        productTotalCost[i].innerHTML = (Number(productPrice[i].innerText) * Number(productQuantity[i].querySelector('input').value)).toFixed(2);

        totalCost[0].innerHTML = (Number(totalCost[0].innerHTML) + Number(productTotalCost[i].innerText)).toFixed(2);
    }
}

table.addEventListener("change", bericht_en_berekenen);