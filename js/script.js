function total() {
  let unitPrices = document.getElementsByClassName("unit-price");
  let quantities = document.getElementsByClassName("quantity");
  let totalPrice = 0;

  for (let i = 0; i < unitPrices.length; i++) {
    let price = parseFloat(unitPrices[i].textContent.replace("$", ""));
    let qty = parseInt(quantities[i].textContent);
    totalPrice += price * qty;
  }
  document.querySelector(".total").textContent = totalPrice + " $";
}
let plusButtons = document.getElementsByClassName("fa-plus-circle");
for (let btn of plusButtons) {
  btn.addEventListener("click", function () {
    let quantitySpan = this.nextElementSibling;
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    total();
  });
}
let minusButtons = document.getElementsByClassName("fa-minus-circle");
for (let btn of minusButtons) {
  btn.addEventListener("click", function () {
    let quantitySpan = this.previousElementSibling;
    let currentQty = parseInt(quantitySpan.textContent);
    if (currentQty > 0) {
      quantitySpan.textContent = currentQty - 1;
      total();
    }
  });
}
let trashButtons = document.getElementsByClassName("fa-trash-alt");
for (let btn of trashButtons) {
  btn.addEventListener("click", function () {
    let card = this.closest(".card-body");
    card.remove();
    total(); 
  });
}
let heartButtons = document.getElementsByClassName("fa-heart");
for (let btn of heartButtons) {
  btn.addEventListener("click", function () {
    if (this.style.color === "red") {
      this.style.color = "black";
    } else {
      this.style.color = "red";
    }
  });
}