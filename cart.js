let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.addEventListener("click", function(e){

if(e.target.closest(".add-cart")){

const btn = e.target.closest(".add-cart");

const product = {
name: btn.dataset.name,
price: btn.dataset.price
};

cart.push(product);

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to Cart");

}
});

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

if(cartItems){

let total = 0;

cart.forEach((item,index)=>{

total += Number(item.price);

cartItems.innerHTML += `
<div class="card p-3 mb-2">
<h5>${item.name}</h5>
<p>$${item.price}</p>
<button onclick="removeItem(${index})" class="btn btn-danger">Remove</button>
</div>
`;

});

cartTotal.innerText = total;

}

function removeItem(index){

cart.splice(index,1);
localStorage.setItem("cart", JSON.stringify(cart));
location.reload();

}