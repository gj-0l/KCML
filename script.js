const B={b1:'assets/bag1.png',b2:'assets/bag2.png',b3:'assets/bag3.png'};document.querySelectorAll('[data-b]').forEach(i=>i.src=B[i.dataset.b]);
document.getElementById('yr').textContent=new Date().getFullYear();
const rt=document.documentElement;let th=null;try{th=localStorage.getItem('kc-theme')}catch(e){}
rt.dataset.theme=th||'dark';
document.getElementById('th').onclick=()=>{const n=rt.dataset.theme==='dark'?'light':'dark';rt.dataset.theme=n;try{localStorage.setItem('kc-theme',n)}catch(e){}};
document.getElementById('sh').onclick=async()=>{try{if(navigator.share)await navigator.share({title:'KCML',url:location.href});else{await navigator.clipboard.writeText(location.href)}}catch(e){}};
const Ls=[...document.querySelectorAll('.L')];
document.querySelectorAll('.pc').forEach(p=>p.onclick=()=>{const l=Ls[+p.dataset.i];l.classList.remove('pulse');void l.offsetWidth;l.classList.add('pulse')});

if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const dl=document.getElementById('dl'),sheet=document.getElementById('sheet'),how=document.getElementById('how');
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let ev=null;
if(!standalone)dl.hidden=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;dl.hidden=false});
addEventListener('appinstalled',()=>{dl.hidden=true;ev=null});
dl.onclick=async()=>{
 if(ev){ev.prompt();const r=await ev.userChoice;if(r.outcome==='accepted')dl.hidden=true;ev=null;return}
 how.innerHTML=ios?'اضغط زر <strong>المشاركة</strong> أسفل متصفح Safari، بعدين اختار <strong>إضافة إلى الشاشة الرئيسية</strong>.'
 :'افتح قائمة المتصفح (النقاط الثلاث) واختار <strong>تثبيت التطبيق</strong> أو <strong>إضافة إلى الشاشة الرئيسية</strong>.';
 sheet.hidden=false};
document.getElementById('sx').onclick=()=>sheet.hidden=true;
sheet.onclick=e=>{if(e.target===sheet)sheet.hidden=true};
