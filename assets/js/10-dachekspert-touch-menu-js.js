(function(){
  const coarse = (window.matchMedia && window.matchMedia('(pointer:coarse)').matches) ||
                 ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  if (!coarse) return;
  document.addEventListener('touchstart', function(e){
    if (e.target.closest('#mainMenu,#driverMenu,#customMenu,#setMenu,.ov')) {
      /* Native click handlers remain responsible for menu actions. */
    }
  }, {passive:true});
  document.addEventListener('click', function(e){
    const b = e.target.closest('#mainMenu button,#driverMenu button,#customMenu button,#setMenu button,.ov button');
    if (b) {
      b.classList.add('touch-pressed');
      setTimeout(function(){ b.classList.remove('touch-pressed'); }, 130);
    }
  }, true);
})();
