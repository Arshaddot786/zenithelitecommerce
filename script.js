// mobile nav
const b=document.querySelector('.burger'),l=document.querySelector('.links');
if(b)b.addEventListener('click',()=>l.classList.toggle('open'));
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// count-up
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);
  const el=e.target,end=parseFloat(el.dataset.to),dec=el.dataset.dec|0,pre=el.dataset.pre||'',suf=el.dataset.suf||'';
  const t0=performance.now();(function f(t){const p=Math.min((t-t0)/1400,1),v=end*(1-Math.pow(1-p,3));
    el.textContent=pre+v.toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
document.querySelectorAll('[data-to]').forEach(el=>co.observe(el));

// pricing toggle
const PLANS={
 major:{note:'Amazon, Walmart, Temu, Newegg, OnBuy and other major marketplaces. Full-service store management.',
  g:{fee:499,us:45,cl:55},e:{fee:999,us:40,cl:60}},
 micro:{note:'eBay, Etsy, TikTok Shop and other micro-marketplaces, including regional ones in the UK, Italy, Germany and Australia.',
  g:{fee:299,us:45,cl:55},e:{fee:499,us:40,cl:60}}
};
let cur='major';
function setPlan(k){cur=k;const P=PLANS[k];
 document.querySelectorAll('.toggle button').forEach(x=>x.classList.toggle('on',x.dataset.k===k));
 const n=document.getElementById('tnote');if(n)n.textContent=P.note;
 [['g',P.g],['e',P.e]].forEach(([id,d])=>{
  const f=document.getElementById('fee-'+id);if(!f)return;
  f.textContent=d.fee;
  document.getElementById('us-'+id).textContent=d.us+'%';
  document.getElementById('cl-'+id).textContent=d.cl+'%';});
 calc();}
document.querySelectorAll('.toggle button').forEach(x=>x.addEventListener('click',()=>setPlan(x.dataset.k)));

// earnings calculator
function calc(){const r=document.getElementById('rng');if(!r)return;
 const v=+r.value,P=PLANS[cur];
 document.getElementById('rv').textContent='$'+v.toLocaleString();
 const f=n=>'$'+Math.round(n).toLocaleString();
 document.getElementById('c-g').textContent=f(v*P.g.cl/100);
 document.getElementById('c-e').textContent=f(v*P.e.cl/100);
 document.getElementById('c-d').textContent='+'+f(v*(P.e.cl-P.g.cl)/100)+' / month';}
const r=document.getElementById('rng');if(r)r.addEventListener('input',calc);
if(document.querySelector('.toggle'))setPlan('major');
