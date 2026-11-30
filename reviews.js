const lb=document.getElementById('lb'), lbm=document.getElementById('lbmedia'), lbt=document.getElementById('lbt');
function openLb(src){
  lbm.innerHTML='<img src="'+src+'" alt="Скриншот переписки с клиентом">';
  lbt.textContent='Нажмите в любом месте, чтобы закрыть';
  if(lb.showModal) lb.showModal(); else lb.setAttribute('open','');
}
function closeLb(){ lbm.innerHTML=''; if(lb.close) lb.close(); else lb.removeAttribute('open'); }
document.querySelectorAll('.shot').forEach(b=>b.addEventListener('click',()=>openLb(b.dataset.img)));
document.getElementById('lbx').addEventListener('click',closeLb);
lb.addEventListener('click',e=>{ if(e.target.closest('.go')) return; closeLb(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeLb(); });
lb.addEventListener('close',()=>{ lbm.innerHTML=''; });
