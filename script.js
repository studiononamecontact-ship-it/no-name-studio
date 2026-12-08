document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let count=0;document.querySelectorAll('[data-cats]').forEach(c=>{c.hidden=b.dataset.filter!=='Tous'&&!c.dataset.cats.split('|').includes(b.dataset.filter);if(!c.hidden)count++});document.getElementById('filter-status').textContent=count+' projet(s) affiché(s)';}));document.querySelectorAll('img').forEach(im=>{function fail(){if(im.dataset.failed)return;im.dataset.failed='1';const x=document.createElement('span');x.className='missing';x.textContent=im.alt+' — visuel indisponible';im.replaceWith(x)}im.addEventListener('error',fail);if(im.complete&&!im.naturalWidth)fail()});document.getElementById('contact-form')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);const body=[...d.entries()].map(([k,v])=>k+' : '+v).join('\n');location.href='mailto:studiononame.contact@gmail.com?subject='+encodeURIComponent('Yatti Studio — '+d.get('type'))+'&body='+encodeURIComponent(body)});
// Visionneuse modale : les images originales restent accessibles sans JavaScript.
(()=>{
 const links=[...document.querySelectorAll('.case-page .case-hero .media a, .case-page .gallery a')];
 if(!links.length||typeof HTMLDialogElement==='undefined')return;
 const dialog=document.createElement('dialog');
 dialog.className='lightbox';dialog.setAttribute('aria-label','Visionneuse du projet');
 dialog.innerHTML='<div class="lb-top"><span class="lb-count"></span><button type="button" class="lb-close" aria-label="Fermer la visionneuse">Fermer ×</button></div><div class="lb-stage"><img alt=""></div><div class="lb-bottom"><button type="button" class="lb-prev" aria-label="Image précédente">←</button><span class="lb-caption" aria-live="polite"></span><button type="button" class="lb-next" aria-label="Image suivante">→</button></div>';
 document.body.append(dialog);
 const img=dialog.querySelector('img'),caption=dialog.querySelector('.lb-caption'),count=dialog.querySelector('.lb-count'),close=dialog.querySelector('.lb-close');let index=0,opener=null;
 function show(i){index=(i+links.length)%links.length;const link=links[index];const alt=link.querySelector('img')?.alt||link.getAttribute('aria-label')||'Visuel du projet';img.alt=alt;caption.textContent=alt;count.textContent=`${index+1} / ${links.length}`;img.src=link.href;}
 links.forEach((link,i)=>link.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();opener=link;show(i);dialog.showModal();document.documentElement.classList.add('lb-open');close.focus()}));
 close.addEventListener('click',()=>dialog.close());dialog.querySelector('.lb-prev').addEventListener('click',()=>show(index-1));dialog.querySelector('.lb-next').addEventListener('click',()=>show(index+1));
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1))}});
 dialog.querySelector('.lb-stage').addEventListener('click',e=>{if(e.target!==img)dialog.close()});
 dialog.addEventListener('close',()=>{document.documentElement.classList.remove('lb-open');img.removeAttribute('src');opener?.focus({preventScroll:true})});
})();
