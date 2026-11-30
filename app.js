/* ===== Каталог работ: чтобы добавить ролик, добавь строку сюда ===== */
const CATS = [
  {id:'all',      name:'Все'},
  {id:'realty',   name:'Недвижимость', info:'Видеотуры по квартирам из обычных фотографий: без выезда, оператора и дрона. Для Авито, ЦИАН, рилсов и сайта.', price:'от <em>5 000 ₽</em> за видеотур'},
  {id:'real',     name:'Реализм',      info:'Ролики, которые выглядят как настоящая съёмка: короткие фильмы, тизеры и вирусные видео.'},
  {id:'cartoons', name:'Мультфильмы',  info:'Короткие 3D-мультфильмы с героями и историей: для соцсетей, брендов и поздравлений.'},
  {id:'ads',      name:'Реклама',      info:'Рекламные ролики для товаров и брендов без студии, актёров и съёмочной группы.'}
];
const WORKS = [
  {cat:'realty', title:'Клубный дом на Фонтанке', meta:'16:9, 1 мин', src:'v/fontanka.mp4', poster:'v/fontanka.jpg', w:16, h:9},
  {cat:'realty', title:'Квартира на Спортивной', meta:'16:9, 1 мин', src:'v/sport.mp4', poster:'v/sport.jpg', w:16, h:9},
  {cat:'realty', title:'Дизайн-проект «Неоклассика»', meta:'9:16, 30 сек', src:'v/neoklassika.mp4', poster:'v/neoklassika.jpg', w:9, h:16},
  {cat:'realty', title:'Дизайн-проект «Классика»', meta:'9:16, 30 сек', src:'v/klassika.mp4', poster:'v/klassika.jpg', w:9, h:16},
  {cat:'realty', title:'Квартира в классическом стиле', meta:'16:9, 1,5 мин', src:'v/classic-flat.mp4', poster:'v/classic-flat.jpg', w:16, h:9},
  {cat:'realty', title:'Планировка пентхауса', meta:'2D-планировка', img:'v/plan.jpg', w:3, h:4},
  {cat:'real', title:'Мини-фильм «ДВОР»', meta:'9:16, 1,5 мин', src:'v/dvor.mp4', poster:'v/dvor.jpg', w:9, h:16},
  {cat:'real', title:'Как создали Тетрис', meta:'9:16, 1 мин', src:'v/tetris.mp4', poster:'v/tetris.jpg', w:9, h:16},
  {cat:'real', title:'От первого лица: ты проснулся в 1987-м', meta:'9:16, 17 сек', src:'v/pov1987.mp4', poster:'v/pov1987.jpg', w:9, h:16},
  {cat:'cartoons', title:'Письмо Мише', meta:'16:9, 1 мин', src:'v/pismo.mp4', poster:'v/pismo.jpg', w:16, h:9},
  {cat:'cartoons', title:'Звезда', meta:'16:9, 1 мин', src:'v/zvezda.mp4', poster:'v/zvezda.jpg', w:16, h:9},
  {cat:'cartoons', title:'Отдам даром', meta:'9:16, 49 сек', src:'v/otdam.mp4', poster:'v/otdam.jpg', w:9, h:16},
  {cat:'cartoons', title:'Скамейка', meta:'9:16, 49 сек', src:'v/skameyka.mp4', poster:'v/skameyka.jpg', w:9, h:16},
  {cat:'cartoons', title:'Мультфильм-поздравление на день рождения', meta:'16:9, 54 сек', src:'v/vika.mp4', poster:'v/vika.jpg', w:16, h:9},
  {cat:'ads', title:'Реклама для ресторанов', meta:'9:16, 31 сек', src:'v/restaurants.mp4', poster:'v/restaurants.jpg', w:9, h:16},
  {cat:'ads', title:'ROU ROU, кинематографичный рилс', meta:'9:16, 15 сек', src:'v/rourou.mp4', poster:'v/rourou.jpg', w:9, h:16},
  {cat:'ads', title:'Adionika: ВНЖ в Черногории', meta:'9:16, 30 сек', src:'v/adio1.mp4', poster:'v/adio1.jpg', w:9, h:16},
  {cat:'ads', title:'Adionika: своя компания', meta:'9:16, 15 сек', src:'v/adio2.mp4', poster:'v/adio2.jpg', w:9, h:16},
  {cat:'ads', title:'Adionika: для семьи, на английском', meta:'9:16, 15 сек', src:'v/adio3.mp4', poster:'v/adio3.jpg', w:9, h:16},
];

