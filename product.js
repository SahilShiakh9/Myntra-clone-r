const PRODUCTS = [

{
    id: 1,
    name: "Roadster Shirt",
    price: 999,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400"
},

{
    id: 2,
    name: "Nike Shoes",
    price: 2499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
},

{
    id: 3,
    name: "HRX Jacket",
    price: 1499,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
}

];

const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));

console.log(id);

const product = PRODUCTS.find(p => p.id === id);

console.log(product);

document.getElementById("productName").innerText =
product.name;

document.getElementById("productPrice").innerText =
"₹" + product.price;

document.getElementById("productImage").src =
product.image;