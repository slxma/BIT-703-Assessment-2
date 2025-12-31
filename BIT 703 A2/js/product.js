// add selected product to cart 
function addToCart(e){
  e.preventDefault();
  const form=e.target; const model=form.querySelector("select[name='model']");
  if(!model.value){ alert("Please select a model."); return; }
  const title=document.querySelector("main h2")?.textContent?.trim()||"Product";
  const priceText=document.querySelector(".price")?.textContent||"$0";
  const price=parseFloat(priceText.replace(/[^0-9.]/g,""))||0;
  const img=document.querySelector("main img")?.getAttribute("src")||"img/Screenshot%202025-12-20%20162440.png";
  const cart=getCart(); const id=`${title}-${model.value}`;
  const existing=cart.find(i=>i.id===id);
  if(existing){ existing.qty+=1; } else { cart.push({id,title,model:model.value,price,qty:1,img}); }
  saveCart(cart);
  alert("Item added to cart!");
  window.location="cart.html";
}
