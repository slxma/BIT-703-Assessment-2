const FREE_SHIPPING_THRESHOLD = 600;

function getCart(){
  try { return JSON.parse(localStorage.getItem("cart")||"[]"); } catch { return []; }
}
function saveCart(cart){ localStorage.setItem("cart", JSON.stringify(cart)); }
function currency(n){ return typeof n === "number" ? `$${Math.round(n)}` : n; }

// Floating Scroll-to-Top Button
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("toTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) btn.classList.add("show"); else btn.classList.remove("show");
  });
  btn.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
});
