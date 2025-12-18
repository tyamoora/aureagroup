
// Simple JS: carousel for preview and tab switching for bakery page
document.addEventListener('DOMContentLoaded',function(){
  // preview carousel
  const track = document.querySelector('.preview-carousel .carousel-track');
  if(track){
    let idx = 0;
    const slides = track.children;
    const prev = document.querySelector('.carousel-prev');
    const next = document.querySelector('.carousel-next');
    function show(i){
      const w = slides[0].offsetWidth + 18;
      track.style.transform = `translateX(${-i * w}px)`;
    }
    if(prev && next){
      prev.addEventListener('click',()=>{ idx = Math.max(0, idx-1); show(idx);});
      next.addEventListener('click',()=>{ idx = Math.min(slides.length-1, idx+1); show(idx);});
    }
  }

function openSidebar(){
  var sb = document.getElementById("sidebar");
  var ov = document.getElementById("overlay");
  if(sb) sb.classList.add("open");
  if(ov) ov.classList.add("show");
}
function closeSidebar(){
  var sb = document.getElementById("sidebar");
  var ov = document.getElementById("overlay");
  if(sb) sb.classList.remove("open");
  if(ov) ov.classList.remove("show");
}

  // bakery tabs
  const tabs = document.querySelectorAll('.category-tabs button');
  tabs.forEach(btn=>{
    btn.addEventListener('click',()=>{
      tabs.forEach(t=>t.setAttribute('aria-selected','false'));
      btn.setAttribute('aria-selected','true');
      const target = btn.dataset.target;
      document.querySelectorAll('[data-cat]').forEach(sec=>{
        sec.classList.toggle('hidden', sec.id !== target);
      });
      // scroll to top of menu area
      const menu = document.querySelector('.right-menu');
      if(menu) menu.scrollTop = 0;
    });
  });

});
