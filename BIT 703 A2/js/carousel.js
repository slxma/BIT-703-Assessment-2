// Carousel functionality for featured items
function initCarousel(){
  const track = document.getElementById("featuredCarousel");
  if (!track) return;
  const items = track.querySelectorAll('.carousel-card');
  if(!items.length) return;
  let index = 0;
  const goTo = (i)=>{
    index = Math.max(0, Math.min(i, items.length-1));
    const x = items[index].offsetLeft || 0;
    track.scrollTo({ left: x, behavior: 'smooth' });
  };
  goTo(0);
  document.getElementById("prevSlide")?.addEventListener("click", ()=>{ goTo(index-1); });
  document.getElementById("nextSlide")?.addEventListener("click", ()=>{ goTo(index+1); });
  setInterval(()=>{ goTo((index+1)%items.length); }, 5000);
}

document.addEventListener("DOMContentLoaded", initCarousel);
