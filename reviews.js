const lb=document.getElementById('lb'), lbm=document.getElementById('lbmedia'), lbt=document.getElementById('lbt');
function openLb(src){
  lbm.innerHTML='<img src="'+src+'" alt="Скриншот переписки с клиентом">';
  lbt.textContent='Переписка с клиентом';
  if(lb.showModal) lb.showModal(); else lb.setAttribute('open','');
}
function closeLb(){ lbm.innerHTML=''; if(lb.close) lb.close(); else lb.removeAttribute('open'); }
document.querySelectorAll('.shot').forEach(b=>b.addEventListener('click',()=>openLb(b.dataset.img)));
document.getElementById('lbx').addEventListener('click',closeLb);
lb.addEventListener('click',e=>{ if(e.target===lb || e.target.classList.contains('lb')) closeLb(); });
lb.addEventListener('close',()=>{ lbm.innerHTML=''; });
