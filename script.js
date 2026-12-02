(()=>{
const PHONE='919449673179';
const wa=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

const SERVICES=[
['Flex Banner Printing','Large, weather-ready banners for any wall or pole'],
['Vinyl Printing','Sharp colour on vinyl for glass, vehicles and walls'],
['Shop Advertising Banners','Be the first thing people notice on your street'],
['Birthday Banners','Custom photos and names for the big day'],
['Wedding Banners','Welcome boards and stage backdrops'],
['Political Campaign Banners','Fast turnaround for rallies and campaigns'],
['Hoardings','Big format advertising for high-traffic spots'],
['Sunboard Printing','Rigid boards for offices, events and displays'],
['One-Way Vision Printing','Branding for windows that still lets light in'],
['Sticker Printing','Labels, logos and promo stickers'],
['Visiting Card Printing','Cards that look as good as your business'],
['Poster Printing','Eye-catching posters for events and offers'],
['Graphic Designing','Layouts designed from scratch, not templates'],
['Invitation Design','Print and digital invitations'],
['Shop Name Boards','Name boards designed, printed and installed'],
['Wedding Cards','Elegant cards with your own design'],
['Photo Frames','Memories printed and framed']
];

// WhatsApp links
$$('[data-wa]').forEach(a=>{a.href=wa('Hi Yashu Graphics, I would like to place an order.');a.target='_blank';a.rel='noopener'});

// services + marquee
$('#svc').innerHTML=SERVICES.map(s=>`<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('');
const mq=SERVICES.map(s=>`<span>${s[0]}</span>`).join('');
$('#marq').innerHTML=mq+mq;
$$('#svc li').forEach(li=>li.addEventListener('click',()=>{li.classList.toggle('on')}));

// preloader
const pre=$('#pre'),n=$('#pre-n'),b=$('#pre-b');
let v=0;
const tick=setInterval(()=>{
  v=Math.min(100,v+Math.ceil(Math.random()*9));
  n.textContent=v;b.style.width=v+'%';
  if(v>=100){clearInterval(tick);setTimeout(()=>{pre.classList.add('out');document.body.classList.add('go');$('.hero').classList.add('go');
    setTimeout(()=>pre.remove(),1100)},300)}
},60);

// nav background
const nav=$('.nav');
addEventListener('scroll',()=>nav.classList.toggle('s',scrollY>40),{passive:true});

// custom cursor
const cur=$('#cur');
addEventListener('pointermove',e=>{cur.style.transform=`translate(${e.clientX-8}px,${e.clientY-8}px)`});
$$('a,button,.svc li,.strip video').forEach(el=>{
  el.addEventListener('pointerenter',()=>cur.classList.add('h'));
  el.addEventListener('pointerleave',()=>cur.classList.remove('h'));
});

// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
$$('.rv,.about-img').forEach(el=>io.observe(el));

// reel videos: play only while visible
const vio=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()}),{threshold:.4});
$$('.strip video').forEach(el=>vio.observe(el));

// scroll effects: process line + contact parallax + hero video drift
const proc=$('.proc ol'),cimg=$('.contact>img'),hv=$('.hero-v');
const fx=()=>{
  const r=proc.getBoundingClientRect(),h=innerHeight;
  proc.style.setProperty('--p',Math.max(0,Math.min(100,(h*.8-r.top)/(r.height+h*.3)*100))+'%');
  const c=cimg.parentElement.getBoundingClientRect();
  cimg.style.transform=`translateY(${(c.top-h/2)*-.12}px)`;
  hv.style.transform=`translateY(${scrollY*.12}px)`;
};
addEventListener('scroll',fx,{passive:true});fx();

// banner builder
const flex=$('#flex'),ft=$('#f-t'),fs=$('#f-s'),it=$('#b-text'),is=$('#b-sub'),send=$('#b-send');
let theme='red';
const upd=()=>{
  ft.textContent=it.value||'Your Shop Name';
  fs.textContent=is.value||'Your offer here';
  flex.className='flex t-'+theme;
  send.href=wa(`Hi Yashu Graphics, I want a flex banner.\nName: ${it.value}\nLine: ${is.value}\nStyle: ${theme}`);
  send.target='_blank';send.rel='noopener';
};
it.addEventListener('input',upd);is.addEventListener('input',upd);
$$('#b-sw button').forEach(btn=>btn.addEventListener('click',()=>{
  $$('#b-sw button').forEach(x=>x.classList.remove('on'));btn.classList.add('on');theme=btn.dataset.t;upd();
}));
upd();
})();
