/* Lightweight seasonal decoration shared by the website and WebView apps. */
(function(){
  'use strict';
  if(window.__stapWinterDecorLoaded)return;
  window.__stapWinterDecorLoaded=true;
  function mount(){
    if(!document.body||document.querySelector('.stap-winter-layer'))return;
    var layer=document.createElement('div');
    layer.className='stap-winter-layer';
    layer.setAttribute('aria-hidden','true');
    var count=window.matchMedia&&window.matchMedia('(max-width: 600px)').matches?9:13;
    for(var i=0;i<count;i++){
      var flake=document.createElement('span');
      flake.className='stap-winter-flake';
      flake.textContent=i%4===0?'✧':'❄';
      var x=Math.round((i*37+11)%100);
      flake.style.setProperty('--x',x+'vw');
      flake.style.setProperty('--size',(9+(i%4)*3)+'px');
      flake.style.setProperty('--duration',(15+(i%6)*3)+'s');
      flake.style.setProperty('--delay',(-1*(i*2.7))+'s');
      flake.style.setProperty('--drift',((i%2?1:-1)*(12+(i%5)*7))+'px');
      flake.style.setProperty('--opacity',(0.28+(i%4)*0.12).toFixed(2));
      flake.style.setProperty('--rest-y',((i*13)%88)+'vh');
      layer.appendChild(flake);
    }
    var corner=document.createElement('div');
    corner.className='stap-winter-corner';
    corner.setAttribute('aria-hidden','true');
    corner.innerHTML='<span class="stap-winter-santa">🎅</span><span class="stap-winter-tree">🎄</span>';
    var star=document.createElement('span');
    star.className='stap-winter-gold-star';
    star.setAttribute('aria-hidden','true');
    star.textContent='✦';
    document.body.appendChild(layer);
    document.body.appendChild(corner);
    document.body.appendChild(star);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
