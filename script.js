const container = document.getElementById("productContainer");
const loader = document.getElementById("loader");

async function loadProducts(){
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();
  loader.style.display="none";

  data.slice(0,6).forEach(p=>{
    const div=document.createElement("div");
    div.className="card";
    div.innerHTML=`
      <img src="${p.image}">
      <h4>${p.title.slice(0,30)}...</h4>
      <p class="price">$${p.price}</p>
    `;
    container.appendChild(div);
  });
}

function scrollToProducts(){
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
}

function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("show");
}

loadProducts();
