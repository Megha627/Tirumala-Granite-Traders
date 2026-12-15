const graniteProducts = [
{name:"Absolute Black",image:"absolute-black.jpeg",category:"Black",description:"Absolute Black granite with a dark, consistent natural finish.",price:100},
{name:"Black Granite (Cats Eye)",image:"cats-eye-black.jpeg",category:"Black",description:"Black granite with distinctive natural Cats Eye patterns.",price:120},
{name:"Grey Granite",image:"grey-granite.jpeg",category:"Grey",description:"Grey granite with a fine natural stone texture.",price:110},
{name:"White Granite",image:"white-granite.jpeg",category:"White",description:"White granite with natural grey and burgundy details.",price:130},
{name:"Red Granite (Rajashree)",image:"red-rajashree.jpeg",category:"Red",description:"Red Rajashree granite with a warm natural finish.",price:125}
];
function renderCustomerProducts(){
 const grid=document.getElementById("catalogueGrid"); if(!grid)return;
 grid.innerHTML="";
 graniteProducts.forEach((p,i)=>{
  const card=document.createElement("article");card.className="product-card";
  const img=document.createElement("img");img.src="images/"+p.image;img.alt=p.name;
  const h=document.createElement("h3");h.textContent=p.name;
  const price=document.createElement("p");price.textContent="₹"+p.price+" / sq.ft";
  const btn=document.createElement("button");btn.textContent="View Details";btn.onclick=()=>showProductDetails(i);
  card.append(img,h,price,btn);grid.appendChild(card);
 });
}
function showProductDetails(i){
 const p=graniteProducts[i];if(!p)return;
 document.getElementById("modalTitle").textContent=p.name;
 document.getElementById("modalImage").src="images/"+p.image;
 document.getElementById("modalDescription").textContent=p.description;
 document.getElementById("modalPrice").textContent="₹"+p.price+" / sq.ft";
 document.getElementById("productModal").style.display="flex";
}
function closeProductDetails(){document.getElementById("productModal").style.display="none";}
document.addEventListener("DOMContentLoaded",renderCustomerProducts);
