// manages cart page
function initCartSummary(){
  const subtotalElem=document.getElementById("subtotal");
  const shippingElem=document.getElementById("shippingLabel");
  const taxesElem=document.getElementById("taxes");
  const totalElem=document.getElementById("total");

  const subtotalS=document.getElementById("subtotalS");
  const shippingS=document.getElementById("shippingLabelS");
  const taxesS=document.getElementById("taxesS");
  const totalS=document.getElementById("totalS");

  if(!subtotalElem && !shippingElem && !taxesElem && !totalElem && !subtotalS && !shippingS && !taxesS && !totalS) return;

  const cart=getCart();
  let subtotal=cart.reduce((sum,i)=>sum+i.price*i.qty,0);
  let taxes=13;
  let shippingCost=subtotal>=FREE_SHIPPING_THRESHOLD?0:20;
  const shippingText=shippingCost===0?"FREE":`$${shippingCost}`;
  const total=subtotal+taxes+shippingCost;

  if(subtotalElem) subtotalElem.textContent=`$${Math.round(subtotal)}`;
  if(shippingElem) shippingElem.textContent=shippingText;
  if(taxesElem) taxesElem.textContent=`$${taxes}`;
  if(totalElem) totalElem.textContent=`$${Math.round(total)}`;

  if(subtotalS) subtotalS.textContent=`$${Math.round(subtotal)}`;
  if(shippingS) shippingS.textContent=shippingText;
  if(taxesS) taxesS.textContent=`$${taxes}`;
  if(totalS) totalS.textContent=`$${Math.round(total)}`;
}

function renderCart(){
  const wrap=document.getElementById("cartItems");
  if(!wrap) return;
  const cart=getCart();
  wrap.innerHTML="";
  if(!cart.length){ wrap.innerHTML='<div class="py-4 text-muted">Your cart is empty.</div>'; }
  else {
    cart.forEach(item=>{
      const row=document.createElement("div");
      row.className="cart-item d-flex align-items-start py-3 border-bottom";
      row.innerHTML=`
        <img src="${item.img}" alt="" class="me-3">
        <div class="flex-grow-1">
          <div class="fw-bold">${item.title} ${item.model? '('+item.model+')':''}</div>
          <div class="muted small">Price</div>
          <div class="mt-2"><strong>$${item.price}</strong></div>
        </div>
        <div class="text-end" style="min-width:140px">
          <label class="small">Qty</label>
          <select class="form-select form-select-sm cart-qty" data-id="${item.id}">
            ${[1,2,3,4,5].map(n=>`<option value="${n}" ${n===item.qty?'selected':''}>${n} pcs</option>`).join('')}
          </select>
          <button class="btn btn-link text-danger p-0 mt-2 remove-item" data-id="${item.id}">Remove</button>
        </div>`;
      wrap.appendChild(row);
    });
  }
  wrap.querySelectorAll(".cart-qty").forEach(sel=>{
    sel.addEventListener("change",ev=>{
      const id=ev.target.getAttribute("data-id");
      const qty=parseInt(ev.target.value,10)||1; const cart=getCart();
      const item=cart.find(i=>i.id===id); if(item) item.qty=qty; saveCart(cart);
      initCartSummary();
    });
  });
  wrap.querySelectorAll(".remove-item").forEach(btn=>{
    btn.addEventListener("click",ev=>{
      const id=ev.target.getAttribute("data-id");
      let cart=getCart(); cart=cart.filter(i=>i.id!==id); saveCart(cart);
      renderCart(); initCartSummary();
    });
  });
  initCartSummary();
}

function proceedToShipping(){ window.location="shipping.html"; }

document.addEventListener("DOMContentLoaded", ()=>{ renderCart(); initCartSummary(); });
