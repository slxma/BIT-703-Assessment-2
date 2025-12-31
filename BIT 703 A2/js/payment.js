// populates payment & confirmation totals
function initPaymentAndConfirmation(){
  const raw=localStorage.getItem("checkout"); if(!raw) return; let checkout; try{ checkout=JSON.parse(raw);}catch{ return; }
  const fmt=n=> typeof n==="number"?`$${Math.round(n)}`:n;
  const sp=document.getElementById("subtotalP"); const shipP=document.getElementById("shippingLabelP"); const tp=document.getElementById("taxesP"); const totP=document.getElementById("totalP");
  if(sp) sp.textContent=fmt(checkout.subtotal);
  if(shipP) shipP.textContent=checkout.shippingCost===0?"FREE":fmt(checkout.shippingCost);
  if(tp) tp.textContent=fmt(checkout.taxes);
  if(totP) totP.textContent=fmt(checkout.total);
  const sc=document.getElementById("subtotalC"); const shipC=document.getElementById("shippingLabelC"); const tc=document.getElementById("taxesC"); const totC=document.getElementById("totalC");
  if(sc) sc.textContent=fmt(checkout.subtotal);
  if(shipC) shipC.textContent=checkout.shippingCost===0?"FREE":fmt(checkout.shippingCost);
  if(tc) tc.textContent=fmt(checkout.taxes);
  if(totC) totC.textContent=fmt(checkout.total);
}

function renderPaymentItems(){
  const container=document.getElementById("paymentItems");
  if(!container) return;
  const cart=getCart();
  if(!cart || !cart.length){
    container.innerHTML = '<small class="text-muted">No items to display.</small>';
    return;
  }
  container.innerHTML = cart.map(i=>
    `<div class="d-flex mb-3">
      <img src="${i.img||'img/Screenshot%202025-12-20%20162440.png'}" class="card me-3" alt="${i.title}" style="width:80px;height:80px;object-fit:cover;">
      <div>
        <div class="fw-bold">${i.title}</div>
        <div class="text-muted">${currency(i.price)}</div>
      </div>
    </div>`
  ).join("");
}

function initPaymentMethodToggle(){
  const radios=document.querySelectorAll("input[name='paymentMethod']");
  const cardFields=document.getElementById("cardFields");
  const update=()=>{
    const sel=document.querySelector("input[name='paymentMethod']:checked");
    if(!sel||!cardFields) return;
    cardFields.style.display = sel.value === "card" ? "block" : "none";
  };
  radios.forEach(r=> r.addEventListener("change", update));
  update();
}

function initVoucherToggle(){
  const toggle=document.getElementById("voucherToggle");
  const collapse=document.getElementById("voucherCollapse");
  if(!toggle || !collapse) return;
  const arrow=toggle.querySelector("span.ms-2");
  const setState=(open)=>{
    collapse.style.display = open ? "block" : "none";
    toggle.setAttribute("aria-expanded", open?"true":"false");
    if(arrow) arrow.textContent = open ? "▴" : "▾";
  };
  toggle.addEventListener("click", ()=>{
    const open = collapse.style.display !== "block";
    setState(open);
  });
  setState(false);

  const applyBtn=document.getElementById("applyVoucher");
  if(applyBtn){
    applyBtn.addEventListener("click", ()=>{
      const code=document.getElementById("voucherCode").value.trim();
      if(!code){ alert("Please enter a voucher code."); return; }
      alert("Voucher applied (visual only).");
    });
  }
}

document.addEventListener("DOMContentLoaded", ()=>{
  initPaymentAndConfirmation();
  renderPaymentItems();
  initPaymentMethodToggle();
  initVoucherToggle();
});
