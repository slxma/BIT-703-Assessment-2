// validate shipping form and build checkout
function proceedToPayment(e){
  e.preventDefault();
  const form=e.target;
  if(!form.checkValidity()){ form.reportValidity(); return false; }
  const cart=getCart();
  if(!cart.length){ alert("Your cart is empty."); window.location="cart.html"; return false; }
  const subtotal=cart.reduce((sum,i)=>sum+i.price*i.qty,0);
  const taxes=13;
  const shippingOption=form.querySelector("input[name='shippingOption']:checked").value;
  let shippingCost; if(shippingOption==="express"){ shippingCost=20; }
  else { shippingCost=subtotal>=FREE_SHIPPING_THRESHOLD?0:20; }
  const checkout={ subtotal, shippingCost, taxes, total: subtotal+shippingCost+taxes, itemCount: cart.reduce((n,i)=>n+i.qty,0) };
  localStorage.setItem("checkout", JSON.stringify(checkout));
  window.location="payment.html"; return false;
}
