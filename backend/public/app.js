
/* Driver accepted-order flow: one compact task per screen; no long-page scrolling. */
(function(){
 if(document.getElementById('stap-driver-order-step-style'))return;
 const style=document.createElement('style');style.id='stap-driver-order-step-style';
 style.textContent=`
 .driver-order-step-wizard{display:grid;gap:12px;margin:12px 0;padding:12px;border:1px solid rgba(201,164,95,.28);border-radius:16px;background:rgba(201,164,95,.045);min-width:0}
 .driver-order-step-progress{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:8px;border-bottom:1px solid rgba(201,164,95,.2)}
 .driver-order-step-title{font-size:13px;color:var(--gold,#d6b15c);letter-spacing:.03em}
 .driver-order-step-count{font-size:10px;opacity:.7;white-space:nowrap;font-weight:800}
 .driver-order-step-pages{min-width:0;min-height:90px}
 .driver-order-step-page[hidden]{display:none!important}
 .driver-order-step-page{display:grid;gap:12px;animation:driverPhasePageIn .18s ease-out}
 .driver-order-step-controls{display:flex;justify-content:space-between;gap:10px}
 .driver-order-step-controls button{min-height:42px;flex:1;margin:0;font-size:12px;padding:8px 10px}
 .driver-phase-card>.driver-phase-extra,.driver-phase-card>.driver-phase-phone,.driver-phase-card>.driver-live-route-map,.driver-phase-card>.driver-route-sequence,.driver-phase-card>.driver-phase-destination,.driver-phase-card>.driver-photo-step,.driver-phase-card>[data-start],.driver-phase-card>[data-finish],.driver-phase-card>[data-arrive],.driver-phase-card>.driver-inspection-confirmed{margin-top:0}
 @keyframes driverPhasePageIn{from{opacity:.55;transform:translateX(8px)}to{opacity:1;transform:translateX(0)}}
 `;
 document.head.appendChild(style);
})();


// Compact, horizontally swipeable driver order cards. Keep the rest of the dashboard untouched.
(function(){
 if(document.getElementById('stap-driver-swipe-orders-style'))return;
 const style=document.createElement('style');style.id='stap-driver-swipe-orders-style';
 style.textContent=`
 .driver-pending-compact{min-width:0}
 #openOrders.driver-open-orders-list{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:stretch!important;gap:12px!important;width:100%!important;max-width:100%!important;overflow-x:auto!important;overflow-y:hidden!important;scroll-snap-type:x mandatory!important;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;touch-action:pan-x!important;padding:4px 2px 14px!important;scrollbar-width:thin;direction:ltr!important}
 #openOrders.driver-open-orders-list>.driver-swipe-order{display:flex!important;flex:0 0 min(86vw,390px)!important;width:min(86vw,390px)!important;max-width:390px!important;min-width:0!important;flex-direction:column!important;gap:10px!important;scroll-snap-align:start;box-sizing:border-box;padding:14px!important;margin:0!important;overflow:hidden!important}
 #openOrders.driver-open-orders-list>.driver-swipe-order>*{max-width:100%}
 #openOrders.driver-open-orders-list:active{cursor:grabbing}
 .driver-swipe-top,.driver-swipe-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px}
 .driver-swipe-top{font-size:12px}
 .driver-swipe-time{font-weight:800;color:var(--gold,#d6b15c);text-align:right}
 .driver-swipe-time.urgent{color:#ff9d36}
 .driver-swipe-route{display:grid;gap:8px}
 .driver-swipe-route>div{display:flex;align-items:center;gap:9px;min-width:0}
 .driver-swipe-route i{display:grid;place-items:center;flex:0 0 24px;width:24px;height:24px;border-radius:50%;background:rgba(210,174,91,.16);color:var(--gold,#d6b15c);font-style:normal;font-weight:900}
 .driver-swipe-route span{display:grid;min-width:0;gap:2px}
 .driver-swipe-route small,.driver-swipe-bottom>span{font-size:9px;letter-spacing:.06em;opacity:.68}
 .driver-swipe-route strong{font-size:13px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
 .driver-swipe-meta{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:11px;opacity:.88}
 .driver-swipe-bottom{border-top:1px solid rgba(210,174,91,.25);padding-top:8px}
 .driver-swipe-bottom strong{font-size:22px;color:var(--gold,#d6b15c)}
 .driver-swipe-bottom>span{margin-left:auto}
 .driver-swipe-order .driver-pending-action-row{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:6px;align-items:center}
 .driver-swipe-order .driver-pending-action-row button{display:flex;align-items:center;justify-content:center;min-width:0;min-height:44px;height:44px;padding:8px 9px;margin:0;border-radius:11px;font-size:12px;font-weight:850;letter-spacing:0;line-height:1.1;white-space:normal;touch-action:manipulation;-webkit-tap-highlight-color:transparent;box-shadow:0 2px 7px rgba(0,0,0,.16)}
 .driver-swipe-order .driver-pending-action-row .driver-accept-btn{min-height:44px;height:44px;font-size:12px;padding:8px 9px;background:linear-gradient(135deg,#f2d58a,#c99b3e)!important;border:1px solid #f5dfa5!important;color:#17130a!important}
 .driver-swipe-order .driver-pending-action-row .driver-reject-btn{min-height:44px;height:44px;font-size:12px;padding:8px 9px;background:rgba(145,35,35,.16)!important;border:1px solid rgba(225,85,85,.7)!important;color:#ff8585!important}
 .driver-swipe-order .driver-pending-action-row button:active{transform:scale(.98);filter:brightness(.94)}
 .driver-swipe-order .driver-pending-action-row button:focus-visible{outline:3px solid #fff;outline-offset:3px}
 .driver-swipe-order .driver-pending-action-row button:disabled{opacity:.5;box-shadow:none;cursor:not-allowed}
 @media(max-width:420px){.driver-swipe-order .driver-pending-action-row{gap:8px}.driver-swipe-order .driver-pending-action-row button{min-height:42px;height:42px;font-size:11px;padding:7px 6px}}
 .driver-swipe-order .driver-accept-balance-hint{margin:0}
 .driver-pending-tools:after{content:'Սահեցրեք աջից ձախ՝ հաջորդ պատվերը տեսնելու համար';display:block;flex-basis:100%;font-size:10px;opacity:.62}
 .driver-pending-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
 @media(max-width:420px){.driver-open-orders-list>.driver-swipe-order{flex-basis:88vw!important;width:88vw!important;padding:12px!important}.driver-swipe-route strong{font-size:12px}}
 `;
 document.head.appendChild(style);
})();
document.addEventListener('click',event=>{
 const link=event.target.closest('a[data-stap-google-navigation]');
 if(!link)return;
 const destination=link.dataset.stapGoogleNavigation||'Երևան';
 if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||'')){
  event.preventDefault();
  const intentUrl='intent://maps.google.com/maps?daddr='+encodeURIComponent(destination)+'#Intent;scheme=https;package=com.google.android.apps.maps;S.browser_fallback_url='+encodeURIComponent(link.href)+';end';
  const anchor=document.createElement('a');anchor.href=intentUrl;anchor.rel='noopener';anchor.click();
 }
});
const $ = (s) => document.querySelector(s);

// Return controls have deterministic destinations; a guest never triggers logout.
document.addEventListener('click',event=>{
 const control=event.target.closest('button,a,[role="button"]');
 if(!control)return;
 const label=((control.getAttribute('aria-label')||'')+' '+(control.textContent||''))
  .replace(/[\\r\\n\\t]+/g,' ').trim().toLocaleLowerCase('hy-AM');
 const isReturnControl=control.id==='guestBookingBack'||label.includes('վերադառնալ');
 if(!isReturnControl)return;
 event.preventDefault();event.stopImmediatePropagation();
 if(document.body.classList.contains('customer-user-mode')){
  if(control.id==='guestBookingBack'&&typeof window.stapCloseGuestBooking==='function'){window.stapCloseGuestBooking();return;}
  if(typeof window.stapCustomerGoBack==='function'){window.stapCustomerGoBack();return;}
 }
 window.location.assign('/');
},true);
const authPanel = $('#authPanel'), appPanel = $('#appPanel'), authForm = $('#authForm');
let mode = 'login', token = localStorage.getItem('stap_token') || '', currentUser = null;
let openAdminUnifiedProfile = null;
let driverWalletReturnScreen='home';
function openDriverWalletSheet(panel){if(!panel)return;if(panel.hidden){driverWalletReturnScreen=document.querySelector('#dashboard')?.dataset.driverScreen||driverWalletReturnScreen||'home';panel.hidden=false;panel.classList.add('wallet-sheet-open');panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');if(!history.state?.stapWallet)history.pushState({...history.state,stapWallet:true},'',location.pathname+location.search+'#wallet');}}
function closeDriverWalletSheet(fromPopstate=false){const panel=document.querySelector('#driverBalanceHistoryPanel');if(panel){panel.hidden=true;panel.classList.remove('wallet-sheet-open');panel.removeAttribute('aria-modal');const detail=panel.querySelector('#walletLedgerDetail');if(detail)detail.hidden=true;}if(!fromPopstate&&history.state?.stapWallet){const clean={...history.state};delete clean.stapWallet;history.replaceState(clean,'',location.pathname+location.search);}const dashboard=document.querySelector('#dashboard');document.querySelectorAll('[data-driver-bottom-tab]').forEach(button=>button.classList.toggle('active',button.dataset.driverBottomTab===driverWalletReturnScreen));const activeOrder=dashboard?.querySelector('.driver-current-orders .driver-order-card, .driver-current-orders .driver-pending-card');if(activeOrder&&!activeOrder.closest('[hidden]'))requestAnimationFrame(()=>activeOrder.scrollIntoView({block:'center',behavior:'auto'}));}
window.addEventListener('popstate',()=>{const panel=document.querySelector('#driverBalanceHistoryPanel');if(panel&&!panel.hidden)closeDriverWalletSheet(true);document.querySelectorAll('.legal-policy-details[open]').forEach(legal=>legal.open=false);});
window.addEventListener('keydown',event=>{if(event.key==='Escape'){const panel=document.querySelector('#driverBalanceHistoryPanel');if(panel&&!panel.hidden)closeDriverWalletSheet(false);}});
let realtimeSocket = null, realtimeRefreshTimer = null, realtimeFallbackTimer = null;
let driverOpenOrdersLastSignature='';
let driverScrollPauseUntil=0;
document.addEventListener('scroll',()=>{if(currentUser?.role==='DRIVER')driverScrollPauseUntil=Date.now()+1300;},{capture:true,passive:true});

let orderStatusAudioContext=null;

let driverGpsWatchId=null,driverGpsLastSentAt=0,activeCustomerTrackingOrderId=null;
let customerDriverLeafletMap=null,customerDriverMarker=null,customerDriverMapPromise=null;
function setDriverGpsMessage(message,isError=false){const node=$('#driverGpsMessage');if(node){node.textContent=message;node.classList.toggle('error',isError);}}
function startDriverGpsTracking(orders){
 if(driverGpsWatchId!==null&&navigator.geolocation){navigator.geolocation.clearWatch(driverGpsWatchId);driverGpsWatchId=null;}
 const active=(orders||[]).filter(order=>order?.id);
 if(!active.length){setDriverGpsMessage('GPS-ը միանում է, երբ կա ընդունված ակտիվ պատվեր։');return;}
 if(!window.isSecureContext||!navigator.geolocation){setDriverGpsMessage('GPS-ի համար անհրաժեշտ է HTTPS և տեղադրության թույլտվություն։',true);return;}
 setDriverGpsMessage('Թույլ տվեք տեղադրության հասանելիությունը հեռախոսի կարգավորումներում։');
 driverGpsWatchId=navigator.geolocation.watchPosition(async position=>{
  const now=Date.now();if(now-driverGpsLastSentAt<4000)return;driverGpsLastSentAt=now;
  const {latitude,longitude}=position.coords;
  try{
   await Promise.all(active.map(order=>api('/api/drivers/location',{method:'POST',body:JSON.stringify({latitude,longitude,orderId:order.id})})));
   setDriverGpsMessage('✓ Տեղադրությունը փոխանցվում է իրական ժամանակում · '+new Date().toLocaleTimeString('hy-AM'));
  }catch(error){setDriverGpsMessage('GPS փոխանցման սխալ․ '+(error.message||'կրկին փորձեք'),true);}
 },error=>{
  const messages={1:'Մերժված է տեղադրության թույլտվությունը․ միացրեք այն հեռախոսի կարգավորումներում։',2:'GPS ազդանշանը հասանելի չէ։',3:'GPS-ի հարցումը ժամանակից շուտ ընդհատվեց։'};
  setDriverGpsMessage(messages[error.code]||'Չհաջողվեց ստանալ GPS դիրքը։',true);
 },{enableHighAccuracy:true,maximumAge:3000,timeout:20000});
}
function ensureCustomerLeaflet(){
 if(window.L)return Promise.resolve(window.L);
 if(customerDriverMapPromise)return customerDriverMapPromise;
 customerDriverMapPromise=new Promise((resolve,reject)=>{
  if(!document.querySelector('link[data-stap-leaflet]')){const link=document.createElement('link');link.rel='stylesheet';link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';link.dataset.stapLeaflet='1';document.head.appendChild(link);}
  let script=document.querySelector('script[data-stap-leaflet]');
  if(script&&window.L){resolve(window.L);return;}
  if(!script){script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.dataset.stapLeaflet='1';script.onload=()=>window.L?resolve(window.L):reject(new Error('Քարտեզի գրադարանը չբեռնվեց։'));script.onerror=()=>reject(new Error('Քարտեզը բեռնել չհաջողվեց։'));document.head.appendChild(script);}
  else{script.addEventListener('load',()=>window.L?resolve(window.L):reject(new Error('Քարտեզը հասանելի չէ։')),{once:true});script.addEventListener('error',()=>reject(new Error('Քարտեզը բեռնել չհաջողվեց։')),{once:true});}
 });
 return customerDriverMapPromise;
}
async function initializeCustomerDriverMap(){
 const target=$('#customerDriverMap');if(!target)return;
 try{
  const L=await ensureCustomerLeaflet();if(!$('#customerDriverMap'))return;
  if(customerDriverLeafletMap){customerDriverLeafletMap.remove();customerDriverLeafletMap=null;customerDriverMarker=null;}
  customerDriverLeafletMap=L.map('customerDriverMap',{zoomControl:true}).setView([40.1792,44.4991],13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(customerDriverLeafletMap);
  customerDriverMarker=L.marker([40.1792,44.4991],{icon:L.divIcon({className:'stap-driver-map-marker',html:'<span></span>',iconSize:[24,24],iconAnchor:[12,12]})});
  setTimeout(()=>customerDriverLeafletMap?.invalidateSize(),250);
 }catch(error){const status=$('#customerGpsUpdated');if(status)status.textContent=error.message||'Քարտեզը հասանելի չէ։';}
}
function updateCustomerDriverMap(data){
 if(!Number.isFinite(Number(data.latitude))||!Number.isFinite(Number(data.longitude)))return;
 const apply=async()=>{
  const L=await ensureCustomerLeaflet();if(!customerDriverLeafletMap)await initializeCustomerDriverMap();
  if(!customerDriverLeafletMap)return;
  const point=[Number(data.latitude),Number(data.longitude)];
  if(!customerDriverMarker)customerDriverMarker=L.marker(point,{icon:L.divIcon({className:'stap-driver-map-marker',html:'<span></span>',iconSize:[24,24],iconAnchor:[12,12]})}).addTo(customerDriverLeafletMap);
  else customerDriverMarker.setLatLng(point);
  customerDriverMarker.addTo(customerDriverLeafletMap);
  customerDriverLeafletMap.setView(point,Math.max(customerDriverLeafletMap.getZoom(),15),{animate:true});
  const status=$('#customerGpsUpdated');if(status)status.textContent='Թարմացվել է՝ '+new Date(data.updatedAt||Date.now()).toLocaleTimeString('hy-AM');
 };
 apply().catch(error=>console.warn('Customer driver map update failed:',error));
}

let orderStatusAudioUnlocked=false;
function unlockOrderStatusAudio(){
 try{const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;orderStatusAudioContext=orderStatusAudioContext||new AudioCtx();if(orderStatusAudioContext.state==='suspended')orderStatusAudioContext.resume();orderStatusAudioUnlocked=true;}catch(error){console.warn('Status audio unavailable',error)}
}
window.addEventListener('pointerdown',unlockOrderStatusAudio,{passive:true});
window.addEventListener('keydown',unlockOrderStatusAudio);

function playDailyChristmasBells(){
 const date=new Date();
 const today=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
 const key='stap_daily_christmas_bells_'+today;
 try{if(localStorage.getItem(key))return;}catch(_){}
 const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;
 orderStatusAudioContext=orderStatusAudioContext||new AudioCtx();
 const ctx=orderStatusAudioContext;
 const start=()=>{
  if(ctx.state!=='running')return;
  try{if(localStorage.getItem(key))return;}catch(_){}
  const now=ctx.currentTime+.08;
  // Original festive major-key progression, voiced as soft sparkling bells.
  const chords=[
   [261.63,329.63,392.00,523.25],[220.00,261.63,329.63,440.00],
   [174.61,220.00,261.63,349.23],[196.00,246.94,293.66,392.00],
   [261.63,329.63,392.00,523.25],[196.00,246.94,293.66,392.00],
   [220.00,261.63,329.63,440.00],[174.61,220.00,261.63,349.23],
   [261.63,329.63,392.00,523.25],[293.66,349.23,440.00,587.33],
   [196.00,246.94,293.66,392.00],[261.63,329.63,392.00,523.25]
  ];
  const bell=(frequency,at,velocity)=>{
   [1,2.01,3.92].forEach((partial,index)=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type='sine';osc.frequency.setValueAtTime(frequency*partial,at);
    const level=velocity/(index===0?1:index===1?3.5:8);
    gain.gain.setValueAtTime(.0001,at);
    gain.gain.exponentialRampToValueAtTime(Math.max(.0002,level),at+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,at+1.65);
    osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+1.7);
   });
  };
  chords.forEach((chord,index)=>{
   const base=now+index*2.5;
   chord.forEach((frequency,noteIndex)=>bell(frequency,base+noteIndex*.16,.055));
   bell(chord[3]*2,base+.82,.035);
   bell(chord[2]*2,base+1.35,.026);
  });
  try{localStorage.setItem(key,'1');}catch(_){}
 };
 if(ctx.state==='suspended')ctx.resume().then(start).catch(()=>{});
 else start();
}
window.addEventListener('pointerdown',playDailyChristmasBells,{once:true,passive:true});
window.addEventListener('keydown',playDailyChristmasBells,{once:true});

function askAdminPhotoRejectionReason(){
 return new Promise(resolve=>{
  const reasons=['Նկարները լավ չեն երևում կամ անորակ են','Նկարները չեն համընկնում փաստաթղթերի հետ','Սխալ կամ թերի տվյալներ են ներկայացված','Պահանջվող լուսանկարներից մեկը բացակայում է','Կասկած կա կեղծված կամ խմբագրված լուսանկարի վերաբերյալ','Լուսանկարում այլ անձ կամ այլ մեքենա է','Այլ պատճառ'];
  const modal=document.createElement('div');modal.className='admin-photo-reason-overlay';
  modal.innerHTML='<section class="admin-photo-reason-dialog"><h3>Ընտրեք մերժման պատճառը</h3><select aria-label="Մերժման պատճառ">'+reasons.map((reason,index)=>'<option value="'+index+'">'+reason+'</option>').join('')+'</select><textarea rows="2" maxlength="500" placeholder="Լրացուցիչ բացատրություն (ըստ ցանկության)"></textarea><div><button type="button" data-cancel>ՉԵՂԱՐԿԵԼ</button><button type="button" data-confirm>ՀԱՍՏԱՏԵԼ ՄԵՐԺՈՒՄԸ</button></div></section>';
  document.body.appendChild(modal);const select=modal.querySelector('select'),extra=modal.querySelector('textarea');
  modal.querySelector('[data-cancel]').onclick=()=>{modal.remove();resolve('')};
  modal.querySelector('[data-confirm]').onclick=()=>{const selected=reasons[Number(select.value)]||reasons[0],detail=extra.value.trim();if(select.value==='6'&&!detail){extra.focus();extra.placeholder='«Այլ պատճառ» ընտրելիս լրացրեք բացատրությունը';return}modal.remove();resolve(selected+(detail?' · '+detail:''))};
 });
}
function openAdminPhotoZoom(src,label){const overlay=document.createElement('div');overlay.className='admin-photo-zoom-overlay';overlay.innerHTML='<div class="admin-photo-zoom-toolbar"><strong></strong><button type="button" data-zoom-out aria-label="Փոքրացնել">−</button><button type="button" data-zoom-reset>100%</button><button type="button" data-zoom-in aria-label="Մեծացնել">＋</button><button type="button" data-zoom-close aria-label="Փակել">✕</button></div><div class="admin-photo-zoom-stage"><img alt=""></div>';overlay.querySelector('strong').textContent=label||'Լուսանկարի դիտում';const img=overlay.querySelector('img');img.src=src;img.alt=label||'Լուսանկար';let scale=1;const apply=()=>{img.style.transform='scale('+scale+')';overlay.querySelector('[data-zoom-reset]').textContent=Math.round(scale*100)+'%'};overlay.querySelector('[data-zoom-in]').onclick=()=>{scale=Math.min(4,scale+.25);apply()};overlay.querySelector('[data-zoom-out]').onclick=()=>{scale=Math.max(.5,scale-.25);apply()};overlay.querySelector('[data-zoom-reset]').onclick=()=>{scale=1;apply()};overlay.querySelector('[data-zoom-close]').onclick=()=>overlay.remove();overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.remove()});overlay.addEventListener('wheel',e=>{e.preventDefault();scale=Math.max(.5,Math.min(4,scale+(e.deltaY<0?.15:-.15)));apply()},{passive:false});document.body.appendChild(overlay);}
function enableAdminPhotoZoom(root){if(!root||root.dataset.photoZoomBound)return;root.dataset.photoZoomBound='1';root.addEventListener('click',event=>{const img=event.target.closest('img');if(img&&root.contains(img)&&img.src)openAdminPhotoZoom(img.src,img.alt||img.closest('figure')?.querySelector('figcaption')?.textContent||'Լուսանկար')})}
function playNotificationBells(){
 try{
  const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;
  orderStatusAudioContext=orderStatusAudioContext||new AudioCtx();
  const ctx=orderStatusAudioContext;
  if(ctx.state==='suspended'&&orderStatusAudioUnlocked)ctx.resume();
  if(ctx.state!=='running')return;
  const now=ctx.currentTime+.035;
  // Public-domain Jingle Bells opening phrase, rendered as a soft bell chime.
  const melody=[659.25,659.25,659.25,659.25,659.25,659.25,659.25,783.99,523.25,587.33,659.25,698.46,698.46,698.46,698.46,698.46,659.25,659.25,659.25,659.25,587.33,587.33,659.25,587.33,783.99];
  const beat=.285;
  melody.forEach((frequency,index)=>{
   const at=now+index*beat;
   [1,2.72,5.18].forEach((partial,harmonic)=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type='sine';osc.frequency.setValueAtTime(frequency*partial,at);
    const peak=[.075,.026,.009][harmonic];
    gain.gain.setValueAtTime(.0001,at);
    gain.gain.exponentialRampToValueAtTime(peak,at+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,at+.48);
    osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+.5);
   });
  });
 }catch(error){console.warn('Notification bell sound failed',error)}
}
function playOrderStatusTone(){playNotificationBells()}
function playUrgentSelectionTone(){playNotificationBells()}
function showLiveNotification(data){
 const title=String(data?.title||'Նոր ծանուցում'),detail=String(data?.message||'');
 let toast=document.getElementById('orderStatusLiveToast');
 if(!toast){toast=document.createElement('aside');toast.id='orderStatusLiveToast';toast.className='order-status-live-toast';toast.setAttribute('role','alert');toast.setAttribute('aria-live','assertive');document.body.appendChild(toast)}
 toast.innerHTML='<strong></strong><span></span>';
 toast.querySelector('strong').textContent=title;toast.querySelector('span').textContent=detail;
 toast.classList.add('visible');clearTimeout(toast._hideTimer);toast._hideTimer=setTimeout(()=>toast.classList.remove('visible'),10000);
 try{playUrgentSelectionTone()}catch(_){}
}
function announceOrderStatus(data){
 const labels={OPEN:'Նոր պատվեր',ACCEPTED:'Վարորդն ընդունել է պատվերը',ARRIVED:'Վարորդը տեղում է',IN_PROGRESS:'Ուղևորությունը սկսվել է',COMPLETED:'Պատվերն ավարտվել է',CANCELLED:'Պատվերը չեղարկվել է'};
 const label=labels[data?.status]||'Պատվերի կարգավիճակը փոխվել է';
 const detail=(data?.message||'')+(data?.orderCode?' · Պատվեր №'+String(data.orderCode).padStart(4,'0'):'');
 let toast=document.getElementById('orderStatusLiveToast');
 if(!toast){toast=document.createElement('aside');toast.id='orderStatusLiveToast';toast.className='order-status-live-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','assertive');document.body.appendChild(toast)}
 toast.innerHTML='<strong></strong><span></span>';
 toast.querySelector('strong').textContent=label;toast.querySelector('span').textContent=detail;
 toast.classList.add('visible');clearTimeout(toast._hideTimer);toast._hideTimer=setTimeout(()=>toast.classList.remove('visible'),6500);
 playOrderStatusTone();
}

async function refreshAdminPhotoReviewNotifications(){const box=$('#adminPhotoReviewQueue');if(!box||!(currentUser?.role==='ADMIN'||currentUser?.role==='STAFF'&&(currentUser.staffPermissions||[]).includes('drivers.manage')))return;try{const data=await api('/api/admin/drivers');const items=(data.drivers||[]).filter(x=>x.driverDocumentsStatus==='PENDING_REVIEW'||x.driverProfilePhotoStatus==='PENDING_REVIEW'||x.vehicleDocumentsStatus==='PENDING_REVIEW'||x.periodicVehicleVerificationStatus==='PENDING_REVIEW'||x.driverSelfieVerificationStatus==='PENDING_REVIEW');const count=$('#adminPhotoReviewSection .photo-review-count'),pulse=$('#adminPhotoReviewSection .photo-review-pulse');if(count)count.textContent=items.length+' ՆՈՐ ՀԱՅՏ';if(pulse)pulse.hidden=!items.length;const tabCount=$('#dashboard .admin-photo-tab-count');if(tabCount)tabCount.textContent=String(items.length);box.innerHTML=items.length?items.map(x=>'<article class="photo-review-queue-item"><div><strong>'+esc(x.name)+'</strong><p>'+esc(x.phone||'')+' · '+esc(x.email||'')+'</p><small>'+[x.driverDocumentsStatus==='PENDING_REVIEW'?'Անձնական փաստաթղթեր':null,x.driverProfilePhotoStatus==='PENDING_REVIEW'?'Պրոֆիլի լուսանկար':null,x.vehicleDocumentsStatus==='PENDING_REVIEW'?'Մեքենայի փաստաթղթեր':null,x.periodicVehicleVerificationStatus==='PENDING_REVIEW'?'Մեքենայի 4 լուսանկարներ':null,x.driverSelfieVerificationStatus==='PENDING_REVIEW'?'Ամենօրյա պատահական սելֆի':null].filter(Boolean).join(' · ')+'</small></div><button type="button" class="action" data-unified-photo-profile="'+x.id+'">ԲԱՑԵԼ ԱՄԲՈՂՋԱԿԱՆ ՊՐՈՖԻԼԸ</button></article>').join(''):'<p class="empty-state">Նոր ֆոտոստուգման հայտեր չկան։</p>';if(openAdminUnifiedProfile)box.querySelectorAll('[data-unified-photo-profile]').forEach(button=>button.onclick=()=>openAdminUnifiedProfile(button));}catch(error){box.innerHTML='<p class="empty-state">Ֆոտոստուգումը բեռնել չհաջողվեց․ '+esc(error.message)+'</p>'}}


// STAP order chat: one shared conversation for customer, assigned driver and admins.
let activeChatOrderId=null;
const unreadChatByOrder=new Map();
function updateChatUnreadBadge(){const launcher=document.querySelector('#stapGlobalChatLauncher');if(!launcher)return;const count=[...unreadChatByOrder.values()].reduce((sum,value)=>sum+value,0);let badge=launcher.querySelector('.stap-chat-unread-badge');if(!badge){badge=document.createElement('i');badge.className='stap-chat-unread-badge';badge.setAttribute('aria-live','polite');launcher.appendChild(badge)}badge.textContent=count>99?'99+':String(count);badge.hidden=count===0;launcher.classList.toggle('has-unread',count>0);launcher.setAttribute('aria-label',count?'Նոր հաղորդագրություններ՝ '+count:'Բացել չաթը');}
function clearChatUnread(orderId){unreadChatByOrder.delete(String(orderId));updateChatUnreadBadge();}


function openStapPdfArchive(title,content){
 const printWindow=window.open('','_blank','width=1000,height=800');
 if(!printWindow){message('#appMessage','PDF արխիվի պատուհանը արգելափակվել է։ Թույլատրեք pop-up պատուհանները և կրկին փորձեք։',true);return;}
 const safeTitle=String(title||'STAP DRIVER արխիվ');
 printWindow.document.open();
 printWindow.document.write('<!doctype html><html lang="hy"><head><meta charset="utf-8"><title>'+esc(safeTitle)+'</title><style>@page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#171717;margin:0;font-size:11px;line-height:1.55}h1,h2,h3,h4{color:#8b6b2d}h1{font-size:20px;border-bottom:2px solid #c6a45d;padding-bottom:9px}h2{font-size:15px;margin:18px 0 8px}h3,h4{font-size:12px}p{overflow-wrap:anywhere}article,section,figure{break-inside:avoid}img{max-width:100%;max-height:240px;object-fit:contain}button,form,input,select,textarea,.unified-photo-delete,.unified-profile-heading button{display:none!important}.admin-customer-details{display:block!important}.admin-customer-details>summary{display:none!important}.admin-customer-order,.unified-profile-data,.unified-photo-group{border:1px solid #ddd;padding:9px;margin:8px 0;border-radius:5px}.admin-customer-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.admin-customer-stats span,.unified-data-grid span{display:block;padding:5px;border:1px solid #eee}.unified-data-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}.unified-photo-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.unified-photo-figure{border:1px solid #ddd;padding:6px}.unified-photo-figure figcaption{font-weight:bold}.admin-customer-order p{line-height:1.65}.archive-kicker{font-size:9px;letter-spacing:1px;color:#8b6b2d}footer{margin-top:24px;padding-top:8px;border-top:1px solid #ccc;color:#666;font-size:9px}</style></head><body><h1>STAP DRIVER · '+esc(safeTitle)+'</h1><p>Արխիվացման ամսաթիվ՝ '+new Date().toLocaleString('hy-AM')+'</p><main>'+content+'</main><footer>STAP DRIVER · Պահպանված արխիվային պատճեն</footer><script>window.addEventListener("load",()=>setTimeout(()=>window.print(),500));<\/script></body></html>');
 printWindow.document.close();
}

function chatAudioDataUrl(body){
 const value=String(body||'').trim();
 // Accept the current marker and older/imported messages that contain the data URI directly.
 const match=value.match(/^(?:STAP_AUDIO\s*:\s*)?(data:audio\/(?:webm|mp4|ogg|mpeg|wav)(?:;codecs=[a-z0-9.,_-]+)?;base64,[A-Za-z0-9+/=]+)$/i);
 return match&&match[1].length<7000000?match[1]:null;
}
function chatBodyPreview(body){
 const value=String(body||'').trim();
 if(/^STAP_AUDIO\s*:/i.test(value)||/^data:audio\//i.test(value))return '🎙 Ձայնային հաղորդագրություն';
 return value.slice(0,150);
}
function chatBodyMarkup(body){
 const value=String(body||'').trim();
 const src=chatAudioDataUrl(value);
 if(src){
  return '<div class="stap-chat-audio" data-stap-audio-player><span>🎙 Ձայնային հաղորդագրություն</span><audio controls playsinline preload="metadata" controlslist="nodownload" data-stap-audio-src="'+esc(src)+'">Ձեր դիտարկիչը չի աջակցում ձայնային նվագարկմանը։</audio><button type="button" class="stap-audio-web-play" data-stap-audio-play data-stap-audio-src="'+esc(src)+'">▶ Լսել այլ նվագարկիչով</button><small class="stap-audio-fallback">Եթե հիմնական նվագարկիչը ձայն չի տալիս, սեղմեք «Լսել այլ նվագարկիչով»։</small></div>';
 }
 if(/^STAP_AUDIO\s*:/i.test(value)||/^data:audio\//i.test(value))return '<p>Ձայնային հաղորդագրությունը հնարավոր չէ բացել։ Խնդրում ենք կրկին ուղարկել ձայնը։</p>';
 const urlPattern=/https?:\/\/[^\s<>"']+/gi;
 let html='',last=0,match;
 while((match=urlPattern.exec(value))){
  const raw=match[0];let url=raw;
  const trailing=url.match(/[),.!?;:։՝՛՞»]+$/u)?.[0]||'';
  if(trailing)url=url.slice(0,-trailing.length);
  if(!url)continue;
  html+=esc(value.slice(last,match.index))+'<a class="stap-chat-link" href="'+esc(url)+'" target="_self">'+esc(url)+'</a>'+esc(trailing);
  last=match.index+raw.length;
 }
 html+=esc(value.slice(last));
 return '<p>'+html+'</p>';
}
// Prepare the native player and provide a Web Audio fallback for Android WebViews
// that cannot decode or render the browser's WAV audio control.
function prepareStapChatAudio(root=document){
 const nodes=[];
 if(root.matches?.('[data-stap-audio-player]'))nodes.push(root);
 root.querySelectorAll?.('[data-stap-audio-player]').forEach(node=>nodes.push(node));
 for(const player of nodes){
  if(player.dataset.stapAudioReady==='1')continue;
  player.dataset.stapAudioReady='1';
  const audio=player.querySelector('audio[data-stap-audio-src]');
  const button=player.querySelector('[data-stap-audio-play]');
  if(audio){
   try{
    const dataUrl=audio.getAttribute('data-stap-audio-src')||'';
    const match=dataUrl.match(/^data:(audio\/[a-z0-9.+-]+)(?:;codecs=[a-z0-9.,_-]+)?;base64,([A-Za-z0-9+/=]+)$/i);
    if(!match)throw new Error('Ձայնային ֆայլի ձևաչափը սխալ է։');
    const binary=atob(match[2]),bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    if(bytes.length<=44)throw new Error('Ձայնային ֆայլը դատարկ է։');
    const blob=new Blob([bytes],{type:match[1]});
    audio.src=URL.createObjectURL(blob);
    audio.preload='metadata';
    audio.addEventListener('canplay',()=>{const note=player.querySelector('.stap-audio-fallback');if(note)note.textContent='Պատրաստ է նվագարկման։';},{once:true});
    audio.addEventListener('error',()=>{const note=player.querySelector('.stap-audio-fallback');if(note)note.textContent='Հիմնական նվագարկիչը չի աջակցում այս ֆայլը․ օգտագործեք ներքևի կոճակը։';});
    audio.load();
   }catch(error){
    const note=player.querySelector('.stap-audio-fallback');
    if(note)note.textContent=error.message||'Հիմնական նվագարկիչը չբացվեց․ փորձեք այլ նվագարկիչը։';
   }
  }
  if(button&&!button.dataset.bound){
   button.dataset.bound='1';
   let context=null,source=null;
   button.addEventListener('click',async()=>{
    if(source){
     try{source.stop()}catch(_){}
     source=null;
     button.textContent='▶ Լսել այլ նվագարկիչով';
     button.disabled=false;
     return;
    }
    const dataUrl=button.getAttribute('data-stap-audio-src')||'';
    const match=dataUrl.match(/^data:audio\/[a-z0-9.+-]+(?:;codecs=[a-z0-9.,_-]+)?;base64,([A-Za-z0-9+/=]+)$/i);
    if(!match){const note=player.querySelector('.stap-audio-fallback');if(note)note.textContent='Ձայնային ֆայլի ձևաչափը սխալ է։';return;}
    button.disabled=true;
    try{
     const AudioContextClass=window.AudioContext||window.webkitAudioContext;
     if(!AudioContextClass)throw new Error('Այս սարքը չի աջակցում ձայնի այլընտրանքային նվագարկմանը։');
     const binary=atob(match[1]),bytes=new Uint8Array(binary.length);
     for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
     context=context||new AudioContextClass();
     await context.resume();
     const decoded=await context.decodeAudioData(bytes.buffer.slice(0));
     source=context.createBufferSource();
     source.buffer=decoded;
     source.connect(context.destination);
     source.onended=()=>{source=null;button.textContent='▶ Լսել այլ նվագարկիչով';button.disabled=false;};
     source.start(0);
     button.textContent='■ Կանգնեցնել';
     button.disabled=false;
    }catch(error){
     source=null;button.disabled=false;
     const note=player.querySelector('.stap-audio-fallback');
     if(note)note.textContent=error.message||'Չհաջողվեց նվագարկել ձայնային հաղորդագրությունը։';
    }
   });
  }
 }
}
const stapChatAudioObserver=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1)prepareStapChatAudio(node)})));
if(document.body){prepareStapChatAudio(document.body);stapChatAudioObserver.observe(document.body,{childList:true,subtree:true});}
function setupChatVoice(form){
 const button=form.querySelector('[data-chat-record]');if(!button||button.dataset.bound)return;button.dataset.bound='1';
 let ctx=null,stream=null,source=null,processor=null,chunks=[],recording=false,timer=null,started=Date.now();
 const status=form.querySelector('[data-chat-record-status]'),say=t=>{if(status)status.textContent=t;};
 const cleanup=()=>{if(timer)clearInterval(timer);timer=null;try{processor?.disconnect();source?.disconnect();}catch(_){}stream?.getTracks().forEach(t=>t.stop());if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{});ctx=stream=source=processor=null;};
 const finish=()=>{if(!recording)return;recording=false;button.disabled=true;say('Պահպանվում է ձայնագրությունը…');const rate=form._sampleRate||48000;cleanup();const n=chunks.reduce((v,b)=>v+b.length,0),samples=new Float32Array(n);let off=0;chunks.forEach(b=>{samples.set(b,off);off+=b.length});chunks=[];const target=16000,ratio=rate/target,count=Math.floor(n/ratio),ab=new ArrayBuffer(44+count*2),dv=new DataView(ab),write=(p,t)=>{for(let i=0;i<t.length;i++)dv.setUint8(p+i,t.charCodeAt(i))};write(0,'RIFF');dv.setUint32(4,36+count*2,true);write(8,'WAVE');write(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,target,true);dv.setUint32(28,target*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);write(36,'data');dv.setUint32(40,count*2,true);for(let i=0;i<count;i++){const v=Math.max(-1,Math.min(1,samples[Math.floor(i*ratio)]||0));dv.setInt16(44+i*2,v<0?v*32768:v*32767,true)}const blob=new Blob([ab],{type:'audio/wav'});if(blob.size<=44||blob.size>4*1024*1024){button.disabled=false;say(blob.size<=44?'Ձայն չի գրանցվել։ Կրկին փորձեք։':'Ձայնագրությունը երկար է․ սահմանը 2 րոպե է։');return}const reader=new FileReader();reader.onload=()=>{form.dataset.voicePayload='STAP_AUDIO:'+reader.result;form.dataset.voiceReady='1';button.disabled=false;button.textContent='🎙';button.classList.remove('recording');say('✓ Ձայնայինը պատրաստ է ուղարկելու')};reader.onerror=()=>{button.disabled=false;say('Չհաջողվեց պատրաստել ձայնային ֆայլը։')};reader.readAsDataURL(blob)};
 button.addEventListener('click',async()=>{if(recording){finish();return}try{if(!navigator.mediaDevices?.getUserMedia||!window.AudioContext)throw new Error('Այս սարքը չի աջակցում ձայնագրմանը։');stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});ctx=new AudioContext();await ctx.resume();form._sampleRate=ctx.sampleRate;source=ctx.createMediaStreamSource(stream);processor=ctx.createScriptProcessor(4096,1,1);chunks=[];processor.onaudioprocess=e=>{if(recording)chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)))};source.connect(processor);processor.connect(ctx.destination);recording=true;started=Date.now();button.textContent='■';button.classList.add('recording');say('● ՁԱՅՆԱԳՐՎՈՒՄ Է · 00:00 · Սեղմեք ■ ավարտելու համար');timer=setInterval(()=>{const sec=Math.floor((Date.now()-started)/1000);say('● ՁԱՅՆԱԳՐՎՈՒՄ Է · '+String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')+' · Սեղմեք ■ ավարտելու համար')},500);setTimeout(()=>{if(recording)finish()},120000)}catch(e){cleanup();button.disabled=false;button.textContent='🎙';button.classList.remove('recording');say('Միկրոֆոնի հասանելիությունը միացված չէ։');message('#appMessage',e.message||'Թույլատրեք միկրոֆոնը։',true)}})
}
function chatMessageMarkup(item){
 const own=String(item.senderId||'')===String(currentUser?.id||'');
 const role={ADMIN:'Ադմին',DRIVER:'Վարորդ',CUSTOMER:'Հաճախորդ'}[item.senderRole]||'Օգտատեր';
 return '<article data-chat-message-id="'+esc(item.id||'')+'" class="stap-chat-message '+(own?'own ':'')+(item.senderRole==='ADMIN'?'stap-admin-sender':'')+'"><div><strong>'+esc(item.sender?.name||role)+'</strong><small>'+role+' · '+new Date(item.createdAt).toLocaleString('hy-AM',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})+'</small></div>'+chatBodyMarkup(item.body)+'</article>';
}
async function loadOrderChat(orderId){
 const list=document.querySelector('#stapChatMessages');if(!list||activeChatOrderId!==orderId)return;
 try{const data=await api('/api/orders/'+encodeURIComponent(orderId)+'/chat');if(activeChatOrderId!==orderId)return;list.innerHTML=(data.messages||[]).map(chatMessageMarkup).join('')||'<p class="stap-chat-empty">Հաղորդագրություններ դեռ չկան։ Գրեք առաջինը։</p>';list.scrollTop=list.scrollHeight;}
 catch(error){list.innerHTML='<p class="stap-chat-empty">'+esc(error.message||'Չհաջողվեց բեռնել չաթը։')+'</p>';}
}
function appendOrderChatMessage(item){if(!item||!item.orderId)return;const isOwn=String(item.senderId||'')===String(currentUser?.id||'');const activeModal=document.querySelector('#stapOrderChatModal');const isViewing=String(activeChatOrderId||'')===String(item.orderId)&&activeModal&&!activeModal.hidden;if(!isOwn&&!isViewing){const key=String(item.orderId);unreadChatByOrder.set(key,(unreadChatByOrder.get(key)||0)+1);updateChatUnreadBadge();const sender=item.sender?.name||({ADMIN:'Ադմին',DRIVER:'Վարորդ',CUSTOMER:'Հաճախորդ'}[item.senderRole]||'Նոր հաղորդագրություն');showLiveNotification({title:'ՆՈՐ ՆԱՄԱԿ · STAP ՉԱԹ',message:sender+': '+chatBodyPreview(item.body)});try{navigator.vibrate?.([120,60,120])}catch(_){}}if(String(item.orderId)!==String(activeChatOrderId||''))return;const list=document.querySelector('#stapChatMessages');if(!list)return;if(list.querySelector('.stap-chat-empty'))list.innerHTML='';if(!list.querySelector('[data-chat-message-id="'+item.id+'"]')){const holder=document.createElement('div');holder.innerHTML=chatMessageMarkup(item);const node=holder.firstElementChild;if(node){node.dataset.chatMessageId=item.id;list.appendChild(node);list.scrollTop=list.scrollHeight;}}}
async function openOrderChat(orderId,orderCode){
 activeChatOrderId=String(orderId);clearChatUnread(activeChatOrderId);
 let modal=document.querySelector('#stapOrderChatModal');
 if(!modal){modal=document.createElement('div');modal.id='stapOrderChatModal';modal.className='stap-chat-overlay';modal.innerHTML='<section class="stap-chat-window" role="dialog" aria-modal="true" aria-labelledby="stapChatTitle"><header><div><strong id="stapChatTitle">ՊԱՏՎԵՐԻ ՉԱԹ</strong><small id="stapChatSubtitle"></small></div><button type="button" data-chat-close aria-label="Փակել">×</button></header><div id="stapChatMessages" aria-live="polite"></div><form id="stapChatForm" class="stap-chat-composer"><button type="button" class="stap-chat-record" data-chat-record aria-label="Ձայնագրել">🎙</button><textarea name="message" rows="1" maxlength="2000" placeholder="Գրեք հաղորդագրություն…"></textarea><button type="submit" class="stap-chat-send" aria-label="Ուղարկել" title="Ուղարկել">➤</button><small data-chat-record-status></small></form><small class="stap-chat-participants">Մասնակցում են հաճախորդը, նշանակված վարորդը և ադմինը</small></section>';document.body.appendChild(modal);modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-chat-close]')){modal.hidden=true;activeChatOrderId=null;}});modal.querySelector('#stapChatForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,input=form.elements.message,button=form.querySelector('button[type="submit"]');const body=input.value.trim()||form.dataset.voicePayload||'';if(!body||!activeChatOrderId)return;button.disabled=true;try{const sent=await api('/api/orders/'+encodeURIComponent(activeChatOrderId)+'/chat',{method:'POST',body:JSON.stringify({message:body})});appendOrderChatMessage(sent.message);input.value='';form.dataset.voicePayload='';form.dataset.voiceReady='';const status=form.querySelector('[data-chat-record-status]');if(status)status.textContent='';}catch(error){message('#appMessage',error.message||'Հաղորդագրությունը չուղարկվեց։',true)}finally{button.disabled=false;input.focus();}});setupChatVoice(modal.querySelector('#stapChatForm'));}
 modal.hidden=false;modal.querySelector('#stapChatSubtitle').textContent='Պատվեր №'+String(orderCode||'----');if(realtimeSocket?.connected)realtimeSocket.emit('chat:subscribe',activeChatOrderId);await loadOrderChat(activeChatOrderId);modal.querySelector('textarea').focus();
}
document.addEventListener('click',event=>{const button=event.target.closest('[data-order-chat]');if(button){event.preventDefault();openOrderChat(button.dataset.orderChat,button.dataset.orderCode);}});


let activeDirectChatThreadId=null;
function directChatMessageMarkup(item){return '<article class="stap-chat-message '+(String(item.senderId)===String(currentUser?.id||'')?'own ':'')+(item.sender?.role==='ADMIN'?'stap-admin-sender':'')+'"><div><strong>'+esc(item.sender?.name||'Օգտատեր')+'</strong><small>'+(item.sender?.role==='ADMIN'?'ԱԴՄԻՆ · ':'')+new Date(item.createdAt).toLocaleString('hy-AM')+'</small></div>'+chatBodyMarkup(item.body)+'</article>';}
async function openDirectChat(threadId,otherName){
 activeDirectChatThreadId=String(threadId);clearChatUnread('thread:'+activeDirectChatThreadId);
 let modal=document.querySelector('#stapDirectChatModal');
 if(!modal){
  modal=document.createElement('div');modal.id='stapDirectChatModal';modal.className='stap-chat-overlay';
  modal.innerHTML='<section class="stap-chat-window" role="dialog" aria-modal="true"><header><div><strong>ԱՆՀԱՏԱԿԱՆ ՉԱԹ</strong><small id="stapDirectChatTitle"></small></div><button type="button" data-direct-chat-close aria-label="Փակել">×</button></header><div id="stapDirectChatMessages" aria-live="polite"></div><form id="stapDirectChatForm" class="stap-chat-composer"><button type="button" class="stap-chat-record" data-chat-record aria-label="Ձայնագրել">🎙</button><textarea name="message" rows="1" maxlength="2000" placeholder="Գրեք հաղորդագրություն…"></textarea><button type="submit" class="stap-chat-send" aria-label="Ուղարկել" title="Ուղարկել">➤</button><small data-chat-record-status></small></form></section>';
  document.body.appendChild(modal);
  modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-direct-chat-close]')){modal.hidden=true;activeDirectChatThreadId=null;}});
  modal.querySelector('#stapDirectChatForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,input=form.elements.message,button=form.querySelector('button[type="submit"]');const body=input.value.trim()||form.dataset.voicePayload||'';if(!body||!activeDirectChatThreadId)return;button.disabled=true;try{const result=await api('/api/chats/'+encodeURIComponent(activeDirectChatThreadId)+'/messages',{method:'POST',body:JSON.stringify({message:body})});appendDirectChatMessage(result.message);input.value='';form.dataset.voicePayload='';form.dataset.voiceReady='';const status=form.querySelector('[data-chat-record-status]');if(status)status.textContent='';}catch(error){message('#appMessage',error.message||'Հաղորդագրությունը չուղարկվեց։',true)}finally{button.disabled=false;input.focus();}});setupChatVoice(modal.querySelector('#stapDirectChatForm'));
 }
 modal.hidden=false;modal.querySelector('#stapDirectChatTitle').textContent=otherName||'Անհատական խոսակցություն';
 const list=modal.querySelector('#stapDirectChatMessages');list.innerHTML='<p class="stap-chat-empty">Բեռնվում է…</p>';
 try{const result=await api('/api/chats/'+encodeURIComponent(activeDirectChatThreadId)+'/messages');list.innerHTML=(result.messages||[]).map(directChatMessageMarkup).join('')||'<p class="stap-chat-empty">Հաղորդագրություններ դեռ չկան։</p>';list.scrollTop=list.scrollHeight;if(realtimeSocket?.connected)realtimeSocket.emit('chat-thread:subscribe',activeDirectChatThreadId);}catch(error){list.innerHTML='<p class="stap-chat-empty">'+esc(error.message||'Չհաջողվեց բեռնել չատը։')+'</p>';}
}
function appendDirectChatMessage(item){if(!item||String(item.threadId)!==String(activeDirectChatThreadId||''))return;const list=document.querySelector('#stapDirectChatMessages');if(!list)return;if(list.querySelector('.stap-chat-empty'))list.innerHTML='';if(!list.querySelector('[data-chat-message-id="'+item.id+'"]')){const holder=document.createElement('div');holder.innerHTML=directChatMessageMarkup(item);const node=holder.firstElementChild;if(node){node.dataset.chatMessageId=item.id;list.appendChild(node);list.scrollTop=list.scrollHeight;}}}

async function ensureGlobalChatLauncher(){
 if(!currentUser||!document.body.classList.contains('authenticated'))return;
 let launcher=document.querySelector('#stapGlobalChatLauncher');
 if(!launcher){
  launcher=document.createElement('button');launcher.id='stapGlobalChatLauncher';launcher.type='button';launcher.className='stap-global-chat-launcher';launcher.innerHTML='<span>💬</span><b>ՉԱԹ</b><i class="stap-chat-unread-badge" hidden></i>';launcher.setAttribute('aria-label','Բացել չաթը');document.body.appendChild(launcher);
  launcher.addEventListener('click',event=>{if(launcher.dataset.dragged==='1'){launcher.dataset.dragged='0';event.preventDefault();event.stopPropagation();return;}openGlobalChatInbox();});
  let drag=null;
  const positionKey='stap_chat_launcher_position_v1';
  const applyLauncherPosition=(left,top)=>{const maxLeft=Math.max(4,window.innerWidth-launcher.offsetWidth-4),maxTop=Math.max(4,window.innerHeight-launcher.offsetHeight-4);const safeLeft=Math.max(4,Math.min(maxLeft,left)),safeTop=Math.max(4,Math.min(maxTop,top));launcher.style.setProperty('left',safeLeft+'px','important');launcher.style.setProperty('top',safeTop+'px','important');launcher.style.setProperty('right','auto','important');launcher.style.setProperty('bottom','auto','important');launcher.style.setProperty('transform','none','important');return {left:safeLeft,top:safeTop};};
  try{const saved=JSON.parse(localStorage.getItem(positionKey)||'null');if(saved&&Number.isFinite(saved.top)){const top=Math.max(4,Math.min(window.innerHeight-launcher.offsetHeight-4,saved.top));const left=saved.side==='left'?8:window.innerWidth-launcher.offsetWidth-8;applyLauncherPosition(left,top);}}catch(_){}
  launcher.addEventListener('pointerdown',event=>{if(event.button!==undefined&&event.button!==0)return;const rect=launcher.getBoundingClientRect();drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,moved:false};try{launcher.setPointerCapture(event.pointerId)}catch(_){}});
  launcher.addEventListener('pointermove',event=>{if(!drag||event.pointerId!==drag.id)return;const dx=event.clientX-drag.x,dy=event.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<8)return;drag.moved=true;event.preventDefault();applyLauncherPosition(drag.left+dx,drag.top+dy);});
  const endDrag=event=>{if(!drag||event.pointerId!==drag.id)return;if(drag.moved){const rect=launcher.getBoundingClientRect(),side=rect.left+rect.width/2<window.innerWidth/2?'left':'right',left=side==='left'?8:window.innerWidth-launcher.offsetWidth-8,position=applyLauncherPosition(left,rect.top);try{localStorage.setItem(positionKey,JSON.stringify({side,top:position.top}))}catch(_){}launcher.dataset.dragged='1';event.preventDefault();}drag=null;};launcher.addEventListener('pointerup',endDrag);launcher.addEventListener('pointercancel',endDrag);
 }
 updateChatUnreadBadge();
 if(realtimeSocket?.connected){try{const result=currentUser.role==='ADMIN'?await api('/api/admin/orders/history'):await api('/api/orders/mine');(result.orders||[]).forEach(order=>{if(order?.id)realtimeSocket.emit('chat:subscribe',order.id)})}catch(error){console.warn('Chat notification subscriptions:',error.message)}}
}

async function openGlobalChatInbox(){
 let panel=document.querySelector('#stapGlobalChatInbox');
 if(!panel){panel=document.createElement('section');panel.id='stapGlobalChatInbox';panel.className='stap-global-chat-inbox';panel.innerHTML='<header><strong>STAP · ՉԱԹԵՐ</strong>'+(currentUser.role==='ADMIN'?'<button type="button" data-chat-availability data-status="AVAILABLE">● ՀԱՍԱՆԵԼԻ</button>':'')+'<button type="button" data-chat-inbox-close>×</button></header><div class="stap-chat-inbox-list"></div>';document.body.appendChild(panel);panel.addEventListener('input',async event=>{if(!event.target.matches('[data-chat-contact-search]'))return;const q=event.target.value.trim();const select=panel.querySelector('[data-chat-contact-select]');if(!select)return;select.innerHTML='<option value="">Որոնման արդյունքները բեռնվում են…</option>';if(q.length<2){select.innerHTML='<option value="">Մուտքագրեք առնվազն 2 նիշ</option>';return;}try{const data=await api('/api/chats/contacts?q='+encodeURIComponent(q));select.innerHTML='<option value="">Ընտրել գտնված օգտատիրոջը</option>'+(data.contacts||[]).map(u=>'<option value="'+esc(u.id)+'">'+esc(u.name)+' · '+esc(u.phone||'Հեռախոս չկա')+' · '+(u.role==='DRIVER'?'Վարորդ':'Հաճախորդ')+'</option>').join('');if(!(data.contacts||[]).length)select.innerHTML='<option value="">Համընկնում չի գտնվել</option>';}catch(error){select.innerHTML='<option value="">Որոնումը ձախողվեց</option>';}});panel.addEventListener('click',async event=>{if(event.target.closest('[data-chat-inbox-close]'))panel.hidden=true;const availability=event.target.closest('[data-chat-availability]');if(availability){availability.disabled=true;const status=availability.dataset.status==='BUSY'?'AVAILABLE':'BUSY';try{const result=await api('/api/admin/chat-availability',{method:'PATCH',body:JSON.stringify({status})});availability.dataset.status=result.status;availability.textContent=result.status==='BUSY'?'● ԶԲԱՂՎԱԾ':'● ՀԱՍԱՆԵԼԻ';}catch(error){message('#appMessage',error.message||'Չաթի կարգավիճակը չփոխվեց։',true)}finally{availability.disabled=false;}}const thread=event.target.closest('[data-inbox-thread]');if(thread){panel.hidden=true;openDirectChat(thread.dataset.inboxThread,thread.dataset.otherName);}const order=event.target.closest('[data-inbox-order-chat]');if(order){panel.hidden=true;openOrderChat(order.dataset.inboxOrderChat,order.dataset.orderCode);}const create=event.target.closest('[data-create-direct-chat]');if(create){const select=panel.querySelector('[data-chat-contact-select]');if(!select?.value)return;create.disabled=true;try{const result=await api('/api/chats',{method:'POST',body:JSON.stringify({recipientId:select.value})});const other=result.thread.otherUser;panel.hidden=true;openDirectChat(result.thread.id,other?.name||'Անհատական չատ');}catch(error){message('#appMessage',error.message||'Չհաջողվեց բացել չատը։',true)}finally{create.disabled=false;}}const adminCreate=event.target.closest('[data-create-admin-chat]');if(adminCreate){const recipientId=adminCreate.dataset.recipientId;if(!recipientId){message('#appMessage','Ադմինի հաշիվը չի գտնվել։',true);return;}adminCreate.disabled=true;try{const result=await api('/api/chats',{method:'POST',body:JSON.stringify({recipientId})});panel.hidden=true;openDirectChat(result.thread.id,result.thread.otherUser?.name||'Ադմին');}catch(error){message('#appMessage',error.message||'Չհաջողվեց բացել չատը։',true)}finally{adminCreate.disabled=false;}}});}
 panel.hidden=false;const availability=panel.querySelector('[data-chat-availability]');if(availability){try{const state=await api('/api/admin/chat-availability');availability.dataset.status=state.status;availability.textContent=state.status==='BUSY'?'● ԶԲԱՂՎԱԾ':'● ՀԱՍԱՆԵԼԻ';}catch(_){availability.textContent='● ԿԱՐԳԱՎԻՃԱԿԸ ԱՆՀԱՍԱՆԵԼԻ Է';}}const list=panel.querySelector('.stap-chat-inbox-list');list.innerHTML='<p>Բեռնվում են խոսակցությունները…</p>';
 try{
  const [chatData,contactsData,orderData]=await Promise.all([api('/api/chats'),api('/api/chats/contacts'),currentUser.role==='ADMIN'?api('/api/admin/orders/history'):api('/api/orders/mine')]);
  const threads=chatData.threads||[],contacts=contactsData.contacts||[];threads.forEach(t=>{const key='thread:'+t.id;if(t.unreadCount)unreadChatByOrder.set(key,t.unreadCount);else unreadChatByOrder.delete(key);});updateChatUnreadBadge();
  const orders=(orderData.orders||[]).filter(order=>order&&order.id&&(currentUser.role==='ADMIN'||(['ACCEPTED','EN_ROUTE','ARRIVED','IN_PROGRESS'].includes(order.status)&&(currentUser.role==='CUSTOMER'?true:order.driverId===currentUser.id))));
  const contactOptions=contacts.map(u=>'<option value="'+esc(u.id)+'">'+esc(u.name)+' · '+esc(u.phone||'Հեռախոս չկա')+' · '+(u.role==='ADMIN'?'Ադմին':u.role==='DRIVER'?'Վարորդ':'Հաճախորդ')+'</option>').join('');
  list.innerHTML=(currentUser.role==='ADMIN'?'<div class="stap-chat-new stap-admin-chat-search"><label>ԳՐԵԼ ՀԱՃԱԽՈՐԴԻՆ ԿԱՄ ՎԱՐՈՐԴԻՆ</label><input type="search" data-chat-contact-search placeholder="Փնտրել անունով կամ հեռախոսահամարով"><select data-chat-contact-select><option value="">Մուտքագրեք անունը կամ հեռախոսը</option>'+contactOptions+'</select><button type="button" data-create-direct-chat>ԳՐԵԼ</button></div>':(contacts.length?'<div class="stap-chat-new"><label>ԱԴՄԻՆԻՆ ԱՆՀԱՏԱԿԱՆ ՆԱՄԱԿ</label><button type="button" data-create-admin-chat data-recipient-id="'+esc(contacts[0].id)+'">ԴԻՄԵԼ ԱԴՄԻՆԻՆ</button></div>':''))+
   '<strong class="stap-chat-section-title">ԱՆՀԱՏԱԿԱՆ ՉԱԹԵՐ</strong>'+
   (threads.length?threads.map(t=>'<button type="button" data-inbox-thread="'+esc(t.id)+'" data-other-name="'+esc(t.otherUser?.name||'')+'"><strong>'+esc(t.otherUser?.name||'Օգտատեր')+'</strong><span>'+esc(chatBodyPreview(t.messages?.[0]?.body||'Նոր խոսակցություն'))+'</span><small>'+(t.unreadCount?'<b class="stap-inline-unread">'+t.unreadCount+'</b> չկարդացած · ':'')+new Date(t.updatedAt).toLocaleString('hy-AM')+'</small></button>').join(''):'<p class="stap-chat-empty">Անհատական չատեր դեռ չկան։</p>')+
   '<strong class="stap-chat-section-title">ՊԱՏՎԵՐԻ ՉԱԹԵՐ</strong>'+
   (orders.length?orders.map(order=>'<button type="button" data-inbox-order-chat="'+esc(order.id)+'" data-order-code="'+esc(String(order.orderCode||'----'))+'"><strong>Պատվեր №'+esc(String(order.orderCode||'----'))+'</strong><span>'+esc(order.pickupAddress||'—')+' → '+esc(order.destinationAddress||'—')+'</span><small>'+esc(({OPEN:'Սպասում է',ACCEPTED:'Ընդունված',ARRIVED:'Վարորդը տեղում է',IN_PROGRESS:'Ընթացքում',COMPLETED:'Ավարտված',CANCELLED:'Չեղարկված'}[order.status]||order.status||''))+' · '+new Date(order.createdAt).toLocaleString('hy-AM')+'</small></button>').join(''):'<p class="stap-chat-empty">Ակտիվ պատվերի չաթեր չկան։</p>');
 }catch(error){list.innerHTML='<p class="stap-chat-empty">'+esc(error.message||'Չհաջողվեց բեռնել խոսակցությունները։')+'</p>';}
}

document.addEventListener('click',event=>{
 const customerPdf=event.target.closest('[data-customer-pdf]');
 if(customerPdf){const card=customerPdf.closest('.admin-customer-card');if(!card)return;const clone=card.cloneNode(true);clone.querySelectorAll('button').forEach(node=>node.remove());clone.querySelectorAll('details').forEach(node=>node.open=true);openStapPdfArchive('Հաճախորդի ամբողջական պատմություն',clone.outerHTML);}
 const driverPdf=event.target.closest('[data-driver-profile-pdf]');
 if(driverPdf){const panel=driverPdf.closest('.admin-unified-photo-profile');if(!panel)return;const clone=panel.cloneNode(true);clone.querySelectorAll('button,form').forEach(node=>node.remove());openStapPdfArchive('Վարորդի անձնական պրոֆիլ և փաստաթղթեր',clone.innerHTML);}
});


function connectRealtime(){
 if(!window.io||!token)return;
 if(realtimeSocket)realtimeSocket.disconnect();
 realtimeSocket=window.io({auth:{token},transports:['websocket','polling']});
 let customerLiveRefreshTimer=null,customerLiveRefreshRunning=false;
 const refresh=()=>{
  if(currentUser?.role!=='CUSTOMER')return;
  if(customerLiveRefreshTimer)clearTimeout(customerLiveRefreshTimer);
  customerLiveRefreshTimer=setTimeout(async()=>{
   if(customerLiveRefreshRunning||document.hidden)return;
   customerLiveRefreshRunning=true;
   const scrollY=window.scrollY;
   const dashboard=$('#dashboard');
   try{
    await customerView();
    requestAnimationFrame(()=>window.scrollTo({top:scrollY,left:0,behavior:'auto'}));
   }catch(error){console.warn('Customer live order refresh failed:',error.message)}
   finally{customerLiveRefreshRunning=false;}
  },220);
 };
 realtimeSocket.on('driver:balance-updated',data=>{if(currentUser?.role==='DRIVER'&&data?.driverId===currentUser.id&&Number.isFinite(Number(data.balanceAmd))){currentUser.balanceAmd=Number(data.balanceAmd);const amount=$('#driverBalanceAmount');if(amount)amount.textContent=money(currentUser.balanceAmd);refresh();}});
  realtimeSocket.on('order:status-changed',data=>{announceOrderStatus(data);refresh()});
  realtimeSocket.on('driver:location',data=>{if(currentUser?.role==='CUSTOMER'&&data?.orderId===activeCustomerTrackingOrderId)updateCustomerDriverMap(data);});
  realtimeSocket.on('order:eta-updated',()=>refresh());
  realtimeSocket.on('driver:verification-required',async data=>{const docsRequired=Boolean(data?.documents);showLiveNotification({title:'Ադմինը պահանջել է նոր լուսանկարներ',message:docsRequired?'Բացվել է անձնական և վարորդական փաստաթղթերի լուսանկարահանման բաժինը։ Խնդրում ենք լուսանկարել և ուղարկել բոլոր 5 նկարները։':data?.manual?'Խնդրում ենք ուղարկել մեքենայի 4 նոր արտաքին լուսանկարները։ Մինչև հաստատումը պատվերները հասանելի չեն։':'Վարորդական ստուգման համար անհրաժեշտ է լրացուցիչ գործողություն։'});if(docsRequired&&currentUser?.role==='DRIVER'){try{await showApp();setDriverScreen('profile');const form=document.querySelector('#driverDocsForm');const details=form?.closest('details');if(details)details.open=true;form?.scrollIntoView({behavior:'smooth',block:'center'});}catch(error){console.warn('Could not open required driver document form:',error.message)}}else refresh()});
  realtimeSocket.on('driver:account-updated',()=>refresh());
  realtimeSocket.on('order:new',data=>{if(currentUser?.role==='DRIVER'&&currentUser?.driverAvailability==='ONLINE'){announceOrderStatus({...data,status:'OPEN',message:'Նոր պատվեր է հասանելի։'});pollDriverOpenOrders()}refresh()});
  realtimeSocket.on('notification:new',data=>{showLiveNotification(data);refresh();if(currentUser?.role==='ADMIN'&&['VEHICLE_PHOTO_REVIEW','PROFILE_PHOTO_REVIEW','PERIODIC_VEHICLE_REVIEW','DRIVER_DOCUMENTS_REVIEW','DRIVER_SELFIE_REVIEW'].includes(data?.type))refreshAdminPhotoReviewNotifications()});
  ['order:cancelled','order:accepted','order:fare-updated','order:completed','site-content:updated'].forEach(eventName=>realtimeSocket.on(eventName,refresh));
  realtimeSocket.on('connect',async()=>{if(currentUser?.role==='CUSTOMER'&&activeCustomerTrackingOrderId)realtimeSocket.emit('order:subscribe',activeCustomerTrackingOrderId);if(activeChatOrderId)realtimeSocket.emit('chat:subscribe',activeChatOrderId);if(activeDirectChatThreadId)realtimeSocket.emit('chat-thread:subscribe',activeDirectChatThreadId);try{const result=currentUser?.role==='ADMIN'?await api('/api/admin/orders/history'):await api('/api/orders/mine');(result.orders||[]).forEach(order=>{if(order?.id)realtimeSocket.emit('chat:subscribe',order.id)})}catch(error){console.warn('Chat room subscriptions:',error.message)}});
  if(realtimeFallbackTimer){clearInterval(realtimeFallbackTimer);realtimeFallbackTimer=null;}
 if(currentUser?.role==='CUSTOMER'){
  realtimeFallbackTimer=setInterval(()=>{
   if(document.hidden||currentUser?.role!=='CUSTOMER'||customerLiveRefreshRunning)return;
   refresh();
  },10000);
 }
 realtimeSocket.on('chat:message',appendOrderChatMessage);
  realtimeSocket.on('chat:thread-message',item=>{if(String(item.threadId)===String(activeDirectChatThreadId||'')){appendDirectChatMessage(item);}else if(String(item.senderId||'')!==String(currentUser?.id||'')){const key='thread:'+item.threadId;unreadChatByOrder.set(key,(unreadChatByOrder.get(key)||0)+1);updateChatUnreadBadge();showLiveNotification({title:'ՆՈՐ ՆԱՄԱԿ · STAP ՉԱԹ',message:(item.sender?.name||'Նոր հաղորդագրություն')+': '+String(item.body||'').slice(0,150)});}});
 realtimeSocket.on('rating:updated',()=>{});
 realtimeSocket.on('connect_error',error=>console.warn('STAP live connection:',error.message));
}

const appParams = new URLSearchParams(location.search);
const forcePublicView=appParams.get('public')==='1';
if(forcePublicView)token='';
const appMode = (location.pathname.replace(/\/+$/, '') === '/driver' ? 'DRIVER' : (appParams.get('app') || appParams.get('portal')))?.toUpperCase();
const lockedAppRole = ['CUSTOMER','DRIVER','ADMIN'].includes(appMode) ? appMode : 'CUSTOMER';
if (lockedAppRole === 'DRIVER') document.body.classList.add('driver-portal-mode');
if (lockedAppRole === 'ADMIN') { $('#registerTab')?.classList.add('hidden'); $('#registerTab')?.setAttribute('disabled','disabled'); }
if (lockedAppRole === 'CUSTOMER' && $('#role')) $('#role').value = 'CUSTOMER';
if (lockedAppRole) { const roleField = $('#role'); if (roleField) { roleField.value = lockedAppRole; roleField.closest('label')?.classList.add('hidden'); } }
const publicAuthActions=$('#publicAuthActions');
function setPublicAuthVisible(visible){publicAuthActions?.classList.toggle('hidden',!visible);document.querySelectorAll('.public-auth-cta').forEach(el=>el.classList.toggle('hidden',!visible));}
function syncCustomerHeader(){const greeting=$('#headerCustomerGreeting'),rating=$('#headerCustomerRating'),logout=$('#headerCustomerLogout'),account=$('#headerAccountLink'),register=$('#headerRegisterLink');const isCustomer=!!currentUser&&currentUser.role==='CUSTOMER';if(greeting){greeting.textContent=isCustomer?'Բարի գալուստ, '+currentUser.name:'';greeting.hidden=!isCustomer;}if(rating){const score=Number(currentUser?.rating);rating.textContent='★ '+(Number.isFinite(score)?score.toFixed(1):'5.0');rating.hidden=!isCustomer;}if(logout)logout.hidden=!isCustomer;if(account)account.hidden=isCustomer;if(register)register.hidden=isCustomer;}
const mainSectionsToggle=$('#mainSectionsToggle');
const importantInfoMenu=$('#mainSectionsMenu');
const mainSectionsClose=$('#mainSectionsClose');
function setMainSectionsOpen(open){
 if(!importantInfoMenu)return;
 importantInfoMenu.hidden=!open;
 mainSectionsToggle?.setAttribute('aria-expanded',String(open));
 mainSectionsToggle?.querySelector('b')?.replaceChildren(document.createTextNode(open?'－':'＋'));
}
mainSectionsToggle?.addEventListener('click',event=>{
 event.preventDefault();
 setMainSectionsOpen(!!importantInfoMenu?.hidden);
});
mainSectionsClose?.addEventListener('click',()=>setMainSectionsOpen(false));
// Keep the information as a source for the left navigation only; never render it at the page bottom.
const importantInfoSource=document.createElement('div');
importantInfoSource.id='importantInfoSource';
importantInfoSource.hidden=true;
document.body.appendChild(importantInfoSource);
['tariffs','about','contacts','legal','privacy-policy'].forEach(id=>{const node=document.getElementById(id);if(node)importantInfoSource.appendChild(node);});
const importantInfoModal=document.createElement('div');
importantInfoModal.className='stap-info-modal';importantInfoModal.hidden=true;
importantInfoModal.setAttribute('role','dialog');importantInfoModal.setAttribute('aria-modal','true');
importantInfoModal.innerHTML='<div class="stap-info-modal-backdrop"></div><section class="stap-info-modal-card"><header><button type="button" class="stap-info-modal-back" aria-label="Ետ">←</button><strong class="stap-info-modal-title">ԿԱՐԵՎՈՐ ԲԱԺԻՆՆԵՐ</strong><button type="button" class="stap-info-modal-close" aria-label="Փակել">ՓԱԿԵԼ ×</button></header><div class="stap-info-modal-content"></div></section>';
document.body.appendChild(importantInfoModal);
function hideImportantInfoModal(){importantInfoModal.hidden=true;importantInfoModal.querySelector('.stap-info-modal-content').replaceChildren();}
function closeImportantInfoModal(){
 hideImportantInfoModal();
 if(document.body.classList.contains('customer-user-mode')&&typeof window.stapCustomerRestoreInfo==='function')window.stapCustomerRestoreInfo();
 // Clear only the modal marker; never traverse stale browser history.
 if(history.state?.stapInfoModal){
  const url=new URL(location.href);url.hash='';
  const cleanState={...history.state};delete cleanState.stapInfoModal;
  history.replaceState(cleanState,'',url.pathname+url.search);
 }
}
window.addEventListener('popstate',()=>{if(!importantInfoModal.hidden)closeImportantInfoModal();});
importantInfoModal.querySelector('.stap-info-modal-close')?.addEventListener('click',closeImportantInfoModal);
importantInfoModal.querySelector('.stap-info-modal-back')?.addEventListener('click',closeImportantInfoModal);
function showImportantInfoInPlace(targetName,host){
 const source=importantInfoSource.querySelector('#'+targetName);
 if(!source)return;
 if(document.body.classList.contains('customer-user-mode')&&typeof window.stapCustomerPrepareInfo==='function')window.stapCustomerPrepareInfo();
 const content=importantInfoModal.querySelector('.stap-info-modal-content');
 content.replaceChildren();
 const view=source.cloneNode(true);
 view.removeAttribute('id');view.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));
 view.classList.remove('important-info-section');view.classList.add('important-info-inline-view');
 view.hidden=false;content.appendChild(view);
 importantInfoModal.querySelector('.stap-info-modal-title').textContent=view.querySelector('h2')?.textContent||'ԿԱՐԵՎՈՐ ԲԱԺԻՆՆԵՐ';
 if(targetName==='privacy-policy'){const d=view.querySelector('details');if(d)d.open=true;}
 if(targetName==='legal'){const d=view.querySelector('details');if(d)d.open=true;}
 if(!history.state?.stapInfoModal)history.pushState({...history.state,stapInfoModal:true},'','#stap-info');
 importantInfoModal.hidden=false;
}
document.querySelectorAll('[data-important-info-target]').forEach(link=>link.addEventListener('click',event=>{
 event.preventDefault();const targetName=link.dataset.importantInfoTarget;
 if(targetName==='services'){$('#services')?.scrollIntoView({behavior:'smooth',block:'start'});return;}
 showImportantInfoInPlace(targetName,null);
}));
// Keep the menu open until its own toggle or explicit close control is used.
let swipeStartX=0,swipeStartY=0;
importantInfoModal.addEventListener('touchstart',event=>{const t=event.touches[0];swipeStartX=t.clientX;swipeStartY=t.clientY;},{passive:true});
importantInfoModal.addEventListener('touchend',event=>{const t=event.changedTouches[0];if(t.clientX-swipeStartX>80&&Math.abs(t.clientY-swipeStartY)<70)closeImportantInfoModal();},{passive:true});
importantInfoMenu?.addEventListener('touchstart',event=>{const t=event.touches[0];swipeStartX=t.clientX;swipeStartY=t.clientY;},{passive:true});
importantInfoMenu?.addEventListener('touchend',event=>{const t=event.changedTouches[0];if(t.clientX-swipeStartX>80&&Math.abs(t.clientY-swipeStartY)<70)setMainSectionsOpen(false);},{passive:true});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!importantInfoModal.hidden)closeImportantInfoModal();});

const yearNode=$('#year');if(yearNode)yearNode.textContent=new Date().getFullYear();
function message(id, text, error=false){const el=$(id);if(!el)return;el.textContent=text||'';el.classList.toggle('error',!!error)}
function showBalanceRechargeNotice(){let notice=$('#balanceRechargeNotice');if(!notice){notice=document.createElement('aside');notice.id='balanceRechargeNotice';notice.className='balance-recharge-notice';notice.setAttribute('role','alert');notice.setAttribute('aria-live','assertive');notice.innerHTML='<div class="balance-recharge-copy"><strong>ՀԱՇՎԵԿՇԻՌԸ ԲԱՎԱՐԱՐ ՉԷ</strong><span>ԱՆՀՐԱԺԵՇՏ Է ՎԵՐԱԼԻՑՔԱՎՈՐԵԼ ՀԱՇԻՎԸ</span><small>Պատվերն ընդունելուց հետո հաշվեկշիռը պետք է մնա ադմինի սահմանած նվազագույնից ոչ պակաս։</small></div><button type="button" class="balance-recharge-close" aria-label="Փակել">ՓԱԿԵԼ ✕</button>';document.body.appendChild(notice);notice.querySelector('button').addEventListener('click',()=>notice.remove())}notice.classList.remove('balance-recharge-hidden');}
function setMode(next){if(lockedAppRole==='ADMIN'&&next==='register')next='login';mode=next;setPublicAuthVisible(true);const registering=mode==='register';if(lockedAppRole){const roleField=$('#role');if(roleField)roleField.value=lockedAppRole;}$('#loginTab').classList.toggle('active',!registering);$('#registerTab').classList.toggle('active',registering);$('#registerFields').classList.toggle('hidden',!registering);['name','phone','role'].forEach(name=>{const field=$('#authForm [name='+name+']');field.disabled=!registering;field.required=registering&&name!=='role'});syncLicenseField();const submitAuth=$('#submitAuth');if(submitAuth)submitAuth.textContent=registering?'Գրանցվել':'Մուտք գործել';const identityField=$('#authForm [name=email]');if(identityField){identityField.type=registering?'email':'text';identityField.placeholder=registering?'name@example.com':'Հեռախոսահամար կամ name@example.com';identityField.autocomplete='username';const identityLabel=identityField.closest('label');if(identityLabel)identityLabel.firstChild.textContent=registering?'Էլ․ փոստ':'Հեռախոսահամար կամ էլ․ փոստ'}const passwordField=$('#authForm [name=password]');passwordField.autocomplete=registering?'new-password':'current-password';passwordField.minLength=registering?10:1;message('#authMessage','')}
$('#loginTab').addEventListener('click',()=>setMode('login'));
$('#registerTab').addEventListener('click',()=>setMode('register'));
function syncLicenseField(){const active=mode==='register',driver=lockedAppRole==='DRIVER';$('#licenseField').classList.toggle('hidden',!active||!driver);$('#licenseField input').disabled=!active||!driver;$('#licenseField input').required=active&&driver;const capabilities=$('#driverCapabilitiesField');if(capabilities){capabilities.classList.toggle('hidden',!active||!driver);capabilities.querySelectorAll('input').forEach(input=>input.disabled=!active||!driver)}} $('#role').addEventListener('change',syncLicenseField); syncLicenseField(); setMode('login');
async function api(path, options={}){const headers={'Content-Type':'application/json',...(options.headers||{})};if(token)headers.Authorization='Bearer '+token;const res=await fetch(path,{...options,headers});const data=await res.json().catch(()=>({error:'Սերվերի պատասխանը հասկանալի չէ'}));if(!res.ok){const error=new Error((data.error||'Հարցումը չհաջողվեց')+(data.requestId?' · Սխալի կոդ՝ '+data.requestId:''));error.status=res.status;error.requestId=data.requestId;throw error}return data}
authForm.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(authForm);const body={email:f.get('email'),password:f.get('password')};if(mode==='register'){body.name=f.get('name');body.phone=f.get('phone');body.role=lockedAppRole||'CUSTOMER';if(f.get('driverLicenseIssuedAt'))body.driverLicenseIssuedAt=f.get('driverLicenseIssuedAt');if(body.role==='DRIVER'){body.driverLicense=f.get('driverLicense');body.driverFirstNameLatin=f.get('driverFirstNameLatin');body.driverLastNameLatin=f.get('driverLastNameLatin');body.driverPatronymicLatin=f.get('driverPatronymicLatin');body.driverLicenseSeries=f.get('driverLicenseSeries');body.driverLicenseExpiresAt=f.get('driverLicenseExpiresAt');body.driverServiceCapabilities=f.getAll('driverServiceCapabilities')}}
try{message('#authMessage','Կատարվում է...');const data=await api(mode==='login'?'/api/auth/login':'/api/auth/register',{method:'POST',body:JSON.stringify(body)});if(lockedAppRole&&data.user.role!==lockedAppRole&&!(lockedAppRole==='ADMIN'&&data.user.role==='STAFF'))throw new Error(lockedAppRole==='DRIVER'?'Այս հավելվածում մուտք գործելու համար անհրաժեշտ է վարորդի հաշիվ։':lockedAppRole==='ADMIN'?'Ադմինի մուտքի տվյալները սխալ են կամ հաշիվը ադմին չէ։':'Այս հավելվածում մուտք գործելու համար անհրաժեշտ է հաճախորդի հաշիվ։');token=data.token;localStorage.setItem('stap_token',token);currentUser=data.user;await showApp()}catch(err){const details=err.details?.map(x=>x.message).filter(Boolean).join('։ ');message('#authMessage',details?err.message+'։ '+details:err.message,true)}});
const staffActivationToggle=document.createElement('button');staffActivationToggle.type='button';staffActivationToggle.className='outline-btn staff-activation-toggle';staffActivationToggle.textContent='Աշխատակցի հաշվի ակտիվացում';const staffActivationForm=document.createElement('form');staffActivationForm.className='staff-activation-form';staffActivationForm.hidden=true;staffActivationForm.innerHTML='<h3>Ակտիվացնել աշխատակցի հաշիվը</h3><p>Մուտքագրեք ադմինիստրատորի տրամադրած մեկանգամյա կոդը և սահմանեք ձեր գաղտնաբառը։</p><label>Ակտիվացման կոդ<input name="code" autocomplete="one-time-code" required minlength="20" maxlength="64"></label><label>Նոր գաղտնաբառ<input name="password" type="password" autocomplete="new-password" required minlength="10" maxlength="128"></label><button class="action" type="submit">ԱԿՏԻՎԱՑՆԵԼ ՀԱՇԻՎԸ</button><p class="staff-activation-message" aria-live="polite"></p>';if(!lockedAppRole||lockedAppRole==='ADMIN'){authForm.insertAdjacentElement('afterend',staffActivationToggle);staffActivationToggle.insertAdjacentElement('afterend',staffActivationForm);staffActivationToggle.onclick=()=>{staffActivationForm.hidden=!staffActivationForm.hidden};staffActivationForm.onsubmit=async event=>{event.preventDefault();const form=event.currentTarget,f=new FormData(form),button=form.querySelector('button[type="submit"]'),status=form.querySelector('.staff-activation-message');button.disabled=true;status.textContent='Ակտիվացվում է…';try{const result=await api('/api/staff/activate',{method:'POST',body:JSON.stringify({code:f.get('code'),password:f.get('password')})});token=result.token;localStorage.setItem('stap_token',token);currentUser=result.user;await showApp()}catch(error){status.textContent=error.message}finally{button.disabled=false}}}
$('#headerAccountLink')?.addEventListener('click',event=>{event.preventDefault();document.body.classList.add('account-open');$('#account')?.scrollIntoView({behavior:'smooth',block:'start'});});
$('#headerRegisterLink')?.addEventListener('click',()=>{document.body.classList.add('account-open');setMode('register');$('#account')?.scrollIntoView({behavior:'smooth',block:'start'});});
function openPublicAccount(event){
 if(event)event.preventDefault();
 document.body.classList.add('account-open');
 $('#account')?.scrollIntoView({behavior:'smooth',block:'start'});
}
// Service booking opens in its own dedicated page below.
// Service navigation is wired to the dedicated guest booking page.

$('#logout').addEventListener('click',async()=>{document.querySelectorAll('.driver-bottom-dock').forEach(node=>node.remove());document.querySelector('#stapGlobalChatLauncher')?.remove();document.querySelector('#stapGlobalChatInbox')?.remove();document.querySelector('#stapGlobalChatLauncher')?.remove();document.querySelector('#stapGlobalChatInbox')?.remove();if(currentUser?.role==='DRIVER'){try{await api('/api/drivers/availability',{method:'PATCH',body:JSON.stringify({status:'OFFLINE'})})}catch(error){console.warn('Could not set driver offline on logout:',error.message)}}if(realtimeSocket){realtimeSocket.disconnect();realtimeSocket=null}if(realtimeFallbackTimer){clearInterval(realtimeFallbackTimer);realtimeFallbackTimer=null}if(realtimeRefreshTimer){clearTimeout(realtimeRefreshTimer);realtimeRefreshTimer=null}token='';currentUser=null;localStorage.removeItem('stap_token');document.body.classList.remove('authenticated','driver-user-mode','customer-user-mode','admin-user-mode','account-open');appPanel.classList.add('hidden');authPanel.classList.remove('hidden');$('#welcome').textContent='';$('#welcomeAvatar').textContent='';$('#accountMeta').textContent='';setPublicAuthVisible(true);const headerAccountLink=$('#headerAccountLink');if(headerAccountLink)headerAccountLink.textContent='Մուտք / Գրանցում';syncCustomerHeader();setMode('login')});
$('#headerCustomerLogout')?.addEventListener('click',()=>$('#logout')?.click());
async function showApp(){try{const data=await api('/api/me');currentUser=data.user;if(currentUser.role==='DRIVER'){try{const vehiclePhoto=await api('/api/driver/vehicle-front-photo');currentUser.vehicleFrontPhoto=vehiclePhoto.photo||null}catch(_){currentUser.vehicleFrontPhoto=null}}if(lockedAppRole&&currentUser.role!==lockedAppRole&&!(lockedAppRole==='ADMIN'&&currentUser.role==='STAFF'))throw new Error(lockedAppRole==='ADMIN'?'Այս էջը հասանելի է միայն ադմինիստրատորին։':'Այս հաշիվը չի համապատասխանում հավելվածի տեսակին։');$('#dashboard').classList.remove('admin-light');document.body.classList.add('authenticated','account-open');document.body.classList.toggle('driver-user-mode',currentUser.role==='DRIVER');document.body.classList.toggle('customer-user-mode',currentUser.role==='CUSTOMER');document.body.classList.toggle('admin-user-mode',currentUser.role==='ADMIN');authPanel.classList.add('hidden');appPanel.classList.remove('hidden');setPublicAuthVisible(false);syncCustomerHeader();const logoutDock=$('.logout-bottom');if(logoutDock&&$('#dashboard')&&currentUser.role!=='CUSTOMER')$('#dashboard').insertAdjacentElement('beforebegin',logoutDock);const headerAccountLink=$('#headerAccountLink');if(headerAccountLink)headerAccountLink.textContent='Պրոֆիլ';$('#welcome').textContent=currentUser.role==='ADMIN'?'':currentUser.name;if(currentUser.role==='ADMIN'&&!$('#adminPublicViewWelcome'))$('#welcome').insertAdjacentHTML('afterend','<a id="adminPublicViewWelcome" class="admin-public-view admin-welcome-public-view" href="/">↗ Հանրային դիտում</a>');const welcomeAvatar=$('#welcomeAvatar');if(welcomeAvatar){welcomeAvatar.textContent=(currentUser.name||'?').trim().charAt(0).toUpperCase();if(currentUser.role==='DRIVER'){try{const photo=await api('/api/drivers/profile-photo');if(photo.photo){welcomeAvatar.textContent='';welcomeAvatar.style.backgroundImage='url("'+photo.photo+'")';welcomeAvatar.classList.add('has-photo')}}catch(_){}}}$('#accountMeta').textContent=currentUser.role==='DRIVER'?[driverAgeLabel(currentUser.dateOfBirth),(currentUser.driverLicenseCategories||[]).join(', '),currentUser.driverTransmission==='MANUAL'?'Մեխանիկական + ավտոմատ':'Ավտոմատ','Ստաժ՝ '+driverExperienceLabel(currentUser.driverExperienceMonths,currentUser.driverLicenseIssuedAt)].filter(Boolean).join(' • '):currentUser.email+' • '+({ADMIN:'Ադմինիստրատոր',STAFF:currentUser.staffTitle||'Աշխատակից',DRIVER:'Վարորդ',CUSTOMER:'Հաճախորդ'}[currentUser.role]);if(currentUser.role==='DRIVER'){const rating=Number(currentUser.rating??currentUser.averageRating??5);const tier=rating>4.9?['ՊԼԱՏԻՆԱ','platinum']:rating>=4.8?['ՈՍԿԻ','gold']:rating>=4.7?['ԱՐԾԱԹ','silver']:rating>=4.5?['ԲՐՈՆԶ','bronze']:['ՎԱՐԿԱՆԻՇ','red'];const welcome=$('#welcome');welcome.querySelector('.driver-rating-tier')?.remove();const badge=document.createElement('span');badge.className='driver-rating-tier rating-'+tier[1];badge.textContent='★ '+rating.toFixed(2)+' · '+tier[0];const accountMeta=$('#accountMeta');if(accountMeta)accountMeta.appendChild(badge);if(currentUser.isVerified){const verified=document.createElement('span');verified.className='driver-verified-check';verified.textContent='✓';verified.title='Հաստատված վարորդ';verified.setAttribute('aria-label','Հաստատված վարորդ');accountMeta?.appendChild(verified);}if(currentUser.role==='DRIVER'&&!welcome.querySelector('#driverWalletQuickButton')){const walletButton=document.createElement('button');walletButton.type='button';walletButton.id='driverWalletQuickButton';walletButton.className='driver-wallet-quick-button';walletButton.setAttribute('aria-label','Բացել հաշվեկշիռը');walletButton.innerHTML='<span aria-hidden="true">◉</span><span>Հաշիվ</span><strong id="driverBalanceAmount">'+money(currentUser.balanceAmd||0)+'</strong>';walletButton.addEventListener('click',()=>openDriverWalletSheet(document.querySelector('#driverBalanceHistoryPanel')));welcome.appendChild(walletButton);}if(currentUser.role==='DRIVER'&&!welcome.querySelector('#driverOrderHistoryQuickButton')){const historyButton=document.createElement('button');historyButton.type='button';historyButton.id='driverOrderHistoryQuickButton';historyButton.className='driver-wallet-quick-button driver-history-quick-button';historyButton.setAttribute('aria-label','Բացել պատվերների պատմությունը');historyButton.innerHTML='<span aria-hidden="true">▤</span><span>Պատվերների պատմություն</span>';historyButton.addEventListener('click',()=>{drawOrders('ALL');setDriverScreen('history');});welcome.appendChild(historyButton);}const accountHead=$('#appPanel .account-head');const logout=$('#logout');if(currentUser.role==='DRIVER'&&logout)logout.textContent='Ելք';if(accountHead&&logout&&!accountHead.contains(logout))accountHead.appendChild(logout);}if(currentUser.role==='ADMIN')await adminView();else if(currentUser.role==='STAFF'){await adminView()}else if(currentUser.role==='DRIVER'){await driverView();if(currentUser.driverDocumentsStatus==='REUPLOAD_REQUIRED'){setDriverScreen('profile');const requiredDocs=document.querySelector('#driverDocsForm');const requiredDetails=requiredDocs?.closest('details');if(requiredDetails)requiredDetails.open=true;requiredDocs?.scrollIntoView({behavior:'smooth',block:'center'});}}else await customerView();connectRealtime();await ensureGlobalChatLauncher()}catch(err){console.error('STAP showApp error:',err);if(err.status===401){token='';localStorage.removeItem('stap_token');currentUser=null;document.body.classList.remove('authenticated','driver-user-mode','customer-user-mode','account-open');$('#welcome').textContent='';$('#welcomeAvatar').textContent='';$('#accountMeta').textContent='';appPanel.classList.add('hidden');authPanel.classList.remove('hidden');setPublicAuthVisible(true);message('#authMessage','Մուտքի ժամկետն ավարտվել է։ Խնդրում ենք կրկին մուտք գործել։',true);return}if(currentUser){document.body.classList.add('authenticated');document.body.classList.toggle('driver-user-mode',currentUser.role==='DRIVER');document.body.classList.toggle('customer-user-mode',currentUser.role==='CUSTOMER');document.body.classList.toggle('admin-user-mode',currentUser.role==='ADMIN');appPanel.classList.remove('hidden');authPanel.classList.add('hidden');message('#appMessage','Պրոֆիլը բացվեց, սակայն որոշ տվյալներ չհաջողվեց բեռնել։ Թարմացրեք էջը։ '+(err.message||''),true);return}message('#authMessage','Կապի կամ սերվերի ժամանակավոր խնդիր է։ Ձեր մուտքը պահպանված է․ փորձեք կրկին թարմացնել էջը։ '+(err.message||''),true);appPanel.classList.add('hidden');authPanel.classList.remove('hidden');setPublicAuthVisible(true)}}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function money(n){return new Intl.NumberFormat('hy-AM').format(n||0)+' ֏'}
function verifiedCheckMark(){return '<span class="verified-check" role="img" aria-label="Վերիֆիկացիան անցած է" title="Վերիֆիկացիան անցած է">✓</span>'}
function fullYearsSince(value){if(!value)return null;const d=new Date(value),now=new Date();if(Number.isNaN(d.getTime())||d>now)return null;let years=now.getFullYear()-d.getFullYear();if(now.getMonth()<d.getMonth()||(now.getMonth()===d.getMonth()&&now.getDate()<d.getDate()))years--;return Math.max(0,years)}
function driverAgeLabel(value){const n=fullYearsSince(value);return n===null?'Տարիքը նշված չէ':n+' տ.'}
function driverExperienceLabel(months,value){let total=Number.isInteger(months)&&months>=0?months:null;if(total===null&&value){const d=new Date(value),now=new Date();if(!Number.isNaN(d.getTime())&&d<=now){total=(now.getFullYear()-d.getFullYear())*12+(now.getMonth()-d.getMonth());if(now.getDate()<d.getDate())total--;total=Math.max(0,total)}}if(total===null)return 'Ստաժը նշված չէ';const y=Math.floor(total/12),m=total%12;return [y?y+' տարի':'',m?m+' ամիս':''].filter(Boolean).join(' ')||'0 ամիս'}

function compressDriverImage(file){return new Promise((resolve,reject)=>{if(!file||!file.type.startsWith('image/'))return reject(new Error('Ընտրեք վավեր լուսանկար։'));const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{try{let scale=Math.min(1,1800/Math.max(img.width,img.height)),quality=.78,data='';const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');for(let attempt=0;attempt<10;attempt++){canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);data=canvas.toDataURL('image/jpeg',quality);const estimatedBytes=Math.ceil((data.length-'data:image/jpeg;base64,'.length)*.75);if(estimatedBytes<=2200000){URL.revokeObjectURL(url);return resolve(data)}if(quality>.55)quality-=.08;else scale*=.82}URL.revokeObjectURL(url);if(data.length>3.1e6)return reject(new Error('Լուսանկարը հնարավոր չեղավ փոքրացնել։ Ընտրեք ավելի փոքր պատկեր։'));resolve(data)}catch(error){URL.revokeObjectURL(url);reject(new Error('Լուսանկարի մշակումը չհաջողվեց։ Փորձեք այլ նկար։'))}};img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Լուսանկարը չի բացվում'))};img.src=url})}
function drivingYears(date){if(!date)return null;const d=new Date(date),n=new Date();if(Number.isNaN(d.getTime())||d>n)return null;let y=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))y--;return Math.max(0,y)}
function experienceLabel(date){const y=drivingYears(date);return y===null?'Ստաժը նշված չէ':y+' տարի'}

async function searchAdminOrderArchive(event){
 event?.preventDefault();const form=$('#adminOrderArchiveForm'),box=$('#adminOrderArchiveResults');if(!form||!box)return;
 const f=new FormData(form),phone=String(f.get('phone')||'').trim(),email=String(f.get('email')||'').trim(),code=String(f.get('code')||'').trim(),status=String(f.get('status')||'ARCHIVE');box.innerHTML='<p class="archive-loading">Որոնվում է արխիվում…</p>';
 try{const params=new URLSearchParams({status});if(phone)params.set('phone',phone);if(email)params.set('email',email);if(code)params.set('code',code);const data=await api('/api/admin/orders/archive?'+params.toString());
 const labels={OPEN:'Սպասվող',ACCEPTED:'Ընդունված',ARRIVED:'Վարորդը տեղում է',IN_PROGRESS:'Ընթացքի մեջ',COMPLETED:'Ավարտված',CANCELLED:'Չեղարկված'};
 box.innerHTML='<div class="archive-result-heading"><strong>Գտնվել է '+data.total+' պատվեր</strong><span>'+(code?'Պատվերի կոդ՝ '+esc(code):phone?'Հեռախոս՝ '+esc(phone):email?'Էլ․ փոստ՝ '+esc(email):'Ըստ ընտրված կարգավիճակի')+'</span>'+(data.orders.length?'<button type="button" class="action secondary" data-export-admin-archive>ՆԵՐԲԵՌՆԵԼ ԱՐԽԻՎԸ</button>':'')+'</div>'+(data.orders.length?data.orders.map(o=>'<article class="archive-order-card"><div class="archive-order-card-top"><strong>#'+esc(String(o.orderCode||'----').padStart(4,'0'))+'</strong><span class="archive-status '+(o.status==='CANCELLED'?'cancelled':'completed')+'">'+esc(labels[o.status]||o.status)+'</span><b>'+money(o.fareAmd)+'</b></div><p><strong>Հաճախորդ՝</strong> '+esc(o.customer?.name||'—')+' · '+esc(o.customer?.phone||o.phonePrimary||'')+'<br><strong>Վարորդ՝</strong> '+esc(o.driver?.name||'Չի նշանակվել')+' · '+esc(o.driver?.phone||'—')+'<br><strong>Երթուղի՝</strong> '+esc(o.pickupAddress)+' → '+esc(o.destinationAddress)+'<br><strong>Պատվերի համար՝</strong> '+esc(o.phonePrimary||'—')+(o.phoneSecondary?' · '+esc(o.phoneSecondary):'')+'<br><strong>Ստեղծվել է՝</strong> '+new Date(o.createdAt).toLocaleString('hy-AM')+(o.completedAt?'<br><strong>Ավարտվել է՝</strong> '+new Date(o.completedAt).toLocaleString('hy-AM'):'')+'</p></article>').join(''):'<div class="admin-orders-empty">Այս որոնմամբ պատվեր չի գտնվել։</div>');
  if(data.orders.length)box.querySelector('[data-export-admin-archive]')?.addEventListener('click',()=>{const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const rows=[['Պատվերի կոդ','Կարգավիճակ','Հաճախորդ','Հեռախոս','Էլ․ փոստ','Վարորդ','Երթուղի','Գումար','Ստեղծվել է'],...data.orders.map(o=>[o.orderCode,o.status,o.customer?.name,o.phonePrimary||o.customer?.phone,o.customer?.email,o.driver?.name,(o.pickupAddress||'')+' → '+(o.destinationAddress||''),o.fareAmd,o.createdAt])];const csv='\uFEFF'+rows.map(row=>row.map(q).join(';')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='STAP-DRIVER-orders-'+new Date().toISOString().slice(0,10)+'.csv';link.click();URL.revokeObjectURL(url)});
 }catch(error){box.innerHTML='<p class="archive-error">'+esc(error.message)+'</p>'}
}
function inspectionPhotoGroups(report,returnReport){
 const groups=[];
 const add=(title,source)=>{if(!source||typeof source!=='object')return;const seen=new Set();for(const [key,value] of Object.entries(source)){const photos=(Array.isArray(value)?value:(typeof value==='string'?[value]:[])).filter(item=>typeof item==='string'&&item.startsWith('data:image/'));if(!photos.length)continue;const unique=photos.filter(src=>{if(seen.has(src))return false;seen.add(src);return true});if(unique.length)groups.push({title:title+' · '+({passportPhotos:'Տեխնիկական անձնագիր',vehicleConditionPhotos:'Մեքենայի ընդհանուր տեսքը',damagePhotos:'Վնասվածքներ',photos:'Լրացուցիչ լուսանկարներ',images:'Լուսանկարներ',returnPhotos:'Վերադարձի լուսանկարներ'}[key]||'Լուսանկարներ'),photos:unique});}};
 add('Մեքենայի ընդունում',report);add('Մեքենայի վերադարձ',returnReport);return groups;
}
function inspectionPhotoMarkup(groups){
 if(!groups.length)return '<p class="inspection-no-photos">Այս պատվերի համար պահպանված լուսանկարներ չկան։</p>';
 return groups.map((group,groupIndex)=>'<h4>'+esc(group.title)+' ('+group.photos.length+')</h4><div class="admin-inspection-images">'+group.photos.map((src,i)=>'<figure><img loading="lazy" src="'+esc(src)+'" alt="'+esc(group.title)+' '+(i+1)+'"><figcaption><a href="'+esc(src)+'" target="_blank" rel="noopener">Մեծ չափով բացել</a><button type="button" class="action inspection-photo-save" data-save-inspection-photo="'+groupIndex+'-'+i+'" data-photo-name="stap-order-photo-'+(groupIndex+1)+'-'+(i+1)+'.jpg">⬇ ՊԱՀՊԱՆԵԼ ՀԵՌԱԽՈՍՈՒՄ</button><small class="inspection-save-hint">Եթե ներբեռնումը չսկսվի՝ բացված նկարին երկար սեղմեք և ընտրեք «Պահպանել նկարը»։</small></figcaption></figure>').join('')+'</div>').join('');
}
function bindInspectionPhotoControls(modal){
 modal.querySelectorAll('.admin-inspection-images img').forEach(img=>img.addEventListener('click',()=>img.classList.toggle('is-zoomed')));
 modal.querySelectorAll('[data-save-inspection-photo]').forEach(button=>button.addEventListener('click',async()=>{
  const figure=button.closest('figure'),img=figure?.querySelector('img');if(!img?.src)return;
  const original=button.textContent;button.disabled=true;button.textContent='ՊԱՏՐԱՍՏՈՒՄ Է…';
  let fallbackTab=null;
  try{
   const response=await fetch(img.src),blob=await response.blob();
   const type=blob.type||'image/jpeg',extension=type.includes('png')?'png':type.includes('webp')?'webp':'jpg';
   const filename=(button.dataset.photoName||'stap-order-photo.jpg').replace(/\.(jpg|jpeg|png|webp)$/i,'.'+extension);
   const file=new File([blob],filename,{type});
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
    await navigator.share({files:[file],title:'STAP DRIVER · Պատվերի լուսանկար'});button.textContent='✓ ՊԱՀՊԱՆՎԵՑ / ԿԻՍՎԵՑ';return;
   }
   const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.rel='noopener';a.style.display='none';document.body.appendChild(a);a.click();a.remove();
   button.textContent='✓ ՆԵՐԲԵՌՆՄԱՆ ՀՐԱՄԱՆԸ ՏՐՎԱԾ Է';
   setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch(error){
   try{const a=document.createElement('a');a.href=img.src;a.target='_blank';a.rel='noopener';a.click();button.textContent='ՆԿԱՐԸ ԲԱՑՎԵՑ․ ԵՐԿԱՐ ՍԵՂՄԵՔ ԵՎ ՊԱՀՊԱՆԵՔ';}
   catch(_){button.textContent='ԲԱՑԵՔ ՆԿԱՐԸ ԵՎ ԵՐԿԱՐ ՍԵՂՄԵՔ՝ ՊԱՀՊԱՆԵԼՈՒ ՀԱՄԱՐ';}
  }finally{button.disabled=false;if(button.textContent==='ՊԱՏՐԱՍՏՈՒՄ Է…')button.textContent=original;}
 }));
 const panel=modal.querySelector('.admin-inspection-modal-panel'),full=document.createElement('button');full.type='button';full.className='action';full.textContent='⛶ ԱՄԲՈՂՋ ԷԿՐԱՆՈՎ';full.addEventListener('click',()=>{if(panel.requestFullscreen)panel.requestFullscreen().catch(()=>{});else panel.classList.toggle('inspection-fullscreen-fallback')});
 modal.querySelector('[data-close-inspection]').insertAdjacentElement('afterend',full);
}
async function loadAdminOrderHistory(){
 const box=$('#adminOrdersHistory');if(!box)return;
 try{
  const data=await api('/api/admin/orders/history');
  const groups=[['OPEN','adminOrdersOpen'],['ACCEPTED','adminOrdersAccepted'],['IN_PROGRESS','adminOrdersProgress'],['COMPLETED','adminOrdersCompleted'],['CANCELLED','adminOrdersCancelled']];
  const labels={OPEN:'Սպասվող / Առկա',ACCEPTED:'Ընդունված',ARRIVED:'Վարորդը տեղում է · մեքենան ստուգված',IN_PROGRESS:'Ուղևորությունը սկսված է',COMPLETED:'Ավարտված',CANCELLED:'Չեղարկված'};
  const icons={OPEN:'🟡',ACCEPTED:'🔵',ARRIVED:'📍',IN_PROGRESS:'🚦',COMPLETED:'✅',CANCELLED:'🔴'};
  const dispatchLabels={NETWORK:'Ընդհանուր ցանց',CATEGORY:'Ըստ կարգի',DIRECT:'Կոնկրետ վարորդ'};
  const card=o=>'<article class="order admin-order-history-item"><div class="rowline"><b class="admin-order-code">#'+esc(String(o.orderCode||'----').padStart(4,'0'))+'</b><strong>'+money(o.fareAmd)+'</strong><span class="muted">'+(icons[o.status]||'📌')+' '+esc(labels[o.status]||o.status)+'</span>'+(o.isTest?'<span class="test-order-badge">ՓՈՐՁՆԱԿԱՆ</span>':'')+'</div><p>Հաճախորդ՝ '+esc(o.customer?.name||'—')+' · '+esc(o.customer?.phone||'')+'<br>Վարորդ՝ '+esc(o.driver?.name||'Դեռ նշանակված չէ')+' · '+esc(o.driver?.phone||'')+'<br>Բաշխում՝ '+esc(dispatchLabels[o.dispatchMode]||'Ընդհանուր ցանց')+(o.serviceTitle?'<br>Ծառայություն՝ '+esc(o.serviceTitle)+(o.serviceRequirements?'<br>Պայմաններ՝ '+esc(o.serviceRequirements):''):'')+(o.serviceId!=='premium-delivery'?'<br>Փոխանցման տուփ՝ '+(o.transmissionType==='MANUAL'?'Մեխանիկական':'Ավտոմատ')+'<br>Շարժիչ՝ '+({PETROL:'Բենզին',ELECTRIC:'Էլեկտրո',HYBRID:'Հիբրիդ'}[o.vehicleFuelType]||'Բենզին'):'')+'<br>Վերցնելու հասցե՝ '+esc(o.pickupAddress)+(o.pickupNote?'<br>Մեկնարկի նշում՝ '+esc(o.pickupNote):'')+'<br>Նպատակակետ՝ '+esc(o.destinationAddress)+(o.destinationNote?'<br>Վերջնակետի նշում՝ '+esc(o.destinationNote):'')+'<br>Հեռախոս՝ '+(o.phonePrimary?'<a class="admin-order-phone-link" href="tel:'+esc(o.phonePrimary)+'">'+esc(o.phonePrimary)+'</a>':'—')+(o.customerOrderNumber?'<br><strong class="admin-customer-order-count">'+(o.customerOrderNumber===1?'Առաջին պատվեր':'Հաճախորդի պատվեր №'+o.customerOrderNumber)+' · Ընդամենը '+(o.customerOrderTotal||o.customerOrderNumber)+' պատվեր</strong>':'')+(o.phoneSecondary?'<br>Լրացուցիչ հեռախոս՝ '+esc(o.phoneSecondary):'')+'<br>Ուղևորներ՝ '+(o.passengerCount||1)+'<br>Պատվերի ժամ՝ '+(o.scheduleType==='NOW'?'Հիմա':o.scheduledAt?new Date(o.scheduledAt).toLocaleString('hy-AM'):'—')+'<br>Ստեղծվել է՝ '+new Date(o.createdAt).toLocaleString('hy-AM')+(o.acceptedAt?'<br>Ընդունվել է՝ '+new Date(o.acceptedAt).toLocaleString('hy-AM'):'')+(o.arrivedAt?'<br>Տեղում է՝ '+new Date(o.arrivedAt).toLocaleString('hy-AM'):'')+(o.vehicleInspectionPassed?'<br>Մեքենայի ստուգում՝ համապատասխանում է':'')+(o.driverCancellationReason?'<br>Վարորդի չեղարկման պատճառ՝ '+esc(o.driverCancellationReason):'')+(o.driverFeedbackTags?.length?'<br>Վարորդի նշումներ՝ '+esc(o.driverFeedbackTags.join(' · '))+(o.driverFeedbackComment?' — '+esc(o.driverFeedbackComment):''):'')+(o.completedAt?'<br>Ավարտվել է՝ '+new Date(o.completedAt).toLocaleString('hy-AM'):'')+'</p>'+(o.vehicleInspectionPassed?'<button type="button" class="action admin-inspection-view-btn" data-admin-inspection="'+o.id+'">📷 ԴԻՏԵԼ ԶՆՆՄԱՆ ԼՈՒՍԱՆԿԱՐՆԵՐԸ</button>':'')+(o.status!=='CANCELLED'?'<button class="action admin-cancel-order-btn" data-admin-cancel-order="'+o.id+'">⛔ Չեղարկել պատվերը</button>':'<span class="admin-order-cancelled">🔴 Պատվերը չեղարկված է</span>')+'<button type="button" class="action stap-order-chat-button" data-order-chat="'+o.id+'" data-order-code="'+esc(String(o.orderCode||'----'))+'">💬 ՉԱԹ</button></article>';
  for(const [status,id] of groups){const target=$('#'+id);if(!target)continue;const list=data.orders.filter(o=>status==='ACCEPTED'?['ACCEPTED','EN_ROUTE','ARRIVED'].includes(o.status):o.status===status);target.innerHTML=list.length?list.map(card).join(''):'<div class="admin-orders-empty">📭 Այս բաժնում պատվերներ դեռ չկան։</div>';const count=$('[data-admin-order-tab="'+status+'"] .admin-order-tab-count');if(count)count.textContent=list.length}
  box.querySelectorAll('[data-admin-inspection]').forEach(button=>button.onclick=async()=>{
   button.disabled=true;
   try{
    const data=await api('/api/admin/orders/'+button.dataset.adminInspection+'/inspection'),report=data.inspection||{};
    const groups=inspectionPhotoGroups(report,data.returnInspection);
    const modal=document.createElement('div');modal.className='admin-inspection-modal';
    modal.innerHTML='<section class="admin-inspection-modal-panel"><button type="button" class="action" data-close-inspection>ՓԱԿԵԼ ✕</button><h3>Պատվերի բոլոր զննման լուսանկարները · #'+esc(String(data.order?.orderCode||'----'))+'</h3><p>Վարորդ՝ '+esc(report.driverName||data.returnInspection?.driverName||'—')+' · Ավարտվել է՝ '+esc(data.order?.completedAt?new Date(data.order.completedAt).toLocaleString('hy-AM'):'—')+'</p><p class="inspection-view-hint">Սեղմեք նկարի վրա՝ մեծացնելու համար։ Կարող եք բացել առանձին պատուհանում, ամբողջ էկրանով դիտել կամ պահպանել։</p>'+inspectionPhotoMarkup(groups)+'</section>';
    document.body.appendChild(modal);bindInspectionPhotoControls(modal);modal.querySelector('[data-close-inspection]').onclick=()=>modal.remove();/* This view closes only when its explicit close button is pressed. */
   }catch(error){message('#appMessage',error.message,true)}finally{button.disabled=false}
  });
  box.querySelectorAll('[data-admin-cancel-order]').forEach(button=>button.onclick=async()=>{if(!confirm('Չեղարկե՞լ պատվերը ցանկացած ընթացիկ փուլում։ Ուղևորը և վարորդները ծանուցում կստանան։'))return;button.disabled=true;try{const result=await api('/api/admin/orders/'+button.dataset.adminCancelOrder+'/cancel',{method:'POST',body:'{}'});message('#appMessage',result.message||'Պատվերը չեղարկվեց։');await loadAdminOrderHistory()}catch(error){button.disabled=false;message('#appMessage',error.message,true)}});
 }catch(err){box.textContent=err.message;message('#appMessage',err.message,true)}
}
function enhanceAdminBookingForm(form){
 if(!form||form.dataset.neonReady==='true')return;
 form.dataset.neonReady='true';
 form.classList.add('neon-dispatch-form','customer-luxury-booking','admin-shared-booking-form');
 const heading=form.querySelector('.booking-form-heading');
 if(heading){
  heading.querySelector('h3').textContent='Նոր պատվեր';
  heading.querySelector('p').textContent='Լրացրեք պատվերի տվյալները նույն հերթականությամբ, ինչ հաճախորդի էջում։';
 }
 const service=form.querySelector('[name="serviceId"]')?.closest('label');
 const groups=[
  ['customer-luxury-group admin-time-group','◷','Ժամանակ',['[name="scheduleType"]','[name="scheduledAtLocal"]','#adminOrderScheduleDateWrap','.urgent-order-toggle']],
  ['customer-luxury-group admin-vehicle-group','🚘','Փոխանցման տուփ և վառելիք',['[name="transmissionType"]','[name="vehicleFuelType"]']],
  ['customer-luxury-group admin-route-group','⌖','Մեկնարկի և նշանակման հասցեներ',['.district-picker-wrap','.district-street-picker','[name="pickupAddress"]','[name="pickupNote"]','[name="destinationAddress"]','[name="destinationNote"]']],
  ['customer-luxury-group admin-contact-group','♟','Ուղևորների քանակ և կապ',['[name="passengerCount"]','[name="phonePrimary"]','[name="phoneSecondary"]']],
  ['customer-luxury-group admin-price-group','₽','Երթուղի և արժեք',['[name="extraChargeAmd"]','[name="fareAmd"]','[data-fare-breakdown]','[data-route-preview]']],
  ['customer-luxury-group admin-dispatch-group','✦','Պատվերի կառավարում',['[name="dispatchMode"]','[name="driverId"]','[name="note"]','[name="isTest"]']]
 ];
 const used=new Set([heading,service].filter(Boolean));
 const addSection=(className,icon,title,nodes)=>{
  const section=document.createElement('section');section.className=className;
  const h=document.createElement('h4');h.innerHTML='<span>'+icon+'</span>'+title;section.appendChild(h);
  nodes.forEach(node=>{if(node&&!used.has(node)&&node.parentElement===form){used.add(node);section.appendChild(node)}});
  if(section.children.length>1)form.appendChild(section);
 };
 if(service){
  const section=document.createElement('section');section.className='customer-luxury-group admin-service-group';
  const h=document.createElement('h4');h.innerHTML='<span>✦</span>Ծառայություն';section.appendChild(h);
  used.add(service);section.appendChild(service);form.appendChild(section);
 }
 for(const [className,icon,title,selectors] of groups){
  const nodes=[...form.children].filter(node=>!used.has(node)&&selectors.some(sel=>node.matches?.(sel)||node.querySelector?.(sel)));
  addSection(className,icon,title,nodes);
 }
 const submit=form.querySelector('button[type="submit"],button:not([type])');
 if(submit){
  submit.classList.add('customer-luxury-submit');
  submit.textContent='ՀԱՍՏԱՏԵԼ ՊԱՏՎԵՐԸ';
  form.appendChild(submit);
 }
 form.querySelectorAll('input[name="phonePrimary"],input[name="phoneSecondary"],input[name="note"]').forEach(input=>{
  if(input.closest('label'))return;
  const label=document.createElement('label');label.className='admin-form-field neon-input-label';
  const span=document.createElement('span');span.textContent=input.name==='phonePrimary'?'Հեռախոսահամար':input.name==='phoneSecondary'?'Լրացուցիչ հեռախոսահամար':'Լրացուցիչ նշումներ';
  input.parentNode.insertBefore(label,input);label.append(span,input);
 });
 const schedule=form.querySelector('[name="scheduleType"]');
 if(schedule&&!schedule.dataset.customerSegmented){
  schedule.dataset.customerSegmented='1';
  const labels={NOW:'Հիմա',TODAY:'Այսօր',TOMORROW:'Վաղը',SCHEDULED:'Նախնական օր և ժամ'};
  const choices=document.createElement('div');choices.className='customer-segments customer-time-segments admin-time-segments';
  [...schedule.options].forEach(option=>{
   const button=document.createElement('button');button.type='button';button.textContent=labels[option.value]||option.textContent;
   button.classList.toggle('active',option.selected);
   button.addEventListener('click',()=>{schedule.value=option.value;schedule.dispatchEvent(new Event('change',{bubbles:true}));choices.querySelectorAll('button').forEach(item=>item.classList.toggle('active',item===button));});
   choices.appendChild(button);
  });
  schedule.hidden=true;schedule.insertAdjacentElement('afterend',choices);
  schedule.addEventListener('change',()=>choices.querySelectorAll('button').forEach((button,index)=>button.classList.toggle('active',schedule.options[index]?.selected)));
 }
 const fuel=form.querySelector('[name="vehicleFuelType"]')?.closest('label')?.querySelector('span');
 if(fuel)fuel.textContent='ՎԱՌԵԼԻՔ';
 const transmission=form.querySelector('[name="transmissionType"]')?.closest('label')?.querySelector('span');
 if(transmission)transmission.textContent='ՓՈԽԱՆՑՄԱՆ ՏՈՒՓ';
 const makeAdminSegments=(select,labels,cls)=>{
  if(!select||select.dataset.customerSegmented==='1')return;
  select.dataset.customerSegmented='1';
  const choices=document.createElement('div');choices.className='customer-segments '+cls;
  [...select.options].forEach((option,index)=>{
   const button=document.createElement('button');button.type='button';button.textContent=labels[index]||option.textContent;button.classList.toggle('active',option.selected);
   button.addEventListener('click',()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));choices.querySelectorAll('button').forEach(item=>item.classList.toggle('active',item===button));});
   choices.appendChild(button);
  });
  select.hidden=true;select.insertAdjacentElement('afterend',choices);
  select.addEventListener('change',()=>choices.querySelectorAll('button').forEach((button,index)=>button.classList.toggle('active',select.options[index]?.selected)));
 };
 makeAdminSegments(form.querySelector('[name="transmissionType"]'),['Ավտոմատ','Մեխանիկական'],'customer-transmission-segments');
 makeAdminSegments(form.querySelector('[name="vehicleFuelType"]'),['Բենզին','Էլեկտրո','Հիբրիդ'],'customer-fuel-segments');
}
function setupAdminOrdersTabs(){
 const archiveForm=$('#adminOrderArchiveForm');if(archiveForm){if(!archiveForm.querySelector('[name="code"]')){const label=document.createElement('label');label.className='admin-form-field';label.innerHTML='<span>Պատվերի 4 նիշանոց կոդ</span><input name="code" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="Օրինակ՝ 0427">';const submit=archiveForm.querySelector('button[type="submit"],button:not([type])');archiveForm.insertBefore(label,submit||null)}archiveForm.addEventListener('submit',searchAdminOrderArchive);}
 const panel=$('#adminOrdersPanel'),box=$('#adminOrdersHistory'),create=$('#adminCreateOrderPanel');if(!panel||!box||!create)return;
 const nav=document.createElement('nav');nav.className='admin-order-subnav';nav.setAttribute('aria-label','Պատվերների բաժիններ');
 const tabs=[['FORM','📝 Նոր պատվերի ձևակերպում',null],['OPEN','🟡 Սպասվող / Առկա','OPEN'],['ACCEPTED','🔵 Ընդունված / Տեղում','ACCEPTED'],['IN_PROGRESS','🚦 Ընթացքի մեջ','IN_PROGRESS'],['COMPLETED','✅ Ավարտված','COMPLETED'],['CANCELLED','🔴 Չեղարկված','CANCELLED']];
 nav.innerHTML=tabs.map(([key,label,status])=>'<button type="button" data-admin-order-tab="'+key+'">'+label+(status?'<span class="admin-order-tab-count">0</span>':'')+'</button>').join('');
 panel.insertBefore(nav,box);
 box.innerHTML='<section id="adminOrdersOpen" class="admin-order-list stack"></section><section id="adminOrdersAccepted" class="admin-order-list stack" hidden></section><section id="adminOrdersProgress" class="admin-order-list stack" hidden></section><section id="adminOrdersCompleted" class="admin-order-list stack" hidden></section><section id="adminOrdersCancelled" class="admin-order-list stack" hidden></section>';
 create.classList.add('admin-order-form-pane');create.style.display='none';panel.appendChild(create);
 const panes={FORM:create,OPEN:$('#adminOrdersOpen'),ACCEPTED:$('#adminOrdersAccepted'),IN_PROGRESS:$('#adminOrdersProgress'),COMPLETED:$('#adminOrdersCompleted'),CANCELLED:$('#adminOrdersCancelled')};
 const buttons=[...nav.querySelectorAll('[data-admin-order-tab]')];
 const show=key=>{buttons.forEach(b=>b.classList.toggle('active',b.dataset.adminOrderTab===key));Object.entries(panes).forEach(([k,el])=>{if(el){el.hidden=k!=='FORM'&&k!==key;if(k==='FORM')el.style.display=key==='FORM'?'':'none'}});if(key!=='FORM')loadAdminOrderHistory()};
 buttons.forEach(b=>b.onclick=()=>show(b.dataset.adminOrderTab));
 const form=$('#adminTestOrderForm'),mode=form?.querySelector('[name="dispatchMode"]'),driver=form?.querySelector('[name="driverId"]');
 const updateDispatchFields=()=>{if(driver){const field=driver.closest('.admin-form-field')||driver;field.style.display=mode?.value==='DIRECT'?'':'none'}};
 mode?.addEventListener('change',updateDispatchFields);updateDispatchFields();Object.values(panes).forEach(el=>{if(el){el.hidden=true;if(el===create)el.style.display='none'}});
}

async function loadAdminCustomers(){
 const panel=$('#adminCustomersPanel'),list=$('#adminCustomersList'),search=$('#adminCustomerSearch'),typeFilter=$('#adminCustomerType'),sortFilter=$('#adminCustomerSort');if(!panel||!list)return;
 list.innerHTML='<p class="empty-state">Բեռնվում են պատվիրատուների տվյալները…</p>';
 try{
  const data=await api('/api/admin/customers');
  const customers=data.customers||[];
  const render=()=>{
   const query=String(search?.value||'').trim().toLowerCase();
   let filtered=customers.filter(c=>[c.name,c.phone,c.email,...(c.orders||[]).map(o=>o.phonePrimary)].join(' ').toLowerCase().includes(query));if(typeFilter?.value==='REGISTERED')filtered=filtered.filter(c=>!String(c.email||'').endsWith('@guest.stap.invalid'));else if(typeFilter?.value==='GUEST')filtered=filtered.filter(c=>String(c.email||'').endsWith('@guest.stap.invalid'));if(sortFilter?.value==='ORDERS')filtered.sort((a,b)=>b.totalOrders-a.totalOrders);else if(sortFilter?.value==='RATING')filtered.sort((a,b)=>b.rating-a.rating);else filtered.sort((a,b)=>new Date(b.orders?.[0]?.createdAt||b.createdAt)-new Date(a.orders?.[0]?.createdAt||a.createdAt));
   list.innerHTML=filtered.length?filtered.map(c=>{
    const phone=String(c.phone||c.orders?.find(o=>o.phonePrimary)?.phonePrimary||'').trim();
    const tel=phone.replace(/[^0-9+]/g,'');
    const orders=c.orders||[];
    const ratingMarkup=orders.flatMap(o=>(o.ratings||[]).map(r=>'<div class="admin-customer-rating"><strong>★ '+r.score+'/5 · '+(r.fromUser?.role==='DRIVER'?'Վարորդը գնահատել է պատվիրատուին':'Պատվիրատուն գնահատել է վարորդին')+'</strong><span>Գնահատող՝ '+esc(r.fromUser?.name||'Օգտատեր')+' · '+esc(r.fromUser?.phone||'—')+' → Գնահատված՝ '+esc(r.toUser?.name||'—')+'</span><small>Պատճառ՝ '+esc((r.reasonTags||[]).join(' · ')||'Նշված չէ')+' · Մեկնաբանություն՝ '+esc(r.comment||'Չկա')+' · '+new Date(r.createdAt).toLocaleString('hy-AM')+'</small></div>')).join('');
    const orderMarkup=orders.length?orders.map(o=>{
     const status={OPEN:'Սպասվող',ACCEPTED:'Ընդունված',ARRIVED:'Վարորդը տեղում է',IN_PROGRESS:'Ընթացքում',COMPLETED:'Ավարտված',CANCELLED:'Չեղարկված'}[o.status]||o.status;
     const driver=o.driver?.name||'Վարորդ չի նշանակվել';
     return '<article class="admin-customer-order"><div class="admin-customer-order-head"><b>Պատվեր #'+esc(String(o.orderCode||'----').padStart(4,'0'))+'</b><strong>'+money(o.fareAmd)+'</strong><span>'+esc(status)+'</span></div><p><b>Երթուղի՝</b> '+esc(o.pickupAddress)+' → '+esc(o.destinationAddress)+'<br><b>Վարորդ՝</b> '+esc(driver)+(o.driver?.phone?' · '+esc(o.driver.phone):'')+'<br><b>Ծառայություն՝</b> '+esc(o.serviceTitle||'Սովորական սթափ վարորդ')+(o.serviceRequirements?' · '+esc(o.serviceRequirements):'')+'<br><b>Ուղևորներ՝</b> '+(o.passengerCount||1)+' · <b>Շրջաններ՝</b> '+esc((o.routeDistricts||[]).join(' → ')||'—')+'<br><b>Պատվերի հեռախոս՝</b> '+esc(o.phonePrimary||phone||'—')+(o.phoneSecondary?' · '+esc(o.phoneSecondary):'')+'<br><b>Երկրորդ հեռախոս՝</b> '+esc(o.phoneSecondary||'—')+'<br><b>Մեքենա՝</b> '+esc([o.vehicleMake,o.vehicleModel,o.vehicleYear,o.vehiclePlate].filter(Boolean).join(' · ')||'—')+'<br><b>Փոխանցման տուփ՝</b> '+esc(o.transmissionType||'—')+' · <b>Վառելիք՝</b> '+esc(o.vehicleFuelType||'—')+'<br><b>Ժամանակացույց՝</b> '+esc(o.scheduleType||'—')+(o.scheduledAt?' · '+new Date(o.scheduledAt).toLocaleString('hy-AM'):'')+'<br><b>Վճար՝</b> '+money(o.fareAmd)+' · <b>Շտապ՝</b> '+(o.isUrgent?'Այո':'Ոչ')+' · <b>Մոտեցման վճար՝</b> '+money(o.approachFeeAmd||0)+'<br><b>Նշումներ՝</b> '+esc([o.note,o.pickupNote,o.destinationNote].filter(Boolean).join(' · ')||'Չկան')+'<br><b>Ամսաթիվ՝</b> '+new Date(o.createdAt).toLocaleString('hy-AM')+(o.completedAt?' · <b>Ավարտվել է՝</b> '+new Date(o.completedAt).toLocaleString('hy-AM'):'')+'</p><button type="button" class="action stap-order-chat-button" data-order-chat="'+o.id+'" data-order-code="'+esc(String(o.orderCode||'----'))+'">💬 ՉԱԹ</button></article>';
    }).join(''):'<p class="empty-state">Պատվերներ դեռ չկան։</p>';
    return '<article class="admin-customer-card" data-customer-search="'+esc([c.name,phone,c.email].join(' ').toLowerCase())+'"><div class="admin-customer-top"><div><span class="archive-kicker">'+(c.email?.endsWith('@guest.stap.invalid')?'ՀՅՈՒՐ ՊԱՏՎԻՐԱՏՈՒ':'ԳՐԱՆՑՎԱԾ ՊԱՏՎԻՐԱՏՈՒ')+'</span><h4>'+esc(c.name||'Անանուն պատվիրատու')+'</h4><a class="admin-order-phone-link" href="tel:'+esc(tel)+'">'+esc(phone||'Հեռախոսը բացակայում է')+'</a></div><strong class="admin-customer-score">★ '+Number(c.rating??5).toFixed(2)+'/5 <small>('+Number(c.ratingCount||0)+' գնահատական)</small></strong></div><div class="admin-customer-stats"><span><b>'+c.totalOrders+'</b> Բոլոր պատվերները</span><span><b>'+c.completedOrders+'</b> Ավարտված</span><span><b>'+c.cancelledOrders+'</b> Չեղարկված</span><span><b>'+money(c.totalSpentAmd)+'</b> Ծախսված</span></div><button type="button" class="action admin-customer-pdf" data-customer-pdf="'+esc(c.id)+'">ԱՐԽԻՎԱՑՆԵԼ PDF-ՈՎ</button><details class="admin-customer-details"><summary>Բացել հաճախորդի ամբողջական պատմությունը</summary><div class="admin-customer-history"><h5>Ուղևորություններ և պատվերներ ('+orders.length+')</h5>'+orderMarkup+'<h5>Գնահատականներ, պատճառներ և նշումներ</h5>'+(ratingMarkup||'<p class="empty-state">Գնահատականներ դեռ չկան։</p>')+'<p class="admin-customer-meta">Գրանցման / առաջին պատվերի ամսաթիվ՝ '+new Date(c.createdAt).toLocaleString('hy-AM')+' · Էլ․ փոստ՝ '+esc(c.email||'—')+'</p></div></details></article>';
   }).join(''):'<p class="empty-state">Այս որոնմամբ պատվիրատու չի գտնվել։</p>';
   const count=$('#adminCustomersCount');if(count)count.textContent=filtered.length+' / '+customers.length;
  };
  if(search)search.oninput=render;if(typeFilter)typeFilter.onchange=render;if(sortFilter)sortFilter.onchange=render;
  render();
 }catch(error){list.innerHTML='<p class="archive-error">'+esc(error.message)+'</p>'}
}
 
async function adminView(){const isRootAdmin=currentUser?.role==='ADMIN',staffPermissions=currentUser?.staffPermissions||[];const canAdminPermission=permission=>isRootAdmin||staffPermissions.includes(permission)||(permission.endsWith('.read')&&staffPermissions.includes(permission.replace('.read','.manage')));const [d,walletSettings,serviceData]=await Promise.all([canAdminPermission('drivers.read')?api('/api/admin/drivers'):canAdminPermission('finance.read')?api('/api/admin/finance/drivers'):{drivers:[]},canAdminPermission('finance.manage')?api('/api/admin/wallet-settings'):{minimumBalanceAmd:0},api('/api/tariffs')]);const adminServices=serviceData.tariffs||[];$('#dashboard').classList.add('admin-light');const onlineDrivers=d.drivers.filter(x=>x.driverAvailability==='ONLINE').length,busyDrivers=d.drivers.filter(x=>x.driverAvailability==='BUSY').length,offlineDrivers=d.drivers.length-onlineDrivers-busyDrivers;$('#dashboard').innerHTML='<header class="admin-dashboard-header"><div><strong>Բարի գալուստ, '+(isRootAdmin?'Ադմինիստրատոր':esc(currentUser?.name||'Աշխատակից'))+'</strong><span>STAP DRIVER · '+(isRootAdmin?'Կառավարման վահանակ':'Աշխատակցի աշխատանքային տարածք')+'</span></div></header><div class="admin-overview"><div class="metric-card"><span>ՕՆԼԱՅՆ ՎԱՐՈՐԴՆԵՐ</span><strong data-admin-online-count>'+onlineDrivers+'</strong></div><div class="metric-card"><span>ԶԲԱՂՎԱԾ ՎԱՐՈՐԴՆԵՐ</span><strong data-admin-busy-count>'+busyDrivers+'</strong></div><div class="metric-card"><span>ՀԱՎԵԼՎԱԾՈՒՄ ՉԿԱՆ</span><strong data-admin-offline-count>'+offlineDrivers+'</strong></div></div><section id="adminBalanceSettings" class="admin-drivers-panel"><div class="admin-panel-heading"><h3 class="section-title">Վարորդի նվազագույն հաշվեկշիռ</h3><p>Պատվերի 25% միջնորդավճարը գանձելուց հետո հաշվեկշիռը չպետք է իջնի այս սահմանից։</p></div><form id="walletSettingsForm" class="inline-form"><label>Նվազագույն մնացորդ՝ դրամով<input name="minimumBalanceAmd" type="number" min="0" max="100000000" step="100" value="'+walletSettings.minimumBalanceAmd+'" required></label><button class="action" type="submit">Պահպանել սահմանաչափը</button><strong>Ընթացիկ՝ '+money(walletSettings.minimumBalanceAmd)+'</strong></form><p id="walletSettingsMessage"></p></section><section id="adminDriversPanel" class="admin-drivers-panel"><div class="admin-panel-heading"><h3 class="section-title">Վարորդներ</h3><p>Ընտրեք վարորդի պրոֆիլը՝ ամբողջական կառավարման գործիքները բացելու համար</p></div><input id="driverSearch" class="admin-search" placeholder="Որոնել անունով, հեռախոսով կամ էլ․ փոստով"><form id="convertDriverForm" class="inline-form"><input name="email" type="email" placeholder="Հաճախորդի էլ․ փոստը՝ վարորդ դարձնելու համար" required><input name="driverLicense" placeholder="Վարորդական իրավունքի տվյալներ" required minlength="3" maxlength="100><button class="action" type="submit">Փոխել վարորդի</button></form><form id="deleteAccountForm" class="inline-form"><input name="email" type="email" placeholder="Հեռացնել հաշիվը՝ էլ․ փոստով" required><button class="action secondary" type="submit">Հեռացնել հաշիվը</button></form><section class="driver-status-group"><h3>Հաստատված վարորդներ</h3><div id="drivers-approved" class="stack"></div></section><section class="driver-status-group"><h3>Ստուգման սպասող</h3><div id="drivers-pending" class="stack"></div></section><section class="driver-status-group"><h3>Մերժված / Չեղարկված</h3><div id="drivers-rejected" class="stack"></div></section></section><section id="adminCustomersPanel" class="admin-drivers-panel"><div class="admin-panel-heading"><h3 class="section-title">Պատվիրատուներ</h3><p>Գրանցված և առանց գրանցման պատվեր կատարած բոլոր հաճախորդները՝ ըստ հեռախոսահամարի միասնական պատմությամբ։</p></div><div class="admin-customer-toolbar"><input id="adminCustomerSearch" class="admin-search" type="search" placeholder="Որոնել անունով, հեռախոսով կամ էլ․ փոստով"><select id="adminCustomerType" aria-label="Պատվիրատուի տեսակ"><option value="ALL">Բոլոր պատվիրատուները</option><option value="REGISTERED">Գրանցված հաշիվներ</option><option value="GUEST">Առանց գրանցման պատվերներ</option></select><select id="adminCustomerSort" aria-label="Դասավորել"><option value="RECENT">Վերջին ակտիվությամբ</option><option value="ORDERS">Պատվերների քանակով</option><option value="RATING">Վարկանիշով</option></select><strong id="adminCustomersCount">Բեռնվում է…</strong></div><div id="adminCustomersList" class="stack"><p class="empty-state">Բեռնվում է…</p></div></section><section id="adminOrdersPanel" class="admin-drivers-panel"><div class="admin-panel-heading"><h3 class="section-title">Պատվերների ամբողջական պատմություն</h3><p>Բոլոր իրական և փորձնական պատվերները՝ սպասվող, ընթացքի մեջ, կատարված և չեղարկված կարգավիճակներով։</p></div><div class="admin-order-archive-tools"><div><span class="archive-kicker">STAP · ORDER ARCHIVE</span><h4>Պատվերների արխիվի որոնում</h4><p>Գտեք ավարտված, չեղարկված կամ ցանկացած կարգավիճակի պատվեր՝ հեռախոսահամարով</p></div><form id="adminOrderArchiveForm" class="admin-order-archive-form"><label>Հեռախոսահամար<input name="phone" type="tel" placeholder="Հեռախոս կամ համարի մի մասը"></label><label>Էլ․ փոստ<input name="email" type="search" placeholder="Էլ․ փոստ կամ դրա մի մասը"></label><label>Պատվերի կոդ<input name="code" type="text" placeholder="Պատվերի կոդ"></label><label>Պատվերի կարգավիճակ<select name="status"><option value="ARCHIVE">Արխիվ՝ ավարտված և չեղարկված</option><option value="ALL">Բոլոր պատվերները</option><option value="COMPLETED">Ավարտված</option><option value="CANCELLED">Չեղարկված</option><option value="OPEN">Սպասվող</option><option value="ACCEPTED">Ընդունված</option><option value="IN_PROGRESS">Ընթացքի մեջ</option></select></label><button class="action" type="submit">ՈՐՈՆԵԼ ԱՐԽԻՎՈՒՄ</button></form><div id="adminOrderArchiveResults" class="admin-order-archive-results" aria-live="polite"></div></div><div id="adminOrdersHistory" class="stack"><p class="empty-state">Բեռնվում է պատվերների պատմությունը…</p></div></section><section id="adminCreateOrderPanel" class="admin-drivers-panel test-orders-panel"><div class="admin-panel-heading"><h3 class="section-title">Ադմինի կողմից պատվերի ստեղծում</h3><p>Ստեղծեք իրական կամ փորձնական պատվեր։ Իրական պատվերի դեպքում վարորդի ընդունման պահին կգանձվի 25% միջնորդավճար։</p></div><form id="adminTestOrderForm" class="inline-form"><select name="isTest"><option value="false" selected>Իրական պատվեր</option><option value="true">Փորձնական պատվեր</option></select><label class="admin-form-field"><span>ՊԱՏՎԵՐԻ ԾԱՌԱՅՈՒԹՅՈՒՆ</span><select name="serviceId"><option value="">Ստանդարտ ուղևորափոխադրում</option>'+adminServices.map(item=>'<option value="'+esc(item.id)+'" data-price="'+Number(item.priceAmd||0)+'" data-dispatch="'+esc(item.dispatchMode||'NETWORK')+'" data-capability="'+esc(item.requiredCapability||'')+'" data-requirement="'+esc(item.requirements||item.description||'')+'" data-extra-info="'+esc(item.extraInfo||'')+'">'+esc(item.title)+' · '+money(item.priceAmd||0)+'</option>').join('')+'</select></label><div class="admin-vehicle-inputs"><label class="admin-form-field"><span>ՓՈԽԱՆՑՄԱՆ ՏՈՒՓ</span><select name="transmissionType"><option value="AUTOMATIC" selected>Ավտոմատ</option><option value="MANUAL">Մեխանիկական</option></select></label><label class="admin-form-field"><span>ՎԱՌԵԼԻՔ</span><select name="vehicleFuelType"><option value="PETROL" selected>Բենզին</option><option value="ELECTRIC">Էլեկտրո</option><option value="HYBRID">Հիբրիդ</option></select></label></div><div id="customerServiceDetails" class="customer-service-details" hidden></div><section class="premium-delivery-fields" id="premiumDeliveryFields" hidden><div class="premium-delivery-heading"><span>STAP DRIVER · DELIVERY</span><h4>📦 ԱՌԱՔՄԱՆ ՊԱՏՎԵՐ</h4></div><div class="delivery-contact-pair"><section class="delivery-contact-card"><h5>ՈՒՂԱՐԿՈՂ</h5><label>Անուն<input name="senderName" required></label><label>Հեռախոս<input name="senderPhone" required type="tel"></label><label>Հասցե<input name="pickupAddress" required></label></section><section class="delivery-contact-card"><h5>ՍՏԱՑՈՂ</h5><label>Անուն<input name="recipientName" required></label><label>Հեռախոս<input name="recipientPhone" required type="tel"></label><label>Հասցե<input name="destinationAddress" required></label></section></div><label class="parcel-acceptance delivery-consent-check"><input type="checkbox" name="parcelAccepted" required><span>Հաստատում եմ՝ առաքանին մինչև 10 կգ է, բաց, տեսանելի, ստուգելի, թափանցիկ, չկոտրվող և չփչացող։</span></label></section><label class="admin-form-field"><span>Վերցնելու հասցե</span><input name="pickupAddress" required minlength="3" placeholder="Փողոց, շենքի համար կամ օբյեկտ"></label><label class="admin-form-field route-note-field"><span>Մեկնարկի վայրի լրացուցիչ նշում (ըստ ցանկության)</span><textarea name="pickupNote" rows="2" maxlength="500" placeholder="Օրինակ՝ մուտքը բակի կողմից, զանգահարել ժամանելիս"></textarea></label><label class="admin-form-field"><span>Նպատակակետի հասցե</span><input name="destinationAddress" required minlength="3" placeholder="Փողոց, շենքի համար կամ օբյեկտ"></label><label class="admin-form-field route-note-field"><span>Վերջնակետի վայրի լրացուցիչ նշում (ըստ ցանկության)</span><textarea name="destinationNote" rows="2" maxlength="500" placeholder="Օրինակ՝ մուտքը գլխավոր դռնից, սպասել դարպասի մոտ"></textarea></label><label class="admin-form-field"><span>Պատվիրատուի անունը (ադմինը լրացնում է)</span><input name="customerName" minlength="2" maxlength="120" placeholder="Անուն Ազգանուն"></label><input name="phonePrimary" type="tel" required minlength="5" maxlength="30" placeholder="Հեռախոսահամար 1"><input name="phoneSecondary" type="tel" minlength="5" maxlength="30" placeholder="Հեռախոսահամար 2 (ըստ ցանկության)"><label class="admin-form-field"><span>👥 ՈՒՂԵՎՈՐՆԵՐԻ ՔԱՆԱԿԸ</span><input name="passengerCount" type="number" min="1" max="8" step="1" value="1" required></label><label class="fare-field"><span>Լրացուցիչ հավելավճար՝ դրամով</span><input name="extraChargeAmd" type="number" min="0" max="1000000" step="100" value="0"></label><label class="fare-field"><span>Վերջնական գումար՝ դրամով</span><input name="fareAmd" type="number" readonly required></label><p class="fare-breakdown" data-fare-breakdown></p><p class="route-preview" data-route-preview>Նշեք երկու հասցեները․ համակարգը քարտեզով կհաշվի երթուղին և գինը։</p><label class="admin-form-field"><span>Պատվերի ժամանակը</span><select name="scheduleType" id="adminOrderScheduleType"><option value="NOW" selected>⚡ Հիմա</option><option value="TODAY">📅 Այսօր</option><option value="TOMORROW">🌅 Վաղը</option><option value="SCHEDULED">🗓️ Նախնական ամսաթվով</option></select></label><label class="admin-form-field hidden" id="adminOrderScheduleDateWrap"><span>Ամսաթիվ և ժամ</span><input name="scheduledAtLocal" id="adminOrderScheduledAt" type="datetime-local"></label><label class="admin-form-field"><span>Պատվերի բաշխման եղանակ</span><select name="dispatchMode"><option value="NETWORK" selected>Տեղադրել ցանցում՝ բոլոր վարորդներին</option><option value="CATEGORY">Բաշխել համապատասխան վարորդներին</option><option value="DIRECT">Նշանակել կոնկրետ վարորդի</option></select></label><label class="admin-form-field"><span>Կոնկրետ վարորդ</span><select name="driverId"><option value="">Ընտրեք վարորդին</option>'+d.drivers.filter(x=>x.isVerified&&!x.isBlocked).map(x=>'<option value="'+x.id+'">'+esc(x.name)+' · '+esc((x.driverLicenseCategories||[]).join(', '))+'</option>').join('')+'</select></label><input name="note" placeholder="Նշում (ըստ ցանկության)"><button class="action" type="submit">ՍՏԵՂԾԵԼ ՊԱՏՎԵՐ</button></form><div id="adminTestOrders" class="stack"></div></section>';setupAdminOrdersTabs();if(!canAdminPermission('orders.read'))document.querySelectorAll('#adminOrdersPanel [data-admin-order-tab]:not([data-admin-order-tab="FORM"])').forEach(button=>button.hidden=true);if(!canAdminPermission('orders.create'))document.querySelector('#adminOrdersPanel [data-admin-order-tab="FORM"]')?.setAttribute('hidden','');$('#deleteAccountForm').onsubmit=async e=>{e.preventDefault();const email=new FormData(e.currentTarget).get('email').trim();if(!confirm('Հեռացնե՞լ '+email+' հաշիվը։ Գործողությունը հետ բերել հնարավոր չէ։'))return;try{const result=await api('/api/admin/users/by-email',{method:'DELETE',body:JSON.stringify({email})});message('#appMessage',result.message);await adminView()}catch(err){message('#appMessage',err.message,true)}};$('#convertDriverForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.currentTarget);const email=f.get('email').trim();if(!confirm(email+' հաշիվը դարձնե՞լ վարորդի։ Վարորդը կսպասի ադմինի հաստատմանը։'))return;try{const result=await api('/api/admin/users/convert-to-driver',{method:'PATCH',body:JSON.stringify({email,driverLicense:f.get('driverLicense').trim()})});message('#appMessage',result.message);await adminView()}catch(err){message('#appMessage',err.message,true)}};const adminTestForm=$('#adminTestOrderForm');if(adminTestForm){
 if(!$('#gpsTestOrderForm')){
  const gpsForm=document.createElement('form');gpsForm.id='gpsTestOrderForm';gpsForm.className='inline-form gps-test-order-form';
  const districtOptions=YEREVAN_DISTRICTS.map(name=>'<option value="'+esc(name)+'">'+esc(name)+'</option>').join('');
  gpsForm.innerHTML='<div class="admin-panel-heading"><h3 class="section-title">GPS փորձնական պատվեր</h3><p>Ստեղծում է զրոյական արժեքով փորձնական պատվեր՝ վարորդի քարտեզի և տեղաշարժի ստուգման համար։ Չի գանձվում միջնորդավճար։</p></div><label class="admin-form-field"><span>Մեկնարկային վարչական շրջան</span><select name="pickupDistrict" required>'+districtOptions+'</select></label><label class="admin-form-field"><span>Նպատակակետի վարչական շրջան</span><select name="destinationDistrict" required>'+districtOptions+'</select></label><label class="admin-form-field"><span>Հաճախորդի հեռախոսահամար</span><input name="phonePrimary" type="tel" required minlength="7" placeholder="+374..."></label><button class="action primary" type="submit">ՍՏԵՂԾԵԼ GPS ՓՈՐՁՆԱԿԱՆ ՊԱՏՎԵՐ</button><p class="secure-note" data-gps-test-message aria-live="polite"></p>';
  adminTestForm.insertAdjacentElement('afterend',gpsForm);
  gpsForm.onsubmit=async event=>{event.preventDefault();const button=gpsForm.querySelector('button[type="submit"]'),status=gpsForm.querySelector('[data-gps-test-message]'),f=new FormData(gpsForm);button.disabled=true;status.textContent='Ստեղծվում է փորձնական պատվերը…';try{const result=await api('/api/admin/orders',{method:'POST',body:JSON.stringify({pickupDistrict:f.get('pickupDistrict'),destinationDistrict:f.get('destinationDistrict'),phonePrimary:f.get('phonePrimary'),passengerCount:1,transmissionType:'AUTOMATIC',vehicleFuelType:'PETROL',scheduleType:'NOW',dispatchMode:'NETWORK',isTest:true,note:'GPS ՏԵԽՆԻԿԱԿԱՆ ՓՈՐՁԱՐԿՈՒՄ · իրական ուղևորություն չէ'})});status.textContent=result.message+' Պատվեր #'+String(result.order?.orderCode||'').padStart(4,'0');message('#appMessage','GPS փորձնական պատվերը ստեղծվեց և ուղարկվեց վարորդների ցանց։');await adminView()}catch(error){status.textContent=error.message;message('#appMessage',error.message,true)}finally{button.disabled=false}};
 }
 const adminServiceSelect=adminTestForm.querySelector('[name="serviceId"]');if(adminServiceSelect&&!$('#adminOrderServiceChooser')){const chooser=document.createElement('section');chooser.id='adminOrderServiceChooser';chooser.className='admin-order-service-chooser';chooser.innerHTML='<h3>ԸՆՏՐԵՔ ԾԱՌԱՅՈՒԹՅՈՒՆԸ</h3><div class="admin-order-service-choice-grid"><button type="button" data-admin-service-choice="standard-driver"><strong>🚘 Սթափ վարորդ</strong><small>Ստանդարտ ուղևորափոխադրում</small></button>'+adminServices.map(item=>'<button type="button" data-admin-service-choice="'+esc(item.id)+'"><strong>✦ '+esc(item.title)+'</strong><small>'+money(item.priceAmd||0)+'</small></button>').join('')+'</div>';adminTestForm.insertAdjacentElement('beforebegin',chooser);adminTestForm.style.display='none';const serviceLabel=adminServiceSelect.closest('label');if(serviceLabel)serviceLabel.hidden=true;const changeService=document.createElement('button');changeService.type='button';changeService.className='action secondary admin-change-service';changeService.textContent='← ՓՈԽԵԼ ԾԱՌԱՅՈՒԹՅՈՒՆԸ';changeService.onclick=()=>{adminTestForm.style.display='none';chooser.hidden=false};adminTestForm.insertAdjacentElement('afterbegin',changeService);chooser.querySelectorAll('[data-admin-service-choice]').forEach(button=>button.onclick=()=>{const choice=button.dataset.adminServiceChoice;adminServiceSelect.value=choice==='standard-driver'?'':choice;adminServiceSelect.dispatchEvent(new Event('change',{bubbles:true}));chooser.hidden=true;adminTestForm.style.display='';adminTestForm.scrollIntoView({behavior:'smooth',block:'start'});});}bindFareCalculator(adminTestForm);enhanceAdminBookingForm(adminTestForm);const urgentToggleForLayout=adminTestForm.querySelector('.urgent-order-toggle');if(urgentToggleForLayout){urgentToggleForLayout.hidden=false;urgentToggleForLayout.style.display='inline-flex';}const scheduleTypeField=$('#adminOrderScheduleType'),scheduleDateWrap=$('#adminOrderScheduleDateWrap'),scheduleDateField=$('#adminOrderScheduledAt');const updateScheduleFields=()=>{const type=scheduleTypeField.value,needsDate=type!=='NOW';scheduleDateWrap.classList.toggle('hidden',!needsDate);scheduleDateField.required=needsDate;if(needsDate){const now=new Date();if(type==='TODAY'||type==='TOMORROW'){const target=new Date(now);if(type==='TOMORROW')target.setDate(target.getDate()+1);const y=target.getFullYear(),m=String(target.getMonth()+1).padStart(2,'0'),d=String(target.getDate()).padStart(2,'0'),existing=scheduleDateField.value.split('T')[1]||'12:00';scheduleDateField.value=y+'-'+m+'-'+d+'T'+existing}else if(!scheduleDateField.value){const target=new Date(now.getTime()+3600000),y=target.getFullYear(),m=String(target.getMonth()+1).padStart(2,'0'),d=String(target.getDate()).padStart(2,'0'),h=String(target.getHours()).padStart(2,'0'),min=String(target.getMinutes()).padStart(2,'0');scheduleDateField.value=y+'-'+m+'-'+d+'T'+h+':'+min}}};const urgentToggle=adminTestForm.querySelector('[name="isUrgent"]');const updateUrgencyRule=()=>{if(!urgentToggle)return;const scheduled=scheduleTypeField.value!=='NOW'&&scheduleDateField.value?new Date(scheduleDateField.value).getTime():null;const withinHour=scheduled!==null&&Number.isFinite(scheduled)&&scheduled<=Date.now()+60*60*1000;urgentToggle.disabled=withinHour; if(withinHour)urgentToggle.checked=false;const label=urgentToggle.closest('label');if(label){label.style.opacity=withinHour?'.55':'1';label.title=withinHour?'Մոտակա մեկ ժամվա նախնական ամրագրումը չի համարվում շտապ պատվեր։':'';const note=label.querySelector('.urgent-rule-note');if(note)note.remove();if(withinHour){const note=document.createElement('small');note.className='urgent-rule-note';note.textContent='Նախնական ամրագրումը մոտակա 1 ժամում է․ շտապ պատվեր նշել հնարավոր չէ։';label.append(note)}}};scheduleTypeField.addEventListener('change',()=>{updateScheduleFields();updateUrgencyRule()});scheduleDateField.addEventListener('input',updateUrgencyRule);scheduleDateField.addEventListener('change',updateUrgencyRule);updateScheduleFields();updateUrgencyRule();adminTestForm.onsubmit=async e=>{e.preventDefault();try{const f=new FormData(adminTestForm),isDelivery=f.get('serviceId')==='premium-delivery';if(!isDelivery&&!String(f.get('customerName')||'').trim())throw new Error('Լրացրեք պատվիրատուի անունը։');if(isDelivery&&(!f.get('parcelAccepted')||!f.get('senderName')||!f.get('recipientName')||!f.get('senderPhone')||!f.get('recipientPhone')))throw new Error('Լրացրեք առաքման ուղարկողի և ստացողի տվյալները և հաստատեք պայմանները։');if(!isDelivery&&!await adminTestForm._refreshRouteQuote?.())throw new Error('Նախ պետք է ճիշտ հաշվարկել երթուղին։');const result=await api('/api/admin/orders',{method:'POST',body:JSON.stringify({serviceId:f.get('serviceId')||undefined,senderName:isDelivery?f.get('senderName'):undefined,senderPhone:isDelivery?f.get('senderPhone'):undefined,recipientName:isDelivery?f.get('recipientName'):undefined,recipientPhone:isDelivery?f.get('recipientPhone'):undefined,parcelAccepted:isDelivery?f.get('parcelAccepted')==='on':undefined,customerName:isDelivery?f.get('senderName'):f.get('customerName'),pickupAddress:isDelivery?f.get('pickupAddress'):undefined,destinationAddress:isDelivery?f.get('destinationAddress'):undefined,pickupDistrict:isDelivery?undefined:adminTestForm._getDistrict?.(adminTestForm.querySelector('[name="pickupAddress"]')),destinationDistrict:isDelivery?undefined:adminTestForm._getDistrict?.(adminTestForm.querySelector('[name="destinationAddress"]')),extraChargeAmd:isDelivery?0:Number(f.get('extraChargeAmd')||0),isUrgent:false,phonePrimary:f.get('phonePrimary'),phoneSecondary:f.get('phoneSecondary')||undefined,passengerCount:Number(f.get('passengerCount')),fareAmd:Number(f.get('fareAmd')),transmissionType:f.get('transmissionType')||'AUTOMATIC',vehicleFuelType:f.get('vehicleFuelType')||'PETROL',scheduleType:f.get('scheduleType')||'NOW',scheduledAt:f.get('scheduleType')==='NOW'?undefined:new Date(f.get('scheduledAtLocal')).toISOString(),dispatchMode:f.get('dispatchMode')||'NETWORK',driverId:f.get('dispatchMode')==='DIRECT'?f.get('driverId'):undefined,note:f.get('note')||undefined,pickupNote:f.get('pickupNote')||undefined,destinationNote:f.get('destinationNote')||undefined,isTest:f.get('isTest')==='true'})});message('#appMessage',result.message);await adminView()}catch(err){message('#appMessage',err.message,true)}};if(canAdminPermission('orders.read'))try{const orders=await api('/api/admin/orders');const box=$('#adminTestOrders');box.innerHTML=orders.orders.length?orders.orders.map(o=>'<article class="order"><div class="rowline"><b class="admin-order-code">#'+esc(String(o.orderCode||'----').padStart(4,'0'))+'</b><strong>'+money(o.fareAmd)+'</strong><span class="test-order-badge">ՓՈՐՁՆԱԿԱՆ</span><span class="muted">'+esc(({OPEN:'Բաց',ACCEPTED:'Ընդունված',ARRIVED:'Տեղում է · ստուգված',IN_PROGRESS:'Ընթացքում',COMPLETED:'Կատարված',CANCELLED:'Չեղարկված'})[o.status]||o.status)+'</span></div><p>Հաճախորդ՝ '+esc(o.customer?.name||'Ադմին')+'<br>Սկիզբ՝ '+esc(o.pickupAddress)+'<br>Նպատակակետ՝ '+esc(o.destinationAddress)+'<br>Վարորդ՝ '+esc(o.driver?.name||'Դեռ նշանակված չէ')+'</p></article>').join(''):'<p class="empty-state">Փորձնական պատվերներ դեռ չկան։</p>'}catch(err){message('#appMessage',err.message,true)}}const walletSettingsForm=$('#walletSettingsForm');if(walletSettingsForm)walletSettingsForm.onsubmit=async e=>{e.preventDefault();const minimumBalanceAmd=Number(new FormData(walletSettingsForm).get('minimumBalanceAmd'));try{const result=await api('/api/admin/wallet-settings',{method:'PUT',body:JSON.stringify({minimumBalanceAmd})});$('#walletSettingsMessage').textContent=result.message;$('#walletSettingsMessage').className='cms-success'}catch(err){$('#walletSettingsMessage').textContent=err.message;$('#walletSettingsMessage').className='cms-error'}};const root=$('#dashboard'),approvedRoot=$('#drivers-approved'),pendingRoot=$('#drivers-pending'),rejectedRoot=$('#drivers-rejected');if(!approvedRoot||!pendingRoot||!rejectedRoot){throw new Error('Վարորդների բաժինները չեն գտնվել։ Թարմացրեք էջը։')}const cardHtml=x=>'<article class="driver driver-status-'+(x.isVerified?'approved':x.driverDocumentsStatus==='REJECTED'?'rejected':x.driverDocumentsStatus==='PENDING_REVIEW'?'pending':'pending')+'" data-search="'+esc([x.name,x.email,x.phone,x.driverFirstNameLatin,x.driverLastNameLatin].join(" ").toLowerCase())+'"><p class="secure-note driver-admin-overview"><strong>Վարորդական ստաժ՝ '+driverExperienceLabel(x.driverExperienceMonths,x.driverLicenseIssuedAt)+'</strong> · <strong>Տարիք՝ '+driverAgeLabel(x.dateOfBirth)+'</strong></p><div class="rowline"><strong>'+esc(x.name)+'</strong><span class="balance-actions"><strong>'+money(x.balanceAmd)+'</strong><button class="balance-symbol plus" type="button" data-balance-plus="'+x.id+'" aria-label="Լիցքավորել">+</button><button class="balance-symbol minus" type="button" data-balance-minus="'+x.id+'" aria-label="Ելքագրել">−</button></span></div><p>'+esc([x.driverFirstNameLatin,x.driverLastNameLatin,x.driverPatronymicLatin].filter(Boolean).join(" "))+'<br>Վկայական՝ '+esc(x.driverLicenseSeries||'—')+' • Մինչև՝ '+(x.driverLicenseExpiresAt?new Date(x.driverLicenseExpiresAt).toLocaleDateString('hy-AM'):'—')+'<br>'+esc(x.email)+' • '+esc(x.phone)+'<br>Կարգեր՝ '+esc((x.driverLicenseCategories||[]).join(', ')||'—')+' • Փոխանցում՝ '+(x.driverTransmission==='MANUAL'?'Մեխանիկական + ավտոմատ':'Միայն ավտոմատ')+'<br>Փաստաթղթեր՝ '+esc(x.driverDocumentsStatus||'Չի ուղարկվել')+'<br>Հաստատում՝ '+(x.isVerified?'<span class="verified-badge">✓ VERIFIED</span>':'<span class="pending-badge">PENDING</span>')+' • Հաշիվ՝ '+(x.isBlocked?'Արգելափակված':'Ակտիվ')+'<br>Անհատական մինուս լիմիտ՝ '+money(x.driverNegativeBalanceLimitAmd||0)+'</p><button type="button" class="action warning" data-request-vehicle-photos="'+x.id+'">ՊԱՀԱՆՋԵԼ ՄԵՔԵՆԱՅԻ ՆՈՐ ԼՈՒՍԱՆԿԱՐՆԵՐ</button><details class="admin-driver-tools"><summary>✏️ ԱՆՁՆԱԿԱՆ ՏՎՅԱԼՆԵՐԸ ԱՄԲՈՂՋՈՒԹՅԱՄԲ ԽՄԲԱԳՐԵԼ · ԿԱՌԱՎԱՐՄԱՆ ԳՈՐԾԻՔՆԵՐ</summary><form class="inline-form admin-driver-profile" data-driver-profile="'+x.id+'"><input name="name" required placeholder="Անուն" value="'+esc(x.name||'')+'"><input name="email" type="email" required placeholder="Էլ․ փոստ" value="'+esc(x.email||'')+'"><input name="phone" required placeholder="Հեռախոս" value="'+esc(x.phone||'')+'"><input name="driverFirstNameLatin" placeholder="Անուն լատինատառ" value="'+esc(x.driverFirstNameLatin||'')+'"><input name="driverLastNameLatin" placeholder="Ազգանուն լատինատառ" value="'+esc(x.driverLastNameLatin||'')+'"><input name="driverPatronymicLatin" placeholder="Հայրանուն" value="'+esc(x.driverPatronymicLatin||'')+'"><input name="driverLicenseSeries" placeholder="Վկայականի սերիա" value="'+esc(x.driverLicenseSeries||'')+'"><select name="passportDocumentType"><option value="PASSPORT" '+(x.passportDocumentType==='ID_CARD'?'':'selected')+'>Անձնագիր</option><option value="ID_CARD" '+(x.passportDocumentType==='ID_CARD'?'selected':'')+'>ID քարտ</option></select><input name="passportNumber" placeholder="Անձնագրի / ID քարտի համար" value="'+esc(x.passportNumber||'')+'"><input name="passportIssuedBy" placeholder="Տրման մարմին" value="'+esc(x.passportIssuedBy||'')+'"><label class="admin-field">Փաստաթղթի տրման ամսաթիվ<input name="passportIssueDate" type="date" value="'+(x.passportIssueDate?String(x.passportIssueDate).slice(0,10):'')+'"></label><label class="admin-field">Փաստաթղթի վավեր է մինչև<input name="passportExpiryDate" type="date" value="'+(x.passportExpiryDate?String(x.passportExpiryDate).slice(0,10):'')+'"></label><label class="admin-field">Վարորդական վկայականի տրման ամսաթիվ<input name="driverLicenseIssuedAt" type="date" value="'+(x.driverLicenseIssuedAt?String(x.driverLicenseIssuedAt).slice(0,10):'')+'" aria-label="Վարորդականի տրման ամսաթիվ"></label><label class="admin-field">Վարորդական վկայականի վավեր է մինչև<input name="driverLicenseExpiresAt" type="date" value="'+(x.driverLicenseExpiresAt?String(x.driverLicenseExpiresAt).slice(0,10):'')+'"></label><label class="admin-field">Վարորդի ծննդյան ամսաթիվ<input name="dateOfBirth" type="date" value="'+(x.dateOfBirth?String(x.dateOfBirth).slice(0,10):'')+'" aria-label="Ծննդյան ամսաթիվ"></label><input name="driverLicenseCategories" placeholder="Կարգեր՝ B,C,CE" value="'+esc((x.driverLicenseCategories||[]).join(','))+'"><input name="rating" type="number" min="0" max="5" step="0.01" placeholder="Վարկանիշ 0-5" value="'+Number(x.rating||5).toFixed(2)+'"><select name="driverTransmission"><option value="AUTOMATIC" '+(x.driverTransmission!=='MANUAL'?'selected':'')+'>Միայն ավտոմատ</option><option value="MANUAL" '+(x.driverTransmission==='MANUAL'?'selected':'')+'>Ավտոմատ / մեխանիկական</option></select><label class="admin-field">Անհատական բացասական լիմիտ՝ դրամով<input name="driverNegativeBalanceLimitAmd" type="number" min="-100000" max="0" step="100" value="'+(Number(x.driverNegativeBalanceLimitAmd||0)>0?'-':'')+Number(x.driverNegativeBalanceLimitAmd||0)+'" placeholder="Օրինակ՝ -100000" required><small>Մուտքագրեք բացասական գումար՝ օրինակ −100000։ 0՝ բացասական մնացորդ չի թույլատրվում։ Առավելագույնը՝ −100,000 ֏։</small></label><button class="action" type="submit">Պահպանել բոլոր փոփոխությունները</button></form><div class="rowline"><button class="action" data-experience="'+x.id+'">Ստաժի ավելացում / խմբագրում</button><button class="action photo-review-profile-button" type="button" data-unified-photo-profile="'+x.id+'">📸 ՖՈՏՈՍՏՈՒԳՈՒՄ · ԲԱՑԵԼ ՄԵԿ ՊՐՈՖԻԼՈՎ</button><button class="action" data-delivery-toggle="'+x.id+'" data-enabled="'+(!x.driverDeliveryEnabled)+'">'+(x.driverDeliveryEnabled?'📦 ԱՆՋԱՏԵԼ ԱՌԱՔԻՉԸ':'📦 ՄԻԱՑՆԵԼ ԱՌԱՔԻՉԸ')+'</button><button class="action" data-ledger="'+x.id+'">Գործարքների պատմություն</button><button class="action" data-rating-list="'+x.id+'">★ '+Number(x.rating||5).toFixed(2)+' · Պատմություն / հեռացնել</button><button class="action" data-verify="'+x.id+'" data-value="'+(!x.isVerified)+'">'+(x.isVerified?'Չեղարկել հաստատումը':'Հաստատել վարորդին')+'</button><button class="action secondary" data-block="'+x.id+'" data-value="'+(!x.isBlocked)+'">'+(x.isBlocked?'Ապարգելափակել':'Արգելափակել')+'</button></div></details></article>';approvedRoot.innerHTML=d.drivers.filter(x=>x.isVerified).map(cardHtml).join('')||'<p>Հաստատված վարորդներ դեռ չկան։</p>';pendingRoot.innerHTML=d.drivers.filter(x=>!x.isVerified&&['PENDING_REVIEW','REUPLOAD_REQUIRED'].includes(x.driverDocumentsStatus)).map(cardHtml).join('')||'<p>Ստուգման սպասող վարորդներ չկան։</p>';rejectedRoot.innerHTML=d.drivers.filter(x=>!x.isVerified&&['REJECTED','CANCELLED'].includes(x.driverDocumentsStatus)).map(cardHtml).join('')||'<p>Մերժված կամ չեղարկված վարորդներ չկան։</p>';$('#driverSearch').addEventListener('input',e=>{const q=e.target.value.toLowerCase();root.querySelectorAll('.driver').forEach(card=>card.classList.toggle('hidden',!card.dataset.search.includes(q)))});root.querySelectorAll('[data-driver-profile]').forEach(form=>{form.noValidate=true;form.onsubmit=async e=>{e.preventDefault();const raw=Object.fromEntries(new FormData(form).entries());if(!String(raw.name||'').trim()||!String(raw.email||'').trim()||!String(raw.phone||'').trim()){message('#appMessage','Անունը, էլ․ փոստը և հեռախոսահամարը պարտադիր են։',true);return}const body={...raw,rating:Number(raw.rating),driverNegativeBalanceLimitAmd:Math.abs(Number(raw.driverNegativeBalanceLimitAmd)),driverLicenseCategories:String(raw.driverLicenseCategories||'').split(',').map(v=>v.trim()).filter(Boolean)};for(const k of ['driverLicenseIssuedAt','driverLicenseExpiresAt','dateOfBirth','passportIssueDate','passportExpiryDate'])if(!body[k])body[k]='';try{const result=await api('/api/admin/drivers/'+form.dataset.driverProfile+'/profile',{method:'PATCH',body:JSON.stringify(body)});message('#appMessage',result.message);await adminView()}catch(err){message('#appMessage',err.message||'Վարորդի տվյալները չպահպանվեցին։ Ստուգեք պարտադիր դաշտերը և կրկին փորձեք։',true)}}});root.querySelectorAll('[data-experience]').forEach(b=>b.onclick=async()=>{const yearsRaw=prompt('Ստաժը՝ տարիներով',String(Math.floor((Number(d.drivers.find(v=>v.id===b.dataset.experience)?.driverExperienceMonths||0))/12)));if(yearsRaw===null)return;const years=Number(yearsRaw);if(!Number.isInteger(years)||years<0||years>100){message('#appMessage','Մուտքագրեք տարիների ճիշտ քանակը։',true);return}const oldMonths=Number(d.drivers.find(v=>v.id===b.dataset.experience)?.driverExperienceMonths||0)%12;const monthsRaw=prompt('Լրացուցիչ ամիսները (0-11)',String(oldMonths));if(monthsRaw===null)return;const months=Number(monthsRaw);if(!Number.isInteger(months)||months<0||months>11){message('#appMessage','Ամիսները պետք է լինեն 0-ից 11։',true);return}try{const result=await api('/api/admin/drivers/'+b.dataset.experience+'/profile',{method:'PATCH',body:JSON.stringify({driverExperienceMonths:years*12+months})});message('#appMessage',result.message||'Վարորդի ստաժը պահպանվեց։');await adminView()}catch(err){message('#appMessage',err.message,true)}});
const driverGroups=[
  ['drivers-approved',d.drivers.filter(x=>x.isVerified&&!x.isBlocked)],
  ['drivers-pending',d.drivers.filter(x=>!x.isVerified&&!x.isBlocked&&['PENDING_REVIEW','REUPLOAD_REQUIRED','NOT_SUBMITTED','CANCELLED'].includes(x.driverDocumentsStatus)&&x.vehicleDocumentsStatus!=='REJECTED')],
  ['drivers-rejected',d.drivers.filter(x=>x.isBlocked||x.driverDocumentsStatus==='REJECTED'||x.vehicleDocumentsStatus==='REJECTED')]
 ];
 driverGroups.forEach(([id,items])=>{
  const box=$('#'+id);if(!box)return;
  box.innerHTML=items.length?items.map(x=>'<article class="driver"><div class="rowline"><strong>'+esc(x.name)+'</strong><span>'+esc(x.phone||'')+'</span></div><p>Մեքենա՝ '+esc([x.vehicleMake,x.vehicleModel,x.vehicleYear].filter(Boolean).join(' ')||'Տվյալները լրացված չեն')+' · '+esc(x.vehiclePlate||'Համարանիշ չկա')+'<br>Վարկանիշ՝ ★ '+Number(x.rating??5).toFixed(2)+' · Հաշվեկշիռ՝ '+money(x.balanceAmd||0)+'<br>Փաստաթղթեր՝ '+esc(x.driverDocumentsStatus||'Չի ներկայացվել')+' · Մեքենա՝ '+esc(x.vehicleDocumentsStatus||'Չի ներկայացվել')+'</p><button type="button" class="action" data-unified-photo-profile="'+x.id+'">ԲԱՑԵԼ ՎԱՐՈՐԴԻ ԱՄԲՈՂՋԱԿԱՆ ՊՐՈՖԻԼԸ</button></article>').join(''):'<p class="empty-state">Այս բաժնում վարորդներ չկան։</p>';
 });
 openAdminUnifiedProfile=async b=>{
 try{
  const response=await api('/api/admin/drivers/'+b.dataset.unifiedPhotoProfile+'/verification-profile'),d=response.profile;
  const card=b.closest('.driver')||b.closest('.photo-review-queue-item')||b.parentElement;
  let panel=card.querySelector('.admin-unified-photo-profile');
  if(!panel){panel=document.createElement('section');panel.className='admin-unified-photo-profile';card.appendChild(panel)}
  const photo=(title,src)=>'<figure><figcaption>'+esc(title)+'</figcaption>'+(src?'<img src="'+src+'" alt="'+esc(title)+'">':'<p>Լուսանկար չկա</p>')+'</figure>';
  const group=(title,items,category)=>'<section class="unified-photo-group"><div class="unified-photo-group-head"><h4>'+title+'</h4><button type="button" class="unified-photo-delete" data-delete-photo-group="'+category+'">ՀԵՌԱՑՆԵԼ ՆԿԱՐՆԵՐԸ</button></div><div class="unified-photo-grid">'+items.map(x=>photo(x[0],x[1])).join('')+'</div></section>';
  const date=value=>value?new Date(value).toLocaleString('hy-AM'):'—';
  const statusText=value=>({REQUIRED:'Պահանջվել է',PENDING_REVIEW:'Հաստատման է սպասում',APPROVED:'Հաստատված է',REJECTED:'Մերժված է',CANCELLED:'Չեղարկված է',NOT_REQUIRED:'Նախնական ստուգում չի պահանջվում',NOT_SUBMITTED:'Չի ներկայացվել',NOT_DUE:'Ժամկետը դեռ չի լրացել',NONE:'Չկա'})[value]||value||'—';
  const personal='<section class="unified-profile-data"><h4>ՎԱՐՈՐԴԻ ԱՆՁՆԱԿԱՆ ՏՎՅԱԼՆԵՐԸ</h4><div class="unified-data-grid"><span>Անուն՝ <b>'+esc(d.name||'—')+'</b></span><span>Հեռախոս՝ <b>'+esc(d.phone||'—')+'</b></span><span>Էլ․ փոստ՝ <b>'+esc(d.email||'—')+'</b></span><span>Ծննդյան ամսաթիվ՝ <b>'+date(d.dateOfBirth)+'</b></span><span>Լատինատառ անուն՝ <b>'+esc([d.driverFirstNameLatin,d.driverLastNameLatin,d.driverPatronymicLatin].filter(Boolean).join(' ')||'—')+'</b></span><span>Վարորդական վկայական՝ <b>'+esc(d.driverLicenseSeries||'—')+'</b></span><span>Կարգեր՝ <b>'+esc((d.driverLicenseCategories||[]).join(', ')||'—')+'</b></span><span>Տրման օր՝ <b>'+date(d.driverLicenseIssuedAt)+'</b></span><span>Վավեր է մինչև՝ <b>'+date(d.driverLicenseExpiresAt)+'</b></span><span>Անձը հաստատող փաստաթուղթ՝ <b>'+esc(d.passportDocumentType||'—')+'</b></span><span>Փաստաթղթի համար՝ <b>'+esc(d.passportNumber||'—')+'</b></span><span>Տրման մարմին՝ <b>'+esc(d.passportIssuedBy||'—')+'</b></span><span>Փաստաթղթի տրման օր՝ <b>'+date(d.passportIssueDate)+'</b></span><span>Փաստաթղթի վավերություն՝ <b>'+date(d.passportExpiryDate)+'</b></span><span>Գրանցման օր՝ <b>'+date(d.createdAt)+'</b></span><span>Վարորդական ստաժ՝ <b>'+esc(d.driverExperienceMonths!=null?Math.floor(d.driverExperienceMonths/12)+' տ. '+(d.driverExperienceMonths%12)+' ամիս':'—')+'</b></span><span>Վարկանիշ՝ <b>'+esc(d.rating??'—')+'</b></span><span>Հաշվեկշիռ՝ <b>'+esc(d.balanceAmd??'—')+' ֏</b></span><span>Առաքիչ ծառայություն՝ <b>'+esc(d.driverDeliveryEnabled?'Միացված է':'Անջատված է')+'</b></span><span>Փոխանցման տուփ՝ <b>'+esc(d.driverTransmission||'—')+'</b></span><span>Հաշվի կարգավիճակ՝ <b>'+esc(d.isBlocked?'Արգելափակված':d.isVerified?'Հաստատված':'Սպասում է հաստատման')+'</b></span><span>Փաստաթղթերի կարգավիճակ՝ <b>'+esc(statusText(d.driverDocumentsStatus))+'</b></span></div><p class="driver-verification-admin-message '+(d.isVerified?'is-approved':d.driverDocumentsStatus==='REJECTED'?'is-rejected':'')+'">'+esc(d.driverVerificationMessage||'')+'</p></section>';
  const personalAdminTools='<section class="unified-profile-data admin-personal-editor"><h4>ԱՆՁՆԱԿԱՆ ՏՎՅԱԼՆԵՐԻ ԱՄԲՈՂՋԱԿԱՆ ԽՄԲԱԳՐՈՒՄ</h4><form id="adminPersonalEditForm" class="admin-driver-profile"><label>Անուն<input name="name" required value="'+esc(d.name||'')+'"></label><label>Էլ․ փոստ<input name="email" type="email" required value="'+esc(d.email||'')+'"></label><label>Հեռախոս<input name="phone" required value="'+esc(d.phone||'')+'"></label><label>Անուն՝ լատինատառ<input name="driverFirstNameLatin" value="'+esc(d.driverFirstNameLatin||'')+'"></label><label>Ազգանուն՝ լատինատառ<input name="driverLastNameLatin" value="'+esc(d.driverLastNameLatin||'')+'"></label><label>Հայրանուն՝ լատինատառ<input name="driverPatronymicLatin" value="'+esc(d.driverPatronymicLatin||'')+'"></label><label>Վարորդական վկայականի սերիա<input name="driverLicenseSeries" value="'+esc(d.driverLicenseSeries||'')+'"></label><label>Վարորդական կարգեր (B,C,CE)<input name="driverLicenseCategories" value="'+esc((d.driverLicenseCategories||[]).join(','))+'"></label><label>Փաստաթղթի տեսակ<select name="passportDocumentType"><option value="PASSPORT" '+(d.passportDocumentType==='ID_CARD'?'':'selected')+'>Անձնագիր</option><option value="ID_CARD" '+(d.passportDocumentType==='ID_CARD'?'selected':'')+'>ID քարտ</option></select></label><label>Անձնագիր / ID համար<input name="passportNumber" value="'+esc(d.passportNumber||'')+'"></label><label>Տրման մարմին<input name="passportIssuedBy" value="'+esc(d.passportIssuedBy||'')+'"></label><label>Փաստաթղթի տրման ամսաթիվ<input name="passportIssueDate" type="date" value="'+(d.passportIssueDate?String(d.passportIssueDate).slice(0,10):'')+'"></label><label>Փաստաթղթի վավեր է մինչև<input name="passportExpiryDate" type="date" value="'+(d.passportExpiryDate?String(d.passportExpiryDate).slice(0,10):'')+'"></label><label>Վարորդականի տրման ամսաթիվ<input name="driverLicenseIssuedAt" type="date" value="'+(d.driverLicenseIssuedAt?String(d.driverLicenseIssuedAt).slice(0,10):'')+'"></label><label>Վարորդականի վավեր է մինչև<input name="driverLicenseExpiresAt" type="date" value="'+(d.driverLicenseExpiresAt?String(d.driverLicenseExpiresAt).slice(0,10):'')+'"></label><label>Ծննդյան ամսաթիվ<input name="dateOfBirth" type="date" value="'+(d.dateOfBirth?String(d.dateOfBirth).slice(0,10):'')+'"></label><label>Վարկանիշ (0–5)<input name="rating" type="number" min="0" max="5" step="0.01" value="'+Number(d.rating??5).toFixed(2)+'"></label><label>Փոխանցման տուփ<select name="driverTransmission"><option value="AUTOMATIC" '+(d.driverTransmission==='MANUAL'?'':'selected')+'>Ավտոմատ</option><option value="MANUAL" '+(d.driverTransmission==='MANUAL'?'selected':'')+'>Ավտոմատ / մեխանիկական</option></select></label><label>Բացասական լիմիտ (֏)<input name="driverNegativeBalanceLimitAmd" type="number" min="-100000" max="0" step="100" value="'+(-Math.abs(Number(d.driverNegativeBalanceLimitAmd||0)))+'"></label><button class="action" type="submit">ՊԱՀՊԱՆԵԼ ԱՆՁՆԱԿԱՆ ՏՎՅԱԼՆԵՐԸ</button><p class="admin-personal-edit-status" role="status"></p></form></section>';
  const docs=group('ԱՆՁՆԱԿԱՆ ԵՎ ՎԱՐՈՐԴԱԿԱՆ ՓԱՍՏԱԹՂԹԵՐ · '+esc(statusText(d.driverDocumentsStatus)),[['Վարորդական վկայական՝ առջև',d.documents.license.front],['Վարորդական վկայական՝ հետև',d.documents.license.back],['Վարորդի սելֆի',d.documents.license.selfie],[(d.passportDocumentType==='PASSPORT'?'Անձնագիր':'ID քարտ')+'՝ առջև',d.documents.identity.front],[(d.passportDocumentType==='PASSPORT'?'Անձնագիր':'ID քարտ')+'՝ հետև',d.documents.identity.back]],'documents');
  const car='<section class="unified-profile-data"><h4>ՄԵՔԵՆԱՅԻ ՏՎՅԱԼՆԵՐ</h4><div class="unified-data-grid"><span>Մակնիշ / մոդել՝ <b>'+esc([d.vehicle.make,d.vehicle.model].filter(Boolean).join(' ')||'—')+'</b></span><span>Տարեթիվ՝ <b>'+esc(d.vehicle.year||'—')+'</b></span><span>Գույն՝ <b>'+esc(d.vehicle.color||'—')+'</b></span><span>Պետհամարանիշ՝ <b>'+esc(d.vehicle.plate||'—')+'</b></span><span>Մեքենայի կարգավիճակ՝ <b>'+esc(statusText(d.vehicle.status))+'</b></span><span>Պարբերական ստուգում՝ <b>'+esc(statusText(d.periodic.status))+'</b></span><span>Հաջորդ ստուգում՝ <b>'+date(d.periodic.dueAt)+'</b></span></div><p>'+esc(d.vehicle.message||'')+'</p></section>';
  const vehicleAdminTools='<section class="unified-profile-data admin-vehicle-editor"><h4>ՄԵՔԵՆԱՅԻ ՏՎՅԱԼՆԵՐԻ ԿԱՌԱՎԱՐՈՒՄ</h4><form id="adminVehicleEditForm" class="vehicle-data-grid"><label>Մակնիշ<input name="make" required minlength="2" maxlength="80" value="'+esc(d.vehicle.make||'')+'"></label><label>Մոդել<input name="model" required minlength="1" maxlength="80" value="'+esc(d.vehicle.model||'')+'"></label><label>Տարեթիվ<input name="year" type="number" required min="1980" max="'+(new Date().getFullYear()+1)+'" value="'+esc(d.vehicle.year||'')+'"></label><label>Պետհամարանիշ<input name="plate" required minlength="4" maxlength="20" value="'+esc(d.vehicle.plate||'')+'"></label><label>Գույն<input name="color" required minlength="2" maxlength="60" value="'+esc(d.vehicle.color||'')+'"></label><button type="submit" class="action">ՊԱՀՊԱՆԵԼ ՄԵՔԵՆԱՅԻ ՏՎՅԱԼՆԵՐԸ</button></form><button type="button" class="action secondary" id="adminRequestVehiclePhotos">📸 ՊԱՀԱՆՋԵԼ ՆՈՐ ՖՈՏՈՎԵՐԱՀՍԿՈՒՄ</button><p class="admin-vehicle-editor-note">Նոր լուսանկարների ուղարկումից հետո վերջին հավաքածուն կպահպանվի, իսկ նախկին հաստատված լուսանկարները անմիջապես կջնջվեն։ Մինչև ադմինի հաստատումը վարորդի պատվերների հասանելիությունը կփակվի։</p></section>';
  const vehicle=group('ՄԵՔԵՆԱ ԵՎ ՏԵԽՆԻԿԱԿԱՆ ԱՆՁՆԱԳԻՐ · '+esc(statusText(d.vehicle.status)),[['Մեքենայի առջև',d.vehicle.photos.front],['Մեքենայի հետև',d.vehicle.photos.back],['Մեքենայի ձախ կողմ',d.vehicle.photos.left],['Մեքենայի աջ կողմ',d.vehicle.photos.right],['Տեխ․ անձնագիր՝ առջև',d.vehicle.registration.front],['Տեխ․ անձնագիր՝ հետև',d.vehicle.registration.back]],'vehicle');
  const pending=group('72-ԺԱՄՅԱ ՆՈՐ ՍՏՈՒԳՈՒՄ · '+esc(statusText(d.periodic.status)),[['Նոր մեքենայի առջև',d.periodic.pending.front],['Նոր մեքենայի հետև',d.periodic.pending.back],['Նոր մեքենայի ձախ կողմ',d.periodic.pending.left],['Նոր մեքենայի աջ կողմ',d.periodic.pending.right],['Նոր դեմքի սելֆի',d.periodic.pending.selfie]],'periodic');
  const approved=group('ՎԵՐՋԻՆ ՀԱՍՏԱՏՎԱԾ 72-ԺԱՄՅԱ ԼՈՒՍԱՆԿԱՐՆԵՐ',[['Հաստատված մեքենայի առջև',d.periodic.approved.front],['Հաստատված մեքենայի հետև',d.periodic.approved.back],['Հաստատված մեքենայի ձախ կողմ',d.periodic.approved.left],['Հաստատված մեքենայի աջ կողմ',d.periodic.approved.right],['Հաստատված դեմքի սելֆի',d.periodic.approved.selfie]],'periodic');
  const selfieVerification='<section class="unified-profile-data"><h4>ԱՄԵՆՕՐՅԱ ՊԱՏԱՀԱԿԱՆ ՍԵԼՖԻ · '+esc(statusText(d.selfieVerification.status))+'</h4><div class="unified-data-grid"><span>Վերջին հերթափոխի ավարտ՝ <b>'+date(d.selfieVerification.lastShiftEndedAt)+'</b></span><span>Հաջորդ պատահական պահանջը՝ <b>'+date(d.selfieVerification.dueAt)+'</b></span><span>Ուղարկման ամսաթիվ՝ <b>'+date(d.selfieVerification.submittedAt)+'</b></span></div>'+(d.selfieVerification.photo?'<figure><figcaption>Նոր սելֆի՝ ստուգման համար</figcaption><img src="'+d.selfieVerification.photo+'" alt="Վարորդի նոր սելֆի"></figure>':'')+(d.selfieVerification.approvedPhoto?'<figure><figcaption>Վերջին հաստատված սելֆի</figcaption><img src="'+d.selfieVerification.approvedPhoto+'" alt="Վերջին հաստատված սելֆի"></figure>':'')+'</section>';
  const profiles=group('ՊՐՈՖԻԼԻ ԼՈՒՍԱՆԿԱՐՆԵՐ · '+esc(statusText(d.driverProfilePhotoStatus)),[['Գործող պրոֆիլի լուսանկար',d.profilePhotos.approved],['Նոր պրոֆիլի լուսանկար',d.profilePhotos.pending]],'profile');
  const gallery=group('ԼՐԱՑՈՒՑԻՉ ԼՈՒՍԱՆԿԱՐՆԵՐ',(d.gallery||[]).map((x,i)=>['Լրացուցիչ լուսանկար '+(i+1),x.image]),'gallery');
  const personalReviewActions='<div class="unified-review-actions"><button type="button" class="action secondary" id="adminRequestDocumentPhotos">📸 ՊԱՀԱՆՋԵԼ ԱՆՁՆԱԿԱՆ ԵՎ ՎԱՐՈՐԴԱԿԱՆ ՆՈՐ ԼՈՒՍԱՆԿԱՐՆԵՐ</button></div>'+(d.driverDocumentsStatus==='PENDING_REVIEW'?'<div class="unified-review-actions"><button class="action" data-photo-action="DOCS_APPROVED">ՀԱՍՏԱՏԵԼ ԱՆՁՆԱԿԱՆ ՓԱՍՏԱԹՂԹԵՐԸ</button><button class="action reject-docs" data-photo-action="DOCS_REJECTED">ՄԵՐԺԵԼ ԱՆՁՆԱԿԱՆ ՓԱՍՏԱԹՂԹԵՐԸ</button></div>':'');const vehicleReviewActions=d.vehicle.status==='PENDING_REVIEW'?'<div class="unified-review-actions"><button class="action" data-photo-action="VEHICLE_APPROVED">ՀԱՍՏԱՏԵԼ ՄԵՔԵՆԱՆ ԵՎ ՍԿՍԵԼ 72-ԺԱՄՅԱ ԺԱՄԿԵՏԸ</button><button class="action reject-docs" data-photo-action="VEHICLE_REJECTED">ՄԵՐԺԵԼ ՄԵՔԵՆԱՆ</button></div>':'';let actions='<div class="unified-review-actions">';
  
  if(d.driverProfilePhotoStatus==='PENDING_REVIEW')actions+='<button class="action" data-photo-action="PROFILE_APPROVED">ՀԱՍՏԱՏԵԼ ՊՐՈՖԻԼԻ ՆԿԱՐԸ</button><button class="action reject-docs" data-photo-action="PROFILE_REJECTED">ՄԵՐԺԵԼ ՊՐՈՖԻԼԻ ՆԿԱՐԸ</button>';
  
  if(d.selfieVerification.status==='PENDING_REVIEW')actions+='<button class="action" data-photo-action="SELFIE_APPROVED">ՀԱՍՏԱՏԵԼ ԱՄԵՆՕՐՅԱ ՍԵԼՖԻՆ</button><button class="action reject-docs" data-photo-action="SELFIE_REJECTED">ՄԵՐԺԵԼ ԱՄԵՆՕՐՅԱ ՍԵԼՖԻՆ</button>';
  if(d.periodic.status==='PENDING_REVIEW')actions+='<button class="action" data-photo-action="PERIODIC_APPROVED">ՀԱՍՏԱՏԵԼ ՄԵՔԵՆԱՅԻ 4 ԼՈՒՍԱՆԿԱՐԸ</button><button class="action reject-docs" data-photo-action="PERIODIC_REJECTED">ՄԵՐԺԵԼ ՄԵՔԵՆԱՅԻ 4 ԼՈՒՍԱՆԿԱՐԸ</button>';
  actions+='</div>';
  panel.innerHTML='<div class="unified-profile-heading"><div><h3>'+esc(d.name)+' · ԱՄԲՈՂՋԱԿԱՆ ՖՈՏՈՍՏՈՒԳՈՒՄ</h3><p>'+esc(d.phone)+' · '+esc(d.email)+'</p></div><button type="button" class="action secondary" data-close-unified>ՓԱԿԵԼ</button></div>'+personal+personalAdminTools+docs+personalReviewActions+car+vehicleAdminTools+vehicle+vehicleReviewActions+pending+approved+selfieVerification+profiles+gallery+actions+'<button type="button" class="action driver-profile-pdf" data-driver-profile-pdf>ԱՐԽԻՎԱՑՆԵԼ ՎԱՐՈՐԴԻ ՊՐՈՖԻԼԸ PDF-ՈՎ</button>';
  enableAdminPhotoZoom(panel);
  panel.querySelectorAll('[data-delete-photo-group]').forEach(button=>button.onclick=async()=>{const category=button.dataset.deletePhotoGroup;if(!confirm('Հեռացնե՞լ այս խմբի բոլոր լուսանկարները։ Գործողությունը հետ բերել հնարավոր չէ։'))return;button.disabled=true;try{const result=await api('/api/admin/drivers/'+d.id+'/photos',{method:'DELETE',body:JSON.stringify({category})});message('#appMessage',result.message||'Լուսանկարները հեռացվեցին։');await openAdminUnifiedProfile(b)}catch(error){message('#appMessage',error.message,true);button.disabled=false}});
  panel.querySelector('[data-close-unified]').onclick=()=>panel.remove();
  const personalEditForm=panel.querySelector('#adminPersonalEditForm');
  personalEditForm?.addEventListener('submit',async event=>{
   event.preventDefault();const form=event.currentTarget,raw=Object.fromEntries(new FormData(form).entries());
   if(!String(raw.name||'').trim()||!String(raw.email||'').trim()||!String(raw.phone||'').trim()){message('#appMessage','Անունը, էլ․ փոստը և հեռախոսը պարտադիր են։',true);return;}
   const payload={...raw,rating:Number(raw.rating),driverNegativeBalanceLimitAmd:Math.abs(Number(raw.driverNegativeBalanceLimitAmd||0)),driverLicenseCategories:String(raw.driverLicenseCategories||'').split(',').map(v=>v.trim()).filter(Boolean)};
   for(const key of ['passportIssueDate','passportExpiryDate','driverLicenseIssuedAt','driverLicenseExpiresAt','dateOfBirth'])if(!payload[key])payload[key]='';
   const save=form.querySelector('button[type="submit"]'),status=form.querySelector('.admin-personal-edit-status');save.disabled=true;save.textContent='ՊԱՀՊԱՆՎՈՒՄ Է…';
   try{const result=await api('/api/admin/drivers/'+d.id+'/profile',{method:'PATCH',body:JSON.stringify(payload)});if(status)status.textContent=result.message||'Տվյալները պահպանվեցին։';message('#appMessage',result.message||'Վարորդի անձնական տվյալները պահպանվեցին։');}
   catch(error){if(status)status.textContent=error.message;message('#appMessage',error.message,true);}
   finally{save.disabled=false;save.textContent='ՊԱՀՊԱՆԵԼ ԱՆՁՆԱԿԱՆ ՏՎՅԱԼՆԵՐԸ';}
  });
  const vehicleEditForm=panel.querySelector('#adminVehicleEditForm');
  vehicleEditForm?.addEventListener('submit',async event=>{
   event.preventDefault();const formData=new FormData(vehicleEditForm);
   const payload={make:String(formData.get('make')||'').trim(),model:String(formData.get('model')||'').trim(),year:Number(formData.get('year')),plate:String(formData.get('plate')||'').trim(),color:String(formData.get('color')||'').trim()};
   const save=vehicleEditForm.querySelector('button[type="submit"]');save.disabled=true;save.textContent='ՊԱՀՊԱՆՎՈՒՄ Է…';
   try{const result=await api('/api/admin/drivers/'+d.id+'/vehicle/details',{method:'PATCH',body:JSON.stringify(payload)});message('#appMessage',result.message||'Մեքենայի տվյալները պահպանվեցին։');}
   catch(error){message('#appMessage',error.message,true);}
   finally{save.disabled=false;save.textContent='ՊԱՀՊԱՆԵԼ ՄԵՔԵՆԱՅԻ ՏՎՅԱԼՆԵՐԸ';}
  });
  panel.querySelector('#adminRequestDocumentPhotos')?.addEventListener('click',async event=>{
   const button=event.currentTarget;
   if(!confirm('Պահանջե՞լ վարորդից անձնական և վարորդական փաստաթղթերի նոր լուսանկարներ։ Մինչև նոր լուսանկարների հաստատումը վարորդը չի կարող պատվերներ ընդունել։'))return;
   button.disabled=true;button.textContent='ՊԱՀԱՆՋՆ ՈՒՂԱՐԿՎՈՒՄ Է…';
   try{const result=await api('/api/admin/drivers/'+d.id+'/request-document-photos',{method:'POST',body:'{}'});message('#appMessage',result.message||'Փաստաթղթերի նոր լուսանկարների պահանջն ուղարկվեց։');button.textContent='✓ ՊԱՀԱՆՋՆ ՈՒՂԱՐԿՎԵՑ';}
   catch(error){message('#appMessage',error.message,true);button.disabled=false;button.textContent='📸 ՊԱՀԱՆՋԵԼ ԱՆՁՆԱԿԱՆ ԵՎ ՎԱՐՈՐԴԱԿԱՆ ՆՈՐ ԼՈՒՍԱՆԿԱՐՆԵՐ';}
  });
  panel.querySelector('#adminRequestVehiclePhotos')?.addEventListener('click',async event=>{
   const button=event.currentTarget;if(!confirm('Պահանջե՞լ այս վարորդից մեքենայի 4 նոր արտաքին լուսանկար։ Մինչև հաստատումը պատվերների հասանելիությունը կփակվի։'))return;
   button.disabled=true;button.textContent='ՀԱՅՏՆ ՈՒՂԱՐԿՎՈՒՄ Է…';
   try{const result=await api('/api/admin/drivers/'+d.id+'/request-vehicle-photos',{method:'POST',body:'{}'});message('#appMessage',result.message||'Ֆոտովերահսկման պահանջն ուղարկվեց։');button.textContent='✓ ՊԱՀԱՆՋՆ ՈՒՂԱՐԿՎԵՑ';}
   catch(error){message('#appMessage',error.message,true);button.disabled=false;button.textContent='📸 ՊԱՀԱՆՋԵԼ ՆՈՐ ՖՈՏՈՎԵՐԱՀՍԿՈՒՄ';}
  });
  panel.querySelectorAll('[data-photo-action]').forEach(btn=>btn.onclick=async()=>{
   const action=btn.dataset.photoAction;let url,body;
   const decision=action.endsWith('APPROVED')?'APPROVED':'REJECTED';
   let reason=decision==='REJECTED'?await askAdminPhotoRejectionReason():'';
   if(decision==='REJECTED'&&!reason.trim())return;
   if(action.startsWith('DOCS_'))url='/api/admin/drivers/'+d.id+'/documents/review';
   else if(action.startsWith('PROFILE_'))url='/api/admin/drivers/'+d.id+'/profile-photo/review';
   else if(action.startsWith('VEHICLE_'))url='/api/admin/drivers/'+d.id+'/vehicle/review';
   else if(action.startsWith('SELFIE_'))url='/api/admin/drivers/'+d.id+'/selfie-verification/review';
   else url='/api/admin/drivers/'+d.id+'/periodic-verification/review';
   body={decision,reason};
   try{const result=await api(url,{method:'PATCH',body:JSON.stringify(body)});message('#appMessage',result.message);await adminView()}catch(error){message('#appMessage',error.message,true)}
  });
 }catch(error){message('#appMessage',error.message,true)}
};root.querySelectorAll('[data-unified-photo-profile]').forEach(b=>b.onclick=()=>openAdminUnifiedProfile(b));
root.querySelectorAll('[data-docs]').forEach(b=>b.onclick=async()=>{try{const data=await api('/api/admin/drivers/'+b.dataset.docs+'/documents');const d=data.driver;const card=b.closest('.driver');let panel=card.querySelector('.admin-doc-preview');if(!panel){panel=document.createElement('div');panel.className='admin-doc-preview';card.appendChild(panel)}panel.innerHTML=[['Վարորդական՝ առջև',d.driverLicenseFront],['Վարորդական՝ հետև',d.driverLicenseBack],['Սելֆի',d.driverLicenseSelfie],['Անձնագիր / ID՝ առջև',d.passportFront],['Անձնագիր / ID՝ հետև',d.passportBack],['ՎԱՐՈՐԴԻ ՊՐՈՖԻԼԻ ԼՈՒՍԱՆԿԱՐ',d.driverProfilePhoto],...(d.pendingDriverProfilePhoto?[['ՆՈՐ ՊՐՈՖԻԼԻ ԼՈՒՍԱՆԿԱՐ — ՍՊԱՍՈՒՄ Է ՀԱՍՏԱՏՄԱՆ',d.pendingDriverProfilePhoto]]:[]),...(d.gallery||[]).map((p,i)=>['Լրացուցիչ լուսանկար '+(i+1),p.image])].map(([label,src])=>'<figure><figcaption>'+label+'</figcaption>'+(src?'<img alt="'+label+'" src="'+src+'">':'<p>Ներբեռնված չէ</p>')+'</figure>').join('');panel.innerHTML+='<div class="document-actions"><button type="button" class="action" data-pdf="'+d.id+'">Ներբեռնել փաստաթղթերի PDF</button>'+(d.pendingDriverProfilePhoto?'<button type="button" class="action approve-docs" data-profile-photo-review="APPROVED">ՀԱՍՏԱՏԵԼ ՊՐՈՖԻԼԻ ՆԿԱՐԸ</button><button type="button" class="action reject-docs" data-profile-photo-review="REJECTED">ՄԵՐԺԵԼ ՊՐՈՖԻԼԻ ՆԿԱՐԸ</button>':'')+' <button type="button" class="action approve-docs" data-review-docs="APPROVED">ՀԱՍՏԱՏԵԼ</button> <button type="button" class="action reject-docs" data-review-docs="REJECTED">ՄԵՐԺԵԼ</button> <button type="button" class="action secondary" data-review-docs="CANCELLED">ՉԵՂԱՐԿԵԼ</button></div>';enableAdminPhotoZoom(panel);panel.querySelectorAll('[data-profile-photo-review]').forEach(btn=>btn.onclick=async()=>{const decision=btn.dataset.profilePhotoReview,reason=decision==='REJECTED'?await askAdminPhotoRejectionReason():'';if(decision==='REJECTED'&&!reason.trim())return;try{const result=await api('/api/admin/drivers/'+d.id+'/profile-photo/review',{method:'PATCH',body:JSON.stringify({decision,reason})});message('#appMessage',result.message);await adminView()}catch(error){message('#appMessage',error.message,true)}});panel.querySelector('[data-pdf]').onclick=async()=>{try{const response=await fetch('/api/admin/drivers/'+d.id+'/documents.pdf',{headers:{Authorization:'Bearer '+token}});if(!response.ok){const e=await response.json().catch(()=>({}));throw new Error(e.error||'PDF-ը չստացվեց')}const blob=await response.blob(),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='driver-'+d.id+'-documents.pdf';link.click();URL.revokeObjectURL(url)}catch(err){message('#appMessage',err.message,true)}};panel.querySelectorAll('[data-review-docs]').forEach(btn=>btn.onclick=async()=>{const decision=btn.dataset.reviewDocs;const prompts={APPROVED:'Հաստատե՞լ վարորդի փաստաթղթերը։',REJECTED:'Մերժե՞լ փաստաթղթերը։ Վարորդը կկարողանա նորից ուղարկել։',CANCELLED:'Չեղարկե՞լ ստուգման հարցումը։ Վարորդը կկարողանա նորից ուղարկել։'};if(!confirm(prompts[decision]))return;let reason='';if(decision==='REJECTED'){reason=await askAdminPhotoRejectionReason();if(!reason||!reason.trim()){message('#appMessage','Մերժման պատճառը պարտադիր է։',true);return}}try{const result=await api('/api/admin/drivers/'+d.id+'/documents/review',{method:'PATCH',body:JSON.stringify({decision,reason})});message('#appMessage',result.message);await adminView()}catch(err){message('#appMessage',err.message,true)}});message('#appMessage','Վարորդի պրոֆիլի լուսանկարը ցուցադրված է պրոֆիլի փաստաթղթերի բաժնում։')}catch(err){message('#appMessage',err.message,true)}});root.querySelectorAll('[data-vehicle-review]').forEach(b=>b.onclick=async()=>{try{const d=(await api('/api/admin/drivers/'+b.dataset.vehicleReview+'/vehicle')).vehicle,card=b.closest('.driver');let p=card.querySelector('.admin-vehicle-review');if(!p){p=document.createElement('section');p.className='admin-vehicle-review';card.appendChild(p)}p.innerHTML='<h4>'+esc([d.vehicleMake,d.vehicleModel,d.vehicleYear].join(' '))+' · '+esc(d.vehiclePlate||'')+' · '+esc(d.vehicleColor||'Գույնը նշված չէ')+'</h4>'+[['Առջև',d.photos.front],['Հետև',d.photos.back],['Ձախ',d.photos.left],['Աջ',d.photos.right],['Տեխ․ անձնագիր՝ առջև',d.registration.front],['Տեխ․ անձնագիր՝ հետև',d.registration.back]].map(([n,img])=>'<figure><figcaption>'+n+'</figcaption><img src="'+img+'" alt="'+n+'"></figure>').join('')+'<button class="action" data-vehicle-decision="APPROVED">ՀԱՍՏԱՏԵԼ</button><button class="action reject-docs" data-vehicle-decision="REJECTED">ՄԵՐԺԵԼ</button>';enableAdminPhotoZoom(p);p.querySelectorAll('[data-vehicle-decision]').forEach(btn=>btn.onclick=async()=>{const decision=btn.dataset.vehicleDecision,reason=decision==='REJECTED'?await askAdminPhotoRejectionReason():'';if(decision==='REJECTED'&&!reason.trim())return;try{const r=await api('/api/admin/drivers/'+d.id+'/vehicle/review',{method:'PATCH',body:JSON.stringify({decision,reason})});message('#appMessage',r.message);await adminView()}catch(e){message('#appMessage',e.message,true)}})}catch(e){message('#appMessage',e.message,true)}});root.querySelectorAll('[data-delivery-toggle]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{const enabled=b.dataset.enabled==='true';const r=await api('/api/admin/drivers/'+b.dataset.deliveryToggle+'/delivery-mode',{method:'PATCH',body:JSON.stringify({enabled})});message('#appMessage',r.message);await adminView()}catch(e){message('#appMessage',e.message,true);b.disabled=false}});
root.querySelectorAll('[data-request-vehicle-photos]').forEach(b=>b.onclick=async()=>{if(!confirm('Պահանջե՞լ այս վարորդից մեքենայի 4 նոր արտաքին լուսանկար։ Մինչև հաստատումը պատվերների հասանելիությունը կփակվի։'))return;b.disabled=true;try{const result=await api('/api/admin/drivers/'+b.dataset.requestVehiclePhotos+'/request-vehicle-photos',{method:'POST',body:'{}'});message('#appMessage',result.message);await adminView()}catch(error){message('#appMessage',error.message,true);b.disabled=false}});
root.querySelectorAll('[data-periodic-review]').forEach(b=>b.onclick=async()=>{try{const d=(await api('/api/admin/drivers/'+b.dataset.periodicReview+'/periodic-verification')).verification,card=b.closest('.driver');let p=card.querySelector('.admin-periodic-review');if(!p){p=document.createElement('section');p.className='admin-periodic-review';card.appendChild(p)}const imgs=[['Մեքենայի առջև',d.photos.front],['Մեքենայի հետև',d.photos.back],['Մեքենայի ձախ կողմ',d.photos.left],['Մեքենայի աջ կողմ',d.photos.right],['Դեմքի սելֆի',d.photos.selfie]];p.innerHTML='<h4>72-ժամյա ստուգում · '+esc(d.name||'Վարորդ')+'</h4><div class="vehicle-shot-grid">'+imgs.map(([label,img])=>'<figure><figcaption>'+label+'</figcaption>'+(img?'<img src="'+img+'" alt="'+label+'">':'<p>Լուսանկար չկա</p>')+'</figure>').join('')+'</div><button class="action" data-periodic-decision="APPROVED">ՀԱՍՏԱՏԵԼ ԵՎ ԲԱՑԵԼ ՊԱՏՎԵՐՆԵՐԸ</button><button class="action reject-docs" data-periodic-decision="REJECTED">ՄԵՐԺԵԼ</button>';enableAdminPhotoZoom(p);p.querySelectorAll('[data-periodic-decision]').forEach(btn=>btn.onclick=async()=>{const decision=btn.dataset.periodicDecision,reason=decision==='REJECTED'?await askAdminPhotoRejectionReason():'';if(decision==='REJECTED'&&!reason.trim())return;try{const result=await api('/api/admin/drivers/'+d.id+'/periodic-verification/review',{method:'PATCH',body:JSON.stringify({decision,reason})});message('#appMessage',result.message);await adminView()}catch(err){message('#appMessage',err.message,true)}})}catch(e){message('#appMessage',e.message,true)}});
root.querySelectorAll('[data-rating-list]').forEach(b=>b.onclick=async()=>{try{const data=await api('/api/admin/drivers/'+b.dataset.ratingList+'/ratings');const card=b.closest('.driver');let panel=card.querySelector('.admin-ratings');if(!panel){panel=document.createElement('div');panel.className='admin-ratings';card.appendChild(panel)}panel.innerHTML=data.ratings.length?data.ratings.map(r=>'<div class="ledger-row"><div><strong>'+esc(r.fromUser?.name||'Հաճախորդ')+' · '+esc(r.fromUser?.phone||'Հեռախոսը բացակայում է')+' · ★ '+r.score+'/5</strong><small>'+new Date(r.createdAt).toLocaleString('hy-AM')+' · '+(r.fromUser?.role==='DRIVER'?'Վարորդի կողմից':'Հաճախորդի կողմից')+' · '+(r.reasonTags?.length?'Պատճառներ՝ '+esc(r.reasonTags.join(' · '))+' · ':'')+esc(r.comment||'Առանց մեկնաբանության')+'</small></div><button class="action secondary" data-delete-rating="'+r.id+'">Հեռացնել</button></div>').join(''):'<p class="empty-state">Գնահատականներ չկան։</p>';panel.querySelectorAll('[data-delete-rating]').forEach(del=>del.onclick=async()=>{if(!confirm('Հեռացնե՞լ այս գնահատականը։ Վարկանիշը թարմացվում է անմիջապես։'))return;try{await api('/api/admin/ratings/'+del.dataset.deleteRating,{method:'DELETE'});message('#appMessage','Գնահատականը հեռացվեց։ Վարկանիշը թարմացվեց անմիջապես։');del.closest('.ledger-row').remove()}catch(err){message('#appMessage',err.message,true)}})}catch(err){message('#appMessage',err.message,true)}});root.querySelectorAll('[data-ledger]').forEach(b=>b.onclick=async()=>{try{const data=await api('/api/admin/drivers/'+b.dataset.ledger+'/transactions');const card=b.closest('.driver');let ledger=card.querySelector('.admin-ledger');if(!ledger){ledger=document.createElement('div');ledger.className='admin-ledger';card.appendChild(ledger)}ledger.innerHTML=data.transactions.length?data.transactions.map(t=>'<div class="ledger-row"><div><strong>'+esc(t.description)+'</strong><small>'+new Date(t.createdAt).toLocaleString('hy-AM')+' · '+esc(t.type)+'</small>'+(t.orderDetails?'<div class="wallet-order-breakdown"><span>Պատվերի իրական արժեք՝ <b>'+money(t.orderDetails.actualFareAmd)+'</b></span><span>Հիմնական արժեքի 25%՝ <b>'+money(t.orderDetails.commissionBaseAmd||Math.max(0,(t.orderDetails.commissionAmd||Math.abs(t.amountAmd))-(t.orderDetails.commissionSurchargeAmd||0)))+'</b></span>'+(t.orderDetails.commissionSurchargeAmd>0?'<span>Հավելավճարի 1%՝ <b>'+money(t.orderDetails.commissionSurchargeAmd)+'</b></span>':'')+'<span>Ընդհանուր գանձում՝ <b>'+money(t.orderDetails.commissionAmd||Math.abs(t.amountAmd))+'</b></span></div>':'')+'</div><b class="'+(t.amountAmd>=0?'positive':'negative')+'">'+(t.amountAmd>0?'+':'')+money(t.amountAmd)+'</b></div>').join(''):'<p class="empty-state">Գործարքներ դեռ չկան։</p>';}catch(e){message('#appMessage',e.message,true);if(/Հաշվեկշիռը բավարար չէ|նվազագույն հաշվեկշիռ/i.test(e.message))showBalanceRechargeNotice()}});root.querySelectorAll('[data-verify]').forEach(b=>b.onclick=async()=>{try{await api('/api/admin/drivers/'+b.dataset.verify+'/verify',{method:'PATCH',body:JSON.stringify({verified:b.dataset.value==='true'})});await adminView()}catch(e){message('#appMessage',e.message,true)}});root.querySelectorAll('[data-block]').forEach(b=>b.onclick=async()=>{try{await api('/api/admin/users/'+b.dataset.block+'/block',{method:'PATCH',body:JSON.stringify({blocked:b.dataset.value==='true'})});await adminView()}catch(e){message('#appMessage',e.message,true)}});async function submitBalanceChange(driverId,isCredit,enteredAmount){let amountAmd;if(enteredAmount!==undefined){amountAmd=Number(enteredAmount);if(!Number.isSafeInteger(amountAmd)||amountAmd<=0){message('#appMessage','Մուտքագրեք դրական ամբողջ թիվ։',true);return}}else{const raw=prompt('Գումարը՝ դրամով');if(raw===null||!raw.trim())return;amountAmd=Number(raw.trim());if(!Number.isSafeInteger(amountAmd)||amountAmd<=0){message('#appMessage','Մուտքագրեք դրական ամբողջ թիվ։',true);return}}const description=(isCredit?'Ադմինի կողմից հաշվեկշռի լիցքավորում':'Ադմինի կողմից հաշվեկշռից ելքագրում');if(!confirm(money(amountAmd)+' '+(isCredit?'լիցքավորել':'ելքագրել')+' վարորդի հաշվեկշռին։'))return;try{const path=isCredit?'/top-up':'/withdraw';const result=await api('/api/admin/drivers/'+driverId+path,{method:'POST',body:JSON.stringify({amountAmd,description})});message('#appMessage',result.message||'Հաշվեկշիռը թարմացվեց։');await adminView()}catch(err){message('#appMessage',err.message,true)}}root.querySelectorAll('[data-balance-plus]').forEach(button=>button.onclick=()=>submitBalanceChange(button.dataset.balancePlus,true));root.querySelectorAll('[data-balance-minus]').forEach(button=>button.onclick=()=>submitBalanceChange(button.dataset.balanceMinus,false))
 const adminNav='<nav class="site-admin-nav admin-section-nav admin-main-nav" aria-label="Ադմինի բոլոր բաժինները"><button type="button" data-admin-tab="orders"><span class="admin-nav-icon icon-orders" aria-hidden="true">📋</span><span>Պատվերներ</span></button><button type="button" data-admin-tab="new-order"><span class="admin-nav-icon icon-new-order" aria-hidden="true">➕</span><span>Նոր պատվեր</span></button><button type="button" data-admin-tab="drivers"><span class="admin-nav-icon icon-drivers" aria-hidden="true">🚘</span><span>Վարորդների կառավարում</span></button><button type="button" data-admin-tab="customers"><span class="admin-nav-icon icon-customers" aria-hidden="true">👥</span><span>Պատվիրատուներ</span></button><button type="button" data-admin-tab="photos"><span class="admin-nav-icon icon-photos" aria-hidden="true">📸</span><span>Ֆոտոստուգում</span> <b class="admin-photo-tab-count">0</b></button><button type="button" data-admin-tab="ratings"><span class="admin-nav-icon icon-ratings" aria-hidden="true">⭐</span><span>Գնահատականներ</span></button><button type="button" data-admin-tab="balance"><span class="admin-nav-icon icon-balance" aria-hidden="true">💳</span><span>Հաշվեկշիռ</span></button><button type="button" data-admin-tab="ledger"><span class="admin-nav-icon icon-ledger" aria-hidden="true">📒</span><span>Վեդոմոստ</span></button><button type="button" data-admin-tab="tariffs"><span class="admin-nav-icon icon-tariffs" aria-hidden="true">🏷️</span><span>Սակագներ և ծառայություններ</span></button><button type="button" data-admin-tab="site"><span class="admin-nav-icon icon-site" aria-hidden="true">⚙️</span><span>Կայքի խմբագրում</span></button>'+ (isRootAdmin?'<button type="button" data-admin-tab="staff"><span class="admin-nav-icon">👤</span><span>Աշխատակիցների կառավարում</span></button>':'')+'</nav>';
 $('#dashboard').insertAdjacentHTML('afterbegin',adminNav);
 const adminToolsNav=document.createElement('nav');adminToolsNav.className='admin-tools-subnav';adminToolsNav.hidden=true;adminToolsNav.style.display='none';
 const photoReviewNotice=document.createElement('section');photoReviewNotice.id='adminPhotoReviewSection';photoReviewNotice.className='admin-drivers-panel admin-photo-review-queue';photoReviewNotice.style.display='none';photoReviewNotice.innerHTML='<div class="photo-review-queue-heading"><div><h3>📸 ՖՈՏՈՍՏՈՒԳՈՒՄ <span class="photo-review-pulse" hidden></span></h3><p>Վարորդների փաստաթղթերը, պրոֆիլի և մեքենայի լուսանկարները, պարբերական ստուգումը՝ մեկ տեղում։</p></div><strong class="photo-review-count">0 ՆՈՐ ՀԱՅՏ</strong></div><div id="adminPhotoReviewQueue"><p class="empty-state">Բեռնվում է…</p></div>';$('#dashboard').appendChild(photoReviewNotice);
 $('#adminBalanceSettings').style.display='none';const adminTabButtons=[...$('#dashboard').querySelectorAll('[data-admin-tab]')];
 const adminPanels={drivers:['#adminDriversPanel'],customers:['#adminCustomersPanel'],photos:['#adminPhotoReviewSection'],orders:['#adminOrdersPanel'],'new-order':['#adminOrdersPanel'],balance:['#adminBalanceSettings','#adminBalancePanel'],ratings:['#adminRatingsPanel'],ledger:['#adminLedgerPanel'],tariffs:['#adminTariffsPanel'],site:[],staff:['#adminStaffPanel']};
 const adminSectionSelectors=['#adminBalanceSettings','#adminDriversPanel','#adminCustomersPanel','#adminOrdersPanel','#adminCreateOrderPanel','#adminPhotoReviewSection','#adminRatingsPanel','#adminBalancePanel','#adminLedgerPanel','#adminTariffsPanel','#adminStaffPanel'];
 const showAdminTab=tab=>{const dashboard=$('#dashboard'),selectedPanels=adminPanels[tab]||[];dashboard.classList.toggle('admin-section-open',!!tab);adminTabButtons.forEach(b=>b.classList.toggle('active',b.dataset.adminTab===tab));[...dashboard.children].forEach(el=>{if(el.matches('.admin-dashboard-header,.admin-main-nav')){el.hidden=false;el.style.removeProperty('display');return}const selected=selectedPanels.some(sel=>el.matches(sel));el.hidden=!selected;if(selected)el.style.setProperty('display','block','important');else el.style.setProperty('display','none','important')});selectedPanels.forEach(sel=>{const el=dashboard.querySelector(sel);if(el){el.hidden=false;el.style.setProperty('display','block','important')}});adminToolsNav.hidden=true;adminToolsNav.style.setProperty('display','none','important');if(tab==='orders')document.querySelector('#adminOrdersPanel [data-admin-order-tab="OPEN"]')?.click();if(tab==='new-order'){const panel=$('#adminOrdersPanel'),create=$('#adminCreateOrderPanel'),subnav=panel?.querySelector('.admin-order-subnav'),history=$('#adminOrdersHistory'),gps=$('#gpsTestOrderForm'),testOrders=$('#adminTestOrders'),dispatch=$('#adminTestOrderForm [name="dispatchMode"]'),driver=$('#adminTestOrderForm [name="driverId"]');if(panel)panel.hidden=false;if(subnav)subnav.hidden=true;if(history)history.hidden=true;if(gps)gps.hidden=true;if(testOrders)testOrders.hidden=true;if(create){create.hidden=false;create.style.setProperty('display','block','important')}if(dispatch){dispatch.value='NETWORK';const field=dispatch.closest('.admin-form-field');if(field)field.hidden=true}if(driver){driver.value='';const field=driver.closest('.admin-form-field');if(field)field.hidden=true}const chooser=$('#adminOrderServiceChooser');if(chooser)chooser.hidden=false;const form=$('#adminTestOrderForm');if(form)form.style.display='none'}if(tab==='staff')loadAdminStaff();else if(tab==='site')renderSiteManager();else if(tab==='preview')renderSitePreview();else if(tab==='photos')refreshAdminPhotoReviewNotifications();else if(tab==='customers')loadAdminCustomers();else if(tab==='ratings')loadAdminRatings();else if(tab==='balance')loadAdminBalances();else if(tab==='ledger')loadAdminLedgers();else if(tab==='tariffs')loadAdminTariffManager();};adminTabButtons.forEach(b=>b.onclick=()=>showAdminTab(b.dataset.adminTab));showAdminTab('');
 const ratingPanel=document.createElement('section');ratingPanel.id='adminRatingsPanel';ratingPanel.className='admin-drivers-panel';ratingPanel.style.display='none';ratingPanel.innerHTML='<div class="admin-panel-heading"><h3 class="section-title">Գնահատականների կառավարում</h3><p>Վարորդների և պատվիրատուների ստացած գնահատականները՝ առանձին բաժիններով</p></div><nav class="admin-rating-subnav" aria-label="Գնահատականների ենթաբաժիններ"><button type="button" class="active" data-rating-role="DRIVER">ՎԱՐՈՐԴԻ ՍՏԱՑԱԾ ԳՆԱՀԱՏԱԿԱՆՆԵՐ</button><button type="button" data-rating-role="CUSTOMER">ՊԱՏՎԻՐԱՏՈՒԻ ՍՏԱՑԱԾ ԳՆԱՀԱՏԱԿԱՆՆԵՐ</button></nav><div id="adminRatingsContent" class="stack"></div>';$('#dashboard').appendChild(ratingPanel);
 const balancePanel=document.createElement('section');balancePanel.id='adminBalancePanel';balancePanel.className='admin-drivers-panel';balancePanel.style.display='none';balancePanel.innerHTML='<div class="admin-panel-heading"><h3 class="section-title">Վարորդների հաշվեկշիռներ</h3><p>Ընթացիկ մնացորդներ, լիցքավորում և անսահմանափակ ելքագրում՝ նույնիսկ զրոյից ցածր</p><p class="balance-negative-warning">⚠️ «−» կոճակը թույլ է տալիս հաշվեկշիռը դարձնել բացասական։ Վարորդը պատվեր ընդունել չի կարողանա, մինչև հաշվեկշիռը չվերալիցքավորվի և չբավարարի նվազագույն սահմանաչափը։</p></div><div id="adminBalancesContent" class="stack"></div>';$('#dashboard').appendChild(balancePanel);
 const ledgerPanel=document.createElement('section');ledgerPanel.id='adminLedgerPanel';ledgerPanel.className='admin-drivers-panel';ledgerPanel.style.display='none';ledgerPanel.innerHTML='<div class="admin-panel-heading"><h3 class="section-title">Գործարքների վեդոմոստ</h3><p>Վարորդների բոլոր ֆինանսական գործարքները՝ ամսաթվով և գումարով</p></div><div id="adminLedgerContent" class="stack"></div>';$('#dashboard').appendChild(ledgerPanel);
 const tariffPanel=document.createElement('section');tariffPanel.id='adminTariffsPanel';tariffPanel.className='admin-drivers-panel';tariffPanel.style.display='none';tariffPanel.innerHTML='<div class="admin-panel-heading"><h3 class="section-title">Սակագների և ծառայությունների կառավարում</h3><p>Ավելացրեք ծառայության անվանումը, մանրամասները, գինը և լուսանկարը։ Փոփոխությունները պահպանվում են ընդհանուր սերվերում։</p></div><div id="adminTariffRows" class="stack"></div><div class="rowline"><button type="button" class="action secondary" id="addAdminTariff">＋ Ավելացնել սակագին</button><button type="button" class="action" id="saveAdminTariffs">ՊԱՀՊԱՆԵԼ ԵՎ ՀՐԱՊԱՐԱԿԵԼ</button></div><p id="adminTariffMessage" class="message"></p>';$('#dashboard').appendChild(tariffPanel);
 async function loadAdminTariffManager(){
  const box=$('#adminTariffRows');if(!box)return;box.innerHTML='<p>Բեռնվում է…</p>';
  try{const data=await api('/api/tariffs');box.innerHTML='';
   const addRow=item=>{const row=document.createElement('article');row.className='admin-tariff-row';row.dataset.tariffRow='1';const id=item?.id||('tariff-'+Date.now()+'-'+Math.random().toString(36).slice(2,7));row.innerHTML='<input type="hidden" data-id value="'+esc(id)+'"><label>Անվանում<input data-title maxlength="120" required value="'+esc(item?.title||'')+'" placeholder="Օրինակ՝ Ուղևորափոխադրում, հաշմանդամություն ունեցող անձի օգնություն"></label><label>Ծառայության հավելավճար՝ դրամով<input data-price type="number" min="0" max="100000000" step="100" required value="'+Number(item?.priceAmd||0)+'"></label><label>Հրապարակման և բաշխման եղանակ<select data-dispatch required><option value="NETWORK" '+(['CATEGORY','CAPABILITY'].includes(item?.dispatchMode)?'':'selected')+'>Բոլոր հաստատված վարորդներին</option><option value="CATEGORY" '+(item?.dispatchMode==='CATEGORY'?'selected':'')+'>Միայն ընտրված վարորդական կարգին</option><option value="CAPABILITY" '+(item?.dispatchMode==='CAPABILITY'?'selected':'')+'>Միայն հատուկ հմտությամբ վարորդներին</option></select></label><label data-category-wrap>Պարտադիր վարորդական կարգ<select data-category><option value="">Ընտրեք կարգը</option>'+['A','A1','B','B1','C','C1','D','D1','BE','CE','DE','AM','T'].map(x=>'<option value="'+x+'" '+(item?.requiredLicenseCategory===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><label data-capability-wrap>Պարտադիր հատուկ հմտություն<select data-capability><option value="">Ընտրեք հմտությունը</option>'+[['ACCESSIBILITY_ASSIST','Հաշմանդամություն ունեցող անձանց աջակցություն'],['WHEELCHAIR_ASSIST','Սայլակով ուղևորի աջակցություն'],['ELDERLY_ASSIST','Տարեց ուղևորների աջակցություն'],['CHILD_ASSIST','Երեխաների տեղափոխման աջակցություն'],['LUGGAGE_ASSIST','Ուղեբեռի տեղափոխման աջակցություն']].map(([v,t])=>'<option value="'+v+'" '+(item?.requiredCapability===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Ծառայության մանրամասներ<textarea data-description maxlength="2000" rows="3" placeholder="Ինչ է ներառում ծառայությունը, ում համար է նախատեսված">'+esc(item?.description||'')+'</textarea></label><label>Պարտադիր պայմաններ և վարորդին ներկայացվող պահանջներ<textarea data-requirements maxlength="2000" rows="3" placeholder="Օրինակ՝ պետք է օգնի ուղևորին նստել և իջնել, անհրաժեշտ է ուղեկցողի ներկայություն և այլն">'+esc(item?.requirements||'')+'</textarea></label><label>Լրացուցիչ տեղեկություններ հաճախորդի համար<textarea data-extra-info maxlength="1500" rows="2" placeholder="Ինչ պետք է հաճախորդը նախապես հայտնի կամ պատրաստի">'+esc(item?.extraInfo||'')+'</textarea></label><label>Լուսանկար<input data-image-file type="file" accept="image/*"><small>JPG, PNG կամ WEBP՝ մինչև 3.5 ՄԲ</small></label><img data-image-preview alt="Նախադիտում" style="max-width:180px;max-height:120px;object-fit:cover;'+(item?.image?'':'display:none')+'" src="'+(item?.image||'')+'"><input type="hidden" data-image value="'+esc(item?.image||'')+'"><label class="inline-check"><input data-active type="checkbox" '+(item?.active===false?'':'checked')+'> Ակտիվ է և հրապարակված</label><button type="button" class="action secondary" data-remove-tariff>Հեռացնել</button>';
    const dispatchField=row.querySelector('[data-dispatch]'),categoryField=row.querySelector('[data-category]'),categoryWrap=row.querySelector('[data-category-wrap]'),capabilityField=row.querySelector('[data-capability]'),capabilityWrap=row.querySelector('[data-capability-wrap]');const syncDispatch=()=>{const needsCategory=dispatchField.value==='CATEGORY',needsCapability=dispatchField.value==='CAPABILITY';categoryField.required=needsCategory;categoryWrap.hidden=!needsCategory;capabilityField.required=needsCapability;capabilityWrap.hidden=!needsCapability};dispatchField.onchange=syncDispatch;syncDispatch();
    row.querySelector('[data-image-file]').onchange=()=>{const file=row.querySelector('[data-image-file]').files[0];if(!file)return;if(file.size>3.5*1024*1024){message('#adminTariffMessage','Լուսանկարը պետք է լինի մինչև 3.5 ՄԲ։',true);return}const reader=new FileReader();reader.onload=()=>{row.querySelector('[data-image]').value=String(reader.result||'');const img=row.querySelector('[data-image-preview]');img.src=String(reader.result||'');img.style.display='block'};reader.readAsDataURL(file)};
    row.querySelector('[data-remove-tariff]').onclick=()=>row.remove();box.appendChild(row)};
   (data.tariffs||[]).forEach(addRow);if(!box.children.length)addRow(null);
   $('#addAdminTariff').onclick=()=>addRow(null);
   $('#saveAdminTariffs').onclick=async()=>{const button=$('#saveAdminTariffs');button.disabled=true;try{const tariffs=[...box.querySelectorAll('[data-tariff-row]')].map(row=>({id:row.querySelector('[data-id]').value,title:row.querySelector('[data-title]').value.trim(),priceAmd:Number(row.querySelector('[data-price]').value),description:row.querySelector('[data-description]').value.trim(),requirements:row.querySelector('[data-requirements]').value.trim(),extraInfo:row.querySelector('[data-extra-info]').value.trim(),dispatchMode:row.querySelector('[data-dispatch]').value,requiredLicenseCategory:row.querySelector('[data-category]').value||'',requiredCapability:row.querySelector('[data-capability]').value||'',image:row.querySelector('[data-image]').value,active:row.querySelector('[data-active]').checked}));if(tariffs.some(item=>item.dispatchMode==='CATEGORY'&&!item.requiredLicenseCategory))throw new Error('«Ըստ վարորդական կարգի» տարբերակի համար կարգ ընտրելը պարտադիր է։');if(tariffs.some(item=>item.dispatchMode==='CAPABILITY'&&!item.requiredCapability))throw new Error('«Հատուկ հմտությամբ» տարբերակի համար պարտադիր հմտություն ընտրելը անհրաժեշտ է։');if(tariffs.some(item=>!item.title||!Number.isInteger(item.priceAmd)||item.priceAmd<0))throw new Error('Լրացրեք ծառայության անվանումը և ճիշտ գինը։');const result=await api('/api/admin/tariffs',{method:'PUT',body:JSON.stringify({tariffs})});message('#adminTariffMessage',result.message); }catch(error){message('#adminTariffMessage',error.message,true)}finally{button.disabled=false}};
  }catch(error){box.textContent=error.message}
 }
 async function loadAdminRatings(){
  const box=$('#adminRatingsContent');box.innerHTML='<p>Բեռնվում է…</p>';
  try{
   const data=await api('/api/admin/ratings/overview');
   const people=(data.users||[]).map(user=>{const ratings=user.ratingsReceived||[],avg=ratings.length?ratings.reduce((sum,r)=>sum+r.score,0)/ratings.length:Number(user.rating||5),trend=user.trend||{};const change=trend.change==null?'Տվյալները բավարար չեն':(trend.change>0?'+':'')+trend.change.toFixed(2);const trendHtml='<div class="rating-trend-summary"><strong>Վերջին 90 օր՝ ★ '+(trend.average90==null?'—':Number(trend.average90).toFixed(2))+'</strong><span>'+Number(trend.count90||0)+' գնահատական · 45 օրվա փոփոխություն՝ '+change+'</span></div>';return {...user,ratings,avg,trendHtml}});
   const roleButtons=[...document.querySelectorAll('[data-rating-role]')];
   let activeRole=roleButtons.find(b=>b.classList.contains('active'))?.dataset.ratingRole||'DRIVER';
   const render=()=>{
    roleButtons.forEach(b=>b.classList.toggle('active',b.dataset.ratingRole===activeRole));
    const filtered=people.filter(user=>user.role===activeRole).sort((a,b)=>b.avg-a.avg);
    box.innerHTML=filtered.map(user=>'<article class="driver rating-person rating-'+(user.role==='DRIVER'?'driver':'passenger')+'"><div class="rowline"><strong>'+esc(user.name)+'</strong><span class="rating-role">'+(user.role==='DRIVER'?'ՎԱՐՈՐԴ':'ՊԱՏՎԻՐԱՏՈՒ')+'</span><b>★ '+user.avg.toFixed(2)+' <small>('+user.ratings.length+')</small></b></div><p class="rating-user-phone">Հաշվի հեռախոս՝ '+esc(user.phone||'Չկա')+'</p>'+user.trendHtml+(user.ratings.length?user.ratings.map(r=>'<div class="ledger-row rating-admin-row"><div><strong>★ '+r.score+'/5 · Գնահատող՝ '+esc(r.fromUser?.name||'Օգտատեր')+' · '+(r.fromUser?.role==='DRIVER'?'ՎԱՐՈՐԴ':'ՊԱՏՎԻՐԱՏՈՒ')+'</strong><small>'+new Date(r.createdAt).toLocaleString('hy-AM')+' · '+(r.reasonTags?.length?'Պատճառ՝ '+esc(r.reasonTags.join(' · '))+' · ':'')+esc(r.comment||'Մեկնաբանություն չկա')+'</small><div class="rowline rating-actions"><button type="button" class="action secondary" data-rating-view="'+r.id+'">ԴԻՏԵԼ</button><button type="button" class="action secondary" data-rating-order="'+r.id+'">ՊԱՏՎԵՐԻ ՏԵՂԵԿՈՒԹՅՈՒՆ</button><button type="button" class="action" data-admin-delete-rating="'+r.id+'">ՀԵՌԱՑՆԵԼ ԳՆԱՀԱՏԱԿԱՆԸ</button></div><div class="rating-order-details" data-rating-detail="'+r.id+'" hidden></div></div></div>').join(''):'<p class="empty-state">Ստացած գնահատականներ դեռ չկան։</p>')+'</article>').join('')||'<p class="empty-state">Այս բաժնում գնահատականներ դեռ չկան։</p>';
    box.querySelectorAll('[data-rating-view]').forEach(btn=>btn.onclick=()=>{const row=btn.closest('.rating-admin-row');const detail=row?.querySelector('[data-rating-detail]');if(!detail)return;detail.hidden=!detail.hidden;detail.textContent='Գնահատական՝ '+(row.querySelector('strong')?.textContent||'')+' · '+(row.querySelector('small')?.textContent||'');});
    box.querySelectorAll('[data-rating-order]').forEach(btn=>btn.onclick=()=>{const rating=filtered.flatMap(person=>person.ratings).find(item=>String(item.id)===String(btn.dataset.ratingOrder));const detail=btn.closest('.rating-admin-row')?.querySelector('[data-rating-detail]');if(!detail||!rating)return;const order=rating.order||{};const fields=[['Պատվերի համար',order.orderCode||order.code||order.id],['Կարգավիճակ',order.status],['Ամսաթիվ',order.createdAt||order.scheduledAt],['Մեկնարկ',order.pickupDistrict||order.pickupAddress],['Նշանակում',order.destinationDistrict||order.destinationAddress],['Գումար',order.finalPriceAmd||order.priceAmd]];detail.hidden=false;detail.innerHTML='<strong>ՊԱՏՎԵՐԻ ՏԵՂԵԿՈՒԹՅՈՒՆ</strong><p>'+fields.filter(([,value])=>value!=null&&value!=='').map(([label,value])=>'<span>'+label+': '+esc(String(value))+'</span>').join('<br>')+'</p>'+(Object.keys(order).length?'':'<small>Գնահատականի հետ կապված պատվերի մանրամասները սերվերը չի վերադարձրել։</small>');});
    box.querySelectorAll('[data-admin-delete-rating]').forEach(btn=>btn.onclick=async()=>{if(!confirm('Հեռացնե՞լ այս գնահատականը։'))return;try{const result=await api('/api/admin/ratings/'+btn.dataset.adminDeleteRating,{method:'DELETE'});message('#appMessage',result.message);await loadAdminRatings()}catch(err){message('#appMessage',err.message,true)}});
   };
   roleButtons.forEach(button=>button.onclick=()=>{activeRole=button.dataset.ratingRole;render()});render();
  }catch(err){box.textContent=err.message}
 }
 async function loadAdminBalances(){const box=$('#adminBalancesContent');box.innerHTML=d.drivers.map(x=>'<article class="driver balance-driver-row"><div class="rowline"><strong>'+esc(x.name)+'</strong><strong>'+money(x.balanceAmd)+'</strong></div><p>'+esc(x.phone||'')+' · '+esc(x.email||'')+'</p><div class="balance-inline-controls"><button class="balance-symbol plus" type="button" data-admin-credit="'+x.id+'" aria-label="Լիցքավորել">+</button><input type="number" min="1" step="1" inputmode="numeric" placeholder="Գումար՝ ֏" data-admin-amount="'+x.id+'"><button class="balance-symbol minus" type="button" data-admin-debit="'+x.id+'" aria-label="Ելքագրել՝ թույլատրել բացասական հաշվեկշիռ" title="Ելքագրել՝ նույնիսկ եթե հաշվեկշիռը դառնա բացասական">−</button></div><small class="balance-negative-hint">Ելքագրումը կարող է հաշվեկշիռը տանել մինուսի</small></article>').join('')||'<p>Վարորդներ չկան։</p>';box.querySelectorAll('[data-admin-credit]').forEach(b=>b.onclick=()=>submitBalanceChange(b.dataset.adminCredit,true,box.querySelector('[data-admin-amount="'+b.dataset.adminCredit+'"]').value));box.querySelectorAll('[data-admin-debit]').forEach(b=>b.onclick=()=>submitBalanceChange(b.dataset.adminDebit,false,box.querySelector('[data-admin-amount="'+b.dataset.adminDebit+'"]').value))}
 async function loadAdminLedgers(){const box=$('#adminLedgerContent');box.innerHTML='<p>Բեռնվում է…</p>';try{const all=await Promise.all(d.drivers.map(async driver=>({driver,transactions:(await api('/api/admin/drivers/'+driver.id+'/transactions')).transactions})));box.innerHTML=all.map(({driver,transactions})=>'<article class="driver"><strong>'+esc(driver.name)+' · '+money(driver.balanceAmd)+'</strong>'+(transactions.length?transactions.map(t=>'<div class="ledger-row"><div><strong>'+esc(t.description)+'</strong><small>'+new Date(t.createdAt).toLocaleString('hy-AM')+' · '+esc(t.type)+'</small></div><b class="'+(t.amountAmd>=0?'positive':'negative')+'">'+(t.amountAmd>0?'+':'')+money(t.amountAmd)+'</b></div>').join(''):'<p class="empty-state">Գործարքներ չկան։</p>')+'</article>').join('')||'<p>Վարորդներ չկան։</p>'}catch(err){box.textContent=err.message}}
 const staffPanel=document.createElement('section');staffPanel.id='adminStaffPanel';staffPanel.className='admin-drivers-panel';staffPanel.hidden=true;staffPanel.style.display='none';
 const staffPermissionOptions=[['orders.read','Դիտել պատվերները'],['orders.create','Ստեղծել պատվերներ'],['orders.manage','Կառավարել և չեղարկել պատվերները'],['drivers.read','Դիտել վարորդներին'],['drivers.manage','Կառավարել վարորդներին և ֆոտոստուգումը'],['customers.read','Դիտել հաճախորդներին'],['finance.read','Դիտել ֆինանսական գործարքները'],['finance.manage','Կառավարել հաշվեկշիռները'],['ratings.read','Դիտել գնահատականները'],['ratings.manage','Կառավարել գնահատականները'],['content.manage','Խմբագրել կայքը և սակագները'],['users.manage','Կառավարել հաշիվների հասանելիությունը'],];
 const permissionChecks=(selected=[])=>staffPermissionOptions.map(([value,label])=>'<label class="staff-permission-option"><input type="checkbox" name="permissions" value="'+value+'" '+(selected.includes(value)?'checked':'')+'><span>'+label+'</span></label>').join('');
 const staffTitleOptions=(selected='MANAGER')=>[['MANAGER','Մենեջեր'],['OPERATOR','Օպերատոր'],['MARKETING','Մարքեթինգի աշխատակից'],['PARTNER','Գործընկեր'],['EMPLOYEE','Այլ աշխատակից']].map(([value,label])=>'<option value="'+value+'" '+(selected===value?'selected':'')+'>'+label+'</option>').join('');
 staffPanel.innerHTML='<div class="admin-panel-heading"><h3 class="section-title">Աշխատակիցների և լիազորությունների կառավարում</h3><p>Միայն գլխավոր ադմինը կարող է ստեղծել աշխատակիցներ, փոխել նրանց հասանելիությունը և չեղարկել հաշիվները։</p></div><form id="adminStaffCreateForm" class="staff-create-form"><label>Անուն, ազգանուն<input name="name" required minlength="2" maxlength="100"></label><label>Էլ․ փոստ<input name="email" type="email" required></label><label>Հեռախոսահամար<input name="phone" type="tel" required minlength="7"></label><label>Աշխատակցի պաշտոն<select name="title">'+staffTitleOptions()+'</select></label><fieldset class="staff-permissions-field"><legend>Անհատական թույլտվություններ</legend><div class="staff-permissions-grid">'+permissionChecks()+'</div></fieldset><button class="action" type="submit">ՍՏԵՂԾԵԼ ԱՇԽԱՏԱԿՑԻ ՀԱՇԻՎ</button><p class="secure-note">Ակտիվացման կոդը մեկանգամյա է, ուժի մեջ է 7 օր և ցուցադրվում է միայն մեկ անգամ։ Կոդը փոխանցեք աշխատակցին անվտանգ եղանակով։</p></form><section id="staffActivationCodeBox" class="staff-code-result" hidden><strong>ՄԵԿԱՆԳԱՄՅԱ ԱԿՏԻՎԱՑՄԱՆ ԿՈԴ</strong><code id="staffActivationCode"></code><p id="staffActivationExpiry"></p><button type="button" class="action secondary" id="staffCopyCode">ՊԱՏՃԵՆԵԼ ԿՈԴԸ</button></section><div class="admin-panel-heading"><h3>Գրանցված աշխատակիցներ</h3></div><div id="adminStaffList" class="stack"><p>Բեռնվում է…</p></div>';
 $('#dashboard').appendChild(staffPanel);
 const showStaffCode=(code,expiresAt)=>{const box=$('#staffActivationCodeBox');box.hidden=false;$('#staffActivationCode').textContent=code;$('#staffActivationExpiry').textContent='Վավեր է մինչև՝ '+new Date(expiresAt).toLocaleString('hy-AM');$('#staffCopyCode').onclick=async()=>{try{await navigator.clipboard.writeText(code);$('#staffCopyCode').textContent='ՊԱՏՃԵՆՎԵՑ ✓'}catch(_){message('#appMessage','Չհաջողվեց պատճենել կոդը։ Պատճենեք այն ձեռքով։',true)}}};
 async function loadAdminStaff(){const box=$('#adminStaffList');if(!box)return;box.innerHTML='<p>Բեռնվում է…</p>';try{const data=await api('/api/admin/staff');box.innerHTML=(data.staff||[]).map(person=>'<article class="staff-member-card"><div class="staff-member-head"><div><strong>'+esc(person.name)+'</strong><p>'+esc(({MANAGER:'Մենեջեր',OPERATOR:'Օպերատոր',MARKETING:'Մարքեթինգ',PARTNER:'Գործընկեր',EMPLOYEE:'Աշխատակից'})[person.staffTitle]||person.staffTitle||'Աշխատակից')+' · '+esc(person.email)+'</p><small>'+esc(person.phone)+' · '+(person.staffActivatedAt?'Ակտիվացված է':person.isBlocked?'Արգելափակված է':'Ակտիվ է')+'</small></div><span class="staff-status '+(person.isBlocked?'inactive':'active')+'">'+(person.isBlocked?'ԱՆՋԱՏՎԱԾ':'ԱԿՏԻՎ')+'</span></div><p class="staff-permission-summary">'+(person.staffPermissions||[]).map(x=>esc(x)).join(' · ')+'</p><details class="staff-edit-details"><summary>ՓՈԽԵԼ ՊԱՇՏՈՆԸ ԵՎ ԹՈՒՅԼՏՎՈՒԹՅՈՒՆՆԵՐԸ</summary><form class="staff-edit-form" data-staff-edit="'+person.id+'"><label>Պաշտոն<select name="title">'+staffTitleOptions(person.staffTitle||'EMPLOYEE')+'</select></label><fieldset class="staff-permissions-field"><legend>Թույլտվություններ</legend><div class="staff-permissions-grid">'+permissionChecks(person.staffPermissions||[])+'</div></fieldset><button class="action" type="submit">ՊԱՀՊԱՆԵԼ</button></form></details><div class="staff-member-actions">'+(person.staffActivatedAt?'':'<button type="button" class="action secondary" data-staff-reissue="'+person.id+'">ՆՈՐ ԱԿՏԻՎԱՑՄԱՆ ԿՈԴ</button>')+'<button type="button" class="action secondary" data-staff-toggle="'+person.id+'" data-blocked="'+String(person.isBlocked)+'">'+(person.isBlocked?'ԱԿՏԻՎԱՑՆԵԼ':'ԺԱՄԱՆԱԿԱՎՈՐ ԱՆՋԱՏԵԼ')+'</button><button type="button" class="action danger" data-staff-remove="'+person.id+'">ՉԵՂԱՐԿԵԼ ՀԱՍԱՆԵԼԻՈՒԹՅՈՒՆԸ</button><button type="button" class="action secondary" data-staff-audit="'+person.id+'">ԳՈՐԾՈՂՈՒԹՅՈՒՆՆԵՐԻ ՊԱՏՄՈՒԹՅՈՒՆ</button></div><div class="staff-audit-output" data-staff-audit-output="'+person.id+'"></div></article>').join('')||'<p class="empty-state">Աշխատակիցներ դեռ չկան։</p>';
 box.querySelectorAll('[data-staff-edit]').forEach(form=>form.onsubmit=async event=>{event.preventDefault();const f=new FormData(form),permissions=[...form.querySelectorAll('input[name="permissions"]:checked')].map(x=>x.value);try{await api('/api/admin/staff/'+form.dataset.staffEdit,{method:'PATCH',body:JSON.stringify({title:f.get('title'),permissions})});message('#appMessage','Աշխատակցի լիազորությունները պահպանվեցին։');await loadAdminStaff()}catch(error){message('#appMessage',error.message,true)}});
 box.querySelectorAll('[data-staff-toggle]').forEach(button=>button.onclick=async()=>{const blocked=button.dataset.blocked!=='true';if(!confirm(blocked?'Ժամանակավորապես անջատե՞լ այս աշխատակցի մուտքը։':'Վերականգնե՞լ այս աշխատակցի մուտքը։'))return;try{await api('/api/admin/staff/'+button.dataset.staffToggle,{method:'PATCH',body:JSON.stringify({blocked})});await loadAdminStaff()}catch(error){message('#appMessage',error.message,true)}});
 box.querySelectorAll('[data-staff-remove]').forEach(button=>button.onclick=async()=>{if(!confirm('Չեղարկե՞լ աշխատակցի հասանելիությունը։ Գործողությունների պատմությունը կպահպանվի։'))return;try{const result=await api('/api/admin/staff/'+button.dataset.staffRemove,{method:'DELETE'});message('#appMessage',result.message);await loadAdminStaff()}catch(error){message('#appMessage',error.message,true)}});
 box.querySelectorAll('[data-staff-reissue]').forEach(button=>button.onclick=async()=>{try{const result=await api('/api/admin/staff/'+button.dataset.staffReissue+'/reissue-code',{method:'POST',body:'{}'});showStaffCode(result.activationCode,result.expiresAt)}catch(error){message('#appMessage',error.message,true)}});
 box.querySelectorAll('[data-staff-audit]').forEach(button=>button.onclick=async()=>{const output=box.querySelector('[data-staff-audit-output="'+button.dataset.staffAudit+'"]');try{const result=await api('/api/admin/staff/'+button.dataset.staffAudit+'/audit');output.innerHTML=(result.logs||[]).map(log=>'<p><strong>'+esc(log.action)+'</strong> · '+new Date(log.createdAt).toLocaleString('hy-AM')+'<br><small>'+esc(JSON.stringify(log.details||{}))+'</small></p>').join('')||'<p>Գրանցումներ չկան։'}catch(error){output.textContent=error.message}});
 }catch(error){box.innerHTML='<p class="empty-state">'+esc(error.message)+'</p>'}}
 $('#adminStaffCreateForm').onsubmit=async event=>{event.preventDefault();const form=event.currentTarget,f=new FormData(form),permissions=[...form.querySelectorAll('input[name="permissions"]:checked')].map(x=>x.value);const button=form.querySelector('button[type="submit"]');button.disabled=true;try{const result=await api('/api/admin/staff',{method:'POST',body:JSON.stringify({name:f.get('name'),email:f.get('email'),phone:f.get('phone'),title:f.get('title'),permissions})});showStaffCode(result.activationCode,result.expiresAt);form.reset();message('#appMessage',result.message);await loadAdminStaff()}catch(error){message('#appMessage',error.message,true)}finally{button.disabled=false}};
 const adminTabPermission={orders:'orders.read','new-order':'orders.create',drivers:'drivers.read',customers:'customers.read',photos:'drivers.manage',ratings:'ratings.read',balance:'finance.manage',ledger:'finance.read',tariffs:'content.manage',site:'content.manage',staff:'staff.manage'};
 const availableAdminTabs=adminTabButtons.filter(button=>{const tab=button.dataset.adminTab,permission=adminTabPermission[tab];const allowed=tab==='staff'?isRootAdmin:tab==='ledger'?canAdminPermission('finance.read'):canAdminPermission(permission);button.hidden=!allowed;return allowed});
 $('#dashboard .admin-overview').style.display='none';
 showAdminTab(availableAdminTabs[0]?.dataset.adminTab||'');
}
function bindCameraCaptureForm(form,fieldNames){
 const captured={};let activeStream=null;
 const sideNames=['front','back','left','right'];
 const sequential=true;
 const orderedNames=form.id==='driverDocsForm'?['front','back','passportFront','passportBack','selfie']:sideNames.every(name=>fieldNames.includes(name))?[...sideNames,...fieldNames.filter(name=>!sideNames.includes(name))]:fieldNames.slice();
 const tiles=Array.from(form.querySelectorAll('[data-camera-field]'));
 let stepIndex=0;
 let grid=form.querySelector('.camera-capture-grid');
 if(form.id==='driverDocsForm'||form.hasAttribute('data-sequential-camera')){
  const stage=document.createElement('div');stage.className='camera-sequence-stage';
  if(form.id==='driverDocsForm'){
   const insertAfter=form.querySelector('.doc-type-select');
   if(insertAfter)insertAfter.insertAdjacentElement('afterend',stage);else form.prepend(stage);
  }else if(grid)grid.replaceWith(stage);
  else form.prepend(stage);
  grid=stage;form.classList.add('camera-sequential-mode');
  if(form.id==='driverDocsForm'){const details=form.closest('details');if(details)details.open=true;if(typeof setDriverScreen==='function')setDriverScreen('profile');}
 }
 if(form.id==='driverPeriodicVerificationForm'||form.id==='driverSelfieVerificationForm'||form.id==='driverDocsForm'){
  const photoPanel=form.closest('.driver-periodic-verification')||form.closest('.driver-docs-compact');const profileHeader=document.querySelector('#appPanel > .account-head');
  const positionPanel=()=>{const rect=profileHeader?.getBoundingClientRect();const top=rect?Math.max(120,Math.ceil(rect.bottom+8)):190;photoPanel?.style.setProperty('--photo-panel-top',top+'px')};
  document.body.classList.add('photo-verification-open');positionPanel();window.addEventListener('resize',positionPanel,{passive:true});
 }
 const progress=document.createElement('div');progress.className='camera-capture-hint camera-sequence-progress';progress.setAttribute('aria-live','polite');
 const progressLabel=document.createElement('strong');progressLabel.className='camera-sequence-label';progress.append(progressLabel);
 const previous=document.createElement('button');previous.type='button';previous.className='action secondary camera-sequence-previous';previous.textContent='ՆԱԽՈՐԴԸ';previous.hidden=true;progress.append(previous);
 if(sequential){grid?.before(progress);const submit=form.querySelector('button[type="submit"]');if(submit)submit.hidden=true;}
 const stopCamera=()=>{if(activeStream){activeStream.getTracks().forEach(track=>track.stop());activeStream=null}form.querySelectorAll('video').forEach(video=>{video.pause?.();video.srcObject=null;video.hidden=true})};
 const currentTile=()=>tiles.find(tile=>tile.dataset.cameraField===orderedNames[stepIndex]);
 const guideMarkup=name=>{
  if(name==='selfie')return '<svg viewBox="0 0 320 170" role="img" aria-label="Դեմքի սելֆիի օրինակ"><rect x="104" y="8" width="112" height="154" rx="18" fill="none" stroke="#c9a45f" stroke-width="3" stroke-dasharray="7 5"/><circle cx="160" cy="63" r="28" fill="none" stroke="#e8d4aa" stroke-width="4"/><path d="M112 145c7-34 28-49 48-49s41 15 48 49" fill="none" stroke="#e8d4aa" stroke-width="4" stroke-linecap="round"/></svg>';
  if(['front','back','left','right'].includes(name)){
   const paths={front:'M82 118l12-43q5-17 22-17h88q17 0 22 17l12 43v16H82z M116 60l-13 37h114l-13-37 M107 133v-13m106 13v-13',back:'M82 118l12-43q5-17 22-17h88q17 0 22 17l12 43v16H82z M110 60l-8 38h116l-8-38 M107 133v-13m106 13v-13 M130 81h60',left:'M70 115l24-34h125l30 34v18H70z M98 81l12-24h89l20 24 M103 133v-12m118 12v-12',right:'M70 115l24-34h125l30 34v18H70z M98 81l12-24h89l20 24 M103 133v-12m118 12v-12'};
   return '<svg viewBox="0 0 320 170" role="img" aria-label="Մեքենայի լուսանկարի օրինակ"><path d="'+paths[name]+'" fill="rgba(201,164,95,.10)" stroke="#e8d4aa" stroke-width="4" stroke-linejoin="round"/><path d="M72 148h176" stroke="#c9a45f" stroke-width="2" stroke-dasharray="5 5"/></svg>';
  }
  return '<svg viewBox="0 0 320 170" role="img" aria-label="Փաստաթղթի լուսանկարի օրինակ"><rect x="78" y="12" width="164" height="146" rx="12" fill="rgba(201,164,95,.10)" stroke="#e8d4aa" stroke-width="4"/><circle cx="119" cy="65" r="17" fill="none" stroke="#c9a45f" stroke-width="3"/><path d="M94 111q25-32 50 0M157 54h58M157 76h58M94 133h122" fill="none" stroke="#e8d4aa" stroke-width="3" stroke-linecap="round"/></svg>';
 };
 const names={front:form.id==='driverDocsForm'?'Վարորդական վկայականի ԱՌՋԵՎԻ ՆԿԱՐԸ':'Մեքենայի ԱՌՋԵՎԻ ՆԿԱՐԸ',back:form.id==='driverDocsForm'?'Վարորդական վկայականի ՀԵՏԵՎԻ ՆԿԱՐԸ':'Մեքենայի ՀԵՏԵՎԻ ՆԿԱՐԸ',left:'Մեքենայի ՁԱԽ ԿՈՂՄԻ ՆԿԱՐԸ',right:'Մեքենայի ԱՋ ԿՈՂՄԻ ՆԿԱՐԸ',passportFront:'Տեխնիկական անձնագրի ԱՌՋԵՎԻ ՆԿԱՐԸ',vehicleCondition:'Մեքենայի ԸՆԴՀԱՆՈՒՐ ՆԿԱՐԸ',passportBack:'Անձնագրի ՀԵՏԵՎԻ ՆԿԱՐԸ',selfie:'ԴԵՄՔԻ ՍԵԼՖԻ ՆԿԱՐԸ'};
 tiles.forEach(tile=>{
  const name=tile.dataset.cameraField,video=tile.querySelector('video'),preview=tile.querySelector('img'),status=tile.querySelector('.camera-capture-status');
  const start=tile.querySelector('[data-camera-start]'),take=tile.querySelector('[data-camera-take]'),retake=tile.querySelector('[data-camera-retake]');
  const selfie=name==='selfie';
  tile.querySelector(':scope > strong')?.removeAttribute('hidden');
  let guide=tile.querySelector('.camera-example-guide');
  if(!guide){guide=document.createElement('div');guide.className='camera-example-guide';guide.innerHTML=guideMarkup(name);}
  let frame=tile.querySelector('.camera-capture-frame');
  if(!frame){
   frame=document.createElement('div');frame.className='camera-capture-frame';
   tile.insertBefore(frame,status);
   frame.append(guide,video,preview,start);
  }
  start.textContent='+';start.classList.add('camera-capture-plus');start.setAttribute('aria-label',names[name]+' լուսանկարել');
  take.textContent='ՆԿԱՐԵԼ';take.classList.add('camera-capture-primary');retake.textContent='ԿՐԿԻՆ';
  start.addEventListener('click',async()=>{
   stopCamera();
   form.querySelectorAll('.camera-focus-active').forEach(active=>active.classList.remove('camera-focus-active'));
   tile.classList.add('camera-focus-active','camera-live-active');tile.classList.remove('camera-photo-captured');status.textContent='Բացվում է տեսախցիկը…';start.disabled=true;
   let timeoutId=null,request=null;
   try{
    if(!navigator.mediaDevices?.getUserMedia)throw new Error('Այս սարքի դիտարկիչը չի տրամադրում ուղիղ տեսախցիկ։ Բացեք հավելվածը HTTPS կապով կամ թարմացրեք այն։');
    request=navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:selfie?'user':'environment'},width:{ideal:1280},height:{ideal:960}}});
    activeStream=await Promise.race([request,new Promise((_,reject)=>{timeoutId=setTimeout(()=>reject(new Error('Տեսախցիկի թույլտվության պատասխանը ուշացավ։ Կրկին փորձեք։')),15000)})]);
    if(timeoutId)clearTimeout(timeoutId);timeoutId=null;
    video.srcObject=activeStream;video.hidden=false;preview.hidden=true;take.hidden=false;retake.hidden=true;start.hidden=true;
    const next=tile.querySelector('[data-camera-next]');if(next)next.hidden=true;
    await Promise.race([video.play(),new Promise((_,reject)=>{timeoutId=setTimeout(()=>reject(new Error('Տեսախցիկի պատկերը չբացվեց։ Փորձեք կրկին։')),7000)})]);
    if(timeoutId)clearTimeout(timeoutId);timeoutId=null;status.textContent='Տեսախցիկը պատրաստ է։';
   }catch(error){
    if(timeoutId)clearTimeout(timeoutId);
    if(request)request.then(lateStream=>lateStream.getTracks().forEach(track=>track.stop())).catch(()=>{});
    stopCamera();tile.classList.remove('camera-live-active','camera-focus-active');video.hidden=true;take.hidden=true;start.hidden=false;start.disabled=false;
    status.textContent=error.message||'Տեսախցիկը բացել չհաջողվեց։';
   }
  });
  take.addEventListener('click',()=>{
   if(!video.videoWidth||!video.videoHeight){status.textContent='Սպասեք՝ տեսախցիկի պատկերը պատրաստվի։';return}
   const scale=Math.min(1,1280/Math.max(video.videoWidth,video.videoHeight)),width=Math.round(video.videoWidth*scale),height=Math.round(video.videoHeight*scale);
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
   const context=canvas.getContext('2d',{alpha:false});if(!context){status.textContent='Լուսանկարը մշակել չհաջողվեց։ Կրկին փորձեք։';return}
   context.drawImage(video,0,0,width,height);
   captured[name]=canvas.toDataURL('image/jpeg',.76);tile.classList.remove('camera-live-active');tile.classList.add('camera-photo-captured');preview.src=captured[name];preview.hidden=false;video.hidden=true;take.hidden=true;retake.hidden=false;start.hidden=true;status.textContent='✓ Լուսանկարը պատրաստ է։ Շարունակե՞լ։';stopCamera();
   if(sequential)showNextButton(tile);
  });
  retake.addEventListener('click',()=>{
   delete captured[name];tile.classList.remove('camera-photo-captured','camera-live-active','camera-focus-active');preview.removeAttribute('src');preview.hidden=true;retake.hidden=true;start.hidden=false;start.disabled=false;take.hidden=true;
   const next=tile.querySelector('[data-camera-next]');if(next)next.hidden=true;
   status.textContent='Պատրաստվեք նորից լուսանկարել։';
  });
 });
 function showNextButton(tile){
  let next=tile.querySelector('[data-camera-next]');
  if(!next){next=document.createElement('button');next.type='button';next.className='action camera-sequence-next';next.dataset.cameraNext='';tile.querySelector('.camera-capture-actions')?.append(next)}
  next.textContent=stepIndex===orderedNames.length-1?'ՈՒՂԱՐԿԵԼ':'ՀԱՋՈՐԴԸ';
  next.hidden=false;
  next.onclick=()=>{if(stepIndex<orderedNames.length-1){stepIndex++;updateSequence()}else{const submit=form.querySelector('button[type="submit"]');if(submit)form.requestSubmit(submit)}};
 }
 function updateSequence(){
  if(!sequential)return;
  const active=currentTile();if(!active)return;
  tiles.forEach(tile=>{tile.classList.toggle('camera-sequence-active',tile===active);tile.setAttribute('aria-current',tile===active?'step':'false')});
  if(grid&&active.parentElement!==grid)grid.replaceChildren(active);else if(grid&&active&&grid.children.length!==1)grid.replaceChildren(active);
  progressLabel.textContent=(names[orderedNames[stepIndex]]||'Լուսանկար')+' · '+(stepIndex+1)+' / '+orderedNames.length;
  previous.hidden=stepIndex===0;
  const submit=form.querySelector('button[type="submit"]');if(submit)submit.hidden=true;
  const next=active.querySelector('[data-camera-next]');
  if(captured[orderedNames[stepIndex]]){const preview=active.querySelector('img');preview.src=captured[orderedNames[stepIndex]];preview.hidden=false;active.querySelector('[data-camera-retake]').hidden=false;active.querySelector('[data-camera-start]').hidden=true;if(next)next.hidden=false;}
  else{active.querySelector('[data-camera-start]').hidden=false;active.querySelector('[data-camera-take]').hidden=true;active.querySelector('[data-camera-retake]').hidden=true;if(next)next.hidden=true;}
 }
 previous.addEventListener('click',()=>{if(stepIndex>0){stopCamera();stepIndex--;updateSequence()}});
 if(sequential)updateSequence();
 form.addEventListener('submit',event=>{for(const name of fieldNames){if(!captured[name]){event.preventDefault();if(sequential){stepIndex=orderedNames.indexOf(name);updateSequence()}const tile=tiles.find(item=>item.dataset.cameraField===name);tile?.querySelector('.camera-capture-status')?.replaceChildren(document.createTextNode('⚠ Այս լուսանկարը պարտադիր է։'));return}}});
 return {getPayload:()=>Object.fromEntries(fieldNames.map(name=>[name,captured[name]])),stop:stopCamera};
}

async function appendRoleLegalDocuments(role){
 const dashboard=$('#dashboard');if(!dashboard||dashboard.querySelector('#roleLegalDocuments'))return;
 let saved={};try{saved=(await api('/api/site-content')).content||{}}catch(error){console.warn('Legal documents could not be loaded from site settings:',error)}
 const ids=role==='DRIVER'?['driver-terms','driver-payments','privacy-policy-public']:['customer-terms','cancellation-terms','privacy-policy-public'];
 const section=document.createElement('section');section.id='roleLegalDocuments';section.className='role-legal-documents';
 const heading=document.createElement('h3');heading.className='role-legal-heading';heading.textContent='Իրավական տեղեկություններ';section.appendChild(heading);
 const icons={'driver-terms':'⚖','customer-terms':'⚖','driver-payments':'₽','cancellation-terms':'↩','privacy-policy-public':'🔒'};
 const labels={'driver-terms':'Վարորդի պայմաններ','customer-terms':'Հաճախորդի պայմաններ','driver-payments':'Վճարումներ','cancellation-terms':'Չեղարկում','privacy-policy-public':'Գաղտնիություն'};
 const keys={'customer-terms':'customerTermsText','driver-terms':'driverTermsText','cancellation-terms':'cancellationTermsText','driver-payments':'driverPaymentsText'};
 for(const id of ids){
  const details=document.createElement('details');details.className='legal-policy-details role-legal-item';
  const summary=document.createElement('summary');summary.setAttribute('role','button');summary.setAttribute('aria-expanded','false');
  summary.innerHTML='<span class="role-legal-icon" aria-hidden="true">'+icons[id]+'</span><span class="role-legal-label">'+labels[id]+'</span>';
  const body=document.createElement('div');body.className='legal-document-content';body.hidden=true;
  const source=id==='privacy-policy-public'
   ?document.querySelector('#privacy-policy .legal-policy-content')
   :document.querySelector('#'+id+' .legal-document-content');
  const sourceText=source?.innerText||source?.textContent||'';
  const textValue=id==='privacy-policy-public'
   ?(saved.privacyPolicyText||sourceText)
   :(saved[keys[id]]||sourceText);
  body.textContent=String(textValue||'Տեղեկությունը ժամանակավորապես հասանելի չէ։');
  const close=document.createElement('button');close.type='button';close.className='role-legal-close';close.textContent='Փակել ×';
  const setOpen=open=>{details.open=open;body.hidden=!open;summary.setAttribute('aria-expanded',String(open));};
  summary.addEventListener('click',event=>{event.preventDefault();setOpen(!details.open);});
  close.addEventListener('click',()=>setOpen(false));
  details.append(summary,body,close);section.appendChild(details);
 }
 dashboard.appendChild(section);
}

function setDriverScreen(tab){
 const dashboard=$('#dashboard');if(!dashboard)return;
 if(tab==='balance'){driverWalletReturnScreen=dashboard.dataset.driverScreen||'home';document.querySelectorAll('[data-driver-bottom-tab]').forEach(button=>button.classList.toggle('active',button.dataset.driverBottomTab==='balance'));openDriverWalletSheet(document.querySelector('#driverBalanceHistoryPanel'));return;}
 const show=(selector,visible)=>(selector==='#driverBalanceHistoryPanel'?document:dashboard).querySelectorAll(selector).forEach(node=>{node.hidden=!visible});
 dashboard.dataset.driverScreen=tab;
 document.querySelectorAll('[data-driver-bottom-tab]').forEach(button=>button.classList.toggle('active',button.dataset.driverBottomTab===tab));
 show('.driver-profile-summary',['home','balance','profile'].includes(tab));
 show('.driver-pending-compact',['home','orders'].includes(tab));
 show('.driver-current-orders',['home','orders'].includes(tab));
 show('#myOrders',tab==='history');
 show('#driverBalanceHistoryPanel',tab==='balance');
 show('#driverRatingHistoryPanel',false);
 show('.driver-vehicle-panel, .driver-delivery-toggle-panel, .driver-docs-compact, #roleLegalDocuments',tab==='profile');
 show('.driver-periodic-verification, .driver-onboarding',tab==='home'||tab==='profile');
 const title={home:'Գլխավոր վահանակ',orders:'Պատվերներ',balance:'Հաշվեկշիռ',history:'Պատվերների պատմություն',profile:'Իմ պրոֆիլը'}[tab]||'Գլխավոր վահանակ';
 const heading=dashboard.querySelector('.driver-screen-heading strong');if(heading)heading.textContent=title;
 window.scrollTo({top:0,behavior:'smooth'});
}
async function driverView(){
 document.body.classList.remove('photo-verification-open');
 const [openData,mineData,walletData,ratingTrendData,availabilityData]=await Promise.all([
  api('/api/orders/open').catch(error=>({orders:[],error:error.message||'Պատվերների բեռնումը ձախողվեց'})),
  api('/api/orders/mine').catch(error=>({orders:[],error:error.message||'Պատմության և ընթացիկ պատվերների բեռնումը ձախողվեց'})),
  api('/api/drivers/wallet').catch(error=>({transactions:[],error:error.message||'Հաշվեկշռի տվյալների բեռնումը ձախողվեց'})),
  api('/api/ratings/me/trend').catch(()=>({trend:null})),
  api('/api/drivers/availability').catch(()=>({status:'OFFLINE'}))
 ]);
 // Ոչ պարտադիր տվյալների մեկ հարցման սխալը չպետք է կանգնեցնի վարորդի ամբողջ վահանակը։
 const open={...openData,orders:Array.isArray(openData?.orders)?openData.orders:[],openOrderCount:Number(openData?.openOrderCount||0)};
 const mine={...mineData,orders:Array.isArray(mineData?.orders)?mineData.orders:[]};
 const wallet={...walletData,transactions:Array.isArray(walletData?.transactions)?walletData.transactions:[]};
 const walletIncome=wallet.transactions.reduce((sum,t)=>sum+(Number(t.amountAmd)>0?Number(t.amountAmd):0),0);
 const walletDeductions=wallet.transactions.reduce((sum,t)=>sum+(Number(t.amountAmd)<0?Math.abs(Number(t.amountAmd)):0),0);
 const walletNow=new Date();const walletTodayStart=new Date(walletNow.getFullYear(),walletNow.getMonth(),walletNow.getDate()).getTime();const walletWeekStart=walletTodayStart-6*86400000;const walletTodayIncome=wallet.transactions.reduce((sum,t)=>{const d=Date.parse(t.createdAt||'');return sum+(d>=walletTodayStart&&d<=walletNow.getTime()&&Number(t.amountAmd)>0?Number(t.amountAmd):0)},0);const walletWeekIncome=wallet.transactions.reduce((sum,t)=>{const d=Date.parse(t.createdAt||'');return sum+(d>=walletWeekStart&&d<=walletNow.getTime()&&Number(t.amountAmd)>0?Number(t.amountAmd):0)},0);
 if(knownDriverOpenOrderIds===null)knownDriverOpenOrderIds=new Set((open.orders||[]).map(order=>order.id));
 const u=currentUser;
 const priorWallet=document.querySelector('#driverBalanceHistoryPanel');priorWallet?.remove();
 const periodicRequired=Boolean(u.periodicVehicleVerificationRequired||open.periodicVerificationRequired);
 const periodicStatus=open.periodicVerificationStatus||u.periodicVehicleVerificationStatus||'NOT_DUE';
 const periodicMode=u.periodicVehicleVerificationMode||'VEHICLE_ONLY';
 const manualVehicleRequest=Boolean(u.manualVehicleVerificationRequired);
 const selfieRequired=Boolean(availabilityData.selfieVerificationRequired||open.selfieVerificationRequired||u.driverSelfieVerificationRequired);
 const selfieStatus=availabilityData.selfieVerificationStatus||u.driverSelfieVerificationStatus||'NOT_DUE';
 const photoVerificationLocked=Boolean(open.photoVerificationLocked||availabilityData.photoVerificationLocked||periodicRequired||periodicStatus==='PENDING_REVIEW'||manualVehicleRequest||selfieRequired||selfieStatus==='PENDING_REVIEW');
 if(photoVerificationLocked){availabilityData.status='BUSY';currentUser.driverAvailability='BUSY';}else currentUser.driverAvailability=availabilityData.status||currentUser.driverAvailability||'OFFLINE';
 const isDriverBusy=photoVerificationLocked||availabilityData.status==='BUSY';
 const driverPresence=document.createElement('span');driverPresence.id='driverPresenceDot';driverPresence.className='driver-presence-dot '+(availabilityData.status==='ONLINE'?'is-online':availabilityData.status==='BUSY'?'is-busy':'is-offline');driverPresence.title=availabilityData.status==='ONLINE'?'Օնլայն':availabilityData.status==='BUSY'?'Զբաղված':'Օֆլայն';driverPresence.setAttribute('aria-label',driverPresence.title);const driverWelcome=$('#welcome');driverWelcome?.querySelector('#driverPresenceDot')?.remove();driverWelcome?.appendChild(driverPresence);
 const expiry=u.driverLicenseExpiresAt?new Date(u.driverLicenseExpiresAt).toLocaleDateString('hy-AM'):'Լրացված չէ';
 const latinName=[u.driverFirstNameLatin,u.driverLastNameLatin,u.driverPatronymicLatin].filter(Boolean).join(' ');
 $('#dashboard').innerHTML=`
  <header class="driver-screen-heading"><strong>Գլխավոր վահանակ</strong><span class="driver-verified-pill">${u.isVerified?'':'ՍՏՈՒԳՄԱՆ ՓՈՒԼ'}</span></header>
  <section class="driver-availability-bar" aria-label="Վարորդի աշխատանքի կարգավիճակ"><span class="driver-availability-label">ԱՇԽԱՏԱՆՔԻ ԿԱՐԳԱՎԻՃԱԿ</span><div class="driver-availability-actions"><button type="button" role="switch" aria-checked="${availabilityData.status==='ONLINE'}" data-driver-presence-toggle class="driver-presence-switch ${availabilityData.status==='ONLINE'?'active online':''}" ${u.isVerified&&!photoVerificationLocked?'':'disabled'}><span class="driver-switch-track"><i></i></span><strong>${availabilityData.status==='ONLINE'?'ԱԶԱՏ':'ԶԲԱՂՎԱԾ'}</strong></button><button type="button" role="switch" aria-checked="${Boolean(u.driverDeliveryEnabled)}" class="driver-delivery-inline ${u.driverDeliveryEnabled?'active':''}" id="driverDeliveryToggle" ${u.isVerified&&!photoVerificationLocked?'':'disabled'}><span class="driver-switch-track"><i></i></span><strong>📦 ԱՌԱՔԻՉ</strong></button></div><small>${photoVerificationLocked?'Պարտադիր ֆոտոստուգում․ կարգավիճակի փոփոխությունն ու առաքիչ ռեժիմը փակ են մինչև ադմինի հաստատումը.':!u.isVerified?'Կարգավիճակը հասանելի է միայն հաստատված վարորդներին.':availabilityData.status==='BUSY'?'Դուք զբաղված եք․ նոր պատվերներ չեք ստանա.':availabilityData.cooldownSeconds>0?'ՕՆԼԱՅՆ եք․ պատվերները կհասանելի լինեն '+availabilityData.cooldownSeconds+' վայրկյանից.':'Նոր պատվերներ ստանալու ռեժիմը միացված է.'}</small></section>
  ${manualVehicleRequest&&periodicStatus!=='PENDING_REVIEW'?('<section class="driver-periodic-verification driver-manual-vehicle-request"><h3>⚠ ԱԴՄԻՆԻ ՊԱՀԱՆՋԸ՝ ՄԵՔԵՆԱՅԻ ՆՈՐ ԼՈՒՍԱՆԿԱՐՆԵՐ</h3><p>Անհրաժեշտ է ուղարկել մեքենայի արտաքին տեսքի 4 նոր լուսանկար՝ առջևից, հետևից, ձախից և աջից։ Մինչև ադմինի հաստատումը պատվերների հասանելիությունը փակ է։</p>'+(periodicStatus==='PENDING_REVIEW'?'<strong>Լուսանկարներն ուղարկված են․ սպասում են ադմինի հաստատմանը։</strong>':'<form id="driverPeriodicVerificationForm"><div class="camera-capture-grid"><div class="camera-capture-tile" data-camera-field="front"><strong>Մեքենայի առջև</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Մեքենայի առջև՝ նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div><div class="camera-capture-tile" data-camera-field="back"><strong>Մեքենայի հետև</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Մեքենայի հետև՝ նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div><div class="camera-capture-tile" data-camera-field="left"><strong>Մեքենայի ձախ կողմ</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Մեքենայի ձախ կողմ՝ նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div><div class="camera-capture-tile" data-camera-field="right"><strong>Մեքենայի աջ կողմ</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Մեքենայի աջ կողմ՝ նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div></div><p class="camera-capture-hint">Նկարները կարող եք անել միայն բացված տեսախցիկով։ Պատկերասրահից ընտրելու հնարավորություն չկա։ Յուրաքանչյուր նկարելուց հետո այն անմիջապես կերևա այստեղ։</p><p id="driverVerificationUploadStatus" class="camera-capture-hint" role="status" aria-live="polite"></p><button type="submit" class="action" id="driverVerificationSubmit">ՈՒՂԱՐԿԵԼ ՆԿԱՐՆԵՐԸ</button></form>')+'</section>') : ''}
  ${periodicStatus==='PENDING_REVIEW'?'<section class="driver-periodic-verification"><h3>📸 ՄԵՔԵՆԱՅԻ ԼՈՒՍԱՆԿԱՐՆԵՐԸ ՍՏՈՒԳՄԱՆ ՄԵՋ ԵՆ</h3><p>Բոլոր 4 լուսանկարներն ուղարկվել են ադմինին։ Վարորդը կմնա «ԶԲԱՂՎԱԾ» կարգավիճակում մինչև ադմինի հաստատումը։ Մերժման դեպքում անհրաժեշտ կլինի կրկին ուղարկել լուսանկարները։</p></section>':''}
  ${!u.isVerified?'<section class="driver-onboarding"><strong>ՎԱՐՈՐԴԻ ՀԱՇՎԻ ՀԱՍՏԱՏՈՒՄ</strong><p>'+(u.driverDocumentsStatus==='PENDING_REVIEW'?'Փաստաթղթերն ուղարկված են։ Սպասեք ադմինի հաստատմանը։':u.driverDocumentsStatus==='REJECTED'?'Փաստաթղթերը մերժվել են։ Ուղղեք և կրկին ուղարկեք։':'Լրացրեք վարորդական և անձը հաստատող փաստաթղթերը։')+'</p><small>Հաստատումից հետո կբացվեն պատվերները։</small></section>':''}
  ${selfieStatus==='PENDING_REVIEW'?'<section class="driver-periodic-verification driver-selfie-check"><h3>📸 ԱՄԵՆՕՐՅԱ ՍԵԼՖԻԻ ՍՏՈՒԳՈՒՄ</h3><p>Սելֆին ուղարկված է ադմինին։ Մինչև ստուգման ավարտը նոր պատվերներ ստանալ հնարավոր չէ։</p></section>':selfieRequired?'<section class="driver-periodic-verification driver-selfie-check"><h3>📸 ՊԱՏԱՀԱԿԱՆ ՍԵԼՖԻԻ ՍՏՈՒԳՈՒՄ</h3><p>Անհրաժեշտ է հաստատել, որ հաշիվն օգտագործում է հենց գրանցված վարորդը։ Նկարեք ձեզ ուղիղ տեսախցիկով։ Պատկերասրահից ընտրել հնարավոր չէ։</p><form id="driverSelfieVerificationForm"><div class="camera-capture-grid"><div class="camera-capture-tile" data-camera-field="selfie"><strong>Դեմքի ուղիղ սելֆի</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Սելֆիի նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ԱՌԱՋԱՅԻՆ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div></div><button type="submit" class="action">ՈՒՂԱՐԿԵԼ ՍԵԼՖԻՆ</button></form></section>':''}
  <section class="driver-active-area">
    <section class="driver-current-orders" aria-label="Ընթացիկ պատվերներ">
      <div class="driver-compact-section">
        <h3>ԸՆԴՈՒՆՎԱԾ ՊԱՏՎԵՐՆԵՐ</h3>
        <div id="driverAcceptedOrders" class="stack"></div>
      </div>
      <div class="driver-compact-section">
        <h3>ԸՆԹԱՑԻԿ ԵՐԹԵՎԵԿՈՒԹՅՈՒՆ</h3>
        <div id="driverReadyOrder" class="stack"></div>
      </div>
    </section>
    <section class="driver-pending-compact" aria-label="Նոր հասանելի պատվերներ">
      <div class="driver-pending-tools">
        <strong>ՆՈՐ ՀԱՍԱՆԵԼԻ ՊԱՏՎԵՐՆԵՐ</strong>
        <span id="openOrderCount" aria-live="polite">0</span>
        <button type="button" class="action secondary" id="refreshOpenOrders">ԹԱՐՄԱՑՆԵԼ</button>
      </div>
      <div id="openOrders" class="driver-open-orders-list stack" aria-live="polite"></div>
    </section>
    <div id="driverBalanceHistoryPanel" class="driver-compact-panel driver-balance-screen wallet-sheet" hidden>
<div class="wallet-sheet-backdrop" data-wallet-close></div><div class="wallet-sheet-card" role="dialog" aria-modal="true" aria-label="Հաշվեկշիռ">
<div class="driver-panel-title wallet-sheet-head"><h3>Հաշվեկշիռ</h3><span class="driver-balance-current">${money(u.balanceAmd||0)}</span><button type="button" class="action" data-driver-close="driverBalanceHistoryPanel">Փակել ×</button></div>
<div class="driver-balance-overview wallet-period-options"><button type="button" data-wallet-period="today"><small>ԱՅՍՕՐՎԱ ԵԿԱՄՈՒՏ</small><strong>${money(walletTodayIncome)}</strong></button><button type="button" data-wallet-period="week"><small>ՎԵՐՋԻՆ 7 ՕՐՎԱ ԵԿԱՄՈՒՏ</small><strong>${money(walletWeekIncome)}</strong></button><button type="button" data-wallet-period="all"><small>ԳՈՐԾԱՐՔՆԵՐԻ ՊԱՏՄՈՒԹՅՈՒՆ</small><strong>Բացել →</strong></button></div>
<div class="wallet-ledger-detail" id="walletLedgerDetail" hidden><div class="driver-panel-title"><h3 id="walletLedgerTitle">Գործարքներ</h3><button type="button" class="action" data-wallet-detail-close>Հետ</button></div><div class="ledger-list" id="walletLedgerList"></div></div></div></div>
   <div id="driverRatingHistoryPanel" class="driver-compact-panel" hidden><div class="driver-panel-title"><h3>Վարկանիշի պատմություն</h3><button type="button" class="action" data-driver-close="driverRatingHistoryPanel">Փակել ×</button></div><div id="driverRatingHistoryContent"></div></div>
   <div id="myOrders" class="driver-compact-panel" hidden><div class="driver-panel-title"><h3 id="driverOrdersPanelTitle">Պատվերների պատմություն</h3><button type="button" class="action" data-driver-close="myOrders">Փակել ×</button></div><div class="order-filters"><button class="action" data-filter="ALL">Բոլորը</button><button class="action active" data-filter="COMPLETED">Կատարված</button><button class="action" data-filter="REJECTED">Չեղարկված</button></div><div id="driverOrderHistoryList" class="stack"></div></div>
   ${u.isVerified||u.driverDocumentsStatus==='PENDING_REVIEW'?'':`<section class="driver-docs-compact"><details open><summary>${u.driverDocumentsStatus==='REUPLOAD_REQUIRED'?'📸 ԱԴՄԻՆԸ ՊԱՀԱՆՋԵԼ Է ՆՈՐ ԼՈՒՍԱՆԿԱՐՆԵՐ':'Գրանցման փաստաթղթեր'}</summary>
    ${u.driverDocumentsStatus==='REUPLOAD_REQUIRED'?'<div class="driver-docs-request-alert" role="alert"><strong>ՊԱՀԱՆՋՎՈՒՄ ԵՆ ՆՈՐ ԼՈՒՍԱՆԿԱՐՆԵՐ</strong><p>'+esc(u.driverVerificationMessage||'Անհրաժեշտ է կրկին լուսանկարել և ուղարկել բոլոր 5 փաստաթղթային նկարները։')+'</p><p>Բացեք յուրաքանչյուր բաժինը, լուսանկարեք փաստաթուղթը և ուղարկեք ստուգման։ Մինչև ադմինի հաստատումը նոր պատվերներ ստանալ չեք կարող։</p></div>':''}
    <p class="driver-admin-data"><strong>Վարորդական կարգեր՝</strong> ${esc((u.driverLicenseCategories||[]).join(', ')||'Դեռ նշված չէ')}<br><strong>Փոխանցման տուփ՝</strong> ${u.driverTransmission==='MANUAL'?'Ավտոմատ / մեխանիկական':'Ավտոմատ'}</p>
    <form id="driverDocsForm" class="docs-form">
     <h4>Վարորդական իրավունք</h4><div class="docs-upload-grid">
      <div class="camera-capture-tile" data-camera-field="front"><strong>Վարորդական՝ առջև</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Վարորդական՝ առջևի կողմ" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div>
      <div class="camera-capture-tile" data-camera-field="back"><strong>Վարորդական՝ հետև</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Վարորդական՝ հետևի կողմ" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div>
      <div class="camera-capture-tile" data-camera-field="selfie"><strong>Դեմքի սելֆի</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Դեմքի սելֆի" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ԱՌԱՋԱՅԻՆ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div>
     </div><h4>Անձնագիր կամ նույնականացման քարտ</h4>
     <label class="doc-type-select">Փաստաթղթի տեսակ<select name="passportDocumentType" required><option value="PASSPORT">Անձնագիր</option><option value="ID_CARD">Նույնականացման քարտ</option></select></label>
     <div class="docs-upload-grid">
      <label id="identityFrontLabel" class="doc-upload-tile">Անձնագրի լուսանկարով էջ<div class="camera-capture-tile" data-camera-field="passportFront"><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Անձնագրի դիմային կողմ" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div></label>
      <label id="identityBackLabel" class="doc-upload-tile">Անձնագրի գրանցման էջ<div class="camera-capture-tile" data-camera-field="passportBack"><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Անձնագրի հակառակ կողմ" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div></label>
     </div><p class="camera-capture-hint">Վարորդական իրավունքի, անձնագրի և սելֆիի լուսանկարները թույլատրվում են միայն տվյալ պահին բացված տեսախցիկով։ Պատկերասրահից կամ ֆայլերից ընտրել հնարավոր չէ։</p><button class="action docs-submit" type="submit">ՈՒՂԱՐԿԵԼ ՍՏՈՒԳՄԱՆ</button>
     <small class="secure-note">Անհրաժեշտ են բոլոր 5 լուսանկարները։</small>
    </form>
   </details></section>`}
  </section>
  <nav class="driver-bottom-dock" aria-label="Վարորդի հիմնական բաժիններ">
   <button type="button" data-driver-bottom-tab="home" class="active"><b>⌂</b><span>Գլխավոր</span></button>
   <button type="button" data-driver-bottom-tab="orders"><b>▤</b><span>Պատվերներ</span></button>
   <button type="button" data-driver-bottom-tab="history" aria-label="Պատվերների պատմություն" title="Պատվերների պատմություն"><b>◷</b><span>Պատմություն</span></button>
   <button type="button" data-driver-bottom-tab="balance"><b>◉</b><span>Հաշիվ</span></button>
   <button type="button" data-driver-bottom-tab="profile"><b>♙</b><span>Պրոֆիլ</span></button>
  </nav>
  ${((u.vehicleMake&&u.vehicleModel&&u.vehiclePlate)&&u.vehicleDocumentsStatus!=='REJECTED')||['PENDING_REVIEW','APPROVED'].includes(u.vehicleDocumentsStatus)?'':`<section class="driver-vehicle-panel">
   <details open><summary>🚘 ԻՄ ՄԵՔԵՆԱՆ ԵՎ ՓԱՍՏԱԹՂԹԵՐԸ</summary>
    <p>Ընտրեք մակնիշն ու մոդելը կամ սկսեք գրել՝ ցանկը համապատասխան կառաջարկի։</p>
    <form id="driverVehicleForm">
     <div class="vehicle-data-grid">
      <label>Մակնիշ<input id="vehicleMakeInput" name="make" list="vehicleMakesList" autocomplete="off" placeholder="Օրինակ՝ Toyota" required value="${esc(u.vehicleMake||'')}"><datalist id="vehicleMakesList"></datalist></label>
      <label>Մոդել<input id="vehicleModelInput" name="model" list="vehicleModelsList" autocomplete="off" placeholder="Ընտրեք կամ գրեք մոդելը" required value="${esc(u.vehicleModel||'')}"><datalist id="vehicleModelsList"></datalist></label>
      <label>Տարեթիվ<select name="year" required><option value="">Ընտրեք տարեթիվը</option>${Array.from({length:48},(_,i)=>2027-i).map(y=>'<option value="'+y+'" '+(Number(u.vehicleYear)===y?'selected':'')+'>'+y+'</option>').join('')}</select></label>
      <label>Պետհամարանիշ<input name="plate" required value="${esc(u.vehiclePlate||'')}"></label>
      <label>Մեքենայի գույնը<select name="color" required><option value="">Ընտրեք գույնը</option>${['Սպիտակ','Սև','Արծաթագույն','Մոխրագույն','Մուգ մոխրագույն','Գրաֆիտ','Մետալիկ արծաթագույն','Մարգարտյա սպիտակ','Փղոսկրագույն','Կրեմագույն','Բեժ','Շամպայն','Ոսկեգույն','Բրոնզագույն','Շագանակագույն','Մուգ շագանակագույն','Կարմիր','Մուգ կարմիր','Բորդո','Բալագույն','Նարնջագույն','Դեղին','Մանանեխագույն','Կանաչ','Մուգ կանաչ','Զմրուխտագույն','Ձիթապտղի','Փիրուզագույն','Երկնագույն','Կապույտ','Մուգ կապույտ','Ծովային կապույտ','Մանուշակագույն','Վարդագույն','Մայրամուտի մանուշակագույն','Պղնձագույն','Մատ սև','Մատ մոխրագույն','Մատ սպիտակ','Երկգույն / հատուկ երանգ','Այլ'].map(color=>'<option value="'+color+'" '+(u.vehicleColor===color?'selected':'')+'>'+color+'</option>').join('')}</select></label>
     </div>
     <p>Մեքենայի տվյալների կարգավիճակ՝ ${esc(u.vehicleVerificationMessage||'Լուսանկարները պահպանված են։ Նախնական ադմինյան ստուգում չի պահանջվում։')}</p>
     <div class="vehicle-shot-grid" role="group" aria-label="Մեքենայի և փաստաթղթերի լուսանկարներ">
      <button type="button" class="vehicle-shot-button" data-vehicle-shot="front">📷 ՆԿԱՐԵԼ ՄԵՔԵՆԱՅԻ ԱՌՋԵՎԸ</button>
      <button type="button" class="vehicle-shot-button" data-vehicle-shot="back">📷 ՆԿԱՐԵԼ ՄԵՔԵՆԱՅԻ ՀԵՏԵՎԸ</button>
      <button type="button" class="vehicle-shot-button" data-vehicle-shot="left">📷 ՆԿԱՐԵԼ ՁԱԽ ԿՈՂՄԸ</button>
      <button type="button" class="vehicle-shot-button" data-vehicle-shot="right">📷 ՆԿԱՐԵԼ ԱՋ ԿՈՂՄԸ</button>
      <button type="button" class="vehicle-shot-button" data-vehicle-shot="registrationFront">📷 ՏԵԽՆ. ԱՆՁՆԱԳԻՐ՝ ԱՌՋԵՎ</button>
      <button type="button" class="vehicle-shot-button" data-vehicle-shot="registrationBack">📷 ՏԵԽՆ. ԱՆՁՆԱԳԻՐ՝ ՀԵՏԵՎ</button>
     </div>
     <video id="vehicleCameraVideo" autoplay playsinline muted hidden></video><canvas id="vehicleCameraCanvas" hidden></canvas>
     <div id="vehicleCaptureProgress">Պատրաստ է՝ 0 / 6 լուսանկար</div><div id="vehicleCaptureThumbs" class="vehicle-capture-thumbs"></div>
     <button type="submit" class="action" id="vehicleSubmitButton" disabled>ՊԱՀՊԱՆԵԼ ՄԵՔԵՆԱՅԻ ՏՎՅԱԼՆԵՐԸ</button>
    </form>
   </details>
  </section>`}
  ${periodicRequired&&!manualVehicleRequest&&periodicStatus!=='PENDING_REVIEW'?('<section class="driver-periodic-verification"><h3>⏱ 72-ԺԱՄՅԱ ՊԱՐՏԱԴԻՐ ՍՏՈՒԳՈՒՄ</h3><p>Ժամկետը լրացել է։ Մինչև ադմինի հաստատումը նոր պատվերները հասանելի չեն։ Ներկայացրեք մեքենայի 4 արտաքին լուսանկար՝ առջևից, հետևից, ձախից և աջից։</p><form id="driverPeriodicVerificationForm"><div class="camera-capture-grid"><div class="camera-capture-tile" data-camera-field="front"><strong>Մեքենայի առջև</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Մեքենայի առջև՝ նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div><div class="camera-capture-tile" data-camera-field="back"><strong>Մեքենայի հետև</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Մեքենայի հետև՝ նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div><div class="camera-capture-tile" data-camera-field="left"><strong>Մեքենայի ձախ կողմ</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Մեքենայի ձախ կողմ՝ նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div><div class="camera-capture-tile" data-camera-field="right"><strong>Մեքենայի աջ կողմ</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Մեքենայի աջ կողմ՝ նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div><div class="camera-capture-tile" data-camera-field="selfie"><strong>Դեմքի սելֆի</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Դեմքի սելֆի՝ նախադիտում" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>ԲԱՑԵԼ ՏԵՍԱԽՑԻԿԸ</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ ՆԿԱՐԵԼ</button></div></div></div><p class="camera-capture-hint">Նկարները արվում են միայն անմիջապես տեսախցիկով։ Պատկերասրահից ընտրել հնարավոր չէ։ Յուրաքանչյուր նկարը կնախադիտվի էկրանին։</p><button type="submit" class="action">ՈՒՂԱՐԿԵԼ ՍՏՈՒԳՄԱՆ</button></form></section>'):' '}
`;
 const idD=$('#driverDocsForm')?.closest('details');if(idD&&u.driverDocumentsStatus==='PENDING_REVIEW'){idD.open=false;$('#driverDocsForm').hidden=true;let n=idD.querySelector('.driver-review-waiting');if(!n){n=document.createElement('p');n.className='driver-review-waiting';idD.append(n)}n.textContent='Փաստաթղթերը ուղարկված են ադմինին։ Սպասեք ստուգմանը։'}if(idD&&u.driverDocumentsStatus==='REJECTED'){idD.open=true;$('#driverDocsForm').hidden=false;let n=idD.querySelector('.driver-review-rejected');if(!n){n=document.createElement('p');n.className='driver-review-rejected';idD.insertBefore(n,$('#driverDocsForm'))}n.textContent=u.driverVerificationMessage||'Փաստաթղթերը մերժվել են։ Ուղղեք և կրկին ուղարկեք։'}const vD=$('#driverVehicleForm')?.closest('details');if(vD&&u.vehicleDocumentsStatus==='PENDING_REVIEW'){vD.open=false;$('#driverVehicleForm').hidden=true;let n=vD.querySelector('.driver-review-waiting');if(!n){n=document.createElement('p');n.className='driver-review-waiting';vD.append(n)}n.textContent='Մեքենայի 6 լուսանկարներն ուղարկված են ադմինին։ Սպասեք մեքենայի հաստատմանը։'}if(vD&&u.vehicleDocumentsStatus==='REJECTED'){vD.open=true;$('#driverVehicleForm').hidden=false;let n=vD.querySelector('.driver-review-rejected');if(!n){n=document.createElement('p');n.className='driver-review-rejected';vD.insertBefore(n,$('#driverVehicleForm'))}n.textContent=u.vehicleVerificationMessage||'Մեքենայի լուսանկարները մերժվել են։ Ուղղեք և կրկին ուղարկեք։'}if(vD&&u.vehicleDocumentsStatus==='APPROVED'){vD.open=false;$('#driverVehicleForm').hidden=true;let n=vD.querySelector('.driver-review-approved');if(!n){n=document.createElement('p');n.className='driver-review-approved';vD.append(n)}n.textContent='✓ Մեքենան հաստատված է։ Հաջորդ ստուգումը՝ 72 ժամ անց.'}

 // Vehicle catalogue and camera handlers execute after driver dashboard markup is mounted.
 const vehicleCatalog={
 Toyota:['4Runner','Auris','Avalon','Avensis','C-HR','Camry','Corolla','Corolla Cross','Highlander','Hilux','Land Cruiser','Land Cruiser Prado','Prius','RAV4','Yaris'],
 Lexus:['ES','GS','GX','IS','LX','LS','NX','RC','RX','UX'],
 'Mercedes-Benz':['A-Class','B-Class','C-Class','CLA','CLS','E-Class','G-Class','GLA','GLB','GLC','GLE','GLS','S-Class','Sprinter','Vito'],
 BMW:['1 Series','2 Series','3 Series','4 Series','5 Series','6 Series','7 Series','8 Series','X1','X2','X3','X4','X5','X6','X7','i3','i4','i5','i7','iX'],
 Audi:['A1','A3','A4','A5','A6','A7','A8','Q2','Q3','Q5','Q7','Q8','e-tron'],
 Volkswagen:['Golf','Jetta','Passat','Polo','Tiguan','Touareg','T-Roc','ID.4'],
 Hyundai:['Accent','Avante','Azera','Creta','Elantra','Getz','Grandeur','i10','i20','i30','Ioniq','Kona','Santa Fe','Sonata','Tucson','Venue'],
 Kia:['Carnival','Cerato','Forte','K5','K8','Morning','Niro','Optima','Picanto','Rio','Sorento','Soul','Sportage','Stinger'],
 Nissan:['Altima','Juke','Leaf','Maxima','Micra','Murano','Navara','Note','Pathfinder','Qashqai','Rogue','Sentra','Teana','X-Trail'],
 Honda:['Accord','Civic','CR-V','Fit','HR-V','Jazz','Odyssey','Pilot'],
 Mazda:['2','3','6','CX-3','CX-30','CX-5','CX-7','CX-9','MX-5'],
 Mitsubishi:['ASX','Eclipse Cross','Lancer','Outlander','Pajero'],
 Subaru:['Forester','Impreza','Legacy','Outback','XV'],
 Ford:['EcoSport','Edge','Escape','Explorer','F-150','Fiesta','Focus','Fusion','Kuga','Mondeo','Mustang'],
 Chevrolet:['Aveo','Camaro','Captiva','Cruze','Equinox','Malibu','Spark','Tahoe','Trailblazer'],
 Opel:['Astra','Corsa','Insignia','Mokka','Vectra','Zafira'],
 Renault:['Arkana','Clio','Duster','Fluence','Kangoo','Koleos','Logan','Megane','Sandero'],
 Peugeot:['2008','206','207','208','3008','301','308','408','508','5008'],
 Citroen:['Berlingo','C3','C4','C5','Jumpy'],
 Skoda:['Fabia','Karoq','Kodiaq','Octavia','Rapid','Superb'],
 Volvo:['S60','S90','V40','V60','XC40','XC60','XC90'],
 Porsche:['911','Cayenne','Macan','Panamera','Taycan'],
 'Land Rover':['Defender','Discovery','Discovery Sport','Freelander','Range Rover','Range Rover Evoque','Range Rover Sport'],
 Jaguar:['E-Pace','F-Pace','F-Type','XE','XF'],
 Jeep:['Cherokee','Compass','Grand Cherokee','Renegade','Wrangler'],
 Tesla:['Model 3','Model S','Model X','Model Y'],
 BYD:['Atto 3','Dolphin','Han','Seal','Song Plus','Tang'],
 Geely:['Atlas','Coolray','Emgrand','Monjaro','Tugella'],
 Chery:['Arrizo 5','Tiggo 4','Tiggo 7','Tiggo 8'],
 Haval:['Dargo','H6','Jolion'],
 'Renault Samsung':['SM3','SM5','SM6','QM6'],
 Suzuki:['Grand Vitara','Jimny','Swift','SX4','Vitara'],
 Infiniti:['EX','FX','G','JX','Q50','QX50','QX60','QX70'],
 Acura:['MDX','RDX','TL','TLX'],
 Cadillac:['ATS','CT5','Escalade','SRX','XT5'],
 Daewoo:['Gentra','Lanos','Matiz','Nexia'],
 Lada:['Granta','Niva','Priora','Vesta','XRAY'],
 GAZ:['Gazelle','Sobol','Volga'],
 UAZ:['Patriot','Pickup','Hunter'],
 FAW:['Bestune T77','Bestune T99'],
 Hongqi:['E-HS9','H5','H9'],
 Zeekr:['001','007','009','X'],
 Genesis:['G70','G80','G90','GV70','GV80'],
 Mini:['Clubman','Cooper','Countryman'],
 Fiat:['500','Doblo','Panda','Tipo'],
 'Alfa Romeo':['Giulia','Stelvio'],
 Bentley:['Bentayga','Continental GT','Flying Spur'],
 Maserati:['Ghibli','Grecale','Levante','Quattroporte'],
 Ferrari:['296','488','F8','Roma'],
 Lamborghini:['Huracan','Urus'],
 'Rolls-Royce':['Cullinan','Ghost','Phantom','Wraith']
};
const makeInput=$('#vehicleMakeInput'),modelInput=$('#vehicleModelInput'),makeList=$('#vehicleMakesList'),modelList=$('#vehicleModelsList'),vehicleVideo=$('#vehicleCameraVideo'),vehicleCanvas=$('#vehicleCameraCanvas'),vehicleProgress=$('#vehicleCaptureProgress'),vehicleThumbs=$('#vehicleCaptureThumbs'),vehicleSubmit=$('#vehicleSubmitButton');
if(makeInput&&modelInput&&makeList&&modelList&&vehicleVideo&&vehicleCanvas&&vehicleProgress&&vehicleThumbs&&vehicleSubmit){
makeList.innerHTML=Object.keys(vehicleCatalog).sort().map(make=>'<option value="'+make+'"></option>').join('');
const updateVehicleModels=()=>{const typed=makeInput.value.trim(),match=Object.keys(vehicleCatalog).find(name=>name.toLowerCase()===typed.toLowerCase());modelList.innerHTML=(match?vehicleCatalog[match]:[]).map(model=>'<option value="'+model.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"></option>').join('');};
makeInput.addEventListener('input',updateVehicleModels);makeInput.addEventListener('change',updateVehicleModels);updateVehicleModels();const shots={};let stream=null,activeShot=null;const video=vehicleVideo,canvas=vehicleCanvas,submitVehicle=vehicleSubmit;const captureVehicle=document.createElement('button');captureVehicle.type='button';captureVehicle.id='vehicleCaptureButton';captureVehicle.className='action vehicle-capture-button';captureVehicle.textContent='📸 ՆԿԱՐԵԼ';captureVehicle.hidden=true;video.insertAdjacentElement('afterend',captureVehicle);const shotNames={front:'Առջևի մաս',back:'Հետևի մաս',left:'Ձախ կողմ',right:'Աջ կողմ',registrationFront:'Տեխնիկական անձնագիր՝ առջև',registrationBack:'Տեխնիկական անձնագիր՝ հետև'};const stopVehicleCamera=()=>{stream?.getTracks().forEach(track=>track.stop());stream=null;video.srcObject=null;video.hidden=true;captureVehicle.hidden=true;activeShot=null};const renderVehicleShots=()=>{if(!vehicleProgress||!vehicleThumbs||!submitVehicle)return;vehicleProgress.textContent='Պատրաստ է՝ '+Object.keys(shots).length+' / 6 լուսանկար';vehicleThumbs.innerHTML=Object.entries(shots).map(([key,value])=>'<div class="vehicle-shot-preview"><img src="'+value+'" alt="'+shotNames[key]+'"><span>'+shotNames[key]+' ✓</span></div>').join('');submitVehicle.disabled=Object.keys(shots).length!==6};document.querySelectorAll('[data-vehicle-shot]').forEach(button=>button.onclick=async()=>{activeShot=button.dataset.vehicleShot;button.disabled=true;try{if(!navigator.mediaDevices?.getUserMedia)throw new Error('Տեսախցիկի հասանելիությունը հնարավոր չէ։ Բացեք կայքը HTTPS-ով։');if(!stream){message('#appMessage','Թույլատրեք տեսախցիկի հասանելիությունը բացվող հարցման մեջ։');stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1600}},audio:false});video.srcObject=stream;video.hidden=false;await new Promise((resolve,reject)=>{if(video.readyState>=2)return resolve();video.onloadedmetadata=resolve;video.onerror=reject;setTimeout(()=>reject(new Error('Տեսախցիկը չհաջողվեց միացնել։')),10000)});await video.play();}captureVehicle.textContent='📸 ՆԿԱՐԵԼ՝ '+shotNames[activeShot].toUpperCase();captureVehicle.hidden=false;video.scrollIntoView({behavior:'smooth',block:'center'});}catch(error){message('#appMessage',error.message||'Տեսախցիկը չհաջողվեց բացել։',true);stopVehicleCamera()}finally{button.disabled=false}});captureVehicle.onclick=()=>{if(!stream||!activeShot||!video.videoWidth){message('#appMessage','Նախ ընտրեք լուսանկարի դաշտը և միացրեք տեսախցիկը։',true);return}const w=Math.min(1600,video.videoWidth),h=Math.round(video.videoHeight*w/video.videoWidth);canvas.width=w;canvas.height=h;canvas.getContext('2d').drawImage(video,0,0,w,h);shots[activeShot]=canvas.toDataURL('image/jpeg',.78);const selected=document.querySelector('[data-vehicle-shot="'+activeShot+'"]');if(selected){selected.classList.add('captured');selected.textContent='✓ ՎԵՐԱՆԿԱՐԵԼ՝ '+shotNames[activeShot].toUpperCase()}renderVehicleShots();stopVehicleCamera()};$('#driverVehicleForm').onsubmit=async e=>{e.preventDefault();if(Object.keys(shots).length!==6){message('#appMessage','Նկարահանեք բոլոր 6 լուսանկարները։',true);return}const f=new FormData(e.currentTarget),b=submitVehicle;b.disabled=true;try{const r=await api('/api/drivers/vehicle',{method:'POST',body:JSON.stringify({make:f.get('make'),model:f.get('model'),year:Number(f.get('year')),plate:f.get('plate'),color:f.get('color'),...shots})});currentUser=r.user;message('#appMessage',r.message);stopVehicleCamera();await driverView()}catch(err){message('#appMessage',err.message,true);b.disabled=false}};
}
function playDeliveryElfAnimation(enabled){
 const toggle=$('#driverDeliveryToggle');if(!toggle)return;
 const bar=toggle.closest('.driver-availability-bar')||toggle.parentElement;
 if(!bar)return;
 bar.querySelectorAll('.delivery-elf-scene').forEach(node=>node.remove());
 const scene=document.createElement('span');scene.className='delivery-elf-scene '+(enabled?'delivery-elf-pickup':'delivery-elf-drop');
 scene.setAttribute('aria-hidden','true');
 scene.innerHTML=enabled?'<span class="delivery-elf">🧝</span><span class="delivery-parcel">🎁</span>':'<span class="delivery-parcel">🎁</span><span class="delivery-elf">🧝</span>';
 toggle.appendChild(scene);
 window.setTimeout(()=>scene.remove(),2300);
}
const deliveryToggle=$('#driverDeliveryToggle');if(deliveryToggle)deliveryToggle.onclick=async()=>{
 if(photoVerificationLocked){message('#appMessage','Ֆոտոստուգման ընթացքում առաքիչ ռեժիմը փակ է մինչև ադմինի հաստատումը։',true);return}
 deliveryToggle.disabled=true;
 try{
  const enabled=!currentUser.driverDeliveryEnabled;
  const r=await api('/api/drivers/delivery-mode',{method:'PATCH',body:JSON.stringify({enabled})});
  currentUser=r.user;message('#appMessage',r.message);await driverView();
  playDeliveryElfAnimation(enabled);
 }catch(err){message('#appMessage',err.message,true);deliveryToggle.disabled=false}
};
const selfieForm=$('#driverSelfieVerificationForm');if(selfieForm){const selfieCamera=bindCameraCaptureForm(selfieForm,['selfie']);selfieForm.onsubmit=async event=>{event.preventDefault();const photo=selfieCamera.getPayload().selfie;if(!photo){message('#appMessage','Նախ նկարեք սելֆին ուղիղ տեսախցիկով։',true);return}const button=selfieForm.querySelector('button[type=submit]');button.disabled=true;button.textContent='ՈՒՂԱՐԿՎՈՒՄ Է…';selfieCamera.stop();try{const result=await api('/api/drivers/selfie-verification',{method:'POST',body:JSON.stringify({selfie:photo})});message('#appMessage',result.message);await driverView()}catch(error){message('#appMessage',error.message,true);button.disabled=false;button.textContent='ՈՒՂԱՐԿԵԼ ՍԵԼՖԻՆ'}}}
const periodicForm=$('#driverPeriodicVerificationForm');if(periodicForm){const fields=(manualVehicleRequest||periodicMode==='VEHICLE_ONLY')?['front','back','left','right']:['front','back','left','right','selfie'];const camera=bindCameraCaptureForm(periodicForm,fields);const button=$('#driverVerificationSubmit'),uploadStatus=$('#driverVerificationUploadStatus');const submitPhotos=async event=>{event?.preventDefault();if(button.disabled)return;const payload=camera.getPayload();if(fields.some(name=>!payload[name])){const missing=fields.find(name=>!payload[name]);const tile=periodicForm.querySelector('[data-camera-field="'+missing+'"]');tile?.scrollIntoView({behavior:'smooth',block:'center'});tile?.querySelector('.camera-capture-status')?.replaceChildren(document.createTextNode('⚠ Այս նկարը պարտադիր է․ նկարեք տեսախցիկով։'));message('#appMessage','Նախ նկարեք բոլոր պահանջվող լուսանկարները։',true);return}button.disabled=true;button.textContent='ՈՒՂԱՐԿՎՈՒՄ Է…';if(uploadStatus)uploadStatus.textContent='Լուսանկարներն ուղարկվում են։ Խնդրում ենք չփակել էջը։';message('#appMessage','Լուսանկարներն ուղարկվում են…');camera.stop();try{const r=await api('/api/drivers/periodic-verification',{method:'POST',body:JSON.stringify(payload)});currentUser=r.user;const confirmation='Լուսանկարներն ուղարկված են։ Սպասեք ադմինի ստուգմանն ու հաստատմանը․ գործընթացը կարող է տևել մինչև 4 ժամ։ Մինչև հաստատումը պատվերները փակ են։';message('#appMessage',confirmation);await driverView();message('#appMessage',confirmation)}catch(err){if(uploadStatus)uploadStatus.textContent='Չհաջողվեց ուղարկել․ '+err.message;message('#appMessage','Լուսանկարները չուղարկվեցին․ '+err.message,true);button.disabled=false;button.textContent='ԿՐԿԻՆ ՈՒՂԱՐԿԵԼ'}};periodicForm.addEventListener('submit',submitPhotos);}


const walletSheet=$('#driverBalanceHistoryPanel');if(walletSheet){document.body.appendChild(walletSheet);let walletTouchStart=0;walletSheet.addEventListener('touchstart',event=>{walletTouchStart=event.touches[0]?.clientY||0},{passive:true});walletSheet.addEventListener('touchend',event=>{const delta=(event.changedTouches[0]?.clientY||0)-walletTouchStart;if(delta>90)closeDriverWalletSheet(false);},{passive:true});}
document.querySelectorAll('[data-driver-close]').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.driverClose==='driverBalanceHistoryPanel')closeDriverWalletSheet(false);else{const panel=$('#'+button.dataset.driverClose);if(panel){panel.hidden=true;panel.classList.remove('wallet-sheet-open');panel.removeAttribute('aria-modal');if(button.dataset.driverClose==='myOrders')setDriverScreen('home');}}}));
 document.querySelectorAll('body > .driver-bottom-dock').forEach(node=>node.remove());const driverDock=$('#dashboard .driver-bottom-dock');if(driverDock){document.body.appendChild(driverDock);driverDock.style.zIndex='10020';}
 const historyPanel=$('#myOrders');if(historyPanel){let historyTouchX=0;historyPanel.addEventListener('touchstart',event=>{historyTouchX=event.touches[0]?.clientX||0},{passive:true});historyPanel.addEventListener('touchend',event=>{const delta=(event.changedTouches[0]?.clientX||0)-historyTouchX;if(delta>85){historyPanel.hidden=true;setDriverScreen('home')}},{passive:true});}
 document.querySelectorAll('[data-driver-bottom-tab]').forEach(button=>button.addEventListener('click',()=>{
  const tab=button.dataset.driverBottomTab;
  if(tab==='history'){drawOrders('ALL');}
  setDriverScreen(tab);
 }));
 setDriverScreen('home');
 const presenceToggle=$('[data-driver-presence-toggle]');
 if(presenceToggle)presenceToggle.onclick=async()=>{
  const status=currentUser.driverAvailability==='ONLINE'?'BUSY':'ONLINE';
  presenceToggle.disabled=true;
  try{const result=await api('/api/drivers/availability',{method:'PATCH',body:JSON.stringify({status})});currentUser.driverAvailability=result.status;await driverView();}
  catch(error){message('#appMessage',error.message||'Չհաջողվեց փոխել աշխատանքի կարգավիճակը։',true);presenceToggle.disabled=false;}
 };
 $('#driverPendingToggle')?.addEventListener('click',()=>{if(currentUser?.driverAvailability==='BUSY')return;const panel=$('#driverPendingPanel');panel.hidden=!panel.hidden;$('#driverPendingToggle').classList.toggle('active',!panel.hidden);$('#driverPendingToggle').setAttribute('aria-expanded',String(!panel.hidden))});
 document.querySelectorAll('[data-driver-history]').forEach(button=>button.addEventListener('click',()=>{drawOrders(button.dataset.driverHistory||'ALL');setDriverScreen('history');$('#driverOrdersPanelTitle').textContent=button.dataset.driverHistory==='REJECTED'?'Չեղարկված պատվերներ':button.dataset.driverHistory==='ALL'?'Պատվերների ամբողջական պատմություն':'Կատարված պատվերներ'}));


 const ratingHistoryButton=$('#driverRatingHistoryButton'),ratingHistoryPanel=$('#driverRatingHistoryPanel');
 if(ratingHistoryButton&&ratingHistoryPanel){
  const toggleRatingHistory=async()=>{const opening=ratingHistoryPanel.hidden;ratingHistoryPanel.hidden=!opening;ratingHistoryButton.setAttribute('aria-expanded',String(opening));ratingHistoryButton.classList.toggle('active',opening);if(!opening)return;const ratingContent=$('#driverRatingHistoryContent');if(!ratingContent)return;if(ratingHistoryPanel.dataset.loaded==='true')return;ratingContent.innerHTML='<p>Վարկանիշի պատմությունը բեռնվում է…</p>';try{const data=await api('/api/ratings/me/received'),trend=ratingTrendData.trend||{};const trendHtml='<section class="rating-trend-card"><strong>ՎԱՐԿԱՆԻՇԻ ՓՈՓՈԽՈՒԹՅՈՒՆ · 90 ՕՐ</strong><div class="rating-trend-numbers"><b>★ '+(trend.average90==null?'—':Number(trend.average90).toFixed(2))+'</b><span>'+(trend.count90||0)+' գնահատական</span></div><small>'+(trend.change==null?'Համեմատության համար բավարար տվյալներ չկան':'Վերջին 45 օրվա փոփոխություն՝ '+(trend.change>0?'+':'')+Number(trend.change).toFixed(2))+'</small><div class="rating-trend-bars">'+(trend.weekly||[]).map(w=>'<span title="'+esc(w.label)+' · '+(w.average==null?'Գնահատական չկա':Number(w.average).toFixed(2)+' / 5')+'" style="height:'+Math.max(4,(w.average||0)/5*100)+'%"></span>').join('')+'</div><small>Շաբաթական միջին գնահատական՝ վերջին 90 օրվա ընթացքում</small></section>';ratingContent.innerHTML=trendHtml+((data.ratings||[]).length?'<h3>Ձեր ստացած գնահատականները</h3>' +(data.ratings||[]).map(r=>'<article class="ledger-row"><div><strong>★ '+r.score+'/5</strong><small>'+new Date(r.createdAt).toLocaleString('hy-AM')+'</small></div></article>').join(''):'<p class="empty-state">Գնահատականների պատմություն դեռ չկա։</p>');ratingHistoryPanel.dataset.loaded='true'}catch(error){if(ratingContent)ratingContent.innerHTML='<p class="empty-state">'+esc(error.message)+'</p>'}};
  ratingHistoryButton.addEventListener('click',toggleRatingHistory);
  
 }
 const balanceMenuButton=$('#driverBalanceMenuButton'),balanceHistoryPanel=$('#driverBalanceHistoryPanel');
 const walletTransactions=wallet.transactions;
 const walletDetail=$('#walletLedgerDetail'),walletLedgerList=$('#walletLedgerList');
 const renderWalletPeriod=period=>{if(!walletLedgerList||!walletDetail||!$('#walletLedgerTitle'))return;const now=new Date(),dayStart=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();const from=period==='today'?dayStart:period==='week'?dayStart-6*86400000:0;const rows=walletTransactions.filter(t=>{const d=Date.parse(t.createdAt||'');return period==='all'||(d>=from&&d<=now.getTime()&&Number(t.amountAmd)>0)});$('#walletLedgerTitle').textContent=period==='today'?'Այսօրվա եկամուտ':period==='week'?'Վերջին 7 օրվա եկամուտ':'Գործարքների ամբողջ պատմություն';walletLedgerList.innerHTML=rows.length?rows.map(t=>'<article class="ledger-row"><div><strong>'+esc(t.description||'Գործարք')+'</strong><small>'+new Date(t.createdAt).toLocaleString('hy-AM')+' · '+esc(t.type||'')+'</small></div><b class="'+(Number(t.amountAmd)>=0?'positive':'negative')+'">'+(Number(t.amountAmd)>0?'+':'')+money(t.amountAmd)+'</b></article>').join(''):'<p class="empty-state">Այս ժամանակահատվածում գործարքներ չկան։</p>';walletDetail.hidden=false;};
 document.querySelectorAll('[data-wallet-period]').forEach(b=>b.addEventListener('click',()=>renderWalletPeriod(b.dataset.walletPeriod)));
 $('[data-wallet-detail-close]')?.addEventListener('click',()=>walletDetail.hidden=true);
 const closeWallet=()=>closeDriverWalletSheet(false);
 document.querySelectorAll('[data-wallet-close]').forEach(b=>b.addEventListener('click',closeWallet));
 document.querySelectorAll('[data-driver-close="driverBalanceHistoryPanel"]').forEach(b=>b.addEventListener('click',closeWallet));
 // Global Back/Escape handlers are registered once and close the wallet sheet first.

 if(balanceMenuButton&&balanceHistoryPanel)balanceMenuButton.onclick=()=>{if(balanceHistoryPanel.hidden)openDriverWalletSheet(balanceHistoryPanel);else closeDriverWalletSheet(false);};
 const sortOpenOrders=orders=>[...(orders||[])].sort((a,b)=>{const urgent=o=>o.scheduleType==='NOW'&&o.isUrgent?0:o.scheduleType==='NOW'?1:2;const urgency=urgent(a)-urgent(b);if(urgency)return urgency;const time=o=>o.scheduleType==='NOW'?0:(o.scheduledAt?Date.parse(o.scheduledAt):Number.MAX_SAFE_INTEGER);return time(a)-time(b)});
 const openOrdersRoot=$('#openOrders'),openOrdersCount=$('#openOrderCount'),openOrdersRefresh=$('#refreshOpenOrders');renderOrders(openOrdersRoot,sortOpenOrders(open.orders),'open');if(openOrdersCount)openOrdersCount.textContent=isDriverBusy?open.openOrderCount:open.orders.length;if(open.error){const errorMarkup='<div class="driver-orders-empty driver-orders-error"><strong>Պատվերները դեռ հասանելի չեն</strong><small>'+esc(open.error)+'</small></div>';if(openOrdersRoot)openOrdersRoot.innerHTML=errorMarkup;else $('.driver-current-orders')?.insertAdjacentHTML('beforeend',errorMarkup);}openOrdersRefresh?.addEventListener('click',async()=>{const button=openOrdersRefresh,root=$('#openOrders'),count=$('#openOrderCount');button.disabled=true;try{const latest=await api('/api/orders/open');renderOrders(root,sortOpenOrders(latest.orders),'open');if(count)count.textContent=latest.availabilityStatus==='BUSY'?Number(latest.openOrderCount||0):latest.orders.length}catch(error){const errorMarkup='<div class="driver-orders-empty driver-orders-error"><strong>Չհաջողվեց թարմացնել ցանկը</strong><small>'+esc(error.message)+'</small></div>';if(root)root.innerHTML=errorMarkup;else $('.driver-current-orders')?.insertAdjacentHTML('beforeend',errorMarkup);}finally{button.disabled=false}}); 
 const orderRoot=$('#driverOrderHistoryList');
 if(mine.error){
  const notice=document.createElement('p');notice.className='driver-orders-error';notice.setAttribute('role','status');notice.textContent='Պատվերների պատմությունը ժամանակավորապես հասանելի չէ․ '+mine.error;
  $('.driver-current-orders')?.prepend(notice);
  if(orderRoot)orderRoot.innerHTML='<p class="driver-orders-error">'+esc(mine.error)+'</p>';
 }
 if(wallet.error){
  const notice=document.createElement('p');notice.className='driver-orders-error';notice.setAttribute('role','status');notice.textContent='Հաշվեկշռի տվյալները չհաջողվեց բեռնել․ '+wallet.error;
  $('#driverBalanceHistoryPanel')?.prepend(notice);
 }
 const readyOrders=mine.orders.filter(o=>['ARRIVED','IN_PROGRESS'].includes(o.status)).sort((a,b)=>({ARRIVED:0,IN_PROGRESS:1}[a.status]-({ARRIVED:0,IN_PROGRESS:1}[b.status])));renderOrders($('#driverReadyOrder'),readyOrders,'mine');
 const acceptedOrders=mine.orders.filter(o=>['ACCEPTED','EN_ROUTE'].includes(o.status)).sort((a,b)=>{const schedule=o=>o.scheduleType==='NOW'?0:(o.scheduledAt?Date.parse(o.scheduledAt):Number.MAX_SAFE_INTEGER);return schedule(a)-schedule(b)});renderOrders($('#driverAcceptedOrders'),acceptedOrders,'mine');
 const activeGpsOrders=mine.orders.filter(o=>['ACCEPTED','EN_ROUTE','ARRIVED','IN_PROGRESS'].includes(o.status));
 const driverCurrentArea=$('.driver-current-orders');if(driverCurrentArea&&!$('#driverGpsStatus'))driverCurrentArea.insertAdjacentHTML('afterbegin','<section class="stap-gps-status" id="driverGpsStatus"><strong>GPS · ՏԵՂԱԴՐՈՒԹՅԱՆ ՓՈԽԱՆՑՈՒՄ</strong><span id="driverGpsMessage">Ստուգվում է տեղադրության հասանելիությունը…</span></section>');
 startDriverGpsTracking(activeGpsOrders);
 const drawOrders=(filter='ALL')=>{const sixMonthsAgo=new Date();sixMonthsAgo.setMonth(sixMonthsAgo.getMonth()-6);const recentOrders=mine.orders.filter(o=>{const stamp=Date.parse(o.createdAt||o.completedAt||o.scheduledAt||'');return Number.isFinite(stamp)&&stamp>=sixMonthsAgo.getTime()&&stamp<=Date.now();});const filtered=filter==='ALL'?recentOrders:filter==='REJECTED'?recentOrders.filter(o=>['SKIPPED','CANCELLED'].includes(o.status)):recentOrders.filter(o=>o.status==='COMPLETED');renderOrders($('#driverOrderHistoryList'),filtered,'mine');document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===filter));const title=$('#driverOrdersPanelTitle');if(title)title.textContent='Պատվերների պատմություն · վերջին 6 ամիս';};
 // Պատմության ցուցակը լցվում է միայն այն ժամանակ, երբ վարորդը բացում է պատմության բաժինը։
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>drawOrders(b.dataset.filter));
  const docsForm=$('#driverDocsForm');
 const identityType=docsForm?.elements.passportDocumentType;
 const updateIdentityLabels=()=>{const isId=identityType?.value==='ID_CARD';const front=$('#identityFrontLabel'),back=$('#identityBackLabel');if(front?.childNodes[0])front.childNodes[0].textContent=isId?'Նույնականացման քարտի առջևի կողմ':'Անձնագրի լուսանկարով էջ';if(back?.childNodes[0])back.childNodes[0].textContent=isId?'Նույնականացման քարտի հետևի կողմ':'Անձնագրի գրանցման էջ'};
 identityType?.addEventListener('change',updateIdentityLabels);if(docsForm)updateIdentityLabels();
 const docKeys=['front','back','selfie','passportFront','passportBack'];
 const docsCamera=docsForm?bindCameraCaptureForm(docsForm,docKeys):null;
 if(docsForm)docsForm.onsubmit=async e=>{
  e.preventDefault();
  const f=new FormData(docsForm),keys=docKeys,photos=docsCamera?.getPayload()||{};
  const submitButton=docsForm.querySelector('button[type="submit"]');
  const controls=[...docsForm.querySelectorAll('input,select,button,textarea')];
  controls.forEach(control=>control.disabled=true);
  if(submitButton)submitButton.textContent='ՆԿԱՐՆԵՐԸ ՈՒՂԱՐԿՎՈՒՄ ԵՆ...';
  docsForm.setAttribute('aria-busy','true');
  try{
   if(keys.some(k=>typeof photos[k]!=='string'||!photos[k].startsWith('data:image/')))throw new Error('Խնդրում ենք բոլոր 5 լուսանկարները նկարել ուղիղ տեսախցիկով։ Պատկերասրահից վերբեռնումը չի թույլատրվում։');
   const result=await api('/api/drivers/documents',{method:'POST',body:JSON.stringify({front:photos.front,back:photos.back,selfie:photos.selfie,passportFront:photos.passportFront,passportBack:photos.passportBack,passportDocumentType:f.get('passportDocumentType')})});
   message('#appMessage',result.message);await showApp();
  }catch(err){controls.forEach(control=>control.disabled=false);if(submitButton)submitButton.textContent='⬆ ՈՒՂԱՐԿԵԼ ՍՏՈՒԳՄԱՆ';docsForm.removeAttribute('aria-busy');message('#appMessage',err.message,true);message('#ocrStatus',err.message,true)}
 };

 await appendRoleLegalDocuments('driver');
}
const YEREVAN_DISTRICTS=['Աջափնյակ','Ավան','Արաբկիր','Դավթաշեն','Էրեբունի','Կենտրոն','Մալաթիա-Սեբաստիա','Նոր Նորք','Նորք-Մարաշ','Նուբարաշեն','Շենգավիթ','Քանաքեռ-Զեյթուն'];
function bindFareCalculator(form){
 if(!form)return;
 form.classList.add('booking-form');
 if(form.id==='orderForm')form.noValidate=true;
 if(!form.querySelector('.booking-form-heading'))form.insertAdjacentHTML('afterbegin','<div class="booking-form-heading"><span class="booking-kicker">STAP DRIVER · ԱՄՐԱԳՐՈՒՄ</span><h3>Կազմակերպեք ձեր ուղևորությունը</h3><p>Ընտրեք միայն մեկնարկային և վերջնակետային վարչական շրջանները։ Փողոցը և շենքի համարը սակագնի վրա չեն ազդում։</p></div>');
 const pickup=form.querySelector('[name="pickupAddress"]'),destination=form.querySelector('[name="destinationAddress"]'),extra=form.querySelector('[name="extraChargeAmd"]'),fare=form.querySelector('[name="fareAmd"]'),summary=form.querySelector('[data-fare-breakdown]'),preview=form.querySelector('[data-route-preview]'),serviceSelect=form.querySelector('[name="serviceId"]'),serviceDetails=form.querySelector('#customerServiceDetails');
 const addChoiceButtons=(select,kind,labels)=>{
  if(!select||form.querySelector('[data-booking-choice-group="'+kind+'"]'))return;
  const group=document.createElement('div');group.className='booking-choice-group '+(kind==='service'?'booking-service-carousel':'');group.dataset.bookingChoiceGroup=kind;
  if(kind==='service'){
   Array.from(select.options || []).filter(option=>option.value||form.id==='orderForm').forEach(option=>{const button=document.createElement('button');button.type='button';button.className='booking-choice-chip booking-service-chip';button.dataset.value=option.value;const title=option.value?option.textContent.split(' · ')[0]:'Ստանդարտ ուղևորափոխադրում';button.innerHTML='<strong>'+esc(title)+'</strong>';group.appendChild(button)});
   const label=select.closest('label');if(label)label.insertAdjacentElement('afterend',group);
  }else{
   labels.forEach(([value,title])=>{const button=document.createElement('button');button.type='button';button.className='booking-choice-chip';button.dataset.value=value;button.textContent=title;group.appendChild(button)});
   const field=select.closest('.customer-choice-field, .fare-field, .admin-form-field, label');if(field)field.appendChild(group);else select.insertAdjacentElement('afterend',group);
  }
  const sync=()=>group.querySelectorAll('button').forEach(button=>button.classList.toggle('selected',button.dataset.value===select.value));
  group.addEventListener('click',event=>{const button=event.target.closest('button[data-value]');if(!button)return;select.value=button.dataset.value;select.dispatchEvent(new Event('change',{bubbles:true}));sync()});
  select.classList.add('booking-native-select');sync();
 };
 if(form.id==='orderForm'&&serviceSelect)serviceSelect.required=false;
 addChoiceButtons(serviceSelect,'service');
 // Engine selection is rendered as tappable chips; selected chip turns green.
 const engineSelect=form.querySelector('[name="vehicleFuelType"]');
 if(engineSelect)addChoiceButtons(engineSelect,'engine',[['PETROL','⛽ Բենզին'],['ELECTRIC','⚡ Էլեկտրական'],['HYBRID','♻️ Հիբրիդ']]);
 const transmissionSelect=form.querySelector('[name="transmissionType"]');if(transmissionSelect)addChoiceButtons(transmissionSelect,'transmission',[['AUTOMATIC','⚙️ Ավտոմատ'],['MANUAL','🕹️ Մեխանիկական']]);
 const fareLabel=fare.closest('label');
 if(fareLabel){fareLabel.hidden=true;fare.type='hidden';}
 form.querySelectorAll('[data-fare-breakdown], [data-route-preview], .fare-guide, .booking-total-highlight').forEach(node=>{node.hidden=true;node.remove();});
 const selectedService=()=>{const option=serviceSelect?.selectedOptions?.[0];return option?.value?{id:option.value,title:option.textContent.split(' · ')[0],priceAmd:Number(option.dataset.price||0),dispatchMode:option.dataset.dispatch||'NETWORK',requiredCapability:option.dataset.capability||'',requirements:option.dataset.requirement||'',extraInfo:option.dataset.extraInfo||''}:null};
 const updateServiceDetails=()=>{const service=selectedService(),delivery=service?.id==='premium-delivery',deliveryFields=form.querySelector('#premiumDeliveryFields');if(deliveryFields){deliveryFields.hidden=!delivery;deliveryFields.querySelectorAll('input,select,textarea,button').forEach(control=>{control.disabled=!delivery;if(control.name==='parcelAccepted')control.required=delivery;});}if(fareGuide)fareGuide.hidden=delivery;form.classList.toggle('premium-delivery-mode',delivery);const vehicleGroup=form.querySelector('.neon-vehicle-group');if(vehicleGroup){vehicleGroup.hidden=delivery;vehicleGroup.style.display=delivery?'none':'';}form.querySelectorAll('.route-note-field,.general-order-note,.customer-vehicle-options,.customer-passenger-picker,[name="requiredLicenseCategory"]').forEach(node=>{const wrap=node.matches('label')?node:node.closest('label');if(wrap){wrap.hidden=delivery;if(wrap.classList.contains('customer-vehicle-options'))wrap.style.display=delivery?'none':'';}else{node.hidden=delivery;if(node.classList.contains('customer-vehicle-options'))node.style.display=delivery?'none':'';}});form.querySelectorAll('.customer-vehicle-options select').forEach(control=>{control.disabled=delivery;});form.querySelectorAll('.customer-vehicle-options [data-booking-choice-group]').forEach(group=>{group.hidden=delivery;group.style.display=delivery?'none':'';});const extraLabel=extra.closest('label');if(extraLabel)extraLabel.hidden=delivery;['[data-fare-breakdown]','[data-route-preview]'].forEach(sel=>{const node=form.querySelector(sel);if(node)node.hidden=delivery;});[pickup,destination].forEach(field=>{const label=field.closest('label');if(label)label.hidden=true;field.disabled=delivery;field.required=!delivery;});districtFields.forEach(({field,select})=>{const wrap=select.closest('.district-picker-wrap'),label=field.closest('label');if(wrap){wrap.hidden=delivery;select.disabled=delivery;select.required=!delivery;}if(label)label.hidden=true;field.disabled=true;field.required=false;});const fareLabel=fare.closest('label');if(fareLabel)fareLabel.querySelector('span').textContent=delivery?'Ընդհանուր արժեք':'Վերջնական ուղեվարձ՝ դրամով';if(!serviceDetails)return;serviceDetails.hidden=!service;serviceDetails.innerHTML=service?'<strong>'+esc(service.title)+'</strong><span>Ծառայության արժեք՝ '+money(service.priceAmd)+'</span><p>'+esc(service.requirements||'Հատուկ պայմաններ նշված չեն։')+'</p>'+(service.extraInfo?'<p>'+esc(service.extraInfo)+'</p>':'')+(delivery?'<strong>Ուղարկող և ստացող՝ առանձին հասցեներով ու հեռախոսահամարներով։</strong>':'')+(service.dispatchMode==='CAPABILITY'?'<strong>Պահանջվող հմտություն՝ '+esc(({ACCESSIBILITY_ASSIST:'Հաշմանդամություն ունեցող անձանց աջակցություն',WHEELCHAIR_ASSIST:'Սայլակով ուղևորի աջակցություն',ELDERLY_ASSIST:'Տարեց ուղևորների աջակցություն',CHILD_ASSIST:'Երեխաների տեղափոխման աջակցություն',LUGGAGE_ASSIST:'Ուղեբեռի տեղափոխման աջակցություն'})[service.requiredCapability]||'')+'</strong>':'')+'<small>'+(service.dispatchMode==='CATEGORY'?'Պատվերը կուղարկվի միայն համապատասխան վարորդական կարգ ունեցող վարորդներին։':service.dispatchMode==='CAPABILITY'?'Պատվերը կուղարկվի միայն ընտրված հատուկ հմտությունն ունեցող վարորդներին։':'Պատվերը կհրապարակվի վարորդների ընդհանուր ցանցում։')+'</small>':''};
 const districtFields=[];
 if(form.id==='orderForm'){
  [pickup,destination].forEach(field=>{
   const label=field?.closest('label');
   if(label){label.hidden=false;label.style.display='';}
   if(field){field.disabled=false;field.required=true;field.value='';}
  });
 }else{
  const options='<option value="">Ընտրեք վարչական շրջանը</option>'+YEREVAN_DISTRICTS.map(d=>'<option value="'+esc(d)+'">'+esc(d)+'</option>').join('');
  [[pickup,'Մեկնարկի վարչական շրջան','pickupDistrict'],[destination,'Նպատակակետի վարչական շրջան','destinationDistrict']].forEach(([field,label,name])=>{
   if(!field)return;const oldLabel=field.closest('label');if(oldLabel)oldLabel.hidden=true;
   field.required=false;field.disabled=true;field.value='';
   const wrap=document.createElement('label');wrap.className='fare-field district-picker-wrap';
   const title=document.createElement('span');title.textContent=label;
   const select=document.createElement('select');select.name=name;select.required=true;select.innerHTML=options;
   wrap.append(title,select);if(oldLabel)oldLabel.insertAdjacentElement('beforebegin',wrap);else field.insertAdjacentElement('beforebegin',wrap);
   districtFields.push({field,select});
  });
 }
 form._getDistrict=field=>districtFields.find(x=>x.field===field)?.select.value||'';
 form._getFullAddress=field=>form.id==='orderForm'?field.value:form._getDistrict(field)+' վարչական շրջան';
 form.querySelectorAll('[name="pickupNeighborhood"],[name="destinationNeighborhood"]').forEach(el=>el.remove());
 const urgent=form.querySelector('[name="isUrgent"]');
 const arrivalNotice=document.createElement('div');
 arrivalNotice.className='urgent-arrival-notice';
 arrivalNotice.hidden=true;
 arrivalNotice.textContent='ՇՏԱՊ ՊԱՏՎԵՐԻ ԴԵՊՔՈՒՄ՝ STAP վարորդի կամ առաքիչի մոտեցման երաշխավորված առավելագույն ժամանակը 60 րոպե է։ Խնդրում ենք հաշվի առնել այս ժամկետը՝ մինչև պատվերը հաստատելը։';
 const scheduleControl=form.querySelector('[name="scheduleType"]');
 const updateArrivalNotice=()=>{const active=scheduleControl?.value==='URGENT'||Boolean(urgent?.checked);arrivalNotice.hidden=!active;};
 const noticeAnchor=scheduleControl?.closest('label')||scheduleControl?.parentElement;
 if(noticeAnchor)noticeAnchor.insertAdjacentElement('afterend',arrivalNotice);
 scheduleControl?.addEventListener('change',updateArrivalNotice);
 urgent?.addEventListener('change',updateArrivalNotice);
 updateArrivalNotice();
 if(form.id==='orderForm'){
  serviceSelect?.closest('label')?.remove();
  form.querySelectorAll('[data-booking-choice-group="service"]').forEach(n=>n.remove());
  if(serviceSelect){serviceSelect.value='';serviceSelect.disabled=true;serviceSelect.required=false;}
  if(serviceDetails){serviceDetails.hidden=true;serviceDetails.innerHTML='';}
  urgent?.closest('label')?.remove();
  if(urgent){urgent.checked=false;urgent.disabled=true;}
 }
 const fareGuide=document.createElement('details');fareGuide.className='fare-guide';
 fareGuide.innerHTML='<summary>ԵՐԵՎԱՆԻ 12 ՎԱՐՉԱԿԱՆ ՇՐՋԱՆՆԵՐԻ ՍԱԿԱԳՆԵՐ</summary><p>Գինը որոշվում է միայն վարչական շրջանների քարտեզային հարևանությամբ։ Փողոցի անունը, շենքի համարը և կոնկրետ հասցեն չեն օգտագործվում։</p><div class="fare-guide-grid"><span>Նույն վարչական շրջան</span><strong>7 000 ֏</strong><span>Այլ շրջան՝ առանց միջանկյալի</span><strong>12 000 ֏</strong><span>1 միջանկյալ շրջան</span><strong>15 000 ֏</strong><span>2 միջանկյալ շրջան</span><strong>18 000 ֏</strong><span>3 միջանկյալ շրջան</span><strong>21 000 ֏</strong><span>4 միջանկյալ շրջան</span><strong>24 000 ֏</strong></div><p><strong>Օրինակ՝ Աջափնյակ → Մալաթիա-Սեբաստիա → Շենգավիթ</strong><br>Սովորական պատվեր՝ <strong>15 000 ֏</strong>։ Շտապ պատվեր՝ <strong>17 500 ֏</strong>՝ առանց պահանջարկի լրացուցիչ գործակցի։</p><small>Յուրաքանչյուր միջանկյալ շրջան՝ +3 000 ֏։ Շտապ պատվեր՝ +2 500 ֏։ Եթե միաժամանակ կան չընդունված շտապ պատվերներ, ավելանում է նաև 2.5% կամ 5% գործակիցը։</small>';
 fareGuide.remove();
 if(!pickup||!destination||!extra||!fare)return;
 let timer=null,requestNo=0,lastQuote=null,lastQuoteKey='';
 const setVisibleOrderTotal=value=>{const display=form.querySelector('[data-order-visible-total] strong');if(display)display.textContent=value==null?'Գինը կհաշվարկվի':money(value)};const updateTotal=()=>{if(!lastQuote)return;const service=selectedService(),extraCharge=Math.max(0,Math.round(Number(extra.value)||0)),serviceCharge=service?.priceAmd||0,approachCharge=Number(lastQuote.approachFeeAmd||0),urgentCharge=urgent?.checked?5000:0,demandCharge=urgent?.checked?Number(lastQuote.demandExtraChargeAmd||0):0,total=Number(lastQuote.quotedFareAmd??(lastQuote.baseFareAmd+approachCharge+extraCharge+serviceCharge+urgentCharge+demandCharge));fare.value=String(total);setVisibleOrderTotal(total);const totalDisplay=form.querySelector('[data-booking-total]');if(totalDisplay)totalDisplay.textContent=money(total);if(summary)summary.textContent='Մեկնարկ՝ '+lastQuote.pickupDistrict+' · Ավարտ՝ '+lastQuote.destinationDistrict+' · Միջանկյալ՝ '+(lastQuote.intermediateDistricts.length?lastQuote.intermediateDistricts.join(', '):'չկա')+' · Մոտեցում՝ '+money(approachCharge)+' · Լրացուցիչ՝ '+money(extraCharge+serviceCharge)+(urgent?.checked?' · Շտապ հավելավճար՝ +5,000 ֏':'')+(demandCharge?' · Պահանջարկի գործակից՝ +'+String(lastQuote.demandCoefficientPercent||0).replace('.',',')+'% ('+money(demandCharge)+')':'')+' · Վերջնական արժեք՝ '+money(total)};
 const refresh=async()=>{
  const service=selectedService();
  if(service?.id==='premium-delivery'){const urgentNow=Boolean(urgent?.checked),extraAmd=Math.max(0,Math.round(Number(extra.value)||0)),urgentAmd=urgentNow?2500:0,total=5000+extraAmd+urgentAmd;lastQuote={baseFareAmd:5000,pickupDistrict:'Ուղարկողի հասցե',destinationDistrict:'Ստացողի հասցե',intermediateDistricts:[],routeDistricts:[],demandExtraChargeAmd:0,demandCoefficientPercent:0};lastQuoteKey='premium-delivery|urgent:'+urgentNow+'|extra:'+extraAmd;fare.value=String(total);const totalDisplay=form.querySelector('[data-booking-total]');if(totalDisplay)totalDisplay.textContent=money(total);setVisibleOrderTotal(total);if(summary)summary.textContent='ՊՐԵՄԻՈՒՄ ԱՌԱՔՈՒՄ · Հիմնական արժեք՝ 5,000 ֏ · '+(urgentNow?'Շտապ հավելավճար՝ +2,500 ֏ · ':'')+'Լրացուցիչ՝ '+money(extraAmd)+' · Ընդհանուր՝ '+money(total);if(preview)preview.textContent='Առաքում ամբողջ Երևանում՝ առանց վարչական շրջանների հաշվարկի։'+(urgentNow?' Շտապ պատվերի հավելավճար՝ 2,500 ֏։':'');form.dataset.routeQuoteReady='true';return true;}
  const from=districtFields.find(x=>x.field===pickup)?.select.value||'',to=districtFields.find(x=>x.field===destination)?.select.value||'';
  if(!from||!to){lastQuote=null;fare.value='';const totalDisplay=form.querySelector('[data-booking-total]');if(totalDisplay)totalDisplay.textContent='— ֏';setVisibleOrderTotal(null);if(preview)preview.textContent='Ընտրեք մեկնարկային և վերջնակետային վարչական շրջանները։';if(summary)summary.textContent='';return false}
  const scheduleField=form.querySelector('[name="scheduleType"]'),isUrgent=Boolean(urgent?.checked&&(!scheduleField||scheduleField.value==='NOW')),extraChargeAmd=Math.max(0,Math.round(Number(extra.value)||0));
  const quoteExtra=extraChargeAmd+(service?.priceAmd||0),quoteKey=from+' → '+to+'|urgent:'+isUrgent+'|extra:'+quoteExtra+'|service:'+(service?.id||'');if(lastQuote&&lastQuoteKey===quoteKey&&form.dataset.routeQuoteReady==='true'){updateTotal();return true}
  const id=++requestNo;const totalDisplay=form.querySelector('[data-booking-total]');if(totalDisplay)totalDisplay.textContent='Հաշվարկվում է…';setVisibleOrderTotal(null);if(preview)preview.textContent='Քարտեզի 12 վարչական շրջաններով որոշվում է միջանկյալ շրջանների քանակը…';fare.value='';
  try{
   const quote=await api('/api/routes/quote',{method:'POST',body:JSON.stringify({pickupDistrict:from,destinationDistrict:to,isUrgent,extraChargeAmd:quoteExtra})});
   if(id!==requestNo)return false;lastQuote=quote;lastQuoteKey=quoteKey;updateTotal();
   if(preview)preview.innerHTML='<strong>🗺️ Վարչական շրջանների սակագին</strong><span>Մեկնարկ՝ <b>'+esc(quote.pickupDistrict)+'</b></span><span>Ավարտ՝ <b>'+esc(quote.destinationDistrict)+'</b></span><span>Քարտեզային հաջորդականություն՝ <b>'+esc(quote.routeDistricts.join(' → '))+'</b></span><span>Միջանկյալ շրջաններ՝ <b>'+quote.intermediateDistricts.length+'</b></span><strong>Հիմնական արժեք՝ '+money(quote.baseFareAmd)+'</strong>';
   form.dataset.routeQuoteReady='true';return true;
  }catch(error){if(id!==requestNo)return false;lastQuote=null;fare.value='';const totalDisplay=form.querySelector('[data-booking-total]');if(totalDisplay)totalDisplay.textContent='— ֏';setVisibleOrderTotal(null);form.dataset.routeQuoteReady='false';if(preview)preview.textContent='⚠ '+error.message;if(summary)summary.textContent='Գինը չի հաշվարկվել․ ընտրեք Երևանի քարտեզի երկու վարչական շրջան։';return false}
 };
 const schedule=()=>{clearTimeout(timer);form.dataset.routeQuoteReady='false';lastQuote=null;lastQuoteKey='';fare.value='';if(summary)summary.textContent='';timer=setTimeout(refresh,250)};
 districtFields.forEach(x=>x.select.addEventListener('change',schedule));
 serviceSelect?.addEventListener('change',()=>{updateServiceDetails();schedule()});updateServiceDetails();
 form.querySelector('[name="scheduleType"]')?.addEventListener('change',schedule);
 urgent?.addEventListener('change',schedule);extra.addEventListener('input',schedule);extra.addEventListener('change',schedule);
 form._refreshRouteQuote=async()=>{clearTimeout(timer);if(lastQuote&&form.dataset.routeQuoteReady==='true')return true;return refresh()};
 if(districtFields.every(x=>x.select.value))refresh();else if(preview)preview.textContent='Ընտրեք մեկնարկային և վերջնակետային վարչական շրջանները՝ գինը տեսնելու համար։';
}



// Yandex Maps address picker: shared by customer, driver and admin panels.
let stapYandexReady=null;
async function loadStapYandexMaps(){
 if(stapYandexReady)return stapYandexReady;
 stapYandexReady=(async()=>{
  const config=await fetch('/api/public/maps-config',{cache:'no-store'}).then(r=>r.json());
  if(!config.enabled||!config.mapsApiKey||!config.suggestApiKey)return null;
  await new Promise((resolve,reject)=>{
   if(window.ymaps?.ready){window.ymaps.ready(resolve);return;}
   const script=document.createElement('script');
   script.src='https://api-maps.yandex.ru/2.1/?apikey='+encodeURIComponent(config.mapsApiKey)+'&suggest_apikey='+encodeURIComponent(config.suggestApiKey)+'&lang=ru_RU';
   script.onload=()=>window.ymaps.ready(resolve);script.onerror=()=>reject(new Error('Yandex Maps API չբեռնվեց'));
   document.head.appendChild(script);
  });
  return window.ymaps;
 })().catch(error=>{console.warn('STAP Yandex Maps:',error);stapYandexReady=null;return null;});
 return stapYandexReady;
}
function setupStapYandexAddressPickers(root=document){
 const fields=[...root.querySelectorAll('input[name="pickupAddress"],input[name="destinationAddress"]')];
 fields.forEach(input=>{
  if(input.dataset.yandexReady==='1')return;
  input.dataset.yandexReady='1';
  const tools=document.createElement('div');tools.className='stap-yandex-address-tools';
  const button=document.createElement('button');button.type='button';button.className='stap-yandex-open';button.textContent='➤';button.setAttribute('aria-label','Ընտրել հասցեն քարտեզից');
  const mapBox=document.createElement('div');mapBox.className='stap-yandex-map';mapBox.hidden=true;
  const status=document.createElement('small');status.className='stap-yandex-status';status.hidden=true;status.textContent='Ընտրեք հասցեն քարտեզի վրա կամ որոնեք հասցեն դաշտում։';
  tools.append(button,mapBox,status);input.insertAdjacentElement('afterend',tools);
  let map=null,placemark=null;
  button.addEventListener('click',async()=>{
   mapBox.hidden=!mapBox.hidden;button.textContent=mapBox.hidden?'➤':'×';status.hidden=mapBox.hidden;
   if(mapBox.hidden)return;
   if(map)return;
   button.disabled=true;status.textContent='Քարտեզը բեռնվում է…';
   const ymaps=await loadStapYandexMaps();
   button.disabled=false;
   if(!ymaps){status.textContent='Քարտեզը միացնելու համար Render-ում անհրաժեշտ են YANDEX_MAPS_JS_API_KEY և YANDEX_GEOSUGGEST_API_KEY բանալիները։';return;}
   map=new ymaps.Map(mapBox,{center:[40.1792,44.4991],zoom:12,controls:['zoomControl','searchControl']});
   map.events.add('click',async event=>{
    const coords=event.get('coords');
    if(placemark)map.geoObjects.remove(placemark);
    placemark=new ymaps.Placemark(coords,{}, {preset:'islands#goldIcon'});map.geoObjects.add(placemark);
    status.textContent='Հասցեն որոշվում է…';
    try{
     const result=await ymaps.geocode(coords,{results:1});
     const first=result.geoObjects.get(0);
     if(first){input.value=first.getAddressLine();input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));status.textContent='Ընտրված հասցե՝ '+input.value;}
     else status.textContent='Այս կետի հասցեն չգտնվեց։';
    }catch(error){status.textContent='Հասցեն որոշել չհաջողվեց։';}
   });
   map.container.fitToViewport();
  });
  loadStapYandexMaps().then(ymaps=>{if(ymaps&&input.dataset.suggestReady!=='1'){input.dataset.suggestReady='1';try{new ymaps.SuggestView(input,{results:7});}catch(error){console.warn(error);}}});
 });
}
const stapYandexObserver=new MutationObserver(()=>setupStapYandexAddressPickers(document));
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{setupStapYandexAddressPickers();stapYandexObserver.observe(document.body,{childList:true,subtree:true});});
else{setupStapYandexAddressPickers();stapYandexObserver.observe(document.body,{childList:true,subtree:true});}

async function customerView(){
 const rememberedCustomerPanel=window.__stapCustomerPanelState?.userId===currentUser?.id&&['orders','rating','profile'].includes(window.__stapCustomerPanelState?.name)?window.__stapCustomerPanelState.name:null;
 const [mine,serviceData]=await Promise.all([api('/api/orders/mine'),api('/api/tariffs')]);
 const publishedServices=(serviceData.tariffs||[]).filter(item=>item.active!==false);
 $('#dashboard').innerHTML=`
  <section class="customer-current-order-section customer-order-section customer-active-order-top" id="customerCurrentOrderSection"><div class="customer-panel-head"><h3>ԸՆԹԱՑԻԿ ԱԿՏԻՎ ՊԱՏՎԵՐ</h3><span class="customer-live-indicator">● ԱԿՏԻՎ</span></div><div id="customerCurrentOrder" class="stack"></div></section>
  <div class="customer-dashboard-layout">
   <div class="customer-dashboard-main">
  
  <section id="customerServicePicker" class="customer-service-picker" aria-label="Ծառայության ընտրություն"><div class="customer-service-picker-heading"><h2>Պատվիրել ծառայություն</h2><p>Սկսելու համար սեղմեք կոճակը։ Այնուհետև ընտրեք հասանելի ծառայություններից մեկը։</p></div><button type="button" id="customerStartBooking" class="primary customer-start-booking">ՊԱՏՎԻՐԵԼ ԾԱՌԱՅՈՒԹՅՈՒՆ</button><div id="customerServiceChooser" hidden><div class="customer-service-picker-heading"><h3>Ընտրեք հասանելի ծառայությունը</h3></div><div id="customerTariffChoices" class="customer-tariff-choices"></div></div></section>
  <section class="customer-home-actions" aria-label="Հաճախորդի հիմնական բաժիններ">
   <button type="button" data-customer-panel="rules"><strong>▤</strong><span>Ծառայության կանոնները</span></button>
   <button type="button" data-customer-panel="requirements"><strong>✓</strong><span>Պարտադիր պահանջներ</span></button>
   <button type="button" data-customer-panel="legal"><strong>§</strong><span>Իրավական ակտեր</span></button>
   <button type="button" data-customer-panel="privacy"><strong>◇</strong><span>Գաղտնիության քաղաքականություն</span></button>
   <button type="button" data-customer-panel="about"><strong>✦</strong><span>Մեր մասին</span></button>
   <button type="button" data-customer-panel="services"><strong>◇</strong><span>Ծառայություններ</span></button>
   <button type="button" data-customer-panel="tariffs"><strong>₽</strong><span>Սակագներ</span></button>
   <button type="button" data-customer-panel="orders"><strong>▣</strong><span>Իմ պատվերները</span></button>
   <button type="button" data-customer-panel="profile"><strong>♙</strong><span>Անձնական էջ</span></button>
  </section>

  <section class="customer-order-section customer-available-orders-top" id="customerAvailableOrderSection"><div class="customer-panel-head"><h3>ԱՌԿԱ ՊԱՏՎԵՐՆԵՐ</h3><span class="customer-live-indicator">● ԹԱՐՄԱՑՎՈՒՄ Է</span></div><div id="customerAvailableOrders" class="stack"></div></section>  <section class="customer-panel customer-step-panel" data-customer-content="tariff-details" hidden>
   <div class="customer-panel-head"><h3 id="customerTariffTitle">Սակագնի պայմանները</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div>
   <div id="customerTariffInfo" class="customer-tariff-info"></div>
   <button type="button" class="primary customer-confirm-tariff" id="customerConfirmTariff">Հաստատել և շարունակել</button>
  </section>
  <section class="customer-panel customer-step-panel" data-customer-content="booking" hidden style="display:none">
   
   <form id="orderForm">
    <input type="hidden" name="serviceId" value="">
    <section class="customer-booking-step customer-booking-time" id="customerBookingTime">
     <h4>◷ Ժամանակ</h4>
     <label class="customer-field-title">Ժամանակ<select name="scheduleType"><option value="NOW">Հիմա</option><option value="URGENT">Շտապ</option><option value="SCHEDULED">Նախնական օր և ժամ</option></select></label>
     <label id="customerScheduledAtField" hidden>Ընտրեք օրը և ժամը<input name="scheduledAtLocal" type="datetime-local" min="${new Date().toISOString().slice(0,16)}" disabled></label>
     
    </section>
    <label>Մեկնարկի հասցե<input name="pickupAddress" required minlength="3" placeholder="Փողոց, շենքի համար կամ օբյեկտ"></label>
    <label>Նշանակման հասցե<input name="destinationAddress" required minlength="3" placeholder="Փողոց, շենքի համար կամ օբյեկտ"></label>
    <label class="route-note-field general-order-note">Ընդհանուր լրացուցիչ նշումներ<textarea name="note" rows="2" maxlength="1000" placeholder="Օրինակ՝ պատվիրատուն այլ անձ է՝ նշել նրա անունը և հեռախոսը, այլ կոնտակտային համար, մուտքի կամ հանդիպման այլ հասցե, շենքի մուտք/հարկ, կողմնորոշիչ, զանգահարել ժամանելիս, փոխանցման հատուկ ցուցումներ…"></textarea></label>
    <section class="premium-delivery-fields" id="premiumDeliveryFields" hidden>
     <div class="premium-delivery-heading"><span>STAP DRIVER · DELIVERY</span><h4>ՊՐԵՄԻՈՒՄ ԱՌԱՔՈՒՄ</h4><strong>5,000 ֏ · ԱՄԲՈՂՋ ԵՐԵՎԱՆՈՒՄ</strong><p>Ապահով և վստահելի առաքում՝ ֆիքսված գործընկերների կողմից։</p></div>
     <div class="delivery-contact-pair">
      <section class="delivery-contact-card"><h5>ՈՒՂԱՐԿՈՂ</h5>
       <label>Հասցե<input name="pickupAddress" required minlength="3" maxlength="300" placeholder="Փողոց, շենք, մուտք"></label>
       <label>Հեռախոս<input name="senderPhone" type="tel" inputmode="tel" required placeholder="+374 ..." autocomplete="tel"></label>
       <label>Անուն<input name="senderName" required maxlength="120" placeholder="Անուն Ազգանուն"></label>
      </section>
      <section class="delivery-contact-card"><h5>ՍՏԱՑՈՂ</h5>
       <label>Հասցե<input name="destinationAddress" required minlength="3" maxlength="300" placeholder="Փողոց, շենք, մուտք"></label>
       <label>Հեռախոս<input name="recipientPhone" type="tel" inputmode="tel" required placeholder="+374 ..." autocomplete="tel"></label>
       <label>Անուն<input name="recipientName" required maxlength="120" placeholder="Անուն Ազգանուն"></label>
      </section>
     </div>
     <label class="delivery-parcel-weight">Առաքանու քաշը (կգ, առավելագույնը՝ 10 կգ)<input name="parcelWeightKg" type="number" min="0.1" max="10" step="0.1" required placeholder="Օրինակ՝ 2.5"></label><div class="delivery-consent-panel"><strong class="delivery-consent-title">ՊԱՐՏԱԴԻՐ ՏԵՂԵԿԱՏՎՈՒԹՅՈՒՆ ԵՎ ՀԱՄԱՁԱՅՆՈՒԹՅՈՒՆ</strong><p><b>Ծառայության արժեք՝ 5,000 ֏</b> (շտապ պատվերի դեպքում՝ լրացուցիչ 2,500 ֏)։</p><p>Առաքանին չպետք է գերազանցի 10 կգ-ը։ Այն պետք է լինի բաց, տեսանելի և ստուգելի, թափանցիկ, չկոտրվող ու չփչացող։</p><p>Առաքումն իրականացվում է STAP DRIVER-ի ֆիքսված գործընկերների կողմից։ Ուղարկողի և ստացողի հասցեներն ու հեռախոսահամարները լրացվում են առանձին։ Պատվերը հրապարակվում է վարորդների ընդհանուր ցանցում։</p><label class="parcel-acceptance delivery-consent-check"><input type="checkbox" name="parcelAccepted" required><span>Կարդացել և հասկացել եմ վերոնշյալ տեղեկությունը, հաստատում եմ, որ առաքանին չի գերազանցում 10 կգ-ը և համապատասխանում է նշված պայմաններին և համաձայն եմ առաքման պայմաններին։ <b>(Պարտադիր է պատվերը ուղարկելու համար)</b></span></label></div>
    </section>
    <input name="fareAmd" type="hidden" readonly required>
    
    
    <div class="customer-vehicle-options"><label class="customer-choice-field"><span>Փոխանցման տուփ</span><select name="transmissionType"><option value="AUTOMATIC">Ավտոմատ</option><option value="MANUAL">Մեխանիկական</option></select></label><label class="customer-choice-field"><span>⛽ ՇԱՐԺԻՉԻ ՏԵՍԱԿ</span><select name="vehicleFuelType"><option value="PETROL">⛽ Բենզին</option><option value="ELECTRIC">⚡ Էլեկտրո</option><option value="HYBRID">♻️ Հիբրիդ</option></select></label></div>
    <section class="customer-contact-fields"><h4>ԿԱՊԻ ՏՎՅԱԼՆԵՐ</h4><label>Հեռախոսահամար<input name="phonePrimary" type="tel" inputmode="tel" autocomplete="tel" required placeholder="+374 XX XXX XXX" value="${esc(currentUser.phone||'')}"></label><label>Լրացուցիչ հեռախոսահամար (ըստ ցանկության)<input name="phoneSecondary" type="tel" inputmode="tel" placeholder="+374 XX XXX XXX"></label></section>
    <fieldset class="customer-passenger-picker"><legend>Ուղևորների քանակ</legend><div class="customer-passenger-options"><label><input type="radio" name="passengerCount" value="1" checked><span>1</span></label><label><input type="radio" name="passengerCount" value="2" ><span>2</span></label><label><input type="radio" name="passengerCount" value="3" ><span>3</span></label><label><input type="radio" name="passengerCount" value="4" ><span>4</span></label><label><input type="radio" name="passengerCount" value="5" ><span>5</span></label><label><input type="radio" name="passengerCount" value="6"><span>6</span></label><label><input type="radio" name="passengerCount" value="7"><span>7</span></label><label><input type="radio" name="passengerCount" value="8"><span>8</span></label></div></fieldset>
    <button class="primary customer-luxury-submit" type="submit">Հաստատել պատվերը</button>
   </form>
  </section>
  <section class="customer-panel customer-step-panel" data-customer-content="rules" hidden><div class="customer-panel-head"><h3>Ծառայության կանոնները</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div><div class="customer-info-copy">Լրացրեք պատվերի ժամը, մեքենայի տվյալները, մեկնարկի և նշանակման հասցեները, ուղևորների քանակն ու կապի տվյալները։</div></section>
  <section class="customer-panel customer-step-panel" data-customer-content="requirements" hidden><div class="customer-panel-head"><h3>Պարտադիր պահանջներ</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div><div class="customer-info-copy" id="customerRequirementsCopy">Պատվերը հաստատելու համար անհրաժեշտ են ճշգրիտ հասցեներ, գործող հեռախոսահամար և ուղևորների քանակ։</div></section>
  <section class="customer-panel customer-step-panel" data-customer-content="legal" hidden><div class="customer-panel-head"><h3>Իրավական ակտեր</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div><div class="customer-info-copy">STAP DRIVER-ը պատվերների կազմակերպման հարթակ է։ Պատվերի ուղարկմամբ հաճախորդը հաստատում է, որ ներկայացված տվյալները ճիշտ են և ծանոթացել է ընտրված ծառայության պայմաններին։</div></section>
  <section class="customer-panel customer-step-panel" data-customer-content="privacy" hidden><div class="customer-panel-head"><h3>Գաղտնիության քաղաքականություն</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div><div class="customer-info-copy">Պատվերի կատարման համար տրամադրված տվյալներն օգտագործվում են պատվերի կազմակերպման, կապի և ծառայության մատուցման նպատակով։ Խնդրում ենք տրամադրել միայն անհրաժեշտ և ճշգրիտ տեղեկություններ։</div></section>
  <section class="customer-panel customer-step-panel" data-customer-content="about" hidden><div class="customer-panel-head"><h3>Մեր մասին</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div><div class="customer-info-copy">STAP DRIVER · Սթափ վարորդի և ուղևորափոխադրման ծառայությունների պատվերների կազմակերպման հարթակ Երևանում։</div></section>
   <section class="customer-panel customer-step-panel" data-customer-content="services" hidden><div class="customer-panel-head"><h3>Ծառայություններ</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div><div class="customer-info-copy" id="customerServicesCopy"></div></section>
   <section class="customer-panel customer-step-panel" data-customer-content="tariffs" hidden><div class="customer-panel-head"><h3>Սակագներ</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div><div class="customer-info-copy" id="customerTariffsCopy"></div></section>
  <section class="customer-panel" data-customer-content="orders" hidden>
   <div class="customer-panel-head"><h3>Իմ պատվերները</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div>
   <div id="myOrders" class="stack"></div>
  </section>
  <section class="customer-panel customer-profile-panel" data-customer-content="rating" hidden>
   <div class="customer-panel-head"><h3>ՎԱՐԿԱՆԻՇ</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div>
   <div class="customer-own-rating" aria-label="Ձեր վարկանիշը">
    <div class="customer-own-rating-stars" aria-hidden="true">★★★★★</div>
    <div><span>ՁԵՐ ՎԱՐԿԱՆԻՇԸ</span><strong><span id="customerRatingValue">5.0</span> <small>/ 5</small></strong></div>
   </div>
   <p class="customer-info-copy">Ձեր վարկանիշը ձևավորվում է ծառայությունների ավարտից հետո ստացված գնահատականների հիման վրա։</p>
  </section>
  <section class="customer-panel customer-profile-panel" data-customer-content="profile" hidden>
   <div class="customer-panel-head"><h3>Անձնական էջ</h3><button type="button" class="customer-close" data-customer-close>Փակել ×</button></div>
   <div class="customer-own-rating" aria-label="Ձեր վարկանիշը">
    <div class="customer-own-rating-stars" aria-hidden="true">★★★★★</div>
    <div><span>ՁԵՐ ՎԱՐԿԱՆԻՇԸ</span><strong>${Number.isFinite(Number(currentUser.rating))?Number(currentUser.rating).toFixed(1):'5.0'} <small>/ 5</small></strong></div>
   </div>
   <form id="customerProfileForm" class="customer-profile-form">
    <label>Անուն և ազգանուն<input name="name" required minlength="2" maxlength="120" value="${esc(currentUser.name||'')}"></label>
    <label>Հեռախոսահամար<input name="phone" type="tel" required minlength="5" maxlength="30" value="${esc(currentUser.phone||'')}"></label>
    <label>Ծննդյան ամսաթիվ<input name="dateOfBirth" type="date" value="${currentUser.dateOfBirth?String(currentUser.dateOfBirth).slice(0,10):''}"></label>
    <button class="primary" type="submit">Պահպանել տվյալները</button>
   </form>
  </section>
   </div>
  </div>
 `;

 // The authenticated customer uses the single site-wide header above.
 // Keep the dashboard itself free of a second logo/name/logout masthead.
 const customerDashboard=$('#dashboard');
 customerDashboard?.querySelector('.customer-home-actions')?.remove();
 customerDashboard?.querySelector('#customerBottomNav')?.remove();
 customerDashboard?.insertAdjacentHTML('beforeend','<nav class="customer-bottom-nav" id="customerBottomNav" aria-label="Հաճախորդի նավիգացիա"><button type="button" data-customer-bottom="orders"><b>▤</b><span>Իմ պատվերները</span></button><button type="button" data-customer-bottom="profile"><b>♙</b><span>Անձնական էջ</span></button></nav>');
 ['rules','requirements','legal','privacy','about','services','tariffs'].forEach(name=>customerDashboard?.querySelector('[data-customer-content="'+name+'"]')?.remove());

 const customerHistoryPanel=$('[data-customer-content="orders"]');
 if(customerHistoryPanel){
  const heading=customerHistoryPanel.querySelector('.customer-panel-head h3');
  if(heading)heading.textContent='ՊԱՏՎԵՐՆԵՐԻ ՊԱՏՄՈՒԹՅՈՒՆ';
  const historyList=$('#myOrders');
  if(historyList)historyList.setAttribute('aria-label','Հաճախորդի սեփական պատվերների պատմություն');
 }
 // Vehicle catalogue and camera handlers run after driver dashboard markup is mounted.
 const customerPanelHistory=[];
 let customerCurrentPanel=null;
 let customerInfoReturnPanel=null;
 const setCustomerPanel=(name,record=true)=>{
  if(name==='new')name='booking';
  const panels=[...document.querySelectorAll('[data-customer-content]')];
  const target=panels.find(panel=>panel.dataset.customerContent===name);
  if(!target)return false;
  if(record&&customerCurrentPanel!==name)customerPanelHistory.push(customerCurrentPanel);
  panels.forEach(panel=>{panel.hidden=true;panel.classList.remove('customer-modal-panel');panel.style.display='none';});
  target.hidden=false;target.classList.add('customer-modal-panel');target.style.display='';
  customerCurrentPanel=name;
  if(['orders','rating','profile'].includes(name))window.__stapCustomerPanelState={userId:currentUser?.id,name};
  document.querySelectorAll('[data-customer-panel]').forEach(item=>item.classList.toggle('active',item.dataset.customerPanel===name));
  return true;
 };
 const showCustomerHome=()=>{
  document.querySelectorAll('[data-customer-content]').forEach(panel=>{panel.hidden=true;panel.classList.remove('customer-modal-panel');panel.style.display='none';});
  document.querySelectorAll('[data-customer-panel]').forEach(item=>item.classList.remove('active'));
  customerCurrentPanel=null;
  window.__stapCustomerPanelState=null;
  const picker=$('#customerServicePicker');if(picker){picker.hidden=false;picker.style.removeProperty('display');}
  const start=$('#customerStartBooking');if(start){start.hidden=false;start.style.removeProperty('display');}
  const chooser=$('#customerServiceChooser');if(chooser){chooser.hidden=true;chooser.style.removeProperty('display');}
  window.scrollTo({top:0,left:0,behavior:'auto'});
 };
 const toggleCustomerPanel=name=>setCustomerPanel(name,true);
 window.stapCustomerPrepareInfo=()=>{customerInfoReturnPanel=customerCurrentPanel;};
 window.stapCustomerRestoreInfo=()=>{
  const previous=customerInfoReturnPanel;customerInfoReturnPanel=null;
  if(previous&&setCustomerPanel(previous,false))return;
  showCustomerHome();
 };
 window.stapCustomerGoBack=()=>{
  if(!document.body.classList.contains('customer-user-mode'))return;
  if(!importantInfoModal.hidden){closeImportantInfoModal();return;}
  const previous=customerPanelHistory.length?customerPanelHistory.pop():null;
  if(previous&&setCustomerPanel(previous,false))return;
  showCustomerHome();
 };
 document.querySelectorAll('[data-customer-close]').forEach(button=>button.addEventListener('click',event=>{
  event.preventDefault();window.stapCustomerGoBack();
 }));

 const headerOrders=$('.mobile-orders-link');
 const headerProfile=$('.mobile-account-link');
 if(headerOrders)headerOrders.addEventListener('click',event=>{event.preventDefault();toggleCustomerPanel('orders');});
 if(headerProfile)headerProfile.addEventListener('click',event=>{event.preventDefault();toggleCustomerPanel('profile');});
 const tariffSelect=$('#orderForm [name="serviceId"]'),tariffChoices=$('#customerTariffChoices');
 const serviceChooser=$('#customerServiceChooser'),startBookingButton=$('#customerStartBooking');
 if(startBookingButton)startBookingButton.onclick=()=>{
  if(serviceChooser){serviceChooser.hidden=false;serviceChooser.style.display='';}
  startBookingButton.hidden=true;startBookingButton.style.display='none';
  serviceChooser?.scrollIntoView({behavior:'smooth',block:'center'});
 };
 if(tariffChoices){
  tariffChoices.innerHTML=publishedServices.length?publishedServices.map(item=>'<button type="button" class="customer-tariff-choice" data-customer-tariff="'+esc(item.id)+'"><strong>'+esc(item.title)+'</strong><span>'+money(item.priceAmd||0)+'</span><small>'+esc(item.description||item.requirements||'Ծառայության մանրամասներ')+'</small></button>').join(''):'<p class="empty-state">Այս պահին հասանելի ծառայություններ չկան։</p>';
  tariffChoices.querySelectorAll('[data-customer-tariff]').forEach(button=>button.onclick=()=>{
   const item=publishedServices.find(x=>x.id===button.dataset.customerTariff);if(!item)return;
   if(tariffSelect)tariffSelect.value=item.id;
   const bookingPanel=$('[data-customer-content="booking"]');
   setCustomerPanel('booking',true);
   const bookingForm=$('#orderForm');
   if(bookingForm){const chosenService=bookingForm.querySelector('[name="serviceId"]');if(chosenService){chosenService.hidden=true;chosenService.style.display='none';}const serviceDetails=$('#customerServiceDetails');if(serviceDetails){serviceDetails.hidden=true;serviceDetails.style.display='none';}}
   bookingPanel?.scrollIntoView({behavior:'smooth',block:'start'});
  });
 }
 const confirmTariff=$('#customerConfirmTariff');if(confirmTariff)confirmTariff.onclick=()=>{};
 document.querySelectorAll('[data-customer-panel]').forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.customerPanel;
  if(key==='new'){document.querySelectorAll('[data-customer-content]').forEach(panel=>{panel.hidden=true;panel.style.display='none'});const picker=$('#customerServicePicker');picker?.scrollIntoView({behavior:'smooth',block:'center'});document.querySelectorAll('[data-customer-panel]').forEach(item=>item.classList.toggle('active',item===button));return;}
  toggleCustomerPanel(key);
 }));
 const customerBottomNav=$('#customerBottomNav');
 customerBottomNav?.querySelector('[data-customer-bottom="orders"]')?.addEventListener('click',()=>toggleCustomerPanel('orders'));
 customerBottomNav?.querySelector('[data-customer-bottom="profile"]')?.addEventListener('click',()=>toggleCustomerPanel('profile'));

 if(rememberedCustomerPanel)setCustomerPanel(rememberedCustomerPanel,false);

 const customerVisibleOrders=(mine.orders||[]);
 renderOrders($('#myOrders'),customerVisibleOrders,'mine');
 const availableCustomerOrders=(mine.orders||[]).filter(order=>order.status==='OPEN');
 const inProgressCustomerOrders=(Array.isArray(mine.orders)?mine.orders:[]).filter(order=>{
  const status=String(order?.status||'').trim().toUpperCase();
  const acceptedByDriver=Boolean(order?.driverId)&&Boolean(order?.acceptedAt)&&!['COMPLETED','CANCELLED'].includes(status);
  return ['ACCEPTED','EN_ROUTE','ARRIVED','IN_PROGRESS'].includes(status)||acceptedByDriver||
   (status==='COMPLETED'&&order.driver&&!(order.ratings||[]).length);
 }).sort((a,b)=>new Date(b.acceptedAt||b.updatedAt||b.createdAt||0)-new Date(a.acceptedAt||a.updatedAt||a.createdAt||0));
 const availableSection=$('#customerAvailableOrderSection');
 if(availableSection){availableSection.hidden=!availableCustomerOrders.length;renderOrders($('#customerAvailableOrders'),availableCustomerOrders,'customer-current');}
 const activeCustomerOrders=inProgressCustomerOrders;
 const activeSection=$('#customerCurrentOrderSection');
 if(activeSection){
  activeSection.hidden=!activeCustomerOrders.length;
  renderOrders($('#customerCurrentOrder'),activeCustomerOrders,'customer-current');
  // Keep the active trip as the first customer-dashboard element; booking remains below it.
  const dashboard=$('#dashboard');
  if(activeCustomerOrders.length&&dashboard&&activeSection.parentElement!==dashboard)dashboard.prepend(activeSection);
  if(activeCustomerOrders.length&&dashboard&&dashboard.firstElementChild!==activeSection)dashboard.prepend(activeSection);
  if(!activeCustomerOrders.length&&dashboard&&activeSection.parentElement!==dashboard)dashboard.prepend(activeSection);
 }
 activeCustomerTrackingOrderId=null;
 const trackingOrder=activeCustomerOrders.find(order=>order.driverId&&['ACCEPTED','EN_ROUTE','ARRIVED','IN_PROGRESS'].includes(order.status));
 const activeSectionForMap=$('#customerCurrentOrderSection');
 if(trackingOrder&&activeSectionForMap){activeCustomerTrackingOrderId=trackingOrder.id;let mapPanel=activeSectionForMap.querySelector('.stap-customer-live-map');if(!mapPanel){mapPanel=document.createElement('section');mapPanel.className='stap-customer-live-map';mapPanel.innerHTML='<div class="stap-gps-map-heading"><strong>ՎԱՐՈՐԴԻ ՏԵՂԱԴՐՈՒԹՅՈՒՆԸ</strong><span id="customerGpsUpdated">Սպասում ենք GPS ազդանշանին…</span></div><div id="customerDriverMap" role="img" aria-label="Վարորդի ընթացիկ տեղադրությունը քարտեզի վրա"></div>';activeSectionForMap.appendChild(mapPanel);}initializeCustomerDriverMap();if(realtimeSocket?.connected)realtimeSocket.emit('order:subscribe',trackingOrder.id);}
 const customerRatingValue=$('#customerRatingValue');if(customerRatingValue)customerRatingValue.textContent=Number.isFinite(Number(currentUser.rating))?Number(currentUser.rating).toFixed(1):'5.0';
 const customerProfileForm=$('#customerProfileForm');
 if(customerProfileForm)customerProfileForm.onsubmit=async e=>{
  e.preventDefault();
  const form=new FormData(customerProfileForm);
  try{
   const result=await api('/api/profile',{method:'PATCH',body:JSON.stringify({name:String(form.get('name')||'').trim(),phone:String(form.get('phone')||'').trim(),dateOfBirth:form.get('dateOfBirth')||''})});
   currentUser=result.user;
   $('#welcome').textContent='Բարի գալուստ, '+currentUser.name;
   message('#appMessage',result.message||'Անձնական տվյալները պահպանվեցին։');
   await customerView();
   document.querySelector('[data-customer-panel="profile"]')?.click();
  }catch(err){message('#appMessage',err.message,true)}
 };
 bindFareCalculator($('#orderForm'));
 const customerBookingForm=$('#orderForm');
 if(customerBookingForm){
  const scheduleSelect=customerBookingForm.querySelector('[name="scheduleType"]');
  const scheduleField=$('#customerScheduledAtField');
  const scheduleDate=customerBookingForm.querySelector('[name="scheduledAtLocal"]');
  const urgentField=null;
  const syncSchedule=()=>{
   const scheduled=scheduleSelect?.value==='SCHEDULED';
   if(scheduleField)scheduleField.hidden=!scheduled;
   if(scheduleDate){scheduleDate.disabled=!scheduled;scheduleDate.required=scheduled;}
   if(urgentField){
    const when=scheduled&&scheduleDate?.value?new Date(scheduleDate.value).getTime():null;
    const tooSoon=when!==null&&Number.isFinite(when)&&when<=Date.now()+60*60*1000;
    urgentField.disabled=tooSoon;
    if(tooSoon)urgentField.checked=false;
    const label=urgentField.closest('label');if(label)label.title=tooSoon?'Մոտակա մեկ ժամվա ամրագրումը չի համարվում շտապ պատվեր։':'';
   }
  };
  scheduleSelect?.addEventListener('change',syncSchedule);
  scheduleDate?.addEventListener('input',syncSchedule);
  scheduleDate?.addEventListener('change',syncSchedule);
  syncSchedule();
const buildCustomerBookingWizard=()=>{
   const form=customerBookingForm;if(form.querySelector('#customerBookingWizard'))return;
   form.querySelector('.service-select-field')?.remove();form.querySelector('#customerServiceDetails')?.remove();
   form.querySelector('#premiumDeliveryFields')?.remove();form.querySelector('.booking-form-heading')?.remove();
   const fare=form.querySelector('[name="fareAmd"]');if(fare)fare.value='0';
   const time=form.querySelector('#customerBookingTime'),vehicle=form.querySelector('.customer-vehicle-options');
   const transmission=vehicle?.querySelector('[name="transmissionType"]')?.closest('label');
   const fuel=vehicle?.querySelector('[name="vehicleFuelType"]')?.closest('label');
   const pickup=form.querySelector('label:has([name="pickupAddress"])'),destination=form.querySelector('label:has([name="destinationAddress"])');
   const note=form.querySelector('[name="note"]')?.closest('label'),contact=form.querySelector('.customer-contact-fields'),passengers=form.querySelector('.customer-passenger-picker'),submit=form.querySelector('button[type="submit"]');
   const primary=contact?.querySelector('[name="phonePrimary"]')?.closest('label');
   const secondary=contact?.querySelector('[name="phoneSecondary"]')?.closest('label');
   const wizard=document.createElement('div');wizard.id='customerBookingWizard';wizard.className='customer-booking-wizard customer-luxury-booking';
   const section=(icon,title,nodes,cls='')=>{const box=document.createElement('section');box.className='customer-luxury-group '+cls;const head=document.createElement('h4');head.innerHTML='<span>'+icon+'</span>'+title;box.appendChild(head);nodes.filter(Boolean).forEach(node=>box.appendChild(node));wizard.appendChild(box);return box;};
   section('◷','Ժամանակ',[time],'customer-time-group');
   section('🚘','Մեքենա և փոխանցման տուփ',[transmission],'customer-transmission-group');
   section('⛽','Վառելիք',[fuel],'customer-fuel-group');
   section('⌖','Մեկնարկի հասցե',[pickup],'customer-pickup-group');
   section('⌖','Նշանակման հասցե',[destination],'customer-destination-group');
   section('♟','Ուղևորների քանակ և հեռախոսահամար',[passengers,primary],'customer-passenger-contact-group');
   section('✎','Նշում',[note],'customer-note-group');
   if(passengers)passengers.hidden=false;
   if(secondary)secondary.hidden=true;
   contact?.querySelector('h4')?.remove();
   if(contact)contact.remove();
   if(vehicle)vehicle.remove();
   const makeSegments=(select,labels,cls)=>{
     if(!select||select.dataset.segmented==='1')return;
     select.dataset.segmented='1';const wrap=document.createElement('div');wrap.className='customer-segments '+cls;
     Array.from(select.options||[]).forEach((option,index)=>{const button=document.createElement('button');button.type='button';button.textContent=labels[index]||option.textContent;button.className=option.selected?'active':'';button.addEventListener('click',()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));wrap.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===button));});wrap.appendChild(button);});
     select.insertAdjacentElement('afterend',wrap);
   };
   makeSegments(form.querySelector('[name="scheduleType"]'),['Հիմա','Շտապ','Նախնական պատվեր'],'customer-time-segments');
   makeSegments(form.querySelector('[name="transmissionType"]'),['Ավտոմատ','Մեխանիկական'],'customer-transmission-segments');
   makeSegments(form.querySelector('[name="vehicleFuelType"]'),['Բենզին','Էլեկտրո','Հիբրիդ'],'customer-fuel-segments');
   [pickup,destination].forEach(label=>{if(!label)return;label.classList.add('customer-address-field');const input=label.querySelector('input');if(input){const originalTitle=label.childNodes[0]?.textContent?.trim()||'';if(label.childNodes[0]?.nodeType===3)label.childNodes[0].textContent='';const title=document.createElement('span');title.className='customer-address-label';title.textContent=originalTitle;label.insertBefore(title,input);}});
   if(submit){const price=document.createElement('div');price.className='customer-order-visible-total';price.dataset.orderVisibleTotal='true';price.innerHTML='<span>Վերջնական արժեք</span><strong>Գինը կհաշվարկվի</strong>';wizard.appendChild(price);submit.textContent='ՀԱՍՏԱՏԵԼ ՊԱՏՎԵՐԸ';wizard.appendChild(submit);}
   form.insertBefore(wizard,form.firstChild);
  };  buildCustomerBookingWizard();
 }
 $('#orderForm').onsubmit=async e=>{
  e.preventDefault();
  const bookingForm=e.currentTarget;
  if(bookingForm._validateBookingWizard&&!bookingForm._validateBookingWizard())return;
  const submitButton=bookingForm.querySelector('button[type="submit"]'),originalButtonText=submitButton?.textContent||'';
  if(submitButton){submitButton.disabled=true;submitButton.textContent='ՊԱՏՎԵՐԸ ՈՒՂԱՐԿՎՈՒՄ Է…'}
  try{
   const f=new FormData(bookingForm),isDelivery=false;
   if(!isDelivery&&(!String(f.get('pickupAddress')||'').trim()||!String(f.get('destinationAddress')||'').trim()))throw new Error('Լրացրեք մեկնարկի և նպատակակետի հասցեները։');
   if(isDelivery){const parcelWeight=Number(f.get('parcelWeightKg'));if(!Number.isFinite(parcelWeight)||parcelWeight<=0||parcelWeight>10)throw new Error('Առաքանու քաշը պետք է լինի 0.1-ից 10 կգ։');if(!f.get('parcelAccepted'))throw new Error('Նախ հաստատեք առաքանու պայմանները։');if(!f.get('senderName')||!f.get('senderPhone')||!f.get('recipientName')||!f.get('recipientPhone'))throw new Error('Լրացրեք ուղարկողի և ստացողի անուններն ու հեռախոսահամարները։');if(!([...bookingForm.querySelectorAll('[name="pickupAddress"]')].find(field=>!field.disabled)?.value||'').trim()||!([...bookingForm.querySelectorAll('[name="destinationAddress"]')].find(field=>!field.disabled)?.value||'').trim())throw new Error('Լրացրեք երկու ամբողջական հասցեները։');}
   else {const fareField=bookingForm.querySelector('[name="fareAmd"]');if(fareField)fareField.value='0';}
   await api('/api/orders',{method:'POST',body:JSON.stringify({
    pickupDistrict:undefined,destinationDistrict:undefined,phonePrimary:f.get('phonePrimary'),phoneSecondary:f.get('phoneSecondary')||undefined,
    pickupAddress:f.get('pickupAddress'),destinationAddress:f.get('destinationAddress'),
    senderName:isDelivery?f.get('senderName'):undefined,senderPhone:isDelivery?f.get('senderPhone'):undefined,recipientPhone:isDelivery?f.get('recipientPhone'):undefined,recipientName:isDelivery?f.get('recipientName'):undefined,parcelAccepted:isDelivery?f.get('parcelAccepted')==='on':undefined,
    serviceId:f.get('serviceId')||undefined,
    fareAmd:0,extraChargeAmd:0,
    scheduleType:f.get('scheduleType')==='SCHEDULED'?'SCHEDULED':'NOW',scheduledAt:f.get('scheduleType')==='SCHEDULED'?new Date(f.get('scheduledAtLocal')).toISOString():undefined,
    isUrgent:f.get('scheduleType')==='URGENT',requiredLicenseCategory:isDelivery?undefined:f.get('requiredLicenseCategory'),
    transmissionType:isDelivery?undefined:f.get('transmissionType'),vehicleFuelType:isDelivery?undefined:f.get('vehicleFuelType'),passengerCount:isDelivery?undefined:Number(f.get('passengerCount')||1),
    pickupNote:isDelivery?undefined:f.get('pickupNote')||undefined,destinationNote:isDelivery?undefined:f.get('destinationNote')||undefined,note:isDelivery?('Առաքանու քաշ՝ '+f.get('parcelWeightKg')+' կգ. '+(f.get('note')||'')):f.get('note')||undefined,
    isTest:f.get('isTest')==='on'
   })});
   message('#appMessage','Պատվերը ստեղծվեց։');
   // Rebuild the authenticated customer home (header, logout and left navigation stay intact).
   await customerView();
   document.querySelectorAll('[data-customer-content]').forEach(panel=>{panel.hidden=true;panel.classList.remove('customer-modal-panel');panel.style.display='none';});
   const customerHomePicker=$('#customerServicePicker');
   if(customerHomePicker){customerHomePicker.hidden=false;customerHomePicker.removeAttribute('hidden');customerHomePicker.style.removeProperty('display');}
   const customerStartBooking=$('#customerStartBooking');
   if(customerStartBooking){customerStartBooking.hidden=false;customerStartBooking.style.removeProperty('display');}
   const customerServiceChooser=$('#customerServiceChooser');
   if(customerServiceChooser){customerServiceChooser.hidden=true;customerServiceChooser.style.removeProperty('display');}
   window.scrollTo({top:0,left:0,behavior:'auto'});
   requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:'auto'}));
  }catch(err){message('#appMessage',err.message,true)}finally{if(submitButton){submitButton.disabled=false;submitButton.textContent=originalButtonText}}
 };
 await appendRoleLegalDocuments('customer');
}
let knownDriverOpenOrderIds=null;
let driverAlertAudioContext=null,driverAlertSoundTimer=null,driverAlertToastTimer=null;
function unlockDriverAlertAudio(){try{const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;if(!driverAlertAudioContext)driverAlertAudioContext=new AudioCtx();if(driverAlertAudioContext.state==='suspended')driverAlertAudioContext.resume()}catch(_){}}
document.addEventListener('pointerdown',unlockDriverAlertAudio,{passive:true});
document.addEventListener('keydown',unlockDriverAlertAudio);
function playSoftDriverOrderChime(){try{const ctx=driverAlertAudioContext;if(!ctx||ctx.state!=='running')return;const now=ctx.currentTime;[[740,0],[988,.16]].forEach(([frequency,delay])=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.setValueAtTime(frequency,now+delay);gain.gain.setValueAtTime(.0001,now+delay);gain.gain.exponentialRampToValueAtTime(.026,now+delay+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+delay+.24);osc.connect(gain);gain.connect(ctx.destination);osc.start(now+delay);osc.stop(now+delay+.26)})}catch(_){}}
let driverOpenOrdersPollInFlight=false;
async function pollDriverOpenOrders(){
 if(driverOpenOrdersPollInFlight||currentUser?.role!=='DRIVER'||document.hidden)return;
 const root=document.getElementById('openOrders');if(!root)return;
 driverOpenOrdersPollInFlight=true;
 try{
  const data=await api('/api/orders/open');
  const orders=sortOpenOrders(data.orders||[]);
  const nextIds=new Set(orders.map(order=>order.id));
  if(knownDriverOpenOrderIds!==null){
   const newlyAvailable=orders.filter(order=>!knownDriverOpenOrderIds.has(order.id));
   if(newlyAvailable.length)notifyDriverOfNewOrders(newlyAvailable);
  }
  knownDriverOpenOrderIds=nextIds;
  const signature=JSON.stringify(orders.map(order=>[order.id,order.status,order.updatedAt,order.fareAmd,order.pickupAddress,order.destinationAddress,order.scheduleType,order.scheduledAt,order.isUrgent,order.phonePrimary,order.phoneSecondary]));
  if(signature!==driverOpenOrdersLastSignature&&Date.now()>=driverScrollPauseUntil){
   renderOrders(root,orders,'open');
   driverOpenOrdersLastSignature=signature;
  }
  const count=document.getElementById('openOrderCount');
  if(count)count.textContent=String(data.availabilityStatus==='BUSY'?(data.openOrderCount||0):orders.length);
  const status=document.querySelector('.driver-availability-bar small');
  if(status&&data.message)status.textContent=data.message;
 }catch(error){
  const status=document.querySelector('.driver-availability-bar small');
  if(status)status.textContent='Պատվերների ցանկի թարմացումը ժամանակավորապես անհասանելի է։ Կրկին փորձ է արվում։';
 }finally{driverOpenOrdersPollInFlight=false}
}
function notifyDriverOfNewOrders(orders){if(!orders.length)return;const toast=document.getElementById('driverNewOrderAlert')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'driverNewOrderAlert'}));toast.className='driver-new-order-alert';toast.innerHTML='<strong>ՆՈՐ ՊԱՏՎԵՐ</strong><span>'+(orders.length===1?'Ձեզ հասանելի է նոր պատվեր։':orders.length+' նոր պատվեր հասանելի է։')+'</span><small>Բացեք պատվերների բաժինը՝ մանրամասները տեսնելու համար</small>';toast.classList.add('visible');clearTimeout(driverAlertToastTimer);driverAlertToastTimer=setTimeout(()=>toast.classList.remove('visible'),15000);if(driverAlertSoundTimer)clearInterval(driverAlertSoundTimer);playSoftDriverOrderChime();let elapsed=0;driverAlertSoundTimer=setInterval(()=>{elapsed+=1000;if(elapsed>=15000){clearInterval(driverAlertSoundTimer);driverAlertSoundTimer=null;return}playSoftDriverOrderChime()},1000)}
function vehicleInspectionMarkup(order,mode){
 const id=esc(order.id);
 return '<form class="vehicle-inspection-form vehicle-handover-simple driver-two-photo-check" data-vehicle-inspection="'+id+'" data-inspection-mode="HANDOVER" data-sequential-camera><h4>ՖՈՏՈՍՏՈՒԳՈՒՄ</h4><div class="inspection-photo-grid camera-capture-grid"><div class="camera-capture-tile" data-camera-field="vehicleCondition"><strong>Մեքենայի ԱՌՋԵՎԻ ՆԿԱՐԸ</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Մեքենայի առջևի լուսանկար" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>+</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ</button></div></div><div class="camera-capture-tile" data-camera-field="passportFront"><strong>ՏԵԽՆԻԿԱԿԱՆ ԱՆՁՆԱԳՐԻ ԱՌՋԵՎԻ ՆԿԱՐԸ</strong><p class="camera-capture-status">Լուսանկարը դեռ արված չէ</p><video class="camera-capture-video" playsinline autoplay muted hidden></video><img class="camera-capture-preview" alt="Տեխնիկական անձնագրի առջևի լուսանկար" hidden><div class="camera-capture-actions"><button type="button" class="action secondary" data-camera-start>+</button><button type="button" class="action" data-camera-take hidden>ՆԿԱՐԵԼ</button><button type="button" class="action secondary" data-camera-retake hidden>ԿՐԿԻՆ</button></div></div></div><label class="driver-clean-confirm"><input type="checkbox" name="inspectionClean" required> Հաստատում եմ՝ մեքենան զննված է, տեսանելի վնասվածքներ չկան։</label><button type="submit" class="action vehicle-inspection-submit driver-wide-action">ՈՒՂԱՐԿԵԼ</button><p class="message" data-inspection-message role="status"></p></form>';
}

/* Exact four-screen premium driver order presentation. */
(function(){
 if(document.getElementById('stap-driver-reference-design'))return;
 const style=document.createElement('style');style.id='stap-driver-reference-design';
 style.textContent=`
 .driver-reference-screen{position:relative;display:grid;gap:14px;min-width:0;overflow:hidden;padding:14px 13px 16px!important;border:1px solid rgba(229,194,119,.45)!important;border-radius:23px!important;background:radial-gradient(ellipse at 50% 16%,rgba(216,177,94,.11),transparent 40%),linear-gradient(160deg,#141414,#070707 76%)!important;box-shadow:0 15px 36px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.06)!important;color:#f4f0e8}
 .driver-reference-brand{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 4px 10px;border-bottom:1px solid rgba(222,188,111,.22)}
 .driver-reference-logo{display:grid;justify-items:center;gap:0;min-width:0;flex:1;color:#e8c777;font-size:19px;font-weight:800;letter-spacing:.03em;line-height:1}
 .driver-reference-logo svg{width:128px;height:25px;display:block}
 .driver-reference-online{font-size:11px;color:#eee;white-space:nowrap}.driver-reference-online i{display:inline-block;width:9px;height:9px;margin-right:5px;border-radius:50%;background:#39df70;box-shadow:0 0 9px #39df70}
 .driver-reference-progress{display:grid;grid-template-columns:repeat(4,1fr);align-items:center;gap:0;padding:0 8px 4px}
 .driver-reference-progress span{position:relative;display:grid;place-items:center;width:22px;height:22px;margin:auto;border:2px solid #666;border-radius:50%;background:#111;color:#999;font-size:10px;font-weight:900}
 .driver-reference-progress span:before{content:'';position:absolute;z-index:0;right:100%;top:8px;width:calc(100% + 10px);height:2px;background:#555}
 .driver-reference-progress span:first-child:before{display:none}
 .driver-reference-progress span.done,.driver-reference-progress span.current{border-color:#e9c979;color:#f3d78f;box-shadow:0 0 10px rgba(229,194,119,.45)}
 .driver-reference-progress span.done:before,.driver-reference-progress span.current:before{background:#dfbd70}
 .driver-reference-heading{margin:0;text-align:center;color:#e8c77a;font-size:20px;line-height:1.25;font-weight:900;letter-spacing:.035em}
 .driver-reference-check{display:grid;place-items:center;width:82px;height:82px;margin:2px auto 0;border:4px solid #e8c777;border-radius:50%;color:#f4d991;font-size:48px;line-height:1;box-shadow:0 0 24px rgba(228,190,102,.34),inset 0 0 15px rgba(228,190,102,.1)}
 .driver-reference-facts{display:grid;gap:12px;padding:14px 15px;border:1px solid rgba(255,255,255,.12);border-radius:17px;background:linear-gradient(145deg,rgba(255,255,255,.065),rgba(255,255,255,.018))}
 .driver-reference-fact{display:flex;align-items:center;gap:12px;min-width:0;font-size:15px;line-height:1.35}
 .driver-reference-fact i{flex:0 0 22px;color:#e9c879;font-style:normal;font-size:21px;text-align:center}
 .driver-reference-fact strong{font-weight:600;overflow-wrap:anywhere}
 .driver-reference-separator{height:1px;background:rgba(221,185,103,.35)}
 .driver-reference-map{position:relative;min-height:185px;overflow:hidden;border:1px solid rgba(255,255,255,.22);border-radius:17px;background:linear-gradient(25deg,#252a2c,#343b3d 48%,#222729)}
 .driver-reference-map svg{position:absolute;inset:0;width:100%;height:100%}
 .driver-reference-map-pill{position:absolute;right:10px;bottom:10px;padding:7px 12px;border:1px solid rgba(255,255,255,.22);border-radius:22px;background:rgba(8,8,8,.88);color:#fff;font-size:13px}
 .driver-reference-address{display:flex;align-items:flex-start;gap:12px;padding:0 10px;color:#f2eee5;font-size:14px;line-height:1.4}
 .driver-reference-address i{font-style:normal;color:#edcc7d;font-size:25px}
 .driver-reference-car{display:flex;align-items:center;gap:10px;font-size:14px}
 .driver-reference-car i{font-style:normal;font-size:24px;color:#e8c777}
 .driver-reference-action{width:100%;min-height:54px;margin:0!important;padding:11px 15px!important;border:1px solid #f5dfaa!important;border-radius:16px!important;background:linear-gradient(110deg,#f4d88f,#c99c47)!important;color:#17130a!important;font-size:15px!important;font-weight:950!important;letter-spacing:.025em;box-shadow:0 7px 20px rgba(201,155,67,.2)!important}
 .driver-reference-action:disabled{opacity:.48;filter:grayscale(.4)}
 .driver-reference-action:after{content:'›';float:right;font-size:27px;line-height:18px}
 .driver-reference-screen .driver-photo-step{padding:10px;border:1px solid rgba(225,192,117,.25);border-radius:13px;background:rgba(255,255,255,.025)}
 .driver-reference-screen .driver-photo-step h4{color:#e8c777}
 .driver-reference-screen .driver-photo-step .camera-capture-actions button{min-height:38px}
 .driver-reference-screen .driver-simple-navigation{display:none}
 .driver-reference-screen .driver-phase-progress,.driver-reference-screen .driver-phase-progress-step{display:none}
 @media(max-width:420px){.driver-reference-screen{padding:12px 11px 13px!important;gap:12px}.driver-reference-heading{font-size:18px}.driver-reference-map{min-height:170px}.driver-reference-fact{font-size:14px}.driver-reference-action{min-height:51px;font-size:14px!important}}
 `;
 document.head.appendChild(style);
})();
function driverReferenceProgress(stage){
 return '<div class="driver-reference-progress" aria-label="Պատվերի առաջընթաց">'+[0,1,2,3].map(i=>'<span class="'+(i<stage?'done':i===stage?'current':'')+'">'+(i<stage?'✓':'')+'</span>').join('')+'</div>';
}
function driverReferenceBrand(){
 return '<div class="driver-reference-brand"><div class="driver-reference-logo"><svg viewBox="0 0 150 30" aria-hidden="true"><path d="M8 22 Q74 -8 142 22 M23 21 Q74 3 127 21" fill="none" stroke="#e8c777" stroke-width="2.2" stroke-linecap="round"/></svg>STAP DRIVER</div><span class="driver-reference-online"><i></i>Online</span></div>';
}
function driverReferenceMap(destination,eta,phase){
 const isDestination=phase===4;
 return '<div class="driver-reference-map"><svg viewBox="0 0 360 185" preserveAspectRatio="none" aria-hidden="true"><g stroke="#596064" stroke-width="7" opacity=".55" fill="none"><path d="M-20 35 L380 18 M-20 75 L380 58 M-20 120 L380 104 M-20 160 L380 145 M40 -20 L60 205 M120 -20 L145 205 M220 -20 L235 205 M305 -20 L320 205"/><path d="M-10 175 L370 0" stroke-width="11"/></g><path d="M45 140 C90 133 105 55 162 72 S240 118 310 40" fill="none" stroke="#e8bf68" stroke-width="4" stroke-linecap="round"/><path d="M45 140 C90 133 105 55 162 72 S240 118 310 40" fill="none" stroke="#fff0bc" stroke-width="1.3" opacity=".8"/><g transform="translate(45 140)"><circle r="18" fill="#eac46e" opacity=".16"/><rect x="-9" y="-17" width="18" height="34" rx="6" fill="#090909" stroke="#e6bd62" stroke-width="2"/><rect x="-6" y="-11" width="12" height="10" rx="3" fill="#5e6a6c"/></g><g transform="translate(310 40)"><path d="M0 -20 C-13 -20 -17 -7 -13 2 L0 22 L13 2 C17 -7 13 -20 0 -20Z" fill="#f0d17d"/><circle cy="-7" r="5" fill="#17130a"/></g></svg><span class="driver-reference-map-pill">'+(eta?'~'+eta+' րոպե':'Երթուղի')+'</span></div>';
}
function driverReferenceFinishArt(){
 return '<div class="driver-reference-finish-art" aria-hidden="true"><svg viewBox="0 0 360 145" preserveAspectRatio="xMidYMid meet"><defs><filter id="stapCarGlow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path d="M20 103 C78 103 83 68 132 78 S203 120 251 80 S300 58 327 48" fill="none" stroke="#e9c36f" stroke-width="4" stroke-linecap="round" filter="url(#stapCarGlow)"/><path d="M20 103 C78 103 83 68 132 78 S203 120 251 80 S300 58 327 48" fill="none" stroke="#fff0bf" stroke-width="1.2" opacity=".8"/><g transform="translate(70 86)" filter="url(#stapCarGlow)"><path d="M-30 8 L-25 -6 Q-22 -13 -12 -15 L8 -15 Q16 -14 23 -5 L30 3 L32 13 L-33 13Z" fill="#17191a" stroke="#e7c16b" stroke-width="2"/><path d="M-15 -13 L-8 -24 L9 -24 L20 -12Z" fill="#303638" stroke="#e7c16b" stroke-width="1.5"/><circle cx="-19" cy="13" r="6" fill="#080808" stroke="#dcb45e" stroke-width="2"/><circle cx="20" cy="13" r="6" fill="#080808" stroke="#dcb45e" stroke-width="2"/></g><g transform="translate(326 47)"><path d="M0 0 V-34 M0 -34 H23 V-7 H0" stroke="#f4f4f4" stroke-width="3" fill="none"/><path d="M0 -34 H11 V-21 H0 M11 -21 H23 V-7 H11" fill="#f4f4f4"/><path d="M0 -34 H11 V-21 H0 M11 -21 H23 V-7 H11" fill="#111" opacity=".9"/><path d="M0 0 L-6 11 H6Z" fill="#e9c36f"/></g></svg></div>';
}
function driverReferencePhase(o,stage){
 const id=esc(o.id),name=esc(o.customer?.name||'Պատվիրատու'),phone=o.phonePrimary||o.customer?.phone||'',pickup=esc(o.pickupAddress||o.pickupDistrict||'Նշված չէ'),destination=esc(o.destinationAddress||o.destinationDistrict||'Նշված չէ'),vehicle=esc([currentUser?.vehicleMake,currentUser?.vehicleModel,currentUser?.vehiclePlate].filter(Boolean).join(' · ')||'Մեքենայի տվյալները լրացված չեն');
 const header=driverReferenceBrand()+driverReferenceProgress(stage-1);
 const phoneRow=phone?'<a href="tel:'+esc(phone)+'">'+esc(phone)+'</a>':'Հեռախոսը հասանելի չէ';
 if(stage===1)return '<article class="order driver-order-card driver-phase-card driver-reference-screen driver-reference-stage-1" data-order-id="'+id+'">'+header+'<div class="driver-reference-check">✓</div><h2 class="driver-reference-heading">ՊԱՏՎԵՐՆ ԸՆԴՈՒՆՎԱԾ Է</h2><div class="driver-reference-facts"><div class="driver-reference-fact"><i>♟</i><strong>'+name+'</strong></div><div class="driver-reference-fact"><i>☎</i><strong>'+phoneRow+'</strong></div><div class="driver-reference-separator"></div><div class="driver-reference-fact"><i>📍</i><strong>'+pickup+'</strong></div></div><button type="button" class="action driver-reference-action" data-depart="'+id+'">ՍԿՍԵԼ ՃԱՆԱՊԱՐՀԸ</button></article>';
 if(stage===2)return '<article class="order driver-order-card driver-phase-card driver-reference-screen driver-reference-stage-2" data-order-id="'+id+'">'+header+'<h2 class="driver-reference-heading">ՃԱՆԱՊԱՐՀԻՆ ԵՄ</h2>'+driverReferenceMap(pickup,o.arrivalEstimateMinutes,2)+'<div class="driver-reference-address"><i>📍</i><strong>Հաճախորդի հասցե<br>'+pickup+'</strong></div><a class="driver-reference-navigation" href="https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(o.pickupAddress||pickup)+'&travelmode=driving" data-stap-google-navigation="'+pickup+'" target="_blank" rel="noopener">ԲԱՑԵԼ ՆԱՎԻԳԱՑԻԱՆ ↗</a><button type="button" class="action driver-reference-action" data-arrive="'+id+'">ՀԱՍԱ ՀԱՍՑԵ</button></article>';
 if(stage===3)return '<article class="order driver-order-card driver-phase-card driver-reference-screen driver-reference-stage-3" data-order-id="'+id+'">'+header+'<h2 class="driver-reference-heading">ՀԱՍԵԼ ԵՄ</h2><div class="driver-reference-pin-art" aria-hidden="true"><svg viewBox="0 0 180 150"><ellipse cx="90" cy="119" rx="64" ry="13" fill="none" stroke="#b99040" stroke-width="1.5" opacity=".45"/><ellipse cx="90" cy="119" rx="43" ry="8" fill="none" stroke="#e5c06e" stroke-width="1.5" opacity=".65"/><path d="M90 15 C62 15 45 37 45 62 C45 91 90 128 90 128 S135 91 135 62 C135 37 118 15 90 15Z" fill="#edce80" filter="drop-shadow(0 0 12px rgba(230,190,99,.45))"/><circle cx="90" cy="61" r="15" fill="#19150d"/></svg></div><div class="driver-reference-facts driver-reference-arrival-facts"><div class="driver-reference-fact"><i>♟</i><strong>'+name+'</strong></div><div class="driver-reference-fact"><i>☎</i><strong>'+phoneRow+'</strong></div><div class="driver-reference-fact"><i>🚘</i><strong>'+vehicle+'</strong></div></div>'+(o.vehicleInspectionPassed?'<div class="driver-inspection-confirmed">✓ ՄԵՔԵՆԱՆ ՍՏՈՒԳՎԱԾ Է</div>':'<details class="driver-reference-inspection"><summary>ՄԵՔԵՆԱՅԻ ԶՆՆՈՒՄ ԵՎ ԼՈՒՍԱՆԿԱՐՆԵՐ</summary>'+vehicleInspectionMarkup(o,'HANDOVER')+'</details>')+'<button type="button" class="action driver-reference-action" data-start="'+id+'" '+(o.vehicleInspectionPassed?'':'disabled')+'>ՍԿՍԵԼ ՈՒՂԵՎՈՐՈՒԹՅՈՒՆԸ</button></article>';
 return '<article class="order driver-order-card driver-phase-card driver-reference-screen driver-reference-stage-4" data-order-id="'+id+'">'+header+'<h2 class="driver-reference-heading">ՊԱՏՎԵՐԸ ԸՆԹԱՑՔՈՒՄ Է</h2>'+driverReferenceFinishArt()+'<div class="driver-reference-address"><i>⚑</i><strong>ՆՊԱՏԱԿԱԿԵՏ<br>'+destination+'</strong></div><button type="button" class="action driver-reference-action" data-finish="'+id+'">ԱՎԱՐՏԵԼ ՊԱՏՎԵՐԸ</button></article>';
}

function enhanceDriverPhaseCards(root,kind){
 if(kind!=='mine'||currentUser?.role!=='DRIVER')return;
 const phaseParent=root.closest('.driver-compact-section');if(phaseParent)phaseParent.classList.toggle('driver-reference-active',Boolean(root.querySelector('.driver-reference-screen')));
 const styleId='stap-driver-premium-phase-style';
 if(!document.getElementById(styleId)){
  const style=document.createElement('style');style.id=styleId;
  style.textContent=`
   .driver-phase-card{position:relative;overflow:hidden;border:1px solid rgba(213,174,96,.38)!important;border-radius:20px!important;background:radial-gradient(ellipse at 50% -25%,rgba(213,174,96,.15),transparent 58%),linear-gradient(155deg,#171717 0%,#090909 72%)!important;box-shadow:0 12px 34px rgba(0,0,0,.34),inset 0 1px rgba(255,255,255,.045)!important;padding:16px!important}
   .driver-phase-card>header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:12px!important;border-bottom:1px solid rgba(213,174,96,.2)!important}
   .driver-phase-card>header strong{color:#f1d28a!important;font-size:13px;letter-spacing:.06em}
   .driver-phase-card>header span{color:#e4c477!important;font-size:11px;font-weight:850}
   .driver-phase-progress{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:12px 0 16px}
   .driver-phase-progress-step{display:grid;gap:6px;min-width:0;text-align:center}
   .driver-phase-progress-line{height:4px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}
   .driver-phase-progress-line>i{display:block;height:100%;border-radius:99px;background:#d8b565;box-shadow:0 0 10px rgba(216,181,101,.45)}
   .driver-phase-progress-step small{font-size:9px;line-height:1.2;color:rgba(255,255,255,.58);white-space:normal}
   .driver-phase-progress-step.is-done small,.driver-phase-progress-step.is-current small{color:#e7ca85}
   .driver-phase-progress-step.is-current .driver-phase-progress-line{box-shadow:0 0 0 1px rgba(216,181,101,.32)}
   .driver-phase-card .driver-simple-address{margin:14px 0;padding:15px;border:1px solid rgba(213,174,96,.2);border-radius:15px;background:rgba(255,255,255,.035)}
   .driver-phase-card .driver-simple-address small{display:block;color:#c6a45d;font-size:10px;letter-spacing:.08em;margin-bottom:7px}
   .driver-phase-card .driver-simple-address strong{display:block;color:#fff;font-size:17px;line-height:1.4}
   .driver-phase-card .driver-phase-phone,.driver-phase-card .driver-simple-navigation{display:flex;align-items:center;justify-content:center;min-height:46px;margin:10px 0;padding:10px 12px;border:1px solid rgba(213,174,96,.26);border-radius:13px;background:rgba(255,255,255,.035);color:#f0d38e;font-weight:750;text-decoration:none}
   .driver-phase-card .driver-wide-action{width:100%;min-height:52px;margin-top:14px;border:1px solid #f1d28a!important;border-radius:14px!important;background:linear-gradient(135deg,#f4d990,#c99b43)!important;color:#17130a!important;font-size:14px!important;font-weight:900!important;letter-spacing:.035em;box-shadow:0 7px 20px rgba(201,155,67,.2)}
   .driver-phase-card .driver-photo-step{margin-top:12px;padding:13px;border:1px solid rgba(213,174,96,.2);border-radius:15px;background:rgba(255,255,255,.025)}
   .driver-phase-card .driver-photo-step h4{color:#e8c979}
   .driver-phase-card .driver-inspection-confirmed{margin:14px 0;padding:13px;border:1px solid rgba(78,190,123,.4);border-radius:12px;color:#83dfa8;background:rgba(35,120,70,.12);font-weight:800;text-align:center}
   @media(max-width:420px){.driver-phase-card{padding:13px!important}.driver-phase-progress-step small{font-size:8px}.driver-phase-card .driver-simple-address strong{font-size:15px}}
  `;
  document.head.appendChild(style);
 }
 const stages=[{match:'ԸՆԴՈՒՆՎԱԾ',index:0},{match:'ՏԵՂՈՒՄ ԵՄ',index:1},{match:'ԸՆԹԱՑՔԻ ՄԵՋ',index:2},{match:'ԱՎԱՐՏՎԱԾ',index:3}];
 const labels=['Ճանապարհ','Զննում','Ուղևորություն','Ավարտ'];
 root.querySelectorAll('.driver-phase-card').forEach(card=>{
  if(card.dataset.premiumPhaseReady==='true')return;
  const header=card.querySelector(':scope > header');if(!header)return;
  const heading=(header.textContent||'').toLocaleUpperCase('hy-AM');
  const stage=stages.find(item=>heading.includes(item.match));if(!stage)return;
  const progress=document.createElement('div');progress.className='driver-phase-progress';progress.setAttribute('role','img');progress.setAttribute('aria-label','Պատվերի քայլ '+(stage.index+1)+'՝ '+labels[stage.index]);
  labels.forEach((label,index)=>{
   const item=document.createElement('div');item.className='driver-phase-progress-step'+(index<stage.index?' is-done':'')+(index===stage.index?' is-current':'');
   const line=document.createElement('span');line.className='driver-phase-progress-line';
   const fill=document.createElement('i');fill.style.width=index<=stage.index?'100%':'0%';line.appendChild(fill);
   const caption=document.createElement('small');caption.textContent=label;item.append(line,caption);progress.appendChild(item);
  });
  header.after(progress);
  const action=card.querySelector('[data-arrive],[data-start],[data-finish],.vehicle-inspection-submit');
  if(action){action.classList.add('driver-wide-action');action.dataset.autoAdvance='true';}
  card.dataset.driverStage=String(stage.index+1);card.dataset.premiumPhaseReady='true';
 });
}
function renderOrders(root,orders,kind){
 if(!root)return;
 if(kind==='mine'&&root.querySelector('[data-vehicle-inspection][data-dirty="true"],[data-completion-feedback][data-dirty="true"],[data-customer-rating][data-dirty="true"]'))return;
 const expandedOpenOrderIds=kind==='open'?new Set([...root.querySelectorAll('.driver-pending-card[data-order-id] .driver-pending-details:not([hidden])')].map(node=>node.closest('.driver-pending-card')?.dataset.orderId).filter(Boolean)):new Set();
 if(!orders?.length){if(kind==='mine'&&root.id==='driverAcceptedOrders'){root.innerHTML='';return}if(kind==='mine'&&root.id==='driverReadyOrder'){root.innerHTML='<div class="driver-active-empty"><span class="driver-active-empty-dot"></span><strong>ԱԿՏԻՎ ՊԱՏՎԵՐՆԵՐԸ ԿԼԻՆԵՆ ԱՅՍՏԵՂ</strong></div>';return}root.innerHTML='<div class="driver-orders-empty"><span>🚘</span><strong>'+(kind==='open'?'Նոր ամրագրումներ այս պահին չկան':'Պատվերների պատմությունը դեռ դատարկ է')+'</strong><small>Նոր պատվերների դեպքում այստեղ կտեսնեք բոլոր մանրամասները։</small></div>';return}
 const statusInfo={OPEN:['🟢','Սպասում է վարորդին','order-status-open'],ACCEPTED:['🔵','Ընդունված է','order-status-accepted'],EN_ROUTE:['🚘','Ճանապարհին է','order-status-accepted'],ARRIVED:['📍','Տեղում է · սպասում է զննմանը','order-status-arrived'],IN_PROGRESS:['🟠','Ուղևորությունը ընթացքի մեջ է','order-status-progress'],COMPLETED:['✅','Ավարտված է','order-status-completed'],CANCELLED:['⚪','Չեղարկված է','order-status-skipped'],SKIPPED:['⚪','Մերժված է','order-status-skipped']};
 const feedbackTags=['Հրաշալի պատվիրատու','Կոնֆլիկտային իրավիճակ','Մեքենան չէր համապատասխանում','Ուղևորների քանակը չէր համապատասխանում','Սխալ հասցե','Երկար սպասեցում','Անվտանգության խնդիր','Այլ'];
 const driverRatingReasons={3:['Ուղևորը փոքր-ինչ ուշացավ','Հաղորդակցությունը բավարար չէր','Հասցեի կամ մանրամասների փոքր անհամապատասխանություն','Այլ նկատառում'],2:['Ուղևորը զգալի ուշացավ','Անհարգալից կամ կոպիտ վերաբերմունք','Անվտանգության կանոնների խախտում','Պատվերի պայմանների էական անհամապատասխանություն','Այլ խնդիր'],1:['Սպառնալիք կամ ագրեսիվ վարք','Վտանգավոր կամ անօրինական պահանջ','Ֆիզիկական/բանավոր բռնություն','Լուրջ անվտանգության խախտում','Այլ լուրջ միջադեպ']};
 const customerRatingReasons={3:['Վարորդը փոքր-ինչ ուշացավ','Մեքենայի մաքրության կամ հարմարավետության խնդիր','Երթուղու փոքր շեղում','Հաղորդակցությունը բավարար չէր','Այլ նկատառում'],2:['Վարորդը զգալի ուշացավ','Անհարգալից վերաբերմունք','Մեքենայի տեխնիկական կամ մաքրության խնդիր','Առանց համաձայնության երթուղու փոփոխություն','Անվտանգ վարելու կանոնների խախտում','Այլ խնդիր'],1:['Վտանգավոր վարում կամ վթարային իրավիճակ','Ագրեսիվ կամ սպառնալից վարք','Գիտակցված կանոնների խախտում','Մեքենան ակնհայտորեն անապահով էր','Այլ լուրջ միջադեպ']};
 const ratingReasonFields=sets=>'<div class="rating-reason-block" data-rating-reasons hidden><strong>Նշեք գնահատականի պատճառը (պարտադիր)</strong>'+[3,2,1].map(score=>'<div class="rating-reason-options" data-score-reasons="'+score+'" hidden>'+sets[score].map(tag=>'<label><input type="checkbox" name="reasonTags" value="'+esc(tag)+'"><span>'+esc(tag)+'</span></label>').join('')+'</div>').join('')+'</div>';
 root.innerHTML=orders.map((o,index)=>{
  let status=statusInfo[o.status]||['📌',esc(o.status),''];if(o.serviceId==='premium-delivery')status=({OPEN:['📦','Առաքման պատվեր','order-status-open'],ACCEPTED:['📦','Առաքանին ստուգման է սպասում','order-status-accepted'],ARRIVED:['✓','Առաքանին ընդունված է','order-status-arrived'],IN_PROGRESS:['🚚','Առաքանին ճանապարհին է','order-status-progress'],COMPLETED:['✅','Առաքանին հանձնված է','order-status-completed']})[o.status]||status;
  let actions='',balanceHint='';
  if(kind==='open'){const personalLimit=Number(currentUser?.driverNegativeBalanceLimitAmd||0),commission=Math.round(Math.max(0,Number(o.fareAmd||0)-Number(o.urgentExtraChargeAmd||0))*0.25),balanceAfter=currentUser&&Number(currentUser.balanceAmd||0)-commission;balanceHint=personalLimit>0&&balanceAfter<0?'<div class="driver-accept-balance-hint"><button type="button" class="driver-accept-balance-close" data-close-balance-hint aria-label="Փակել ծանուցումը">✕</button><strong>⚠ ՀԱՇՎԵԿՇԻՌԸ ԲԱՎԱՐԱՐ ՉԷ</strong><span>Պատվերի միջնորդավճարը կգանձվի՝ հաշվի առնելով ձեր անհատական բացասական լիմիտը։</span></div>':'';actions='';}
  if(kind==='mine'&&currentUser.role==='DRIVER'&&o.status==='ACCEPTED')actions=(o.serviceId==='premium-delivery'?'<section class="delivery-stage"><strong>Ստուգեք՝ առաքանին համապատասխանում է</strong><label><input type="checkbox" data-delivery-package-check="'+o.id+'">Ստուգեցի՝ համապատասխանում է</label><button class="action" data-delivery-accept="'+o.id+'" disabled>📦 ԸՆԴՈՒՆԵՑԻ ԱՌԱՔԱՆԻՆ</button></section>':('<section class="driver-arrival-estimate"><strong>⏱ Որքա՞ն ժամանակում կհասնեք պատվիրատուին</strong><div class="driver-arrival-estimate-buttons">'+[10,20,30,40,50,60].map(minutes=>'<button type="button" class="action '+(Number(o.arrivalEstimateMinutes)===minutes?'active':'')+'" data-driver-eta="'+o.id+'" data-minutes="'+minutes+'">'+minutes+' րոպե</button>').join('')+'</div>'+(o.arrivalEstimateStatus==='COUNTER_REQUESTED'?'<p class="eta-counter-note">Պատվիրատուն խնդրել է ավելի երկար ժամանակ՝ '+(o.customerRequestedEtaMinutes||'')+' րոպե։ Նշեք նոր առաջարկը։':'')+(o.arrivalEstimateStatus==='PENDING'?'<small>Առաջարկն ուղարկված է․ սպասվում է պատվիրատուի պատասխանը։</small>':'')+(o.arrivalEstimateStatus==='CONFIRMED'?'<small>✓ Պատվիրատուն հաստատել է '+o.arrivalEstimateMinutes+' րոպեն։</small>':'')+'</section><button type="button" class="action driver-arrive-btn" data-arrive="'+o.id+'">📍 ՏԵՂՈՒՄ ԵՄ</button>'+(o.scheduleType==='NOW'?'<button class="action secondary driver-skip-btn" data-driver-cancel="'+o.id+'">✖ Ընդունելուց հետո չեղարկել</button>':'<small class="driver-stage-hint">Նախնական պատվերը չեղարկելու իրավասություն ունի միայն ադմինը։</small>')));
  if(kind==='mine'&&currentUser.role==='DRIVER'&&o.status==='ARRIVED')actions=(o.serviceId==='premium-delivery'?'<section class="delivery-stage"><strong>Առաքանին ընդունված է</strong><button class="action" data-start="'+o.id+'">🚚 ՇԱՐԺՎԵՑԻ</button></section>':((o.vehicleInspectionPassed?'<div class="driver-order-actions"><button type="button" class="action" data-driver-inspection="'+o.id+'">📷 ԴԻՏԵԼ ԶՆՆՄԱՆ ԼՈՒՍԱՆԿԱՐՆԵՐԸ</button><button class="action driver-start-btn" data-start="'+o.id+'">🚦 ՍԿՍԵԼ ՈՒՂԵՎՈՐՈՒԹՅՈՒՆԸ</button></div>':'<section class="driver-inspection-stage"><div class="driver-stage-step"><strong>ՀԱՋՈՐԴ ՔԱՅԼԸ · ԶՆՆՈՒՄ / ԼՈՒՍԱՆԿԱՐՆԵՐ</strong><span>Լրացրեք մեքենայի արտաքին զննումը և կցեք տեխնիկական անձնագրի լուսանկարները։</span></div>'+vehicleInspectionMarkup(o,'HANDOVER')+'</section>')+(o.scheduleType==='NOW'?'<button class="action secondary driver-skip-btn" data-driver-cancel="'+o.id+'">✖ Չեղարկել պատվերը</button>':'')));
  if(kind==='mine'&&currentUser.role==='DRIVER'&&o.status==='IN_PROGRESS')actions='<button type="button" class="action" data-driver-inspection="'+o.id+'">📷 ԴԻՏԵԼ ԶՆՆՄԱՆ ԼՈՒՍԱՆԿԱՐՆԵՐԸ</button><div class="driver-inspection-confirmed">✓ Մեքենայի զննման լուսանկարները պահպանված են</div><form class="driver-feedback-form" data-completion-feedback="'+o.id+'"><h4>🏁 Ավարտել ուղևորությունը</h4><p class="rating-prompt-copy">Գնահատեք պատվիրատուին՝ ընտրելով աստղերը։</p><div class="customer-star-picker driver-star-picker" role="radiogroup" aria-label="Պատվիրատուի գնահատական"><label><input type="radio" name="score" value="5" checked><span aria-label="5 աստղ">★</span></label><label><input type="radio" name="score" value="4" ><span aria-label="4 աստղ">★</span></label><label><input type="radio" name="score" value="3" ><span aria-label="3 աստղ">★</span></label><label><input type="radio" name="score" value="2" ><span aria-label="2 աստղ">★</span></label><label><input type="radio" name="score" value="1" ><span aria-label="1 աստղ">★</span></label></div>'+ratingReasonFields(driverRatingReasons)+'<span class="driver-feedback-label">Լրացուցիչ նշումներ (ըստ ցանկության)</span><div class="driver-feedback-tags">'+feedbackTags.map(tag=>'<label><input type="checkbox" name="tags" value="'+esc(tag)+'"><span>'+esc(tag)+'</span></label>').join('')+'</div><label>Մեկնաբանություն<textarea name="comment" rows="2" maxlength="500" placeholder="Լրացուցիչ մանրամասներ՝ ըստ ցանկության"></textarea></label><button class="action driver-complete-btn" type="submit">🏁 ԱՎԱՐՏԵԼ ԵՎ ՊԱՀՊԱՆԵԼ ԳՆԱՀԱՏԱԿԱՆԸ</button></form>';
  if((kind==='mine'||kind==='customer-current')&&currentUser.role==='CUSTOMER'&&['OPEN','ACCEPTED','EN_ROUTE','ARRIVED','IN_PROGRESS'].includes(o.status))actions=(o.status==='ACCEPTED'&&o.arrivalEstimateMinutes?'<section class="customer-arrival-estimate '+(o.arrivalEstimateStatus==='CONFIRMED'?'confirmed':'')+'"><strong>🚘 Վարորդի ժամանման առաջարկը</strong><b>'+o.arrivalEstimateMinutes+' րոպե</b>'+(o.arrivalEstimateStatus==='PENDING'?'<span>Հաստատեք, մերժեք կամ առաջարկեք ավելի երկար ժամանակ։</span><div class="customer-arrival-response"><button type="button" class="action" data-customer-eta-response="'+o.id+'" data-decision="ACCEPTED">✓ Հաստատել</button><button type="button" class="action secondary" data-customer-eta-response="'+o.id+'" data-decision="REJECTED">✕ Մերժել</button><label>Ավելի երկար ժամանակ է պետք<select data-customer-eta-minutes="'+o.id+'">'+[20,30,40,50,60].map(m=>'<option value="'+m+'" '+(m===Number(o.arrivalEstimateMinutes)?'selected':'')+'>'+m+' րոպե</option>').join('')+'</select></label><button type="button" class="action" data-customer-eta-response="'+o.id+'" data-decision="REQUEST_LONGER">Առաջարկել ժամանակը</button></div>':o.arrivalEstimateStatus==='CONFIRMED'?'<span>✓ Ժամանումը հաստատված է։</span>':o.arrivalEstimateStatus==='REJECTED'?'<span>Առաջարկը մերժվել է․ սպասվում է նոր առաջարկ։</span>':'')+'</section>':'')+(o.scheduleType==='NOW'?'<button class="action secondary" data-cancel="'+o.id+'">Չեղարկել պատվերը</button>':'<div class="driver-contact-locked"><strong>Նախնական պատվերի չեղարկում</strong><span>Այս պատվերը կարող է չեղարկել միայն ադմինը։</span></div>');
  if((kind==='mine'||kind==='customer-current')&&currentUser.role==='CUSTOMER'&&o.status==='COMPLETED'&&o.driver&&!o.ratings?.length)actions='<section class="customer-rating-prompt"><div class="customer-rating-fare"><span>Պատվերի արժեքը</span><strong>'+money(o.fareAmd)+'</strong></div><form class="driver-feedback-form customer-driver-rating-form" data-customer-rating="'+o.id+'"><h4>⭐ Գնահատեք վարորդին</h4><p>Ընտրեք 1-ից 5 աստղ, ապա նշեք գնահատականի պատճառները։</p><div class="customer-star-picker" role="radiogroup" aria-label="Վարորդի գնահատական">'+[5,4,3,2,1].map(n=>'<label><input type="radio" name="score" value="'+n+'" '+(n===5?'checked':'')+'><span aria-label="'+n+' աստղ">★</span></label>').join('')+'</div>'+ratingReasonFields(customerRatingReasons)+'<label>Մեկնաբանություն<textarea name="comment" rows="2" maxlength="500" placeholder="Լրացուցիչ մանրամասներ՝ ըստ ցանկության"></textarea></label><button class="action" type="submit">ՈՒՂԱՐԿԵԼ ԳՆԱՀԱՏԱԿԱՆԸ</button></form></section>';
  else if((kind==='mine'||kind==='customer-current')&&currentUser.role==='CUSTOMER'&&o.status==='COMPLETED'&&o.ratings?.length)actions='<div class="rating-submitted-note">✓ Ձեր գնահատականը՝ '+o.ratings[0].score+'/5 · Պահպանված է։ Պատվերը տեղափոխվել է պատմություն։</div>';
  const when=o.createdAt?new Date(o.createdAt).toLocaleString('hy-AM'):'—';
  const customerPhone=o.phonePrimary||o.customer?.phone||'';const repeatOrderInfo=o.customerOrderNumber?'<div class="driver-customer-order-count">'+(o.customerOrderNumber===1?'🆕 Առաջին պատվեր':'🔁 Հաճախորդի պատվեր №'+o.customerOrderNumber)+' · Ընդամենը '+(o.customerOrderTotal||o.customerOrderNumber)+' պատվեր</div>':'';const contact='<div class="driver-order-fact"><span>👤 Ուղևոր</span><strong>'+esc(o.customer?.name||'Ադմինի պատվեր')+'</strong><span class="driver-customer-rating">★ '+Math.max(1,Math.min(5,Math.round(Number(o.customer?.rating)||5)))+'</span></div>'+(o.contactHidden?'<div class="driver-contact-locked"><strong>🔒 Կոնտակտային տվյալները փակ են</strong><span>'+(o.contactHiddenReason==='CLOSED_RETENTION_EXPIRED'?'Պատվերն ավարտվել կամ չեղարկվել է ավելի քան 6 ժամ առաջ։ Կոնտակտային տվյալներն այլևս հասանելի չեն։':o.contactRevealAt?'Հեռախոսն ու նշումները կբացվեն՝ '+new Date(o.contactRevealAt).toLocaleString('hy-AM'):'Հեռախոսը հասանելի կլինի պատվերն ընդունելուց հետո։')+'</span></div>':'<div class="driver-order-fact"><span>📞 Հեռախոս 1</span><strong>'+(customerPhone?'<a class="driver-order-phone-link" href="tel:'+esc(customerPhone)+'">'+esc(customerPhone)+'</a>':'—')+'</strong></div>'+(o.phoneSecondary?'<div class="driver-order-fact"><span>📞 Հեռախոս 2</span><strong><a class="driver-order-phone-link" href="tel:'+esc(o.phoneSecondary)+'">'+esc(o.phoneSecondary)+'</a></strong></div>':'') )+repeatOrderInfo+'<div class="driver-order-fact"><span>👥 Ուղևորներ</span><strong>'+(o.passengerCount||1)+'</strong></div>';
  const driverVerificationInfo=(kind==='mine'||kind==='customer-current')&&currentUser.role==='CUSTOMER'&&o.driver?'<div class="customer-driver-profile">'+(o.driver.profilePhoto?'<img src="'+o.driver.profilePhoto+'" alt="Լուսանկար" class="customer-driver-photo">':'<div class="customer-driver-photo customer-driver-photo-empty">👤</div>')+'<div class="customer-driver-profile-info"><strong>'+esc(o.driver.name||'Վարորդ')+(o.driver.isVerified?verifiedCheckMark():'')+'</strong><span>Տարիք՝ '+(o.driver.age??'—')+' տ. · Ստաժ՝ '+esc(o.driver.experienceLabel||'Նշված չէ')+'</span><span class="customer-driver-transmission">⚙ '+(o.driver.driverTransmission==='MANUAL'?'Մեխանիկական + ավտոմատ':'Ավտոմատ')+'</span><span class="customer-driver-rating"><span>★</span> '+Math.max(1,Math.min(5,Math.round(Number(o.driver.rating)||5)))+'</span>'+(o.driver.phone?'<span class="customer-driver-phone">📞 Վարորդի հեռախոս՝ <a href="tel:'+esc(o.driver.phone)+'">'+esc(o.driver.phone)+'</a></span>':o.contactHidden?'<span class="driver-contact-locked">🔒 Հեռախոսահամարի հասանելիության 6 ժամը լրացել է։</span>':'')+'</div></div>'+(o.driver.vehicle?'<div class="customer-driver-vehicle"><strong>🚘 ՎԱՐՈՐԴԻ ՄԵՔԵՆԱՆ</strong><span>'+esc([o.driver.vehicle.make,o.driver.vehicle.model,o.driver.vehicle.year].filter(Boolean).join(' '))+'</span><span>Գույն՝ '+esc(o.driver.vehicle.color||'Նշված չէ')+'</span><span>Համարանիշ՝ '+esc(o.driver.vehicle.plate||'—')+'</span>'+(o.driver.vehicle.verified?'<span class="customer-vehicle-verified">✓ Մեքենայի տվյալները հաստատված են</span>':'<span class="customer-vehicle-pending">Մեքենայի տվյալները ներկայացված են, սպասում են ադմինի հաստատմանը</span>')+(o.driver.vehicle.frontPhoto?'<figure class="customer-driver-car-front"><figcaption>Մեքենայի առջևի լուսանկար՝ հաստատված ստուգումից</figcaption><img src="'+o.driver.vehicle.frontPhoto+'" alt="Վարորդի մեքենայի առջևի լուսանկար" loading="lazy"></figure>':'')+'</div>':'') : '';
  const routeDistrictInfo='';
  const districtMap='';
  const liveRouteMap=(kind==='mine'&&currentUser.role==='DRIVER'&&['ACCEPTED','EN_ROUTE','ARRIVED','IN_PROGRESS'].includes(o.status))?'<section class="driver-live-route-map" aria-label="Երևանի երթուղու քարտեզ"><div class="driver-map-art"><span class="driver-map-city">ԵՐԵՎԱՆ · ROUTE</span><svg viewBox="0 0 360 150" role="img" aria-label="Մեկնարկից նպատակակետ երթուղու սխեմատիկ քարտեզ"><path class="map-road" d="M-10 24 L370 24 M-10 66 L370 66 M-10 112 L370 112 M45 -10 L45 165 M118 -10 L118 165 M205 -10 L205 165 M292 -10 L292 165 M-10 140 L370 2" /><path class="map-route-line" d="M48 112 C85 112 84 44 145 55 S220 120 305 34" /><circle class="map-route-start" cx="48" cy="112" r="8"/><circle class="map-route-end" cx="305" cy="34" r="8"/></svg><span class="driver-map-pin-start">ՄԵԿՆԱՐԿ</span><span class="driver-map-pin-end">ՆՊԱՏԱԿԱԿԵՏ</span></div><div class="driver-map-caption"><strong>Երթուղի Երևանում</strong><span>'+esc(o.pickupAddress)+' → '+esc(o.destinationAddress)+'</span><a class="driver-map-navigation" href="https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(o.pickupAddress||"Երևան")+'&destination='+encodeURIComponent(o.destinationAddress||"Երևան")+'" data-stap-google-navigation="'+esc(o.destinationAddress||"Երևան")+'" target="_blank" rel="noopener">ԲԱՑԵԼ ՆԱՎԻԳԱՑԻԱՆ ↗</a></div></section>':'';
  const urgentInfo=o.isUrgent?'<div class="urgent-order-badge">⚡ ՇՏԱՊ · ՀԵՆՑ ՀԻՄԱ · Վարորդին հասանելի շտապ հավելավճար՝ '+money(o.urgentExtraChargeAmd||2500)+'</div>':'';
  const serviceInfo=o.serviceId==='premium-delivery'?'<div class="delivery-order-badge">📦 ԱՌԱՔՄԱՆ ՊԱՏՎԵՐ · '+esc(o.serviceTitle||'Առաքում')+'</div>':o.serviceTitle?'<div class="driver-service-order-info driver-service-compact"><span>ԾԱՌԱՅՈՒԹՅՈՒՆ</span><strong>'+esc(o.serviceTitle)+'</strong>'+(o.servicePriceAmd?'<b>+'+money(o.servicePriceAmd)+'</b>':'')+'</div>':'';const orderVehicleInfo=(o.serviceId!=='premium-delivery')?'<div class="customer-order-vehicle-choice"><strong>🚘 ՊԱՏՎԵՐՈՒՄ ԸՆՏՐՎԱԾ ՄԵՔԵՆԱՅԻ ՏՎՅԱԼՆԵՐԸ</strong><span>Փոխանցման տուփ՝ '+(o.transmissionType==='MANUAL'?'Մեխանիկական':'Ավտոմատ')+'</span><span>Շարժիչ՝ '+({PETROL:'Բենզին',DIESEL:'Դիզել',ELECTRIC:'Էլեկտրական',HYBRID:'Հիբրիդ'}[o.vehicleFuelType]||'Բենզին')+'</span><span>Վարորդական կարգ՝ '+esc(o.requiredLicenseCategory||'B')+'</span></div>':'';const details=serviceInfo+orderVehicleInfo+urgentInfo+liveRouteMap+districtMap+routeDistrictInfo+'<div class="driver-order-route"><div class="driver-route-point pickup"><span>🟢</span><div><small>ՄԵԿՆԱՐԿԻ ՎԱՅՐ</small><strong>'+esc(o.pickupAddress)+'</strong>'+(o.pickupNote?'<small class="route-point-note">📝 '+esc(o.pickupNote)+'</small>':'')+'</div></div><div class="driver-route-line"></div><div class="driver-route-point destination"><span>🏁</span><div><small>ՆՊԱՏԱԿԱԿԵՏ</small><strong>'+esc(o.destinationAddress)+'</strong>'+(o.destinationNote?'<small class="route-point-note">📝 '+esc(o.destinationNote)+'</small>':'')+'</div></div></div>' +(o.note?'<div class="driver-order-fact driver-order-note driver-general-order-note"><span>📝 Ընդհանուր լրացուցիչ նշումներ</span><strong>'+esc(o.note)+'</strong></div>':'') +(o.intermediateCommunities?.length?'<div class="driver-order-fact driver-order-note"><span>📍 Միջանկյալ համայնքներ</span><strong>'+esc(o.intermediateCommunities.join(' · '))+'</strong></div>':'');
  const inspection=o.serviceId!=='premium-delivery'&&o.vehicleInspectionPassed?'<div class="driver-inspection-confirmed">✓ Մեքենան ստուգված է և համապատասխանում է ծառայության պահանջներին</div>':'';
  const feedback=o.driverFeedbackTags?.length?'<div class="driver-order-fact driver-order-note"><span>📝 Վարորդի նշումները</span><strong>'+esc(o.driverFeedbackTags.join(' · '))+(o.driverFeedbackComment?' — '+esc(o.driverFeedbackComment):'')+'</strong></div>':'';
  const nextOrderFlag=kind==='mine'&&index===0?'<div class="driver-next-order-label">★ ՀԱՋՈՐԴ ԿԱՏԱՐՎՈՂ ՊԱՏՎԵՐ · ՄԱՆՐԱՄԱՍՆԵՐԸ ՄԻՇՏ ՏԵՍԱՆԵԼԻ ԵՆ</div>':'';
  const tripStepKeys=['ACCEPTED','ARRIVED','IN_PROGRESS','COMPLETED'];
  const tripStepLabels=['Ընդունված','Ժամանած','Ուղևորություն','Ավարտված'];
  const tripStepIndex=tripStepKeys.indexOf(o.status);
  const acceptedAtMs=o.acceptedAt?Date.parse(o.acceptedAt):NaN;
  const elapsedSinceAccept=Number.isFinite(acceptedAtMs)?Math.max(0,Math.floor((Date.now()-acceptedAtMs)/60000)):null;
  const tripProgress=(kind==='mine'&&currentUser.role==='DRIVER'&&tripStepIndex>=0)?'<section class="driver-trip-progress"><div class="driver-trip-progress-head"><strong>ՊԱՏՎԵՐԻ ԸՆԹԱՑՔԸ</strong><span>⏱ '+(elapsedSinceAccept===null?'Ժամը չի նշվել':('Ընդունումից՝ '+elapsedSinceAccept+' րոպե'))+'</span></div><div class="driver-trip-steps">'+tripStepLabels.map((label,i)=>'<div class="driver-trip-step '+(i<tripStepIndex?'done':i===tripStepIndex?'current':'')+'"><i>'+(i<tripStepIndex?'✓':String(i+1))+'</i><small>'+label+'</small></div>').join('')+'</div></section>':'';
  let card='<article class="order driver-order-card '+(kind==='mine'&&index===0?'driver-next-order-card ':'')+(status[2]||'')+'">'+nextOrderFlag+'<div class="driver-order-top"><span class="driver-order-number">🚘 ԿՈԴ՝ '+esc(String(o.orderCode||'----').padStart(4,'0'))+'</span><span class="driver-order-status '+status[2]+'">'+status[0]+' '+status[1]+'</span></div><div class="driver-status-action-stack">'+actions+'</div><div class="driver-order-price"><strong>'+money(o.fareAmd)+'</strong><span>💰 Պատվերի արժեք</span>'+(o.isTest?'<span class="test-order-badge">🧪 ՓՈՐՁՆԱԿԱՆ</span>':'')+'</div>'+tripProgress+details+'<div class="driver-order-facts">'+contact+driverVerificationInfo+'<div class="driver-order-fact"><span>🕒 Պատվերի ժամ</span><strong>'+(o.scheduleType==='NOW'?'Հիմա':o.scheduledAt?new Date(o.scheduledAt).toLocaleString('hy-AM'):'—')+'</strong></div><div class="driver-order-fact"><span>🕒 Ստեղծվել է</span><strong>'+when+'</strong></div>'+(o.serviceId!=='premium-delivery'?'<div class="driver-order-fact"><span>⚙️ Փոխանցում</span><strong>'+(o.transmissionType==='MANUAL'?'Մեխանիկական':'Ավտոմատ')+'</strong></div><div class="driver-order-fact"><span>⛽ Շարժիչ</span><strong>'+({PETROL:'Բենզին',ELECTRIC:'Էլեկտրո',HYBRID:'Հիբրիդ'}[o.vehicleFuelType]||'Բենզին')+'</strong></div>':'')+''+(o.note?'<div class="driver-order-fact driver-order-note"><span>📝 Պատվերի նշում</span><strong>'+esc(o.note)+'</strong></div>':'')+feedback+'</div>'+inspection+(o.vehicleInspectionPassed&&!['ARRIVED','IN_PROGRESS'].includes(o.status)?'<button type="button" class="action driver-inspection-view-btn" data-driver-inspection="'+o.id+'">📷 ԴԻՏԵԼ ԱՅՍ ՊԱՏՎԵՐԻ ԶՆՆՄԱՆ ԼՈՒՍԱՆԿԱՐՆԵՐԸ</button>':'')+'</article>';
  if(kind==='mine'&&currentUser.role==='DRIVER'&&o.serviceId!=='premium-delivery'&&o.status==='ACCEPTED')card=driverReferencePhase(o,1);
  if(kind==='mine'&&currentUser.role==='DRIVER'&&o.serviceId!=='premium-delivery'&&o.status==='EN_ROUTE')card=driverReferencePhase(o,2);
  if(kind==='mine'&&currentUser.role==='DRIVER'&&o.serviceId!=='premium-delivery'&&o.status==='ARRIVED')card=driverReferencePhase(o,3);
  if(kind==='mine'&&currentUser.role==='DRIVER'&&o.serviceId!=='premium-delivery'&&o.status==='IN_PROGRESS')card=driverReferencePhase(o,4);
  if(kind==='mine'&&currentUser.role==='DRIVER'&&o.status==='COMPLETED'&&!(o.ratings||[]).length){
   card='<article class="order driver-order-card driver-phase-card driver-rating-phase"><header><strong>ՊԱՏՎԵՐ №'+esc(String(o.orderCode||'----').padStart(4,'0'))+'</strong><span>✓ ԱՎԱՐՏՎԱԾ Է</span></header><form class="driver-feedback-form" data-completion-feedback="'+o.id+'"><h3>Գնահատեք ուղևորին</h3><p>Ընտրեք 1-ից 5 աստղ</p><div class="customer-star-picker driver-star-picker" role="radiogroup" aria-label="Գնահատական">'+[5,4,3,2,1].map(n=>'<label><input type="radio" name="score" value="'+n+'" '+(n===5?'checked':'')+'><span aria-label="'+n+' աստղ">★</span></label>').join('')+'</div>'+ratingReasonFields(driverRatingReasons)+'<label>Մեկնաբանություն<textarea name="comment" rows="2" maxlength="500" placeholder="Ըստ ցանկության"></textarea></label><button class="action driver-complete-btn" type="submit">ՈՒՂԱՐԿԵԼ ԳՆԱՀԱՏԱԿԱՆԸ</button></form></article>';
  }
  if(kind==='open'){
   const pickupDistrict=o.pickupDistrict||o.pickupAddress||'Նշված չէ';
   const destinationDistrict=o.destinationDistrict||o.destinationAddress||'Նշված չէ';
   const vehiclePhoto=currentUser?.vehicleFrontPhoto;
   const vehicleName=[currentUser?.vehicleMake,currentUser?.vehicleModel].filter(Boolean).join(' ');
   return '<article class="driver-pending-card driver-swipe-order driver-order-offer" data-order-id="'+esc(o.id)+'">'+
    '<header class="driver-offer-title"><span>Մեքենայի</span><strong>ԱՌՋԵՎԻ ՆԿԱՐԸ</strong></header>'+
    '<div class="driver-offer-vehicle-photo">'+(vehiclePhoto?'<img src="'+esc(vehiclePhoto)+'" alt="Վարորդի մեքենայի առջևի լուսանկարը" loading="lazy">':'<div class="driver-offer-photo-placeholder"><span>🚘</span><strong>'+esc(vehicleName||'STAP DRIVER')+'</strong><small>Մեքենայի լուսանկարը դեռ հասանելի չէ</small></div>')+'</div>'+
    '<div class="driver-offer-route"><div class="driver-offer-point"><span class="driver-offer-letter">A</span><div><small>A (ՈՐՏԵՂԻՑ)</small><strong>'+esc(pickupDistrict)+'</strong></div><span class="driver-offer-pin">●</span></div><div class="driver-offer-point"><span class="driver-offer-letter">B</span><div><small>B (ՈՒՐ)</small><strong>'+esc(destinationDistrict)+'</strong></div><span class="driver-offer-pin">●</span></div></div>'+
    (o.isUrgent?'<div class="driver-offer-urgent"><span>⚡ ՇՏԱՊ</span><strong>ԱՅՈ</strong></div>':'')+
    '<div class="driver-offer-price"><span>ԱՐԺԵՔԸ</span><strong>'+money(o.fareAmd)+'</strong></div>'+
    '<button type="button" class="action driver-accept-btn driver-offer-accept" data-accept="'+o.id+'" '+(o.serviceId==='premium-delivery'&&!currentUser?.driverDeliveryEnabled?'disabled title="Նախ ակտիվացրեք Առաքիչ ռեժիմը"':'')+'>ԸՆԴՈՒՆԵԼ</button>'+
    '<button type="button" class="action driver-reject-btn driver-offer-skip" data-skip="'+o.id+'">Բաց թողնել</button>'+
   '</article>';
  }
  if((kind==='mine'||kind==='customer-current')&&currentUser.role==='CUSTOMER')return '<article class="customer-order-compact customer-current-order-card customer-order-ticket"><div class="customer-ticket-head"><div><small>STAP DRIVER · ՊԱՏՎԵՐԻ ԹԵՐԹԻԿ</small><strong>ԿՈԴ՝ '+esc(String(o.orderCode||'----').padStart(4,'0'))+'</strong></div><span class="driver-order-status '+status[2]+'">'+status[0]+' '+status[1]+'</span></div><div class="customer-ticket-price"><span>Վերջնական արժեք</span><strong>'+money(o.fareAmd)+'</strong></div><div class="customer-ticket-route"><div class="customer-ticket-point"><i>Ա</i><div><small>ՄԵԿՆԱՐԿ</small><strong>'+esc(o.pickupAddress)+'</strong>'+(o.pickupNote?'<span>📝 '+esc(o.pickupNote)+'</span>':'')+'</div></div><div class="customer-ticket-route-line"></div><div class="customer-ticket-point"><i>Բ</i><div><small>ՆՊԱՏԱԿԱԿԵՏ</small><strong>'+esc(o.destinationAddress)+'</strong>'+(o.destinationNote?'<span>📝 '+esc(o.destinationNote)+'</span>':'')+'</div></div></div><div class="customer-ticket-meta"><span>🕒 '+(o.scheduleType==='NOW'?'Հիմա':o.scheduledAt?new Date(o.scheduledAt).toLocaleString('hy-AM'):'Ժամը նշված չէ')+'</span><span>👥 '+(o.passengerCount||1)+' ուղևոր</span>'+(o.serviceId!=='premium-delivery'?'<span>⚙️ '+(o.transmissionType==='MANUAL'?'Մեխանիկական':'Ավտոմատ')+'</span><span>⛽ '+({PETROL:'Բենզին',ELECTRIC:'Էլեկտրական',HYBRID:'Հիբրիդ'}[o.vehicleFuelType]||'Բենզին')+'</span>':'')+''+(o.serviceTitle?'<span>✦ '+esc(o.serviceTitle)+'</span>':'')+'</div>'+(o.serviceId!=='premium-delivery'?'<section class="customer-ticket-vehicle customer-ticket-requested-vehicle"><strong>🚘 ՊԱՏՎԵՐՈՒՄ ԸՆՏՐՎԱԾ ՄԵՔԵՆԱՅԻ ՏՎՅԱԼՆԵՐԸ</strong><span>Փոխանցման տուփ՝ '+(o.transmissionType==='MANUAL'?'Մեխանիկական':'Ավտոմատ')+'</span><span>Շարժիչ՝ '+({PETROL:'Բենզին',DIESEL:'Դիզել',ELECTRIC:'Էլեկտրական',HYBRID:'Հիբրիդ'}[o.vehicleFuelType]||'Բենզին')+'</span><span>Վարորդական կարգ՝ '+esc(o.requiredLicenseCategory||'B')+'</span></section>':'')+(o.driver?.vehicle?'<section class="customer-ticket-vehicle"><strong>🚘 ՎԱՐՈՐԴԻ ՄԵՔԵՆԱՅԻ ՏՎՅԱԼՆԵՐԸ</strong><b>'+esc([o.driver.vehicle.make,o.driver.vehicle.model,o.driver.vehicle.year].filter(Boolean).join(' ')||'Մակնիշը նշված չէ')+'</b><span>Գույն՝ '+esc(o.driver.vehicle.color||'Նշված չէ')+'</span><span>Պետհամարանիշ՝ '+esc(o.driver.vehicle.plate||'Նշված չէ')+'</span>'+(o.driver.vehicle.verified?'<small>✓ Հաստատված մեքենա</small>':'<small>Մեքենայի տվյալները սպասում են հաստատման</small>')+(o.driver.vehicle.frontPhoto?'<img src="'+o.driver.vehicle.frontPhoto+'" alt="Վարորդի մեքենան" loading="lazy">':'')+'</section>':'<section class="customer-ticket-vehicle customer-ticket-vehicle-pending"><strong>🚘 ՎԱՐՈՐԴԻ ՄԵՔԵՆԱՅԻ ՏՎՅԱԼՆԵՐԸ</strong><span>Կցուցադրվեն վարորդի նշանակվելուց հետո։</span></section>')+driverVerificationInfo+'<small class="customer-ticket-created">Պատվերը ձևակերպվել է՝ '+when+'</small>'+actions+'</article>';
   card=card.replace(/<\/article>$/, '<button type="button" class="action stap-order-chat-button" data-order-chat="'+o.id+'" data-order-code="'+esc(String(o.orderCode||'----'))+'">💬 ՉԱԹ</button></article>');
   if(kind==='mine'&&currentUser.role==='DRIVER'&&o.status==='COMPLETED'&&(o.ratings||[]).length)return '<details class="driver-completed-row"><summary><span class="driver-completed-id">#'+esc(String(o.orderCode||'----').padStart(4,'0'))+'</span><span class="driver-completed-route">'+esc(o.pickupAddress)+' → '+esc(o.destinationAddress)+'</span><strong class="driver-completed-price">'+money(o.fareAmd)+'</strong><span class="driver-completed-meta">'+(o.completedAt?new Date(o.completedAt).toLocaleString('hy-AM'):when)+' · Ավարտված</span><span class="driver-completed-toggle">Տեղեկություններ ＋</span></summary>'+card+'</details>';
  return card;
 }).join('');
 enhanceDriverPhaseCards(root,kind);
 root.querySelectorAll('.driver-pending-head').forEach(head=>{head.style.cursor='pointer';head.addEventListener('click',event=>{if(event.target.closest('button'))return;head.querySelector('[data-toggle-order-details]')?.click()})});
 root.querySelectorAll('[data-toggle-order-details]').forEach(button=>button.onclick=()=>{const panel=button.closest('.driver-pending-card')?.querySelector('.driver-pending-details');if(!panel)return;panel.hidden=!panel.hidden;button.textContent=panel.hidden?'Մանրամասներ +':'Փակել մանրամասները −';button.setAttribute('aria-expanded',String(!panel.hidden))});
 root.querySelectorAll('[data-close-balance-hint]').forEach(b=>b.onclick=()=>b.closest('.driver-accept-balance-hint')?.remove());
 root.querySelectorAll('[data-accept]').forEach(b=>b.onclick=()=>orderAction(b,'/api/orders/'+b.dataset.accept+'/accept'));
 root.querySelectorAll('[data-driver-eta]').forEach(b=>b.onclick=async()=>{const id=b.dataset.driverEta,minutes=Number(b.dataset.minutes);b.disabled=true;try{await api('/api/orders/'+id+'/arrival-estimate',{method:'PATCH',body:JSON.stringify({minutes})});await driverView()}catch(error){message('#appMessage',error.message,true);b.disabled=false}});
 root.querySelectorAll('[data-customer-eta-response]').forEach(b=>b.onclick=async()=>{const id=b.dataset.customerEtaResponse,decision=b.dataset.decision,select=root.querySelector('[data-customer-eta-minutes="'+id+'"]');const requestedMinutes=Number(select?.value||0);b.disabled=true;try{await api('/api/orders/'+id+'/arrival-estimate-response',{method:'POST',body:JSON.stringify({decision,...(decision==='REQUEST_LONGER'?{requestedMinutes}:{})})});await customerView()}catch(error){message('#appMessage',error.message,true);b.disabled=false}});
 root.querySelectorAll('[data-skip]').forEach(b=>b.onclick=()=>orderAction(b,'/api/orders/'+b.dataset.skip+'/skip'));
 root.querySelectorAll('[data-depart]').forEach(b=>b.onclick=()=>orderAction(b,'/api/orders/'+b.dataset.depart+'/depart'));
 root.querySelectorAll('[data-arrive]').forEach(b=>b.onclick=()=>orderAction(b,'/api/orders/'+b.dataset.arrive+'/arrive'));
 root.querySelectorAll('[data-finish]').forEach(b=>b.onclick=()=>{if(confirm('Հաստատո՞ւմ եք, որ ուղևորությունն ավարտվել է։'))orderAction(b,'/api/orders/'+b.dataset.finish+'/finish')});root.querySelectorAll('[data-delivery-package-check]').forEach(c=>{const b=root.querySelector('[data-delivery-accept="'+c.dataset.deliveryPackageCheck+'"]');if(b){b.disabled=!c.checked;c.onchange=()=>b.disabled=!c.checked}});root.querySelectorAll('[data-delivery-accept]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{await api('/api/orders/'+b.dataset.deliveryAccept+'/delivery-accept',{method:'POST',body:JSON.stringify({packageMatches:true})});await driverView()}catch(e){message('#appMessage',e.message,true);b.disabled=false}});
 root.querySelectorAll('[data-vehicle-inspection]').forEach(form=>{
  const area=form.querySelector('[data-damage-photo-area]'),gallery=form.elements.damageGallery,camera=form.elements.damageCamera,list=form.querySelector('[data-damage-file-list]'),count=form.querySelector('[data-damage-count]');
  const selectedDamageFiles=[];form._damageFiles=selectedDamageFiles;
  const markDirty=()=>form.dataset.dirty='true';
  form.addEventListener('input',markDirty);form.addEventListener('change',markDirty);
  const refreshDamageList=()=>{if(count)count.textContent=selectedDamageFiles.length+' / 5 լուսանկար';if(list)list.innerHTML=selectedDamageFiles.length?selectedDamageFiles.map((file,index)=>'<span class="damage-photo-file">'+esc(file.name||('Լուսանկար '+(index+1)))+' <button type="button" data-remove-damage="'+index+'" aria-label="Հեռացնել լուսանկարը">✕</button></span>').join(''):'<small>Դեռ լուսանկար չի ընտրվել։</small>';list?.querySelectorAll('[data-remove-damage]').forEach(button=>button.onclick=()=>{selectedDamageFiles.splice(Number(button.dataset.removeDamage),1);markDirty();refreshDamageList()})};
  const addDamageFiles=fileList=>{const incoming=[...(fileList||[])];for(const file of incoming){if(selectedDamageFiles.length>=5)break;if(file&&file.type?.startsWith('image/')&&!selectedDamageFiles.some(x=>x.name===file.name&&x.size===file.size&&x.lastModified===file.lastModified))selectedDamageFiles.push(file)}if(incoming.length+selectedDamageFiles.length>5)message('#appMessage','Թույլատրվում է առավելագույնը 5 լուսանկար։',true);markDirty();refreshDamageList()};
  form.querySelector('[data-open-damage-camera]')?.addEventListener('click',()=>camera?.click());
  form.querySelector('[data-open-damage-gallery]')?.addEventListener('click',()=>gallery?.click());
  gallery?.addEventListener('change',()=>{addDamageFiles(gallery.files);gallery.value=''});
  camera?.addEventListener('change',()=>{addDamageFiles(camera.files);camera.value=''});
  form.querySelectorAll('[name="inspectionResult"]').forEach(radio=>radio.addEventListener('change',()=>{if(area)area.hidden=radio.value!=='DAMAGE'||!radio.checked;markDirty()}));
  refreshDamageList();
 });
 root.querySelectorAll('[data-vehicle-inspection]').forEach(form=>{
  const passportCamera=bindCameraCaptureForm(form,['passportFront','vehicleCondition']);
  form.onsubmit=async event=>{
  event.preventDefault();const button=form.querySelector('button[type=submit]'),messageBox=form.querySelector('[data-inspection-message]');button.disabled=true;button.textContent='ՈՒՂԱՐԿՎՈՒՄ Է…';
  try{
   if(!form.elements.inspectionClean?.checked)throw new Error('Հաստատեք, որ մեքենան տեսանելի վնասվածքներ չունի։');
   const cameraPhotos=passportCamera.getPayload();
   if(!cameraPhotos.passportFront||!cameraPhotos.vehicleCondition)throw new Error('Նկարեք տեխնիկական անձնագիրն ու մեքենայի ընդհանուր տեսքը։');
   const payload={mode:'HANDOVER',checks:{exteriorChecked:true,vehicleMatches:true},passportPhotos:[cameraPhotos.passportFront],vehicleConditionPhotos:[cameraPhotos.vehicleCondition],hasDamage:false,damagePhotos:[]};
   const result=await api('/api/orders/'+form.dataset.vehicleInspection+'/inspection',{method:'POST',body:JSON.stringify(payload)});
   message('#appMessage',result.message);form.dataset.dirty='false';await driverView();
  }catch(error){if(messageBox){messageBox.textContent=error.message;messageBox.classList.add('error')}message('#appMessage',error.message,true);button.disabled=false;button.textContent='ՈՒՂԱՐԿԵԼ ԼՈՒՍԱՆԿԱՐՆԵՐԸ'}
  };
 });
 root.querySelectorAll('[data-driver-inspection]').forEach(button=>button.onclick=async()=>{
  button.disabled=true;
  try{
   const data=await api('/api/orders/'+button.dataset.driverInspection+'/inspection'),report=data.inspection||{};
   const groups=inspectionPhotoGroups(report,data.returnInspection);
   const completedAt=data.order?.completedAt||data.returnInspection?.recordedAt||report.recordedAt;
   const expiresAt=completedAt?new Date(completedAt).getTime()+72*60*60*1000:null;
   const modal=document.createElement('div');modal.className='admin-inspection-modal';
   modal.innerHTML='<section class="admin-inspection-modal-panel"><button type="button" class="action" data-close-inspection>ՓԱԿԵԼ ✕</button><h3>Պատվերի զննման լուսանկարներ · #'+esc(String(data.order?.orderCode||'----'))+'</h3><div class="inspection-countdown" role="status"><span class="inspection-countdown-label">Լուսանկարների պահպանման մնացած ժամանակը</span><strong data-inspection-countdown>Հաշվարկվում է…</strong></div><p>Արդյունք՝ '+(report.hasDamage?'Կան վնասվածքներ':'Թերություններ չեն նշվել')+' · Ամսաթիվ՝ '+esc(report.recordedAt?new Date(report.recordedAt).toLocaleString('hy-AM'):'—')+'</p>'+inspectionPhotoMarkup(groups)+'</section>';
   document.body.appendChild(modal);bindInspectionPhotoControls(modal);
   const countdown=modal.querySelector('[data-inspection-countdown]');
   const updateCountdown=()=>{if(!expiresAt||!Number.isFinite(expiresAt)){countdown.textContent='Ժամկետը հասանելի չէ';return}const left=expiresAt-Date.now();if(left<=0){countdown.textContent='Ժամկետն ավարտվել է';countdown.classList.add('is-expired');return}const total=Math.floor(left/1000),days=Math.floor(total/86400),hours=Math.floor(total%86400/3600),minutes=Math.floor(total%3600/60),seconds=total%60;countdown.textContent=(days?days+' օր ':'')+String(hours).padStart(2,'0')+':'+String(minutes).padStart(2,'0')+':'+String(seconds).padStart(2,'0')};
   updateCountdown();const countdownTimer=setInterval(updateCountdown,1000);
   const closeModal=()=>{clearInterval(countdownTimer);modal.remove()};modal.querySelector('[data-close-inspection]').onclick=closeModal;/* This view closes only when its explicit close button is pressed. */
  }catch(error){message('#appMessage',error.message,true)}finally{button.disabled=false}
 });
 root.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>orderAction(b,'/api/orders/'+b.dataset.start+'/start'));
 root.querySelectorAll('[data-driver-cancel]').forEach(b=>b.onclick=()=>{const reason=prompt('Նշեք պատվերը չեղարկելու պատճառը (օրինակ՝ կոնֆլիկտ, մեքենան չի համապատասխանում, ուղևորների քանակ)։');if(reason&&reason.trim().length>=3)orderAction(b,'/api/orders/'+b.dataset.driverCancel+'/driver-cancel',{reason:reason.trim()})});
 root.querySelectorAll('form').forEach(form=>{const scores=[...form.querySelectorAll('[name="score"]')];if(!scores.length)return;form.addEventListener('input',()=>{form.dataset.dirty='true'});form.addEventListener('change',()=>{form.dataset.dirty='true'});const sync=()=>{const score=Number(form.querySelector('[name="score"]:checked')?.value||form.querySelector('select[name="score"]')?.value||5),block=form.querySelector('[data-rating-reasons]');if(block){block.hidden=score>3;block.querySelectorAll('[data-score-reasons]').forEach(group=>{group.hidden=Number(group.dataset.scoreReasons)!==score;group.querySelectorAll('input').forEach(input=>{input.disabled=group.hidden;if(group.hidden)input.checked=false})})}};scores.forEach(input=>input.addEventListener('change',sync));sync()});
 root.querySelectorAll('[data-completion-feedback]').forEach(form=>form.onsubmit=e=>{e.preventDefault();const score=Number(new FormData(form).get('score'));const tags=[...form.querySelectorAll('input[name="tags"]:checked')].map(input=>input.value);const reasonTags=[...form.querySelectorAll('input[name="reasonTags"]:checked')].map(input=>input.value);if(score<=3&&!reasonTags.length){message('#appMessage','Ցածր գնահատականի դեպքում նշեք առնվազն մեկ պատճառ։',true);form.querySelector('[data-rating-reasons]')?.scrollIntoView({behavior:'smooth',block:'center'});return}const comment=form.elements.comment.value.trim();const button=form.querySelector('button[type="submit"]');orderAction(button,'/api/orders/'+form.dataset.completionFeedback+'/complete',{score,tags,reasonTags,comment})});
 root.querySelectorAll('[data-customer-rating]').forEach(form=>form.onsubmit=e=>{e.preventDefault();const score=Number(new FormData(form).get('score'));const reasonTags=[...form.querySelectorAll('input[name="reasonTags"]:checked')].map(input=>input.value);if(score<=3&&!reasonTags.length){message('#appMessage','Ցածր գնահատականի դեպքում նշեք առնվազն մեկ պատճառ։',true);form.querySelector('[data-rating-reasons]')?.scrollIntoView({behavior:'smooth',block:'center'});return}const comment=form.elements.comment.value.trim();orderAction(form.querySelector('button[type="submit"]'),'/api/orders/'+form.dataset.customerRating+'/rate-driver',{score,reasonTags,comment})});
 root.querySelectorAll('[data-cancel]').forEach(b=>b.onclick=()=>{if(confirm('Չեղարկե՞լ այս պատվերը։'))orderAction(b,'/api/orders/'+b.dataset.cancel+'/cancel')});
}
async function orderAction(button,url,body={}){const originalText=button?.textContent||'';try{if(button){button.disabled=true;if(url.endsWith('/accept'))button.textContent='Ընդունվում է…';else if(url.endsWith('/skip'))button.textContent='Մերժվում է…';else if(url.endsWith('/cancel'))button.textContent='Չեղարկվում է…';else if(url.endsWith('/arrive'))button.textContent='Հաստատվում է…';else if(url.endsWith('/start'))button.textContent='Մեկնարկում է…';else if(url.endsWith('/finish'))button.textContent='Ավարտվում է…'}const result=await api(url,{method:'POST',body:JSON.stringify(body)});if(url.endsWith('/accept')&&button){button.classList.add('is-accepted');button.textContent='ԸՆԴՈՒՆՎԱԾ Է ✓';await new Promise(resolve=>setTimeout(resolve,650));}if(currentUser.role==='DRIVER'&&Number.isInteger(result.balanceAmd))currentUser.balanceAmd=result.balanceAmd;message('#appMessage',result.commissionAmd>0?'Պատվերն ընդունվեց։ Միջնորդավճարը գանձվեց հաշվեկշռից։':result.message||'Պատվերի կարգավիճակը թարմացվեց։');if(currentUser.role==='DRIVER')await driverView();else await customerView()}catch(e){if(button){button.disabled=false;button.textContent=originalText}message('#appMessage',e.message||'Գործողությունը չհաջողվեց։ Կրկին փորձեք։',true)}}
setInterval(()=>{if(currentUser?.role==='DRIVER'&&Date.now()>=driverScrollPauseUntil)pollDriverOpenOrders()},15000);
setInterval(async()=>{if(!currentUser||document.hidden)return;try{if(currentUser.role==='ADMIN'&&$('[data-admin-online-count]')){const presence=await api('/api/admin/drivers'),drivers=presence.drivers||[],online=drivers.filter(x=>x.driverAvailability==='ONLINE').length,busy=drivers.filter(x=>x.driverAvailability==='BUSY').length;const a=$('[data-admin-online-count]'),b=$('[data-admin-busy-count]'),c=$('[data-admin-offline-count]');if(a)a.textContent=online;if(b)b.textContent=busy;if(c)c.textContent=Math.max(0,drivers.length-online-busy)}}catch(_){ }},15000);
if(token)showApp();else setMode('login');

const CMS_FIELDS=[
['hero','Գլխավոր էջ','Գլխավոր վերնագիր','Արժանապատիվ ճանապարհ։'],['heroCopy','Գլխավոր էջ','Գլխավոր նկարագրություն','Վարորդական ծառայություն՝ վստահության, ճշգրտության և բարձրակարգ սպասարկման չափանիշներով։ Ձեր մեքենայով՝ ձեր պայմաններով։'],
['heroEyebrow','Գլխավոր էջ','Փոքր վերնագիր','PRIVATE DRIVER · EXECUTIVE MOBILITY · YEREVAN'],
['servicesTitle','Ծառայություններ','Բաժնի վերնագիր','Մեկ հարթակ։ Վստահելի ծառայություն։'],['servicesIntro','Ծառայություններ','Բաժնի նկարագրություն','Սթափ վարորդի ծառայություն՝ ձեր սեփական մեքենայով, հստակ պայմաններով և անհատական մոտեցմամբ։'],
['service1Title','Ծառայություններ','Ծառայություն 1՝ վերնագիր','Սթափ վարորդ'],['service1Text','Ծառայություններ','Ծառայություն 1՝ նկարագրություն','Մեր վարորդը գալիս է ձեր հասցեով և անվտանգ վարում է ձեր սեփական մեքենան։'],
['service2Title','Ծառայություններ','Ծառայություն 2՝ վերնագիր','Անձնական հաշիվ'],['service2Text','Ծառայություններ','Ծառայություն 2՝ նկարագրություն','Գրանցվեք որպես հաճախորդ կամ վարորդ և կառավարեք ձեր պատվերները մեկ վայրից։'],
['service3Title','Ծառայություններ','Ծառայություն 3՝ վերնագիր','Վերահսկվող համակարգ'],['service3Text','Ծառայություններ','Ծառայություն 3՝ նկարագրություն','Ադմինիստրատորի կողմից վարորդների հաստատում, հաշվեկշռի և պատվերների կառավարում։'],
['accountsTitle','Հաշիվներ','Բաժնի վերնագիր','Յուրաքանչյուրի համար՝ իր անձնական տարածքը։'],['accountsText','Հաշիվներ','Բաժնի նկարագրություն','Հաշիվների հասանելիությունն ու գործողությունները որոշվում են օգտատիրոջ դերով։'],
['howTitle','Մեր մոտեցումը','Բաժնի վերնագիր','Հստակ գործընթաց։ Վստահելի սպասարկում։'],['contactTitle','Կոնտակտներ','Վերնագիր','Վստահությունը սկսվում է ճիշտ ընտրությունից։'],
['contactPhone','Կոնտակտներ','Հեռախոս',''],['contactEmail','Կոնտակտներ','Էլ․ փոստ',''],['contactAddress','Կոնտակտներ','Հասցե','Երևան, Հայաստան'],['legalService','Իրավական ծանուցումներ','Ծառայության բնույթը','STAP DRIVER-ը պատվերների կազմակերպման հարթակ է։'],['legalData','Իրավական ծանուցումներ','Տվյալների ճշգրտություն','Պատվեր ուղարկելիս տրամադրեք ճիշտ հեռախոսահամար, հասցեներ և անհրաժեշտ լրացուցիչ տեղեկություններ։'],['legalPricing','Իրավական ծանուցումներ','Սակագին և հավելավճարներ','Պատվերի վերջնական արժեքը հաշվարկվում է գործող սակագներով և պատվերի պայմաններով։'],['legalSafety','Իրավական ծանուցումներ','Անվտանգություն','Արտակարգ իրավիճակներում դիմեք համապատասխան արտակարգ ծառայություններին։'],
['customerTermsText','Իրավական ակտեր և գաղտնիություն','Հաճախորդի օգտագործման պայմաններ',''],['driverTermsText','Իրավական ակտեր և գաղտնիություն','Վարորդի պայմաններ և պարտականություններ',''],['cancellationTermsText','Իրավական ակտեր և գաղտնիություն','Պատվերի փոփոխման և չեղարկման պայմաններ',''],['driverPaymentsText','Իրավական ակտեր և գաղտնիություն','Վարորդի վճարումներ և միջնորդավճար',''],['legalDocumentText','Իրավական ակտեր և գաղտնիություն','Իրավական ակտեր՝ ամբողջական տեքստ',''],['privacyPolicyText','Իրավական ակտեր և գաղտնիություն','Գաղտնիության քաղաքականություն՝ ամբողջական տեքստ',''],
['seoTitle','SEO','Էջի վերնագիր','STAP DRIVER — Executive Mobility'],['seoDescription','SEO','Որոնման նկարագրություն','STAP DRIVER — սթափ վարորդական ծառայություն Երևանում՝ ձեր սեփական մեքենայով։'],
['brandName','Դիզայն','Բրենդի անվանում','STAP DRIVER'],['brandSubtitle','Դիզայն','Ենթավերնագիր','EXECUTIVE MOBILITY'],['footerText','Դիզայն','Ստորագիր','Սև · Սպիտակ · Շամպայն-ոսկեգույն'],['heroImageUrl','Մեդիա','Գլխավոր նկարի URL',''],['heroVideoUrl','Մեդիա','Գլխավոր տեսանյութի URL (MP4)',''],['service1ImageUrl','Մեդիա','Ծառայություն 1-ի նկարի URL',''],['service2ImageUrl','Մեդիա','Ծառայություն 2-ի նկարի URL',''],['service3ImageUrl','Մեդիա','Ծառայություն 3-ի նկարի URL',''],['heroBackgroundColor','Գույներ','Գլխավոր հատվածի ֆոն','#111111'],['pageBackgroundColor','Գույներ','Կայքի ընդհանուր ֆոն','#090909'],['accentColor','Գույներ','Հիմնական շեշտադրման գույն','#c8a66b'],['textColor','Գույներ','Տեքստի գույն','#f5f1e8'],['buttonColor','Գույներ','Կոճակների գույն','#c8a66b']];
function stripPrivacyIdentityLines(value){return String(value||'').split(/\r?\n/).filter(line=>!/(Իրավաբանական օպերատորի անվանումը|ՀՎՀՀ|հարկ վճարողի հաշվառման համար)/i.test(line)).join('\n').replace(/[ \t]{2,}/g,' ').trim();}
async function renderSiteManager(){
 const r=await api('/api/site-content'),saved=r.content||{};const editorSaved={...saved,privacyPolicyText:stripPrivacyIdentityLines(saved.privacyPolicyText||'')};
 let publicDoc=null;try{const page=await fetch('/').then(x=>x.text());publicDoc=new DOMParser().parseFromString(page,'text/html')}catch{}
 const cmsFields=CMS_FIELDS.map(f=>f.slice());
 const legalDefault=publicDoc?.querySelector('#legal .legal-notice-list')?.innerText||publicDoc?.querySelector('#legal .legal-notice-list')?.textContent||'';
 const privacyDefault=publicDoc?.querySelector('#privacy-policy .legal-policy-content')?.innerText||publicDoc?.querySelector('#privacy-policy .legal-policy-content')?.textContent||'';
 for(const f of cmsFields){if(f[0]==='legalDocumentText'&&!saved.legalDocumentText)f[3]=legalDefault;if(f[0]==='privacyPolicyText'&&!saved.privacyPolicyText)f[3]=privacyDefault;}
 const roleDefaults={customerTermsText:publicDoc?.querySelector('#customer-terms .legal-document-content')?.innerText||'',driverTermsText:publicDoc?.querySelector('#driver-terms .legal-document-content')?.innerText||'',cancellationTermsText:publicDoc?.querySelector('#cancellation-terms .legal-document-content')?.innerText||'',driverPaymentsText:publicDoc?.querySelector('#driver-payments .legal-document-content')?.innerText||''};
 for(const f of cmsFields){if(roleDefaults[f[0]]&&!saved[f[0]])f[3]=roleDefaults[f[0]];}

 $('#dashboard').innerHTML='<div class="admin-toolbar"><a class="admin-public-view" href="/" target="_blank" rel="noopener">↗ Հանրային դիտում</a></div><nav class="site-admin-nav"><button data-admin-tab="drivers">Վարորդների կառավարում</button><button data-admin-tab="site" class="active">Կայքի խմբագրում</button></nav><section class="site-cms"><h2>Հանրային կայքի ամբողջական կառավարում</h2><p>Ընտրեք բաժինը, խմբագրեք բովանդակությունը և հրապարակեք փոփոխությունները։</p><div class="cms-layout"><aside class="cms-sidebar">'+[...new Set(cmsFields.map(f=>f[1]))].map(n=>'<button type="button" data-cms-tab="'+esc(n)+'">'+esc(n)+'</button>').join('')+'</aside><form id="cmsForm" class="cms-editor">'+cmsFields.map(f=>'<label class="cms-field" data-cms-group="'+esc(f[1])+'"><b>'+esc(f[2])+'</b>'+(f[0].endsWith('Color')?'<input type="color" name="'+f[0]+'" value="'+esc(editorSaved[f[0]]??f[3])+'">':f[0].endsWith('Url')?'<input type="url" name="'+f[0]+'" value="'+esc(saved[f[0]]??'')+'" placeholder="https://...">':'<textarea name="'+f[0]+'" rows="'+(['legalDocumentText','privacyPolicyText'].includes(f[0])?18:(f[0].toLowerCase().includes('copy')||f[0].toLowerCase().includes('text')||f[0].toLowerCase().includes('intro')?4:2))+'">'+esc(saved[f[0]]??f[3])+'</textarea>')+'</label>').join('')+'<button class="action docs-submit" type="submit">ՊԱՀՊԱՆԵԼ ԵՎ ՀՐԱՊԱՐԱԿԵԼ</button><p id="cmsMessage"></p></form></div></section>';
 $('#dashboard [data-admin-tab="drivers"]').onclick=adminView;$('#dashboard [data-admin-tab="preview"]').onclick=renderSitePreview;
 const tabs=[...$('#dashboard').querySelectorAll('[data-cms-tab]')];
 const activate=n=>{tabs.forEach(b=>b.classList.toggle('active',b.dataset.cmsTab===n));$('#dashboard').querySelectorAll('[data-cms-group]').forEach(e=>e.hidden=e.dataset.cmsGroup!==n)};
 tabs.forEach(b=>b.onclick=()=>activate(b.dataset.cmsTab));activate(cmsFields[0][1]);
 $('#cmsForm').onsubmit=async e=>{e.preventDefault();const content={};new FormData(e.currentTarget).forEach((v,k)=>content[k]=String(v));try{const x=await api('/api/admin/site-content',{method:'PUT',body:JSON.stringify({content})});$('#cmsMessage').textContent=x.message;$('#cmsMessage').className='cms-success'}catch(err){$('#cmsMessage').textContent=err.message}};
}
function renderSitePreview(){
 $('#dashboard').innerHTML='<div class="admin-toolbar"><a class="admin-public-view" href="/" target="_blank" rel="noopener">↗ Հանրային դիտում</a></div><nav class="site-admin-nav"><button data-admin-tab="drivers">Վարորդների կառավարում</button><button data-admin-tab="site">Կայքի խմբագրում</button></nav><div class="site-preview"><header><b>Հանրային կայք</b><button class="action" id="previewBack">Վերադառնալ խմբագրմանը</button></header><iframe title="Հանրային կայքի նախադիտում" src="/?preview=1"></iframe></div>';
 $('#dashboard [data-admin-tab="drivers"]').onclick=adminView;$('#dashboard [data-admin-tab="site"]').onclick=renderSiteManager;$('#previewBack').onclick=renderSiteManager;
}
async function applySiteContent(){try{const r=await fetch('/api/site-content').then(x=>x.json()),c=r.content||{},set=(q,k)=>{const e=$(q);if(e&&c[k])e.textContent=c[k]};
 set('.hero-copy','heroCopy');set('.hero .eyebrow','heroEyebrow');if(c.hero&&$('.hero h1'))$('.hero h1').textContent=c.hero;set('#services .section-head h2','servicesTitle');set('#services .section-head p','servicesIntro');set('#contacts .section-head h2','contactTitle');set('#contactPhone','contactPhone');set('#contactEmail','contactEmail');set('#contactAddress','contactAddress');set('footer .footer-inner span:nth-child(2)','footerText');
 if(c.legalDocumentText){const legal=$('#legal .legal-notice-list');if(legal)legal.textContent=c.legalDocumentText;}
 if(c.privacyPolicyText){const cleanPrivacy=stripPrivacyIdentityLines(c.privacyPolicyText);const privacy=$('#privacy-policy .legal-policy-content');if(privacy)privacy.textContent=cleanPrivacy;const customerPrivacy=$('[data-customer-content="privacy"] .customer-info-copy');if(customerPrivacy)customerPrivacy.textContent=cleanPrivacy;}
 for(const [key,id] of [['customerTermsText','customer-terms'],['driverTermsText','driver-terms'],['cancellationTermsText','cancellation-terms'],['driverPaymentsText','driver-payments']]){const target=document.querySelector('#'+id+' .legal-document-content');if(target&&c[key])target.textContent=c[key];}
 const privacyCopy=document.querySelector('[data-privacy-copy]');if(privacyCopy){const privacyText=c.privacyPolicyText||document.querySelector('#privacy-policy .legal-policy-content')?.innerText;if(privacyText)privacyCopy.textContent=stripPrivacyIdentityLines(privacyText);}

 const cards=[...document.querySelectorAll('#services .service-card')];[['service1Title','service1Text'],['service2Title','service2Text'],['service3Title','service3Text']].forEach((a,i)=>{if(cards[i]){if(c[a[0]])cards[i].querySelector('h3').textContent=c[a[0]];if(c[a[1]])cards[i].querySelector('p').textContent=c[a[1]]}});
 if(c.seoTitle)document.title=c.seoTitle;const m=$('meta[name="description"]');if(m&&c.seoDescription)m.content=c.seoDescription;if(c.brandName&&$('.brand-name'))$('.brand-name').textContent=c.brandName;if(c.brandSubtitle&&$('.brand-sub'))$('.brand-sub').textContent=c.brandSubtitle;
 const root=document.documentElement,style=root.style;if(c.accentColor)style.setProperty('--gold2',c.accentColor);if(c.buttonColor)style.setProperty('--gold',c.buttonColor);if(c.textColor)style.setProperty('--white',c.textColor);if(c.pageBackgroundColor)document.body.style.backgroundColor=c.pageBackgroundColor;
 const hero=$('.hero');if(hero){if(c.heroBackgroundColor)hero.style.backgroundColor=c.heroBackgroundColor;if(c.heroImageUrl)hero.style.backgroundImage='linear-gradient(rgba(0,0,0,.48),rgba(0,0,0,.62)),url("'+c.heroImageUrl.replace(/["\\]/g,'')+'")';if(c.heroVideoUrl&&!hero.querySelector('video.site-hero-video')){const video=document.createElement('video');video.className='site-hero-video';video.src=c.heroVideoUrl;video.autoplay=true;video.muted=true;video.loop=true;video.playsInline=true;video.setAttribute('aria-hidden','true');hero.prepend(video)}}
 [['service1ImageUrl',0],['service2ImageUrl',1],['service3ImageUrl',2]].forEach(([key,index])=>{const card=cards[index];if(card&&c[key]){card.style.backgroundImage='linear-gradient(rgba(0,0,0,.68),rgba(0,0,0,.78)),url("'+c[key].replace(/["\\]/g,'')+'")';card.style.backgroundSize='cover';card.style.backgroundPosition='center'}});
 }catch(e){console.warn(e)}}
document.addEventListener('DOMContentLoaded',applySiteContent);
function bindCompactLegalDetails(){
 document.querySelectorAll('#legal .legal-policy-details, #legal-role-documents .legal-policy-details').forEach((details,index)=>{
  if(!details.querySelector('.legal-policy-close')){const close=document.createElement('button');close.type='button';close.className='legal-policy-close';close.textContent='Փակել ×';close.addEventListener('click',()=>{details.open=false});details.appendChild(close)}
  details.addEventListener('toggle',()=>{if(details.open){if(!history.state?.stapPublicLegal)history.pushState({...history.state,stapPublicLegal:details.id||String(index)},'',location.pathname+location.search+'#'+(details.id||'legal'));}else if(history.state?.stapPublicLegal){const clean={...history.state};delete clean.stapPublicLegal;history.replaceState(clean,'',location.pathname+location.search);}});
  let startY=0;details.addEventListener('touchstart',event=>{startY=event.touches[0]?.clientY||0},{passive:true});details.addEventListener('touchend',event=>{if((event.changedTouches[0]?.clientY||0)-startY>85)details.open=false},{passive:true});
 });
}
document.addEventListener('DOMContentLoaded',bindCompactLegalDetails);




const guestBookingSection=$('#order-service');
// Keep the active guest booking step in the URL so refresh restores that same page.
const guestOrderUrl=new URL(location.href);
const requestedGuestOrder=guestOrderUrl.searchParams.get('order');
// Legacy links used order=stap-driver on the homepage; that must never auto-open the booking form.
const initialGuestOrder=requestedGuestOrder==='stap-driver'?null:requestedGuestOrder;
if(requestedGuestOrder==='stap-driver'){
 guestOrderUrl.searchParams.delete('order');
 history.replaceState(history.state,'',guestOrderUrl.pathname+guestOrderUrl.search+guestOrderUrl.hash);
}
if(guestBookingSection){
 guestBookingSection.hidden=true;
 guestBookingSection.setAttribute('hidden','');
 guestBookingSection.setAttribute('aria-hidden','true');
 guestBookingSection.style.setProperty('display','none','important');
}
document.body.classList.remove('guest-booking-open');
const guestServiceChooser=$('#guestServiceChooser');
const guestServiceChoices=$('#guestServiceChoices');
const guestOrderForm=$('#guestOrderForm');
const guestFormBackToServices=$('#guestFormBackToServices');
const guestServiceSelect=$('#guestServiceSelect');
const guestStapFields=$('#guestStapFields');
const guestDeliveryFields=$('#guestDeliveryFields');
const guestScheduleButtons=[...document.querySelectorAll('[data-schedule-type]')];
const guestScheduledAtWrap=$('#guestScheduledAtWrap');
const guestScheduledAt=$('#guestScheduledAt');
let guestScheduleType='NOW';
function setGuestScheduleType(type){
 guestScheduleType=type;
 guestScheduleButtons.forEach(button=>{const selected=button.dataset.scheduleType===type;button.classList.toggle('is-selected',selected);button.setAttribute('aria-pressed',selected?'true':'false')});
 if(guestScheduledAtWrap)guestScheduledAtWrap.hidden=type!=='SCHEDULED';
 const urgentField=guestStapFields?.querySelector('[name="isUrgent"]');
 if(urgentField)urgentField.checked=type==='URGENT';
 const arrivalNotice=$('#guestUrgentArrivalNotice');if(arrivalNotice)arrivalNotice.hidden=type!=='URGENT';
 if(type==='SCHEDULED'&&guestScheduledAt){const now=new Date(Date.now()+3600000);now.setMinutes(Math.ceil(now.getMinutes()/5)*5,0,0);const local=new Date(now.getTime()-now.getTimezoneOffset()*60000);guestScheduledAt.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16);if(!guestScheduledAt.value)guestScheduledAt.value=local.toISOString().slice(0,16)}
 updateGuestQuote();
}
guestScheduleButtons.forEach(button=>button.addEventListener('click',()=>setGuestScheduleType(button.dataset.scheduleType)));
const guestDeliveryUrgent=guestDeliveryFields?.querySelector('[name="isUrgent"]');const guestDeliveryUrgentNotice=$('#guestDeliveryUrgentArrivalNotice');guestDeliveryUrgent?.addEventListener('change',()=>{if(guestDeliveryUrgentNotice)guestDeliveryUrgentNotice.hidden=!guestDeliveryUrgent.checked;});
let guestServiceCatalogue=[];
let guestBookingHistoryStep=0;
let guestSelectedService=null;
function setGuestBookingStep(step){
 if(guestServiceChooser){guestServiceChooser.hidden=step!=='services';guestServiceChooser.style.display=step==='services'?'':'none';}
 if(guestOrderForm){guestOrderForm.hidden=step!=='form';guestOrderForm.style.display=step==='form'?'':'none';}
 if(guestFormBackToServices){guestFormBackToServices.hidden=step!=='form';}
}
function showGuestServiceChooser(){
 if(!guestBookingSection)return;
 guestBookingSection.hidden=false;
 guestBookingSection.removeAttribute('hidden');
 guestBookingSection.style.setProperty('display','block','important');
 guestBookingSection.setAttribute('aria-hidden','false');
 document.body.classList.add('guest-booking-open');
 setGuestBookingStep('services');
 guestBookingSection.scrollTop=0;
 document.querySelector('.guest-order-page-content')?.scrollTo({top:0,behavior:'instant'});
 if(guestBookingHistoryStep===0){const url=new URL(location.href);url.searchParams.set('order','services');history.pushState({stapGuestOrder:'services'},'',url.pathname+url.search);guestBookingHistoryStep=1;}
}
function closeGuestBooking(){
 if(!guestBookingSection)return;
 guestBookingSection.hidden=true;
 guestBookingSection.setAttribute('hidden','');
 guestBookingSection.setAttribute('aria-hidden','true');
 guestBookingSection.style.setProperty('display','none','important');
 document.body.classList.remove('guest-booking-open');
 guestBookingHistoryStep=0;
 const url=new URL(location.href);url.searchParams.delete('order');
 try{history.replaceState({},'',url.pathname+url.search+url.hash);}catch(error){console.warn('Could not clean booking URL:',error);}
 const isCustomer=!!currentUser&&currentUser.role==='CUSTOMER';
 if(isCustomer){
  // Return to the authenticated customer home, never to the public guest home.
  const appPanel=$('#appPanel'),dashboard=$('#dashboard'),authPanel=$('#authPanel');
  appPanel?.classList.remove('hidden');
  if(appPanel){appPanel.hidden=false;appPanel.removeAttribute('hidden');appPanel.style.removeProperty('display');}
  authPanel?.classList.add('hidden');
  if(dashboard){dashboard.hidden=false;dashboard.removeAttribute('hidden');dashboard.style.removeProperty('display');}
  document.body.classList.add('authenticated','customer-user-mode');
  document.body.classList.remove('account-open');
  syncCustomerHeader();
  const customerHeader=$('#appPanel .customer-fixed-top-header')||$('#appPanel .customer-exact-header');
  if(customerHeader){customerHeader.hidden=false;customerHeader.removeAttribute('hidden');}
  const sidebar=dashboard?.querySelector('.customer-account-sidebar');
  const main=dashboard?.querySelector('.customer-main-content');
  if(sidebar){sidebar.hidden=false;sidebar.removeAttribute('hidden');}
  if(main){main.hidden=false;main.removeAttribute('hidden');}
  window.scrollTo({top:0,left:0,behavior:'auto'});
  requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:'auto'}));
  return;
 }
 const home=document.querySelector('#stapPublicHome');
 if(home){
  home.hidden=false;home.removeAttribute('hidden');home.setAttribute('aria-hidden','false');
  home.style.removeProperty('display');
  window.scrollTo({top:0,left:0,behavior:'auto'});
  home.scrollIntoView({block:'start',inline:'nearest',behavior:'auto'});
  requestAnimationFrame(()=>{window.scrollTo({top:0,left:0,behavior:'auto'});home.scrollIntoView({block:'start',inline:'nearest',behavior:'auto'});});
 }
}
window.stapCloseGuestBooking=closeGuestBooking;
function openGuestBooking(event){if(event)event.preventDefault();showGuestServiceChooser();}
document.querySelectorAll('[data-open-guest-order]').forEach(link=>link.addEventListener('click',openGuestBooking));
$('#homeOrderButton')?.addEventListener('click',openGuestBooking);
const guestBookingBackButton=$('#guestBookingBack');
guestBookingBackButton?.addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();closeGuestBooking();},true);
window.addEventListener('popstate',event=>{
 if(!guestBookingSection||guestBookingSection.hidden)return;
 if(guestBookingHistoryStep===2){setGuestBookingStep('services');guestBookingHistoryStep=1;return;}
 closeGuestBooking();
});
function returnToGuestServices(){
 if(!guestBookingSection)return;
 setGuestBookingStep('services');guestBookingHistoryStep=1;
 const url=new URL(location.href);url.searchParams.set('order','services');
 history.replaceState({stapGuestOrder:'services'},'',url.pathname+url.search+url.hash);
 guestBookingSection.scrollTop=0;document.querySelector('.guest-order-page-content')?.scrollTo({top:0,behavior:'smooth'});
}
guestFormBackToServices?.addEventListener('click',returnToGuestServices);
if(guestOrderForm){
 const districtOptions='<option value="">Ընտրեք շրջանը</option>'+YEREVAN_DISTRICTS.map(d=>'<option value="'+esc(d)+'">'+esc(d)+'</option>').join('');
 ['pickupDistrict','destinationDistrict'].forEach(name=>{const field=guestOrderForm.elements[name];if(field)field.innerHTML=districtOptions});
 function renderGuestServices(items){
  guestServiceCatalogue=items;
  if(guestServiceSelect)guestServiceSelect.innerHTML='<option value="">Ընտրեք ծառայությունը</option>';
  if(guestServiceChoices)guestServiceChoices.innerHTML='';
  items.filter(item=>item.active!==false).forEach(item=>{
   const option=document.createElement('option');option.value=item.id;option.textContent=item.title;option.dataset.price=String(Number(item.priceAmd||0));option.dataset.requirements=item.requirements||item.description||'';guestServiceSelect?.appendChild(option);
   const button=document.createElement('button');button.type='button';button.className='guest-service-type';button.dataset.guestServiceId=item.id;
   const isDelivery=item.id==='premium-delivery';
   button.innerHTML='<span class="guest-service-card-icon">'+(isDelivery?'✦':'♛')+'</span><strong>'+esc(item.title)+'</strong><small>'+esc(item.description||'Ընտրեք՝ պատվերի ձևը բացելու համար։')+'</small><b>'+(isDelivery?'5,000–6,000 ֏':'12,000 ֏ + 3,000 ֏')+'</b><span class="guest-service-card-arrow">→</span>';
   guestServiceChoices?.appendChild(button);
  });
  if(initialGuestOrder){
   showGuestServiceChooser();
   if(initialGuestOrder==='services'){setGuestBookingStep('services');guestBookingHistoryStep=1;}
   else if(guestServiceCatalogue.some(item=>item.id===initialGuestOrder&&item.active!==false)){
    guestBookingHistoryStep=1;
    selectGuestService(initialGuestOrder);
   }else{setGuestBookingStep('services');guestBookingHistoryStep=1;}
  }
 }
 function selectGuestService(id){
  const service=guestServiceCatalogue.find(item=>item.id===id&&item.active!==false);
  if(!service)return;
  guestSelectedService=service;
  if(guestServiceSelect)guestServiceSelect.value=id;
  const delivery=id==='premium-delivery';
  if(guestStapFields){guestStapFields.hidden=delivery;guestStapFields.disabled=delivery;}
  if(guestDeliveryFields){guestDeliveryFields.hidden=!delivery;guestDeliveryFields.disabled=!delivery;}
  $('#guestSelectedServiceTitle').textContent=service.title;
  const details=$('#guestServiceDetails');
  if(details){details.hidden=false;details.textContent=service.requirements||service.description||'';}
  setGuestBookingStep('form');
  if(guestBookingHistoryStep!==2){const url=new URL(location.href);url.searchParams.set('order',id);history.pushState({stapGuestOrder:'form',serviceId:id},'',url.pathname+url.search);guestBookingHistoryStep=2;}
  updateGuestQuote();
  document.querySelector('.guest-order-page-content')?.scrollTo({top:0,behavior:'smooth'});
 }
 guestOrderForm.addEventListener('click',event=>{
  const choice=event.target.closest('[data-choice-name][data-choice-value]');
  if(!choice)return;
  const field=guestOrderForm.elements[choice.dataset.choiceName];
  if(!field)return;
  field.value=choice.dataset.choiceValue;
  guestOrderForm.querySelectorAll('[data-choice-name="'+choice.dataset.choiceName+'"]').forEach(button=>{
   const selected=button===choice;button.classList.toggle('is-selected',selected);button.setAttribute('aria-pressed',selected?'true':'false');
  });
 });
 guestServiceChoices?.addEventListener('click',event=>{
  const button=event.target.closest('[data-guest-service-id]');if(button)selectGuestService(button.dataset.guestServiceId);
 });
 function renderGuestFareSummary({base=0,approach=0,urgent=0,demand=0,total=0,delivery=false,note=''}){
  const summary=$('#guestFareSummary');if(!summary)return;
  const rows=[['Հիմնական արժեք',base],['Մոտեցում',approach]];
  if(urgent>0)rows.push([delivery?'Շտապ առաքում':'Շտապ հավելավճար (+5,000 ֏)',urgent]);
  if(demand>0)rows.push(['Պահանջարկի հավելում',demand]);
  summary.innerHTML='<div class="guest-fare-heading"><span>ՊԱՏՎԵՐԻ ԱՐԺԵՔԸ</span><small>ԳՆԱՅԻՆ ՀԱՇՎԱՐԿ</small></div><div class="guest-fare-lines">'+rows.filter(row=>row[1]>0).map(row=>'<div class="guest-fare-line"><span>'+row[0]+'</span><b>'+money(row[1])+'</b></div>').join('')+'</div><div class="guest-fare-total"><span>ՎԵՐՋՆԱԿԱՆ ԱՐԺԵՔ</span><strong>'+money(total)+'</strong></div>'+(note?'<div class="guest-fare-note">'+note+'</div>':'');
 }
 async function updateGuestQuote(){
  const summary=$('#guestFareSummary');if(!summary||!guestSelectedService)return;
  if(guestSelectedService.id==='premium-delivery'){
   const urgent=Boolean(guestDeliveryFields?.querySelector('[name="isUrgent"]')?.checked);
   renderGuestFareSummary({base:5000,urgent:urgent?1000:0,total:urgent?6000:5000,delivery:true});
   return;
  }
  const pickup=guestOrderForm.elements.pickupDistrict.value,destination=guestOrderForm.elements.destinationDistrict.value;
  const urgent=guestScheduleType==='URGENT';
  if(!pickup||!destination){summary.innerHTML='<div class="guest-fare-heading"><span>ՊԱՏՎԵՐԻ ԱՐԺԵՔԸ</span><small>ԳՆԱՅԻՆ ՀԱՇՎԱՐԿ</small></div><div class="guest-fare-prompt">Ընտրեք մեկնարկի և նշանակման վարչական շրջանները՝ վերջնական արժեքը տեսնելու համար։</div>';return;}
  summary.innerHTML='<div class="guest-fare-heading"><span>ՊԱՏՎԵՐԻ ԱՐԺԵՔԸ</span><small>ՀԱՇՎԱՐԿ</small></div><div class="guest-fare-prompt">Հաշվարկվում է գործող սակագնով…</div>';
  try{
   const q=await api('/api/routes/quote',{method:'POST',body:JSON.stringify({pickupDistrict:pickup,destinationDistrict:destination,isUrgent:urgent,extraChargeAmd:Number(guestSelectedService.priceAmd||0)})});
   renderGuestFareSummary({base:12000,approach:Number(q.approachFeeAmd||0),urgent:urgent?5000:0,demand:Number(q.demandCoefficientChargeAmd||0),total:Number(q.quotedFareAmd||0)});
  }catch(error){summary.innerHTML='<div class="guest-fare-heading"><span>ՊԱՏՎԵՐԻ ԱՐԺԵՔԸ</span><small>ՀԱՇՎԱՐԿ</small></div><div class="guest-fare-prompt">Գինը հաշվարկել չհաջողվեց․ '+String(error.message||'').replace(/[<>&"]/g,'')+'</div>';}
 }
 guestScheduleButtons.forEach(button=>button.addEventListener('click',()=>{setGuestScheduleType(button.dataset.scheduleType);updateGuestQuote()}));
 if(guestScheduledAt)guestScheduledAt.addEventListener('change',updateGuestQuote);
  ['pickupDistrict','destinationDistrict'].forEach(name=>guestOrderForm.elements[name]?.addEventListener('change',updateGuestQuote));
 guestStapFields?.querySelector('[name="isUrgent"]')?.addEventListener('change',updateGuestQuote);
 guestDeliveryFields?.querySelector('[name="isUrgent"]')?.addEventListener('change',updateGuestQuote);
 let guestDocumentsConfirmed=false;
 const guestDocumentsModal=$('#guestVehicleDocumentsNotice');

 const guestDocumentsConfirm=$('#guestDocumentsConfirm');
 const guestDocumentsCancel=$('#guestDocumentsCancel');
 const guestTermsAccepted=$('#guestTermsAccepted');
 const guestTermsAcceptButton=$('#guestTermsAcceptButton');
 guestTermsAcceptButton?.addEventListener('click',()=>{
  const accepted=guestTermsAccepted?.value!=='true';
  if(guestTermsAccepted)guestTermsAccepted.value=accepted?'true':'';
  guestTermsAcceptButton.classList.toggle('is-accepted',accepted);
  guestTermsAcceptButton.setAttribute('aria-pressed',accepted?'true':'false');
  guestTermsAcceptButton.textContent=accepted?'ԸՆԴՈՒՆՎԱԾ Է ✓':'ԸՆԴՈՒՆՈՒՄ ԵՄ';
 });
 function closeGuestDocumentsNotice(){if(guestDocumentsModal)guestDocumentsModal.hidden=true;}
 guestDocumentsCancel?.addEventListener('click',closeGuestDocumentsNotice);
 guestDocumentsModal?.addEventListener('click',event=>{if(event.target===guestDocumentsModal)closeGuestDocumentsNotice()});
 guestDocumentsConfirm?.addEventListener('click',()=>{
  const insuranceStatus=guestOrderForm.elements.insuranceStatus?.value||'',passportStatus=guestOrderForm.elements.technicalPassportAvailable?.value||'';
  if(!insuranceStatus||!passportStatus){message('#guestOrderMessage','Ընտրեք ԱՊՊԱ/ԿԱՍԿՈ-ի և տեխնիկական անձնագրի կարգավիճակները։',true);return;}

  guestDocumentsConfirmed=true;guestDocumentsConfirm.classList.add('is-confirmed');closeGuestDocumentsNotice();guestOrderForm.requestSubmit();
 });
 guestOrderForm.addEventListener('submit',async event=>{
  event.preventDefault();const button=guestOrderForm.querySelector('button[type=submit]');if(!guestSelectedService)return;
  if(guestTermsAccepted?.value!=='true'){
   message('#guestOrderMessage','Պատվերը շարունակելու համար սեղմեք «ԸՆԴՈՒՆՈՒՄ ԵՄ» և ընդունեք օգտագործման պայմաններն ու գաղտնիության քաղաքականությունը։',true);
   guestTermsAcceptButton?.focus();return;
  }
  if(guestSelectedService.id==='stap-driver'&&!guestDocumentsConfirmed){

   if(guestDocumentsModal)guestDocumentsModal.hidden=false;

   return;
  }
  guestDocumentsConfirmed=false;
  const delivery=guestSelectedService.id==='premium-delivery';
  if(!delivery&&guestScheduleType==='SCHEDULED'&&!guestScheduledAt?.value){message('#guestOrderMessage','Ընտրեք նախնական պատվերի օրը և ժամը։',true);return;}
  if(!delivery&&guestScheduleType==='SCHEDULED'&&new Date(guestScheduledAt.value).getTime()<=Date.now()){message('#guestOrderMessage','Նախնական պատվերի ժամը պետք է լինի ապագայում։',true);return;}
  button.classList.add('is-confirmed');
  button.disabled=true;
  try{
   const f=new FormData(guestOrderForm);
   const payload={
    name:f.get('name'),phone:f.get('phone'),serviceId:guestSelectedService.id,
    isUrgent:delivery?guestDeliveryFields.querySelector('[name="isUrgent"]').checked:guestScheduleType==='URGENT',
    scheduleType:delivery?'NOW':guestScheduleType==='SCHEDULED'?'SCHEDULED':'NOW',
    scheduledAt:!delivery&&guestScheduleType==='SCHEDULED'&&guestScheduledAt?.value?new Date(guestScheduledAt.value).toISOString():undefined,
    note:[f.get('note'),f.get('insuranceStatus')?'ԱՊՊԱ/ԿԱՍԿՈ՝ '+(f.get('insuranceStatus')==='VALID'?'Գործող':'Անվավեր'):'',f.get('technicalPassportAvailable')?'Տեխնիկական անձնագիրը պատվիրատուի մոտ է՝ '+(f.get('technicalPassportAvailable')==='YES'?'Այո':'Ոչ'):''].filter(Boolean).join(' | ').slice(0,1000),pickupNote:f.get('pickupNote')||'',destinationNote:f.get('destinationNote')||'',
    transmissionType:f.get('transmissionType')||'AUTOMATIC',vehicleFuelType:f.get('vehicleFuelType')||'PETROL',
    passengerCount:Number(f.get('passengerCount')||1),
    senderName:f.get('senderName')||'',senderPhone:f.get('senderPhone')||'',
    recipientName:f.get('recipientName')||'',recipientPhone:f.get('recipientPhone')||'',
    pickupAddress:f.get('pickupAddress')||'',destinationAddress:f.get('destinationAddress')||'',
    parcelAccepted:f.get('parcelAccepted')==='on',
    termsAccepted:guestTermsAccepted?.value==='true'
   };
   if(!delivery){payload.pickupDistrict=f.get('pickupDistrict');payload.destinationDistrict=f.get('destinationDistrict');}
   const result=await api('/api/orders/guest',{method:'POST',body:JSON.stringify(payload)});
   message('#guestOrderMessage',result.message+' Պատվերի համար՝ #'+String(result.order.orderCode||'----').padStart(4,'0')+' · '+money(result.order.fareAmd));
   renderGuestFareSummary({base:result.order.fareAmd,total:result.order.fareAmd,note:'Պատվերը հաջողությամբ ընդունվել է։'});
   button.textContent='ՊԱՏՎԵՐԸ ԸՆԴՈՒՆՎԵՑ';
   // Successful guest orders always return to the public home on web and mobile.
   window.setTimeout(()=>closeGuestBooking(),1200);
  }catch(error){message('#guestOrderMessage',error.message,true);}
  finally{button.disabled=false;}
 });
 api('/api/tariffs').then(data=>renderGuestServices(data.tariffs||[])).catch(error=>{
  console.warn('Guest service catalogue:',error.message);
  renderGuestServices([
   {id:'stap-driver',title:'ՍԹԱՓ ՎԱՐՈՐԴ',description:'Ձեր մեքենայով անվտանգ ուղևորություն Երևանում։',requirements:'12,000 ֏ + 3,000 ֏ մոտեցում։ Շտապ՝ +5,000 ֏։',priceAmd:0,active:true},
   {id:'premium-delivery',title:'ՊՐԵՄԻՈՒՄ ԱՌԱՔՈՒՄ',description:'Անհատական առաքում՝ ուղարկողի և ստացողի տվյալներով։',requirements:'Սովորական՝ 5,000 ֏ · Շտապ՝ 6,000 ֏։',priceAmd:0,active:true}
  ]);
 });
}
async function loadPublishedTariffs(){const root=$('#publishedTariffs');if(root){root.innerHTML='';root.hidden=true;}}
loadPublishedTariffs();
