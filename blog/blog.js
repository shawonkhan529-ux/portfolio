document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
 const p=b.parentElement.nextElementSibling;
 try{await navigator.clipboard.writeText(p.textContent);b.textContent='Copied'}
 catch{const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected'}
 setTimeout(()=>b.textContent='Copy',1800)}));
// close the phone menu after a choice, and mark the section being read
document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
const toc=[...document.querySelectorAll('.toc a')];
if(toc.length&&'IntersectionObserver' in self){
 const go=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)toc.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-15% 0px -75% 0px'});
 toc.forEach(a=>{const t=document.getElementById(a.hash.slice(1));if(t)go.observe(t)})}
