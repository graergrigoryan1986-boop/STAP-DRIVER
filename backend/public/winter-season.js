/* Seasonal decoration with automatic return to the standard theme.
   Expiry: 2027-01-13 00:01:00 Asia/Yerevan (UTC+04:00). */
(function(){
  'use strict';
  if(window.__stapWinterDecorLoaded)return;
  window.__stapWinterDecorLoaded=true;
  var EXPIRES_AT=Date.UTC(2027,0,12,20,1,0);
  var expiryCheck=null;
  function removeWinter(){
    document.body&&document.body.classList.remove('stap-winter-active');
    document.querySelectorAll('.stap-winter-layer,.stap-winter-corner,.stap-winter-gold-star').forEach(function(node){node.remove();});
    if(expiryCheck!==null){window.clearInterval(expiryCheck);expiryCheck=null;}
    window.__stapWinterDecorExpired=true;
  }
  function isExpired(){return Date.now()>=EXPIRES_AT;}
  function mount(){
    if(isExpired()){removeWinter();return;}
    if(!document.body||document.querySelector('.stap-winter-layer'))return;
    document.body.classList.add('stap-winter-active');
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
    if(expiryCheck===null){
      expiryCheck=window.setInterval(function(){if(isExpired())removeWinter();},15000);
      document.addEventListener('visibilitychange',function(){if(!document.hidden&&isExpired())removeWinter();});
    }
  }
  if(isExpired()){removeWinter();return;}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