const tabsEl=document.getElementById('tabs'), sheet=document.getElementById('sheet'), info=document.getElementById('catinfo');
const playSvg='<svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z"/></svg>';

CATS.forEach(c=>{
  const n = c.id==='all' ? WORKS.length : WORKS.filter(w=>w.cat===c.id).length;
  const b=document.createElement('button');
  b.className='tab'; b.setAttribute('role','tab'); b.dataset.id=c.id;
  b.innerHTML=c.name+'<sup>'+n+'</sup>';
  b.addEventListener('click',()=>select(c.id,true));
  tabsEl.appendChild(b);
});

WORKS.forEach((w,i)=>{
  const el=document.createElement(w.ph?'div':'button');
  el.className='item'+(w.ph?' ph':'')+(w.h>w.w?' v':'');
  el.dataset.cat=w.cat;
  el.style.setProperty('--r',(w.w/w.h).toFixed(4));
  el.style.setProperty('--ar',w.w+' / '+w.h);
  if(w.ph){
    el.innerHTML='<div class="frame">Место для ролика<br>'+w.ph+'</div><div class="cap"><b>'+w.ph+'</b><span>скоро</span></div>';
  }else{
    el.type='button';
    el.setAttribute('aria-label','Открыть: '+w.title);
    el.innerHTML='<div class="frame"><img src="'+(w.poster||w.img)+'" alt="" loading="lazy">'+
      (w.src?'<video muted loop playsinline preload="none" src="'+w.src+'"></video>':'')+
      '<span class="play">'+(w.src?playSvg:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M5 0h2v5h5v2H7v5H5V7H0V5h5z"/></svg>')+'</span></div>'+
      '<div class="cap"><b>'+w.title+'</b><span>'+w.meta+'</span></div>';
    const v=el.querySelector('video');
    if(v && matchMedia('(hover:hover)').matches){
      el.addEventListener('mouseenter',()=>{v.play().then(()=>el.classList.add('playing')).catch(()=>{})});
      el.addEventListener('mouseleave',()=>{v.pause();el.classList.remove('playing')});
    }
    el.addEventListener('click',()=>openLb(w));
  }
  sheet.appendChild(el);
});

function select(id,fromClick){
  if(!CATS.some(c=>c.id===id)) id='all';
  tabsEl.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',t.dataset.id===id));
  sheet.querySelectorAll('.item').forEach(it=>{it.hidden = !(id==='all'||it.dataset.cat===id)});
  const c=CATS.find(c=>c.id===id);
  info.innerHTML = c.info ? '<p>'+c.info+'</p>'+(c.price?'<div class="price">'+c.price+'</div>':'') : '<p>Все работы по направлениям. Выберите вкладку, чтобы оставить только нужное.</p>';
  const act=tabsEl.querySelector('[aria-selected="true"]'); if(act) tabsEl.scrollLeft = act.offsetLeft - 12;
  if(fromClick){ try{ history.replaceState(null,'', id==='all' ? location.pathname : '#'+id); }catch(e){} }
}
function fromHash(){
  const h=(location.hash||'').slice(1);
  if(CATS.some(c=>c.id===h)){ select(h); document.getElementById('works').scrollIntoView(); }
  else select('all');
}
document.querySelectorAll('[data-tab]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();select(a.dataset.tab,true);document.getElementById('works').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}));
window.addEventListener('hashchange',fromHash);
fromHash();

/* lightbox */
const lb=document.getElementById('lb'), lbm=document.getElementById('lbmedia'), lbt=document.getElementById('lbt');
function openLb(w){
  lbm.innerHTML = w.src ? '<video src="'+w.src+'" poster="'+w.poster+'" controls autoplay playsinline></video>' : '<img src="'+w.img+'" alt="'+w.title+'">';
  lbt.innerHTML = w.title+'<span>'+w.meta+'</span>';
  if(lb.showModal) lb.showModal(); else lb.setAttribute('open','');
}
function closeLb(){ lbm.innerHTML=''; if(lb.close) lb.close(); else lb.removeAttribute('open'); }
document.getElementById('lbx').addEventListener('click',closeLb);
lb.addEventListener('click',e=>{ if(e.target===lb || e.target.classList.contains('lb')) closeLb(); });
lb.addEventListener('close',()=>{ lbm.innerHTML=''; });

/* таймкод в шапке */
const reel=document.getElementById('reel'), tc=document.getElementById('tc');
const pad=n=>String(n).padStart(2,'0');
let t0=performance.now();
function tick(){
  const s=(performance.now()-t0)/1000;
  tc.textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(Math.floor(s)%60)+':'+pad(Math.floor((s%1)*25));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(tick);
}
tick();
