let cart = JSON.parse(localStorage.getItem("cart")) || [];

let checkoutItems = document.getElementById("checkout-items");
let checkoutTotal = document.getElementById("checkout-total");

let total = 0;

if (checkoutItems) {

cart.forEach(item => {

total += Number(item.price);

checkoutItems.innerHTML += `
<div class="border p-2 mb-2">
<h6>${item.name}</h6>
<p>$${item.price}</p>
</div>
`;

});

checkoutTotal.innerText = total;

}

// FORM SUBMIT (PLACE ORDER)
document.getElementById("checkout-form").addEventListener("submit", function(e){

e.preventDefault();

if(cart.length === 0){
alert("Your cart is empty!");
return;
}

alert("Order placed successfully!");

localStorage.removeItem("cart");

window.location.href = "index.html";

});